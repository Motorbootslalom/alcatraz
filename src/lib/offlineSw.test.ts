// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { NICHT_VORAB, offlineStand, type OfflineStand } from '../../scripts/offline-speicher'

// Der Service Worker (scripts/offline-sw.js) und seine Dateiliste (scripts/offline-speicher.ts) – hier, weil die übrigen
// Offline-Tests (offline.test.ts) nur die Seite prüfen und den Service Worker nachahmen. SP-16 (29.11.2026, noch zu
// bestätigen): Die Ein-Datei-Fassung alcatraz.html lädt er nicht mehr vorab, sondern beim ersten Abruf – und merkt sie
// nur, wenn sie zur Liste passt. Das Programm selbst bleibt vollständig vorab.

const BASIS = 'https://beispiel.test/alcatraz/'
const VORLAGE = readFileSync(join(process.cwd(), 'scripts', 'offline-sw.js'), 'utf8')

const ordner: string[] = []
afterEach(() => {
  for (const d of ordner.splice(0)) rmSync(d, { recursive: true, force: true })
})

function bauOrdner(dateien: Record<string, string>): string {
  const d = mkdtempSync(join(tmpdir(), 'alcatraz-sw-'))
  ordner.push(d)
  for (const [pfad, inhalt] of Object.entries(dateien)) {
    mkdirSync(dirname(join(d, pfad)), { recursive: true })
    writeFileSync(join(d, pfad), inhalt)
  }
  return d
}

const GEBAUT = { 'index.html': '<!doctype html>App', 'assets/app.js': 'console.log(1)', 'alcatraz.html': '<!doctype html>Ein-Datei-Fassung' }
const FASSUNG = { fassung: 'abc1234', commitZeit: '', zeit: '' }

/** Ein Cache, wie ihn der Service Worker braucht: match liefert jedes Mal eine frische Kopie (ein Körper liest sich einmal). */
class Speicher {
  readonly eintraege = new Map<string, Response>()
  async match(url: string) {
    return this.eintraege.get(url)?.clone()
  }
  async put(url: string, antwort: Response) {
    this.eintraege.set(url, antwort)
  }
  async keys() {
    return [...this.eintraege.keys()].map((url) => ({ url }))
  }
  async delete(a: { url: string }) {
    return this.eintraege.delete(a.url)
  }
}

type Ereignis = Record<string, unknown> & { waitUntil: (p: Promise<unknown>) => void; respondWith: (p: Promise<Response>) => void }

/** Lädt die Vorlage mit nachgeahmtem `self`, `caches` und Netz – wie sie der Browser als sw.js ausführt. */
function starteSw(stand: OfflineStand, server: Record<string, string>) {
  const alle = new Map<string, Speicher>()
  const caches = {
    async open(name: string) {
      if (!alle.has(name)) alle.set(name, new Speicher())
      return alle.get(name)!
    },
    has: async (name: string) => alle.has(name),
    keys: async () => [...alle.keys()],
    delete: async (name: string) => alle.delete(name),
  }
  const netz = { an: true, abrufe: [] as string[] }
  const fetch = async (anfrage: string | { url: string }) => {
    const url = typeof anfrage === 'string' ? anfrage : anfrage.url
    if (!netz.an) throw new TypeError('kein Netz')
    netz.abrufe.push(url.slice(BASIS.length))
    const inhalt = server[url.slice(BASIS.length)]
    return inhalt === undefined ? new Response('', { status: 404 }) : new Response(inhalt, { headers: { 'content-type': 'text/html' } })
  }
  const horcher: Record<string, (e: Ereignis) => void> = {}
  const self = {
    registration: { scope: BASIS, installing: null, active: {}, waiting: null },
    addEventListener: (typ: string, f: (e: Ereignis) => void) => (horcher[typ] = f),
    clients: { claim: async () => {}, matchAll: async () => [] },
    skipWaiting: async () => {},
  }
  new Function('self', 'caches', 'fetch', 'STAND', VORLAGE)(self, caches, fetch, stand)

  async function sende(typ: string, extra: Record<string, unknown> = {}): Promise<Response | undefined> {
    const warten: Promise<unknown>[] = []
    let antwort: Promise<Response> | undefined
    horcher[typ]({ ...extra, waitUntil: (p) => warten.push(p), respondWith: (p) => (antwort = p) })
    const r = await antwort
    await Promise.all(warten)
    return r
  }
  const abruf = (pfad: string) => sende('fetch', { request: { method: 'GET', url: BASIS + pfad } })
  async function frageStand() {
    let nachricht: unknown
    await sende('message', { data: { typ: 'stand' }, ports: [{ postMessage: (m: unknown) => (nachricht = m) }] })
    return nachricht as { gueltig: { dateien: number; fehlend: number; eindatei: boolean } }
  }
  const imCache = (pfad: string) => alle.get(`alcatraz-offline|/alcatraz/|${stand.kennung}`)?.eintraege.has(BASIS + pfad) ?? false
  return { netz, sende, abruf, frageStand, imCache }
}

