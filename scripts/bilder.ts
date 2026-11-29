// Nimmt die Bilder der Doku je Sprache auf: docs/bilder/<id>/<name>.png (Nutzer 29.11.2026).
//
//   npm run bilder                          alle Sprachen mit Katalog außer de und en
//   npm run bilder -- cs sk                 nur diese Sprachen
//   npm run bilder -- cs --nur starter,wkr-handy    nur diese Bilder
//
// Braucht im PATH: chromium (oder Umgebungsvariable CHROMIUM), magick (ImageMagick 7) und oxipng. Keine Abhängigkeit
// im Paket: Das Skript steuert einen headless Chromium über das Chrome DevTools Protocol mit dem WebSocket von Node.
// Läuft mit Node ab 22.18 ohne Bundler (Node streicht die Typen selbst), wie parcours-sync.ts.
//
// Ablauf:
// 1. Startet `npx vite --port 5199 --strictPort` und Chromium (Port 9359, Profil unter os.tmpdir()); am Ende beide aus.
// 2. Erzeugt EINMAL einen Stand über die App selbst, wie es ein Nutzer täte: englische Oberfläche, neue UIM-Veranstaltung
//    „Harbour Cup“ (ohne Jahr – die App hängt es an), Herkunft „Land“, Beispieldaten über die data-*-Knöpfe des
//    Beispieldaten-Panels (80 Starter, Besetzung, Gewichte, Boote, Co-Piloten, Werte des 1. Laufs), Verzahnung mit zwei
//    Parcours festschreiben, im Betrieb je Parcours den Lauf beginnen und ein paar Starts weiterschalten. Den Stand
//    liest es aus dem localStorage (für den Reiter „Starter“ ein zweites Mal vor den Werten, wie en/starter.png). Math.random ist auf jeder Seite fest gesät: dieselben Beispieldaten bei jedem Lauf.
//    Den Gerätebetrieb (Betrieb → Geräte, Raum öffnen) öffnet das Skript NIE – kein Weg ins Netz.
// 3. Je Sprache: Stand kopieren, Name der Veranstaltung übersetzt (NAMEN), Tafel-Sprache = die Sprache, WKR-Bogen der
//    gezeigten Liste in der Sprache (nicht das Paar „X + English“), Oberfläche `alcatraz:ui-locale` = die Sprache. Dann
//    je Ansicht (ANSICHTEN): Adresse, Fenstergröße, Ausschnitt, Bild. Die WKR-Masken kommen aus der Übung `#/uebung`
//    (ohne Store und ohne Netz; Gerätesprache = Oberfläche) mit ein paar Tipps, damit Werte zu sehen sind.
// 4. Verkleinert jedes Bild mit `magick … -colors 256` (bei mehr als 250 KB 128, dann 64 Farben) und `oxipng -o 4
//    --strip safe` – Regeln in docs/technik.md „Doku und Bilder“ (helles Schema, ohne Fußzeile der App, ohne die
//    Quellenzeile unter dem Parcoursbild, nur Beispieldaten, Herkunft nie „Verein“).
//
// Inhalt und Zuschnitt folgen den gleichnamigen Bildern in docs/bilder/en/. Meldungen der Seite (Fehler in der Konsole,
// Ausnahmen) und waagerechter Überlauf erscheinen am Ende unter „Hinweise“ – das Bild entsteht trotzdem.
import { execFileSync, spawn, type ChildProcess } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SPRACH_CODES } from '../src/i18n/sprachen.ts'

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const VITE_PORT = 5199
const CDP_PORT = 9359
const BASIS = `http://localhost:${VITE_PORT}/`
/** Höchstgröße je Bild (docs/technik.md, src/doku.test.ts). */
const HOECHSTENS_BYTES = 250 * 1024
/** Farbstufen der Verkleinerung: erst 256, nur wenn das Bild dann noch zu groß ist, weniger. */
const FARBEN = [256, 128, 64]
/**
 * Feste Uhr der Aufnahmen: Die Seiten jeder Sprache gehen so, als wäre es UHR_NACH_STAND_MS nach dem Stand – sonst
 * hingen „ca. in 3 min“ der Zuschauerliste (betrieb/prognose.ts, lib/uhr.ts aus Date.now) davon ab, wie lange das
 * Skript bis zu dieser Sprache gebraucht hat. Der Schlüssel steht nur im localStorage der Aufnahme; die App liest ihn nie.
 */
const UHR_KEY = 'alcatraz-bilder:uhr'
const UHR_NACH_STAND_MS = 20000
/** Sprache, in der der Stand entsteht (die Knöpfe werden teils über ihren englischen Text gefunden). */
const STAND_SPRACHE = 'en'

/**
 * Name der Veranstaltung je Sprache: „Harbour Cup“ übersetzt, ohne Jahr. Eine Sprache ohne Eintrag lässt das Skript
 * aus und sagt es – erst den Namen hier eintragen.
 */
