import type { Locale } from '../i18n'
import { SPRACH_ANNAHMEN } from '../i18n/sprachen'

/** Stand der laufenden Fassung – in der Fußzeile sichtbar, siehe vite.config.ts. */
export const BUILD_TIME = typeof __BUILD_TIME__ === 'string' ? __BUILD_TIME__ : ''
export const BUILD_COMMIT = typeof __BUILD_COMMIT__ === 'string' ? __BUILD_COMMIT__ : ''
export const BUILD_COMMIT_TIME = typeof __BUILD_COMMIT_TIME__ === 'string' ? __BUILD_COMMIT_TIME__ : ''

/**
 * Passt die Programmfassung eines anderen Teils (Commit des Bedienrechners in der Sicht der Liste, `pf`) zu dieser?
 * Ohne Kennung auf einer der beiden Seiten (Entwicklung ohne git, Übung) gilt sie als passend – nur eine sichere
 * Abweichung soll warnen (WKR_ANNAHMEN TX2, 30.11.2026).
 */
export function programmPasst(andere: string | undefined, eigene: string = BUILD_COMMIT): boolean {
  return !andere || !eigene || andere === eigene
}

/**
 * Die Adresse der App auf GitHub Pages (README.md). Lese-Links für Anzeigetafel und Zuschauer (E6) zeigen auf sie,
 * wenn der Bedienrechner die Ein-Datei-Fassung von `file://` öffnet: Eine Datei auf dem Stick erreicht kein Handy.
 * Fest im Code statt als Build-Variable – die Adresse ist öffentlich und dieselbe für beide Builds (16.11.2026); seit
 * 29.11.2026 die eigene Domain alcatraz.boats (GitHub Pages, die alte github.io-Adresse leitet weiter).
 */
export const PAGES_URL = 'https://alcatraz.boats/'

/**
 * Das Repository auf GitHub mit Anleitung (README) und Lizenz. Wunsch des Nutzers vom 24.11.2026: Die App verweist
 * auf die GitHub-Seite, bei englischer Oberfläche gleich auf die englische README. Nur Links – geladen wird erst
 * auf Klick (kein Netz ohne Klick). Fest im Code wie PAGES_URL: öffentlich und für beide Builds gleich.
 */
export const GITHUB_URL = 'https://github.com/Motorbootslalom/alcatraz'

/**
 * Ziel des Anleitungs-Links nach der Sprache der Oberfläche (nicht der Listensprache: Es liest der Bediener). Abgeleitet
 * aus der Kennung statt je Sprache eingetragen (A-8, 28.11.2026): `README.<id>.md` auf master; die README der
 * Startseite (deutsch, SPRACH_ANNAHMEN.readmeStartseite) über `#readme`. App.test.ts prüft, dass es die Datei gibt.
 */
export function anleitungUrl(sprache: Locale): string {
  return sprache === SPRACH_ANNAHMEN.readmeStartseite ? `${GITHUB_URL}#readme` : `${GITHUB_URL}/blob/master/README.${sprache}.md`
}