describe('Offline-Speicher: die Ein-Datei-Fassung nicht vorab (SP-16)', () => {
  it('die Liste trennt vorab und nachzuladen; die Kennung hängt an allen Dateien', () => {
    expect(NICHT_VORAB).toEqual(['alcatraz.html', 'vorschau.jpg'])
    const stand = offlineStand(bauOrdner(GEBAUT), FASSUNG)
    expect(stand.dateien.map(([p]) => p)).toEqual(['assets/app.js', 'index.html'])
    expect(stand.nachladen.map(([p]) => p)).toEqual(['alcatraz.html'])
    // Eine andere Ein-Datei-Fassung ist eine andere Fassung – sonst merkte der Cache zwei Stände unter einer Kennung.
    expect(offlineStand(bauOrdner({ ...GEBAUT, 'alcatraz.html': 'anders' }), FASSUNG).kennung).not.toBe(stand.kennung)
    // Ohne Ein-Datei-Fassung (Build ohne Deployment) bleibt `nachladen` leer.
    const { 'alcatraz.html': _, ...ohne } = GEBAUT
    expect(offlineStand(bauOrdner(ohne), FASSUNG).nachladen).toEqual([])
  })

  it('Einrichten lädt das Programm vorab, die Ein-Datei-Fassung nicht – angeboten wird sie trotzdem', async () => {
    const sw = starteSw(offlineStand(bauOrdner(GEBAUT), FASSUNG), GEBAUT)
    await sw.sende('install')
    await sw.sende('activate')
    expect(sw.netz.abrufe.sort()).toEqual(['assets/app.js', 'index.html'])
    expect((await sw.frageStand()).gueltig).toMatchObject({ dateien: 2, fehlend: 0, eindatei: true })
  })

  it('erster Abruf aus dem Netz, danach aus dem Cache – auch ohne Netz', async () => {
    const sw = starteSw(offlineStand(bauOrdner(GEBAUT), FASSUNG), GEBAUT)
    await sw.sende('install')
    await sw.sende('activate')
    expect(sw.imCache('alcatraz.html')).toBe(false)
    expect(await (await sw.abruf('alcatraz.html'))!.text()).toBe(GEBAUT['alcatraz.html'])
    expect(sw.imCache('alcatraz.html')).toBe(true)
    sw.netz.an = false
    expect(await (await sw.abruf('alcatraz.html'))!.text()).toBe(GEBAUT['alcatraz.html'])
    expect(await (await sw.abruf('index.html'))!.text()).toBe(GEBAUT['index.html'])
  })

  it('liefert der Server schon eine andere Ein-Datei-Fassung, wird sie ausgeliefert, aber nicht gemerkt', async () => {
    const sw = starteSw(offlineStand(bauOrdner(GEBAUT), FASSUNG), { ...GEBAUT, 'alcatraz.html': 'neuere Fassung' })
    await sw.sende('install')
    await sw.sende('activate')
    expect(await (await sw.abruf('alcatraz.html'))!.text()).toBe('neuere Fassung')
    expect(sw.imCache('alcatraz.html')).toBe(false)
  })

  it('ohne Netz und noch nie geholt: kein Treffer, wie ohne Speicher', async () => {
    const sw = starteSw(offlineStand(bauOrdner(GEBAUT), FASSUNG), GEBAUT)
    await sw.sende('install')
    await sw.sende('activate')
    sw.netz.an = false
    await expect(sw.abruf('alcatraz.html')).rejects.toThrow('kein Netz')
  })
})