const NAMEN: Record<string, string> = {
  en: 'Harbour Cup',
  cs: 'Přístavní pohár',
  sk: 'Prístavný pohár',
  pl: 'Puchar Portu',
  hr: 'Lučki kup',
  hu: 'Kikötő Kupa',
  lt: 'Uosto taurė',
  lv: 'Ostas kauss',
  et: 'Sadama karikas',
  fi: 'Satamapokaali',
  ga: 'Corn an Chuain',
  ar: 'كأس الميناء',
}

/** Gezeigter WKR-Bogen (wie docs/bilder/en/wkr-bogen.png): Tor-Liste „Tore 1/3/5“, Klasse 4, Lauf 1 – im 2. Parcours. */
const BOGEN = { liste: 'gate135', klasse: '4', lauf: '1' }
/** Gezeigter Bogen in der Erfassung (wie docs/bilder/en/erfassung.png): 1. Parcours, Klasse 1, Lauf 1, „Tore 2/4/5“. */
const ERFASSUNG = { klasse: '1', lauf: '1', liste: 'gate245' }
/** Starts, die der Betrieb je Parcours weiterschaltet (wie docs/bilder/en/start-freigabe.png: 5 und 3). */
const STARTS_JE_PARCOURS = [5, 3]

// ---------------------------------------------------------------------------------------------------------------
// Chrome DevTools Protocol

interface Rahmen {
  x: number
  y: number
  width: number
  height: number
  scale?: number
}
type Werte = Record<string, unknown>
interface CdpNachricht {
  id?: number
  method?: string
  params?: Werte
  result?: Werte
  error?: { message: string }
}

class Verbindung {
  private ws: WebSocket
  private n = 0
  private offen = new Map<number, (a: CdpNachricht) => void>()
  private hoerer: ((methode: string, p: Werte) => void)[] = []

  private constructor(ws: WebSocket) {
    this.ws = ws
    ws.addEventListener('message', (e) => {
      const m = JSON.parse(String(e.data)) as CdpNachricht
      if (m.id !== undefined) {
        this.offen.get(m.id)?.(m)
        this.offen.delete(m.id)
      } else if (m.method) for (const h of this.hoerer) h(m.method, m.params ?? {})
    })
  }

  static async oeffne(url: string): Promise<Verbindung> {
    const ws = new WebSocket(url)
    await new Promise<void>((ok, fehler) => {
      ws.addEventListener('open', () => ok())
      ws.addEventListener('error', () => fehler(new Error('CDP: keine Verbindung zu ' + url)))
    })
    return new Verbindung(ws)
  }

  rufe(methode: string, params: Werte = {}): Promise<Werte> {
    return new Promise((ok, fehler) => {
      const id = ++this.n
      this.offen.set(id, (a) => (a.error ? fehler(new Error(`${methode}: ${a.error.message}`)) : ok(a.result ?? {})))
      this.ws.send(JSON.stringify({ id, method: methode, params }))
    })
  }

  hoere(h: (methode: string, p: Werte) => void): void {
    this.hoerer.push(h)
  }

  schliesse(): void {
    this.ws.close()
  }
}

/**
 * Hilfen in der Seite – vor jedes ausgeführte Stück gesetzt (die App kennt sie nicht). `setze` geht über den Setter des
 * Prototyps, damit Vue die Änderung sieht; `klick` wirft, wenn es das Ziel nicht gibt (sonst liefe das Skript still
 * an der falschen Stelle weiter).
 */
const HELFER = `
const warte = (ms) => new Promise((r) => setTimeout(r, ms))
const $ = (sel) => document.querySelector(sel)
const klick = (sel) => { const e = typeof sel === 'string' ? document.querySelector(sel) : sel; if (!e) throw new Error('fehlt: ' + sel); e.click() }
const setze = (sel, v) => {
  const e = document.querySelector(sel)
  if (!e) throw new Error('fehlt: ' + sel)
  const proto = e.tagName === 'SELECT' ? HTMLSelectElement.prototype : e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v)
  e.dispatchEvent(new Event('input', { bubbles: true }))
  e.dispatchEvent(new Event('change', { bubbles: true }))
}
const rahmen = (sel) => { const e = typeof sel === 'string' ? document.querySelector(sel) : sel; if (!e) throw new Error('fehlt: ' + sel); const b = e.getBoundingClientRect(); return { x: b.x + scrollX, y: b.y + scrollY, width: b.width, height: b.height } }
const stand = () => JSON.parse(localStorage.getItem('alcatraz:state:v1') ?? '{}')
`

/**
 * Auf jeder neuen Seite vor der App: `saeen` (Math.random fest gesät, mulberry32) und gleich gesät – dieselbe Übung bei
 * jedem Lauf. Rückfragen (confirm) beantwortet das Skript mit Ja. Vor jedem Knopf der Beispieldaten sät das Skript
 * neu (je Knopf eine eigene Zahl): Wie oft die App sonst Math.random ruft (IDs, Verlauf), hängt vom Takt ab – so ziehen
 * die Knöpfe bei jedem Lauf dieselben Starter und Werte. Eigene Zahlen je Knopf, damit sich die IDs der App
 * (domain/ids.ts, aus Math.random) in der einen Seite des Stands nicht wiederholen.
 */
const VOR_DER_APP = `(() => {
  window.saeen = (n) => {
    let a = n | 0
    Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  }
  window.saeen(0x2f6b1c3d)
  try {
    const ziel = Number(localStorage.getItem('${UHR_KEY}'))
    if (ziel > 0) { const t0 = performance.now(); Date.now = () => Math.round(ziel + performance.now() - t0) }
  } catch {
    // about:blank hat keinen localStorage
  }
  window.confirm = () => true
  window.alert = () => {}
})()`

class Seite {
  private v: Verbindung
  /** Größe des Fensters (Emulation) – ob ein Ausschnitt darüber hinausgeht. */
  private fenster = { breite: 0, hoehe: 0 }
  /** Meldungen der Seite seit dem letzten `meldungen()`. */
  private gesammelt: string[] = []

  constructor(v: Verbindung) {
    this.v = v
    v.hoere((methode, p) => {
      if (methode === 'Runtime.exceptionThrown') {
        const d = p.exceptionDetails as Werte
        this.gesammelt.push('Ausnahme: ' + String((d.exception as Werte | undefined)?.description ?? d.text).split('\n')[0])
      } else if (methode === 'Runtime.consoleAPICalled' && p.type === 'error') {
        const args = (p.args as Werte[]).map((a) => String(a.value ?? a.description ?? '')).join(' ')
        this.gesammelt.push('console.error: ' + args.split('\n')[0])
      } else if (methode === 'Log.entryAdded') {
        const e = p.entry as Werte
        // Das Manifest gibt es erst im Build (Vite liefert unter dev die Startseite dafür) – kein Fehler der Ansicht.
        if (e.level === 'error' && !String(e.text).startsWith('Manifest:')) this.gesammelt.push(`Log: ${String(e.text)} ${String(e.url ?? '')}`.trim())
      } else if (methode === 'Page.javascriptDialogOpening') {
        void this.v.rufe('Page.handleJavaScriptDialog', { accept: true })
      }
    })
  }

  async bereite(): Promise<void> {
    await this.v.rufe('Page.enable')
    await this.v.rufe('Runtime.enable')
    await this.v.rufe('Log.enable')
    await this.v.rufe('Page.addScriptToEvaluateOnNewDocument', { source: VOR_DER_APP })
    // Helles Schema (docs/technik.md), auch wenn das System dunkel ist.
    await this.v.rufe('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] })
  }

  meldungen(): string[] {
    const m = [...new Set(this.gesammelt)]
    this.gesammelt = []
    return m
  }

  async groesse(breite: number, hoehe: number): Promise<void> {
    this.fenster = { breite, hoehe }
    await this.v.rufe('Emulation.setDeviceMetricsOverride', { width: breite, height: hoehe, deviceScaleFactor: 1, mobile: false })
  }

  /** Führt `rumpf` (JavaScript mit `return`, darf `await` nutzen) in der Seite aus und gibt den Wert zurück. */
  async tu<T = unknown>(rumpf: string): Promise<T> {
    const a = await this.v.rufe('Runtime.evaluate', {
      expression: `(async () => {${HELFER}\n${rumpf}\n})()`,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
    })
    const fehler = a.exceptionDetails as Werte | undefined
    if (fehler) throw new Error('In der Seite: ' + String((fehler.exception as Werte | undefined)?.description ?? fehler.text).split('\n')[0])
    return (a.result as Werte).value as T
  }

  /** Wartet, bis der Ausdruck in der Seite wahr ist. */
  async warteBis(ausdruck: string, ms = 20000): Promise<void> {
    const ende = Date.now() + ms
    for (;;) {
      try {
        if (await this.tu<boolean>(`return !!(${ausdruck})`)) return
      } catch {
        // Seite lädt noch – weiter warten
      }
      if (Date.now() > ende) throw new Error('Zeit abgelaufen beim Warten auf: ' + ausdruck)
      await pause(200)
    }
  }

  /**
   * Lädt die Seite neu unter dieser Adresse. Über about:blank, damit auch ein reiner Wechsel des Hashs die App neu
   * startet: Welche Wurzel sie zeigt (App, Anzeigetafel, Zuschauerliste, Gerät), entscheidet sie beim Laden (main.ts).
   */
  async geh(adresse: string): Promise<void> {
    await this.v.rufe('Page.navigate', { url: 'about:blank' })
    await this.v.rufe('Page.navigate', { url: BASIS + adresse })
    await this.warteBis(`document.readyState === 'complete' && document.querySelector('#app')?.children.length > 0`)
  }

  /**
   * Leert localStorage und sessionStorage der App und setzt die Einträge. Auf einer Datei derselben Herkunft, die die
   * App nicht startet (der Client von Vite als Text) – eine laufende App könnte ihren Stand sonst zurückschreiben.
   */
  async speicher(eintraege: Record<string, string>): Promise<void> {
    await this.v.rufe('Page.navigate', { url: BASIS + '@vite/client' })
    await this.warteBis(`document.readyState === 'complete'`)
    // Auch den Verlauf in IndexedDB (lib/verlauf.ts): Mit einem jüngeren Stand dort stellte die App ihn wieder her
    // („Wiederhergestellt nach Unterbrechung …“) statt des gesetzten.
    await this.v.rufe('Storage.clearDataForOrigin', { origin: BASIS.replace(/\/$/, ''), storageTypes: 'local_storage,indexeddb,cache_storage,service_workers' })
    await this.tu(`localStorage.clear(); sessionStorage.clear()
      for (const [k, v] of Object.entries(${JSON.stringify(eintraege)})) localStorage.setItem(k, v)
      return true`)
  }

  async bild(rahmen: Rahmen): Promise<Buffer> {
    const r = { x: Math.round(rahmen.x), y: Math.round(rahmen.y), width: Math.round(rahmen.width), height: Math.round(rahmen.height), scale: rahmen.scale ?? 1 }
    // Über das Fenster hinaus nur, wo nötig: Dafür legt Chromium die Seite in voller Größe an – eine rechts-nach-links
    // gesetzte Seite (ar) mit breitem verborgenem Inhalt rutschte dabei aus dem Ausschnitt (Zuschauerliste).
    const darueber = r.x + r.width > this.fenster.breite || r.y + r.height > this.fenster.hoehe
    const a = await this.v.rufe('Page.captureScreenshot', { format: 'png', captureBeyondViewport: darueber, clip: r })
    return Buffer.from(String(a.data), 'base64')
  }
}

const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

// ---------------------------------------------------------------------------------------------------------------
// Prozesse

const kinder: ChildProcess[] = []
/** Eigene Prozessgruppe (detached): `npx` startet vite als Enkel, Chromium seine Helfer – alle gehen mit. */
function starte(befehl: string, args: string[], env: NodeJS.ProcessEnv = process.env): ChildProcess {
  const k = spawn(befehl, args, { cwd: wurzel, detached: true, stdio: ['ignore', 'pipe', 'pipe'], env })
  kinder.push(k)
  return k
}
function beendeAlle(): void {
  for (const k of kinder) {
    if (k.pid === undefined || k.exitCode !== null) continue
    try {
      process.kill(-k.pid, 'SIGTERM')
    } catch {
      // schon beendet
    }
  }
}

async function warteAufAdresse(url: string, prozess: ChildProcess, name: string, ms = 60000): Promise<void> {
  let ausgabe = ''
  prozess.stdout?.on('data', (d: Buffer) => (ausgabe += d.toString()))
  prozess.stderr?.on('data', (d: Buffer) => (ausgabe += d.toString()))
  const ende = Date.now() + ms
  for (;;) {
    if (prozess.exitCode !== null) throw new Error(`${name} hat sich beendet:\n${ausgabe.slice(-1500)}`)
    try {
      if ((await fetch(url)).ok) return
    } catch {
      // noch nicht bereit
    }
    if (Date.now() > ende) throw new Error(`${name} antwortet nicht unter ${url}:\n${ausgabe.slice(-1500)}`)
    await pause(300)
  }
}

async function oeffneChromium(profil: string): Promise<Seite> {
  const chromium = process.env.CHROMIUM ?? 'chromium'
  const k = starte(chromium, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${profil}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--force-device-scale-factor=1',
    '--hide-scrollbars',
    '--mute-audio',
    '--lang=en-US',
    '--window-size=1200,900',
    'about:blank',
  ], {
    ...process.env,
    // Chromium legt in TMPDIR einen Unix-Socket an (…/org.chromium.Chromium.XXXXXX/SingletonSocket, höchstens 107
    // Zeichen) – bei einem langen TMPDIR bricht er ab („Socket path too long“). Das Profil bleibt trotzdem unter tmpdir().
    ...(tmpdir().length > 60 ? { TMPDIR: '/tmp' } : {}),
  })
  await warteAufAdresse(`http://127.0.0.1:${CDP_PORT}/json/version`, k, chromium)
  const ziele = (await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json()) as { type: string; webSocketDebuggerUrl: string }[]
  const ziel = ziele.find((z) => z.type === 'page')
  if (!ziel) throw new Error('Chromium: keine Seite')
  const s = new Seite(await Verbindung.oeffne(ziel.webSocketDebuggerUrl))
  await s.bereite()
  return s
}

// ---------------------------------------------------------------------------------------------------------------
// Der Stand

type Speicher = Record<string, string>
/**
 * Zwei Stände: `voll` (mit Werten und laufendem Betrieb) und `vorWerten` (alles bis auf Werte und Betrieb) – im Reiter
 * „Starter“ stünde mit Werten der rote Kasten „Ergebnisse sind schon erfasst“, den docs/bilder/en/starter.png nicht zeigt.
 */
interface Staende {
  voll: Speicher
  vorWerten: Speicher
}
const LIES_SPEICHER = `return Object.fromEntries(Object.keys(localStorage).filter((k) => k !== 'alcatraz:ui-locale').map((k) => [k, localStorage.getItem(k)]))`

/** Erzeugt den Stand über die Oberfläche der App (in EINER Seite) und gibt den localStorage zurück. */
async function erzeugeStand(s: Seite): Promise<Staende> {
  await s.groesse(1200, 900)
  // Einmal laden und warten: Beim ersten Aufruf bündelt Vite die Abhängigkeiten und lädt die Seite womöglich neu.
  await s.geh('#/event')
  await pause(2500)
  await s.speicher({ 'alcatraz:ui-locale': STAND_SPRACHE })
  await s.geh('#/event')
  await s.warteBis(`$('[data-regelwerk="uim-2026"]') && $('#ev-name')`)
  await s.tu(`
    setze('#ev-name', 'Harbour Cup'); await warte(200)
    klick('[data-regelwerk="uim-2026"]'); await warte(300)
    // Herkunft „Land“ (EventView ORIGINS verein, bundesland, land, none) – der Stand entsteht englisch.
    const land = [...document.querySelectorAll('.segmented button')].find((b) => b.innerText.trim() === 'Country')
    klick(land); await warte(300)
    $('[data-block=beispieldaten]').open = true; await warte(300)
    setze('#beispiel-gesamt', '80'); await warte(300)
    saeen(1); klick('[data-action=beispielstarter]')
    return true`)
  await s.warteBis(`stand().starters?.length === 80`)

  // Verzahnung: zwei Parcours (Schnellwahl „2 Parcours“), festschreiben.
  await s.tu(`location.hash = '#/interleaving'; return true`)
  await s.warteBis(`$('.preset-row') && $('.lock-bar')`)
  await s.tu(`
    const zwei = document.querySelectorAll('.preset-row .segmented button')[1]
    if (!zwei.classList.contains('active')) { klick(zwei); await warte(500) }
    klick('.lock-bar .btn.primary')
    return true`)
  await s.warteBis(`stand().verzahnungLocked === true && stand().parcoursList?.length === 2`)

  // Besetzung, Gewichte, Boote, Co-Piloten und Werte des 1. Laufs – nach der Verzahnung (die Listen hängen an ihr).
  await s.tu(`location.hash = '#/event'; return true`)
  await s.warteBis(`$('[data-block=beispieldaten]')`)
  await s.tu(`
    $('[data-block=beispieldaten]').open = true; await warte(300)
    for (const [i, a] of ['beispielbesetzung', 'beispielgewichte', 'beispiel-boote', 'beispiel-copiloten'].entries()) {
      saeen(2 + i); klick('[data-action=' + a + ']'); await warte(400)
    }
    await warte(300)
    return true`)
  const vorWerten = await s.tu<Speicher>(LIES_SPEICHER)
  await s.tu(`
    setze('#beispiel-laeufe', '1'); await warte(200)
    saeen(6); klick('[data-action=beispielwerte]')
    return true`)
  await s.warteBis(`Object.keys(stand().eingaben ?? {}).length > 0`)

  // Betrieb: je Parcours Lauf 1 beginnen und ein paar Starts zeigen.
  await s.tu(`location.hash = '#/operation/start'; return true`)
  await s.warteBis(`document.querySelectorAll('.betrieb-karte [data-action=beginnen]').length >= 2`)
  await s.tu(`
    const ids = stand().parcoursList.map((p) => p.id)
    const zahlen = ${JSON.stringify(STARTS_JE_PARCOURS)}
    for (const [i, id] of ids.entries()) {
      const karte = () => $('.betrieb-karte[data-bereich="' + id + '"]')
      klick(karte().querySelector('[data-action=beginnen]')); await warte(400)
      if ($('[data-action=beginnen-ja]')) { klick('[data-action=beginnen-ja]'); await warte(300) }
      for (let n = 0; n < (zahlen[i] ?? 0); n++) {
        klick(karte().querySelector('[data-action=zeigen]')); await warte(350)
        if ($('[data-action=trotzdem-freigeben]')) { klick('[data-action=trotzdem-freigeben]'); await warte(300) }
      }
    }
    await warte(500)
    return true`)
  await s.warteBis(`Object.keys(stand().betrieb?.bereiche ?? {}).length >= 2`)
  const voll = await s.tu<Speicher>(LIES_SPEICHER)
  const uhr = String((await s.tu<number>(`return Date.now()`)) + UHR_NACH_STAND_MS)
  return { voll: { ...voll, [UHR_KEY]: uhr }, vorWerten: { ...vorWerten, [UHR_KEY]: uhr } }
}

/** Der Stand in einer Sprache: Name der Veranstaltung, Tafel-Sprache, Sprache des gezeigten WKR-Bogens, Oberfläche. */
function standIn(basis: Speicher, id: string): Speicher {
  const st = JSON.parse(basis['alcatraz:state:v1']) as {
    eventName: string
    anzeige: { sprache: string }
    parcoursList: { id: string; classIds: string[] }[]
    wkrSprachen: Record<string, Record<string, string>>
  }
  st.eventName = NAMEN[id]
  st.anzeige.sprache = id
  const parcours = st.parcoursList.find((p) => p.classIds.includes(BOGEN.klasse))
  if (!parcours) throw new Error(`Kein Parcours mit Klasse ${BOGEN.klasse}`)
  st.wkrSprachen = { ...st.wkrSprachen, [parcours.id]: { ...(st.wkrSprachen[parcours.id] ?? {}), [BOGEN.liste]: id } }
  return { ...basis, 'alcatraz:state:v1': JSON.stringify(st), 'alcatraz:ui-locale': id }
}

// ---------------------------------------------------------------------------------------------------------------
// Die Ansichten

interface Ansicht {
  name: string
  breite: number
  hoehe: number
  adresse: string
  /** Bereitet die Ansicht vor (Auswahl, Tipps) und gibt den Ausschnitt zurück. */
  nimm: (s: Seite) => Promise<Rahmen>
  /** Stand der Ansicht (Vorgabe `voll`). */
  stand?: keyof Staende
}

/** Bis die Tipps der Übung nichts mehr bewegen: Overlay „Übertragen“ weg, Blitz aus. */
const UEBUNG_RUHIG = `!$('.wkr-uebertragen') && !$('.wkr-blitz')`
/**
 * Der Fuß der WKR-Maske klebt unten am Fenster (sticky). Im Bild steht er wie auf einem hohen Bildschirm unter dem
 * Inhalt; aufgenommen wird ab der Stelle, an die die Übung nach dem Abschicken gerollt hat (Erklärung oben hinaus, UK2).
 */
const UEBUNG_AUSSCHNITT = `
  const st = document.createElement('style'); st.textContent = '.wkr-unten { position: static !important }'; document.head.append(st)
  await warte(300)
  const y = scrollY
  return { x: 0, y, width: innerWidth, height: document.documentElement.scrollHeight - y }`

async function oeffneUebung(s: Seite, maske: 'knoepfe' | 'bild'): Promise<void> {
  await s.warteBis(`$('[data-action=uebung-liste][data-liste=gate135]')`)
  await s.tu(`
    klick('[data-action=uebung-liste][data-liste=gate135]'); await warte(300)
    const m = $('[data-action=uebung-maske][data-maske=${maske}]')
    if (m) { klick(m); await warte(200) }
    klick('[data-action=uebung-start]')
    return true`)
  await s.warteBis(`$('[data-teil=karte] [data-teil=startnr]')`)
}

/** Schickt den ersten Start ab und wartet auf den zweiten (Übungstakt: 2–6 s, geraete/uebung.ts UEBUNG_FOLGE_MS). */
async function zweiterStart(s: Seite): Promise<void> {
  const erster = await s.tu<string>(`return $('[data-teil=karte] [data-teil=startnr]').innerText.trim()`)
  await s.tu(`klick('[data-action=haupt]'); return true`)
  await s.warteBis(`$('[data-teil=karte] [data-teil=startnr]') && $('[data-teil=karte] [data-teil=startnr]').innerText.trim() !== ${JSON.stringify(erster)} && ${UEBUNG_RUHIG}`, 30000)
  await pause(800)
}

const ANSICHTEN: Ansicht[] = [
  {
    name: 'starter',
    breite: 1200,
    hoehe: 900,
    adresse: '#/drivers',
    stand: 'vorWerten',
    nimm: async (s) => {
      await s.warteBis(`document.querySelectorAll('main table tbody tr').length > 20`)
      // Kein Geburtsdatum in Bildern (docs/technik.md): Die Verwaltung der Starter zeigt es als Spalte – im Bild nicht.
      await s.tu(`
        for (const th of document.querySelectorAll('th[data-spalte=geburtsdatum]')) {
          const i = [...th.parentElement.children].indexOf(th)
          th.style.display = 'none'
          for (const tr of th.closest('table').querySelectorAll('tbody tr')) if (tr.children.length > i) tr.children[i].style.display = 'none'
        }
        return true`)
      await pause(500)
      return { x: 0, y: 0, width: 1200, height: 1183 }
    },
  },
  {
    name: 'verzahnung',
    breite: 1200,
    hoehe: 900,
    adresse: '#/interleaving/manoeuvring',
    nimm: async (s) => {
      await s.warteBis(`$('.lock-bar.locked') && document.querySelectorAll('main table tbody tr').length > 15`)
      await pause(500)
      return { x: 0, y: 0, width: 1200, height: 1398 }
    },
  },
  {
    // Erster Bogen der Auswahl, anderthalbfach, oben bis unter das Parcoursbild (ohne Quellenzeile darunter).
    name: 'wkr-bogen',
    breite: 1200,
    hoehe: 900,
    adresse: '#/lists/race-officials',
    nimm: async (s) => {
      await s.warteBis(`$('[data-feld=wkr-liste]')`)
      await s.tu(`
        const par = stand().parcoursList.find((p) => p.classIds.includes(${JSON.stringify(BOGEN.klasse)})).id
        for (const [f, v] of [['wkr-parcours', par], ['wkr-klasse', ${JSON.stringify(BOGEN.klasse)}], ['wkr-lauf', ${JSON.stringify(BOGEN.lauf)}], ['wkr-liste', ${JSON.stringify(BOGEN.liste)}]]) {
          if ($('[data-feld=' + f + ']')) { setze('[data-feld=' + f + ']', v); await warte(300) }
        }
        return true`)
      await s.warteBis(`!$('.bogen-stapel[data-aufbau]') && $('.bogen-stapel .bogen .bogen-bild')`)
      await pause(800)
      return s.tu<Rahmen>(`
        const b = $('.bogen-stapel .bogen'); const r = rahmen(b); const bild = rahmen(b.querySelector('.bogen-bild'))
        return { x: r.x, y: r.y, width: r.width, height: bild.y + bild.height + 8 - r.y, scale: 1.5 }`)
    },
  },
  {
    // Kopf und die Karten der Parcours (ohne die Karte des Parallelslaloms darunter).
    name: 'start-freigabe',
    breite: 1200,
    hoehe: 900,
    adresse: '#/operation/start',
    nimm: async (s) => {
      await s.warteBis(`document.querySelectorAll('.betrieb-karte').length >= 2`)
      await pause(500)
      return s.tu<Rahmen>(`
        const ids = stand().parcoursList.map((p) => p.id)
        const unten = Math.max(...ids.map((id) => { const r = rahmen('.betrieb-karte[data-bereich="' + id + '"]'); return r.y + r.height }))
        return { x: 0, y: 0, width: innerWidth, height: unten + 11 }`)
    },
  },
  {
    name: 'anzeigetafel',
    breite: 1200,
    hoehe: 675,
    adresse: '#/display',
    nimm: async (s) => {
      await s.warteBis(`document.body.innerText.trim().length > 0`)
      await pause(1500)
      return { x: 0, y: 0, width: 1200, height: 675 }
    },
  },
  {
    name: 'zuschauer',
    breite: 390,
    hoehe: 924,
    adresse: '#/spectators',
    nimm: async (s) => {
      await s.warteBis(`document.body.innerText.trim().length > 0`)
      await pause(1200)
      return { x: 0, y: 0, width: 390, height: 924 }
    },
  },
  {
    // Ein Bogen als Eingabetabelle mit Werten, bis unter „Strafen und Disqualifikationen“.
    name: 'erfassung',
    breite: 1200,
    hoehe: 900,
    adresse: '#/entry',
    nimm: async (s) => {
      await s.warteBis(`$('[data-feld=erf-liste]')`)
      await s.tu(`
        const par = stand().parcoursList[0].id
        for (const [f, v] of [['erf-parcours', par], ['erf-klasse', ${JSON.stringify(ERFASSUNG.klasse)}], ['erf-lauf', ${JSON.stringify(ERFASSUNG.lauf)}]]) {
          if ($('[data-feld=' + f + ']') && $('[data-feld=' + f + ']').value !== v) { setze('[data-feld=' + f + ']', v); await warte(300) }
        }
        klick('button[data-liste=${ERFASSUNG.liste}]')
        return true`)
      await s.warteBis(`$('.erf-panel') && $('button[data-liste=${ERFASSUNG.liste}]').getAttribute('aria-pressed') !== 'false'`)
      await pause(800)
      return s.tu<Rahmen>(`const r = rahmen('.erf-panel'); return { x: 0, y: 0, width: innerWidth, height: r.y + r.height + 11 }`)
    },
  },
  {
    // Bojen-Liste „Tore 1/3/5“ mit Knöpfen: Start 1 mit einem Tipp abgeschickt, Start 2 mit drei Tipps.
    name: 'wkr-handy',
    breite: 390,
    hoehe: 844,
    adresse: '#/uebung',
    nimm: async (s) => {
      await oeffneUebung(s, 'knoepfe')
      const tippe = (felder: string[]) => s.tu(`for (const f of ${JSON.stringify(felder)}) { klick('[data-action=boje][data-feld="' + f + '"]'); await warte(250) } return true`)
      await tippe(['t1a|hin seiteA'])
      await zweiterStart(s)
      await tippe(['t1a|hin seiteB', 't3a|hin seiteA', 't5|hin seiteA'])
      await s.warteBis(UEBUNG_RUHIG)
      await pause(600)
      return s.tu<Rahmen>(UEBUNG_AUSSCHNITT)
    },
  },
  {
    // Maske „Bild“ auf dem Pad: Start 1 mit drei Treffern abgeschickt, Start 2 mit zwei.
    name: 'wkr-pad-bild',
    breite: 1180,
    hoehe: 820,
    adresse: '#/uebung',
    nimm: async (s) => {
      await oeffneUebung(s, 'bild')
      await s.warteBis(`$('button.wkr-bild-treffer')`)
      const treffe = (ids: string[]) => s.tu(`for (const id of ${JSON.stringify(ids)}) { klick('button.wkr-bild-treffer[data-bild-id="' + id + '"]'); await warte(250) } return true`)
      await treffe(['Tor1_innen', 'Tor3_aussen', 'Tor5_unten'])
      await zweiterStart(s)
      await treffe(['Tor1_aussen', 'Tor3_innen'])
      await s.warteBis(UEBUNG_RUHIG)
      await pause(600)
      return s.tu<Rahmen>(UEBUNG_AUSSCHNITT)
    },
  },
]

// ---------------------------------------------------------------------------------------------------------------
// Bilder schreiben

/** Verkleinert auf 256 Farben (sonst 128, 64), bis die Datei höchstens 250 KB hat; gibt die Größe in Bytes zurück. */
function verkleinere(roh: string, ziel: string): number {
  mkdirSync(dirname(ziel), { recursive: true })
  for (const farben of FARBEN) {
    execFileSync('magick', [roh, '-strip', '-dither', 'None', '-colors', String(farben), `PNG8:${ziel}`])
    execFileSync('oxipng', ['-q', '-o', '4', '--strip', 'safe', ziel])
    const groesse = statSync(ziel).size
    if (groesse <= HOECHSTENS_BYTES) return groesse
  }
  throw new Error(`${ziel}: auch mit ${FARBEN.at(-1)} Farben größer als ${HOECHSTENS_BYTES / 1024} KB`)
}

async function nimmSprache(s: Seite, staende: Staende, id: string, nur: Set<string> | null, roh: string, hinweise: string[]): Promise<string> {
  const zeile: string[] = []
  let gesetzt: keyof Staende | null = null
  for (const a of ANSICHTEN) {
    if (nur && !nur.has(a.name)) continue
    const stand = a.stand ?? 'voll'
    if (stand !== gesetzt) {
      await s.speicher(standIn(staende[stand], id))
      gesetzt = stand
    }
    await s.groesse(a.breite, a.hoehe)
    await s.geh(a.adresse)
    s.meldungen()
    let rahmen: Rahmen
    try {
      rahmen = await a.nimm(s)
    } catch (e) {
      hinweise.push(`${id}/${a.name}: NICHT aufgenommen – ${(e as Error).message}`)
      continue
    }
    const ueberlauf = await s.tu<number>(`return document.documentElement.scrollWidth - innerWidth`)
    if (ueberlauf > 0) hinweise.push(`${id}/${a.name}: Seite ${ueberlauf} px breiter als das Fenster`)
    for (const m of s.meldungen()) hinweise.push(`${id}/${a.name}: ${m}`)
    const rohDatei = join(roh, `${id}-${a.name}.png`)
    writeFileSync(rohDatei, await s.bild(rahmen))
    const groesse = verkleinere(rohDatei, join(wurzel, 'docs', 'bilder', id, `${a.name}.png`))
    zeile.push(`${a.name} ${Math.round(groesse / 1024)}`)
  }
  return `${id}: ${zeile.join(', ')} (KB)`
}

// ---------------------------------------------------------------------------------------------------------------

function liesArgumente(): { sprachen: string[]; nur: Set<string> | null } {
  const args = process.argv.slice(2)
  let nur: Set<string> | null = null
  const sprachen: string[] = []
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--nur') nur = new Set((args[++i] ?? '').split(',').filter(Boolean))
    else if (a.startsWith('--nur=')) nur = new Set(a.slice(6).split(',').filter(Boolean))
    else sprachen.push(a)
  }
  // Ohne Argument: jede Sprache mit Katalog (src/i18n/<id>.ts) außer Deutsch (DM-Bilder, anderer Stand) und Englisch.
  const mitKatalog = SPRACH_CODES.filter((c) => existsSync(join(wurzel, 'src', 'i18n', `${c}.ts`)))
  const gewaehlt = sprachen.length > 0 ? sprachen : mitKatalog.filter((c) => c !== 'de' && c !== 'en')
  for (const id of gewaehlt) {
    if (!(mitKatalog as readonly string[]).includes(id)) throw new Error(`Unbekannte Sprache oder ohne Katalog: ${id}`)
    if (!NAMEN[id]) throw new Error(`${id}: kein Name der Veranstaltung in NAMEN (scripts/bilder.ts) – für Deutsch gilt ein DM-Stand`)
  }
  if (nur) for (const n of nur) if (!ANSICHTEN.some((a) => a.name === n)) throw new Error(`Unbekanntes Bild: ${n} (${ANSICHTEN.map((a) => a.name).join(', ')})`)
  return { sprachen: gewaehlt, nur }
}

async function main(): Promise<void> {
  const { sprachen, nur } = liesArgumente()
  const tmp = mkdtempSync(join(tmpdir(), 'alcatraz-bilder-'))
  const roh = join(tmp, 'roh')
  mkdirSync(roh)
  const hinweise: string[] = []
  try {
    const vite = starte('npx', ['vite', '--port', String(VITE_PORT), '--strictPort'])
    await warteAufAdresse(BASIS, vite, 'vite')
    const s = await oeffneChromium(join(tmp, 'profil'))
    console.log('Stand erzeugen …')
    const staende = await erzeugeStand(s)
    for (const m of s.meldungen()) hinweise.push(`Stand: ${m}`)
    for (const id of sprachen) {
      console.log(await nimmSprache(s, staende, id, nur, roh, hinweise))
    }
  } finally {
    beendeAlle()
    await pause(500)
    rmSync(tmp, { recursive: true, force: true })
  }
  if (hinweise.length > 0) {
    console.log('\nHinweise:')
    for (const h of hinweise) console.log('  ' + h)
  }
}

process.on('SIGINT', () => {
  beendeAlle()
  process.exit(130)
})
main().then(
  () => process.exit(0),
  (e: unknown) => {
    beendeAlle()
    console.error((e as Error).message)
    process.exit(1)
  },
)
