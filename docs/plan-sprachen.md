# NACHTRAG 28.11.2026 – gilt vor allem unten Gesagten

**Nutzer (28.11.2026, nach dem Plan):**
- „Bei Irland nimm bitte auch Irisch“ → cs, sk, pl, hr, hu, lt, lv, et, fi **und ga (Irisch, Gaeilge)**; dazu seit
  NACHTRAG 2 (unten) **ar (Arabisch)** – zusammen **elf** neue Sprachen, mit de und en **dreizehn**. Wo der Plan unten
  „neun“ bzw. „elf“ sagt, gilt „elf“ bzw. „dreizehn“.
- „Wir haben hin und wieder die Kombination Deutsch/Englisch. Das soll es mit den anderen Landessprachen auch geben.
  Jeweils immer Landessprache/Englisch. Nicht Landessprache A mit Landessprache B.“ → SP-02 ist damit **entschieden**:
  Paare nur „X + English“ (X zuerst) für jede Landessprache X, dazu wie heute de+en; nie zwei Landessprachen. Gilt
  überall, wo es heute „zweisprachig“ gibt (WKR-Bögen, Legende, Tafel-Wahl falls zweisprachig, Gerät).

**Irisch (ga), geprüft mit Intl in Node:** Eigenname „Gaeilge“, Staat/Flagge IE, IOC IRL, Zahlformen (ganze Zahlen)
`[one, two, few, many, other]` (1 one, 2 two, 3–6 few, 7–10 many, 0 und ab 11 other) – fünf Formen im Katalog;
Datum `iso` (wie Englisch, Irland liest sonst TT/MM/JJJJ), Dezimalzeichen Punkt (wie Englisch). `Intl.DisplayNames`
kennt ga („Éire“, „an Ghearmáin“); über alle zwölf Sprachen keine Kollision der Staatennamen (geprüft).
Folge in der Sprachwahl: Deutsch, English, dann nach Eigennamen: Čeština, Eesti, Gaeilge, Hrvatski, Latviešu,
Lietuvių, Magyar, Polski, Slovenčina, Suomi.

**Arabisch (VAE, Fujairah) – NACHTRAG 2, Nutzer 28.11.2026 nachmittags:** „Warum sollte Arabisch nicht dazu kommen?
Hier findet nächstes Jahr die WM statt. Daher wäre das auch eine wichtige Sprache“ → **ar kommt dazu** (dreizehn
Sprachen, elf neue). SP-13 ist damit entschieden. Gebaut in einer eigenen Scheibe **A9 „Arabisch und Schreibrichtung“**
nach Phase A und vor Phase B:
- SPRACHDATEN ar: Eigenname „العربية“, Flagge AE, Ziffern 0–9 (wie in den VAE üblich und wie Intl unter ar-AE),
  Dezimalpunkt, Datum iso, Zahlformen `[zero, one, two, few, many, other]` (0, 1, 2, 3–10, 11–99, ab 100 other; 103
  wieder few – nach Intl), neues Feld `richtung: 'ltr' | 'rtl'` für alle Sprachen.
- Schreibrichtung: Ist eine rtl-Sprache gewählt, steht die Oberfläche gespiegelt (`dir="rtl"` am Dokument bzw. an
  Tafel, Zuschauerliste, Gerät und am einzelnen Bogen/der Liste nach ihrer Sprache). **Nie gespiegelt** wird, was am
  Parcours hängt: Parcours-Zeichnungen, Seiten der Bojen (links/rechts), Folge der Tor-Spalten auf WKR-Bögen und in der
  Erfassung, Anordnung der Knöpfe/Bojen der WKR-Maske nach Blick, Zeiten, Startnummern, Codes („2x6, 20“), QR-Codes –
  dort dreht sich höchstens die Schrift. Paare „العربية + English“ mit Bidi-Isolierung je Teil.
- Die VAE kommen als Land in die Beispieldaten (SP-14).

**Aushang der Codes in der Landessprache – NACHTRAG 3, Nutzer 28.11.2026 abends:** „Der Code Aushang sollte möglichst
auch in anderen Sprachen verfügbar sein. Also Englisch + Landesprache und nur in Landesprachen.“ → SP-01 ändert sich
für den Aushang der Codes (Reiter Listen → „Aushang der Codes“ und derselbe Aushang in der Druckdatei). Gebaut in
Scheibe B2 (28.11.2026):
- Eine Einstellung der Veranstaltung „Sprache des Code-Aushangs“ (`AppState.codesSprache`: `'regelwerk'` oder eine
  Sprache bzw. ein Paar; Action SET_CODES_SPRACHE in state/reducer/listen.ts, migrate mit Rückfall auf `'regelwerk'`)
  in den Einstellungen unter „Listen“ bei der Sprache der Listen – nur, wo das Regelwerk mehr als eine Sprache anbietet,
  unter der DM also nie. Zur Wahl: „wie das Regelwerk“ (Vorgabe; unter UIM English) und je Landessprache L des
  Regelwerks (auch Deutsch) „L + English“ und „L“ allein (lib/listensprache.ts codesSprachen). Eine gemerkte Sprache,
  die das Regelwerk nicht (mehr) anbietet, gilt nicht (codesSpracheFuer), bleibt aber im Stand.
- CodesAushang (und damit die Druckdatei) nimmt die Konfiguration in dieser Sprache (lib/konfig.ts useCodesKonfig):
  zweisprachig je Code „Landessprache / English“ auf einer Zeile, Sätze untereinander – wie die Legende der
  zweisprachigen Bögen. Arabisch: Blatt rtl, Codes ltr, jede Zeile der Hinweise in der Richtung ihrer Sprache (RTL10,
  config/sprache.ts uebersetztBlock, styles/aushang.css), die Quelle in der Richtung ihres Teils.
- Er passt weiter auf ein A4-Blatt: geprüft in Chromium (PDF wie beim Drucken) mit DM, UIM englisch, cs, cs+en, ar,
  ar+en – je eine Seite. Er zählt keine Seiten (keine Seitenzahl); die Druckdatei misst seine Höhe für die leere
  Rückseite.
- Wertungs-, Starter-, Gewichts-, Team- und Ausgleichslisten und die Laufzettel bleiben unter UIM englisch (Regel 209).
  Auslegung: SPRACH_ANNAHMEN.codesAushangVorgabe (SP-01).

**Hilfe bei der Übersetzung – NACHTRAG 4, Nutzer 29.11.2026:** Der Punkt mit dem Glossar kommt in die READMEs der
Länder; „Hier ist aber auch wichtig, dass die Beschreibung in Landesprache und in Englisch ist. Deutsch sollte in den
anderen Sprachen nicht auftauchen.“ Gebaut 29.11.2026:
- Oben in jeder README.<id>.md (nicht de/en) der Hinweis „maschinell übersetzt, vorläufig“ in der Landessprache UND
  englisch, mit Links auf das Formular für Korrekturen und auf das Glossar der Sprache.
- Das Glossar als Seite für Menschen: `src/i18n/glossar/<id>.md` – Titel und Einleitung in Landessprache und englisch,
  die Begriffe nach Rulebook, Organisation, Bedienung mit englischem Wort, Übersetzung, Kurzform und Bedeutung, unsichere
  Begriffe mit ⚠ (aus `hinweis`), zuletzt was überall gleich bleibt. Die Bedeutung steht nur englisch (`erklaerungEn` in
  begriffe.yaml); `de`, `erklaerung` und `hinweis` erscheinen nie. Texte der Landessprache im Block `seite` von
  glossar/<id>.yaml; Seite und README-Hinweis schreibt `npm run glossar:seiten` (scripts/glossar-seiten.ts,
  src/i18n/glossarSeite.ts), glossar.test.ts prüft den Stand.
- Das Issue-Formular „Translation“ (SP-12) ist nur noch englisch; Einträge in jeder Sprache willkommen.

**Entscheidungen zum Bau (Claude, 28.11.2026, „noch zu bestätigen“, Fragen kommen auf die Fragenseite):** Alle
Vorschläge SP-01, SP-03 bis SP-12, SP-14 bis SP-16 und die Auslegungen A-1 bis A-24 sowie SG1–SG6 werden SO gebaut,
wie unten vorgeschlagen. Im Einzelnen: Landessprache wählbar für WKR-Bögen, WKR-Gerät, Anzeigetafel, Zuschauerliste;
Wertungs-/Starter-/Gewichtslisten, Laufzettel, Druckdatei bleiben unter UIM englisch (SP-01; den Aushang der Codes
macht NACHTRAG 3 wählbar); README je
Sprache mit eigenen Bildern, übrige Doku bleibt de+en (SP-03); Datum nach Tabelle, ga iso (SP-04); Maske: Vorgabe
Sprache der Liste (SP-05); eine Tafel-Sprache, unter UIM alle zwölf (SP-06); Staatennamen auf Tafel/Zuschauer übersetzt
(SP-07); `menue` übersetzt (SP-08); unbekannte Browsersprache → en (SP-09); Geräte bekommen eine kleine Sprachwahl
(SP-10); Kataloge vollständig, jeder neue Text künftig in zwölf Sprachen (SP-11); README-Hinweis „maschinell übersetzt,
vorläufig, Korrekturen willkommen“ + Issue-Vorlage „Übersetzung“ (SP-12); erfundene Namen je Nation + Veranstaltungsname
je Sprache (SP-14); Aufnahme-Skript `scripts/bilder.ts` über CDP ohne neue Abhängigkeit (SP-15); alle Kataloge statisch,
nach B4 messen (SP-16).

**Wo die Auslegungen stehen (Regel „Annahmen nur an einer Stelle“):** A-1…A-24 als datierte Einträge in einem neuen
`SPRACH_ANNAHMEN` in `src/i18n/sprachen.ts` (Muster BETRIEB_ANNAHMEN: Schlüssel, Wert, Kommentar mit Datum und „noch zu
bestätigen“); SG1–SG6 in `wkr/annahmen.ts`. Dazu ein Abschnitt „Sprachen (28.11.2026)“ in docs/entscheidungen.md und
die offenen Punkte unter „Offen“.

**CLAUDE.md-Karten:** Jede Scheibe zieht die CLAUDE.md der Ordner nach, die sie ändert (i18n/, config/, wkr/ …), die
Wurzel-CLAUDE.md (Feste Regeln „Alle sichtbaren Texte über i18n: Schlüssel in de/ UND en/“, „Listensprache folgt dem
Regelwerk“, Tabelle „Wo ändere ich …“) zieht A8 nach – damit spätere Agenten schon mit der neuen Karte arbeiten.

---

# Umsetzungsplan: neun weitere Sprachen (Nationen der UIM-WM Formula Future 2025)

Stand 28.11.2026. Das ist nur ein Plan, im Repo ist nichts geändert.
Grundlage: vier Vermessungen des Repos (Oberfläche, Listen/config, Geräte, Tests/Daten/Doku), eigene Nachprüfung
(i18n/index.ts, config/sprache.ts, wkr/sicht.ts, listensprache.ts, uim-2026.yaml, README, Bilder) und Intl in Node 26.

**Nutzerwunsch (28.11.2026):** „füge diese als Sprache mit hinzu. Inkl. Readme. Bitte übersetze nur das UIM Regelwerk.
Das für die DM ist in den anderen Sprachen aktuell nicht relevant. Zu den Docs dann bitte auch passende Screenshots.“

**Länder laut PDF:** Litauen, Deutschland, Lettland, Tschechien, Ungarn, Slowakei, Polen, Irland, Estland, Kroatien,
Finnland und Gastgeber Fujairah (VAE).
Deutsch und Englisch (Irland) gibt es schon. Arabisch für die VAE ist eine offene Frage (SP-13).
Aus dem PDF kommt nur diese Liste der Nationen. Namen und Ergebnisse daraus kommen nie ins Repo, auch nicht in
Beispieldaten oder Bilder (Datenschutz-Regel der Projektkarte).

| id | Eigenname | Staat (Flagge) | IOC | Zahlformen (ganze Zahlen) | Datum (Vorschlag SP-04) | Dezimal |
|---|---|---|---|---|---|---|
| de | Deutsch | DE | GER | one, other | TT.MM.JJJJ | , |
| en | English | GB | GBR/IRL | one, other | JJJJ-MM-TT | . |
| cs | Čeština | CZ | CZE | one, few, other | TT.MM.JJJJ | , |
| sk | Slovenčina | SK | SVK | one, few, other | TT.MM.JJJJ | , |
| pl | Polski | PL | POL | one, few, many | TT.MM.JJJJ | , |
| hr | Hrvatski | HR | CRO | one, few, other | TT.MM.JJJJ | , |
| hu | Magyar | HU | HUN | one, other | JJJJ-MM-TT | , |
| lt | Lietuvių | LT | LTU | one, few, other | JJJJ-MM-TT | , |
| lv | Latviešu | LV | LAT | zero, one, other | TT.MM.JJJJ | , |
| et | Eesti | EE | EST | one, other | TT.MM.JJJJ | , |
| fi | Suomi | FI | FIN | one, other | TT.MM.JJJJ | , |

Geprüft mit `Intl.PluralRules` (Node 26, ganze Zahlen 0–1000). Bei Brüchen kommen weitere Kategorien vor:
cs, sk und lt kennen dafür `many`, pl kennt `other`.

**Was übersetzt wird:**
- die ganze Oberfläche (alle i18n-Kataloge) in jeder der elf Sprachen;
- die festen Bogen- und Legendentexte;
- die Texte der Positionen (Spaltenköpfe, Hinweise, Bojen-Namen). Sie gelten für jedes Regelwerk, werden aber nur
  unter UIM in den neuen Sprachen gebraucht;
- die Texte des UIM-Regelwerks (Codes, Disq., Kataloge, Hinweise);
- je Sprache eine README mit eigenen Bildern.

**Was deutsch bleibt:** Das DM-Regelwerk hat weiter `sprachen: [de]`. Unter einer tschechischen Oberfläche zeigt die
DM also deutsche Codes und Bögen, so wie heute unter englischer Oberfläche.

---

## 1. Architektur für N Sprachen

### 1.1 Sprachliste und Typen

- **Neu: `src/i18n/sprachen.ts`.** Das Modul ist rein, also ohne Vue und ohne Kataloge. Es enthält
  `SPRACHDATEN: Record<SprachCode, { endonym, staat, dezimal: ',' | '.', datum: 'punkt' | 'iso', plural: PluralKategorie[] }>`
  für alle elf Sprachen und die Liste `SPRACH_CODES`. Darauf greifen domain/, config/ und betrieb/ zu, ohne Vue zu laden.
  Die Daten der neun Sprachen dürfen schon vor ihren Katalogen hier stehen. Die Ländererkennung (1.8) braucht sie früh.
- **Neu: `src/i18n/kern.ts`.** Auch dieses Modul ist rein.
  - `LOCALES` ist die Liste der Sprachen, die einen Katalog haben: `{ id, catalog }`. Der Name kommt aus `SPRACHDATEN`.
  - `Locale` = `(typeof LOCALES)[number]['id']`, eine Teilmenge von `SprachCode`.
  - Dazu gehören `isLocale`, `catalogOf` (mit Rückfall), `tIn`, `tnIn`, die Datumsfunktionen, `dezimalzeichen(locale)`
    und `texteIn`.
  - Warum getrennt: Heute importiert betrieb/sicht.ts `tIn` aus `i18n/index.ts`. Damit lädt es `ref`, `watch` und
    beim Laden `localStorage`. config/sprache.ts soll künftig Texte aus den Katalogen holen (2.3) und darf diese
    Nebenwirkungen nicht mitziehen.
- **`src/i18n/index.ts`** behält nur das Reaktive: `locale`, `setLocale`, `t`, `tn`, `formatDate`, `initialLocale`.
  Alles aus kern.ts reicht es weiter, damit sich für die Komponenten nichts ändert.
- **Folge in der Sprachwahl:** Deutsch, English, danach nach Eigennamen: Čeština, Eesti, Hrvatski, Latviešu,
  Lietuvių, Magyar, Polski, Slovenčina, Suomi.
- **Was vue-tsc erzwingt:** `Record<Locale, …>` an allen Stellen, die je Sprache etwas brauchen: Adressen, Anleitung,
  Flagge und SPRACHDATEN. Wird eine Sprache eingetragen, meldet vue-tsc jede fehlende Stelle.

### 1.2 Zahlformen

- **Schreibweise im Katalog:** wie heute die Formen getrennt durch ` | `, aber je Sprache in einer festen Folge:
  `SPRACHDATEN[id].plural`.

  | Sprachen | Folge der Formen |
  |---|---|
  | de, en, hu, et, fi | `[one, other]` |
  | cs, sk, hr, lt | `[one, few, other]` |
  | pl | `[one, few, many]` |
  | lv | `[zero, one, other]` |

  Beispiel cs: `'{n} startující | {n} startující | {n} startujících'`.
  Beispiel lv: `'{n} startētāju | {n} startētājs | {n} startētāji'`. Die `zero`-Form gilt für 0 und für 10–20.
  Im Ungarischen sind beide Formen meist gleich, weil das Nomen nach einer Zahl in der Einzahl steht. Der Katalog
  schreibt dann zweimal dasselbe.
- **Auswahl:**
  - `kategorie = new Intl.PluralRules(id).select(n)`; die Regel wird je Sprache zwischengespeichert.
  - `index = folge.indexOf(kategorie)`. Findet sich die Kategorie nicht (Bruchzahl), gilt die letzte Form.
  - Für de und en ändert sich nichts: one → Form 1, sonst Form 2.
  - Fehlt `Intl.PluralRules` (sehr alte Browser), gilt n === 1 → erste Form, sonst die letzte.
- **Reine Hilfe:** `waehleForm(folge, intlId, n)`, damit Phase A sie mit den Folgen von cs, pl und lv testen kann,
  bevor es deren Kataloge gibt.
- **Prüfung im Test (i18n.test.ts):**
  - Für jeden Katalog und jeden Schlüssel, der im deutschen Katalog ` | ` enthält, ist die Zahl der Formen gleich
    `plural.length`. Ohne Zahlform ist es genau eine Form.
  - Für jede Sprache liefert `Intl.PluralRules.select(n)` für n = 0…1000 nur Kategorien aus ihrer Folge.
    Das sichert die Tabelle gegen eine neue ICU-Fassung.
  - Beispielfälle: cs 1/2/5, pl 1/2/5/12/22/25, lv 0/1/11/21, lt 1/2/10/21, hr 1/2/5/11/21.
- **Betroffen:** alle 94 Schlüssel mit Zahlform. Sie gehen über `tnIn`, auch auf Listen (`texteIn().tn`) und auf dem
  WKR-Gerät (`wn`). Sonst nichts.

### 1.3 Datum, Uhrzeit, Dezimalzeichen

- **Datum:** `SPRACHDATEN[id].datum`. `punkt` heißt `TT.MM.JJJJ`, `iso` heißt `JJJJ-MM-TT`. Es gibt nie mm/dd.
  Vorschlag (SP-04): punkt für de, cs, sk, pl, hr, lv, et, fi; iso für en, hu, lt. Litauen schreibt ohnehin ISO, Ungarn
  schreibt das Jahr zuerst. Geschrieben wird ohne Leerzeichen und ohne Schlusspunkt, gelesen wird beides.
- **`formatDateTimeIn`:**
  - de bleibt `TT.MM.JJJJ, HH:MM`;
  - die übrigen punkt-Sprachen schreiben `TT.MM.JJJJ HH:MM`, ohne das deutsche Komma;
  - iso bleibt `JJJJ-MM-TT HH:MM`.
- **Kurzform im Betrieb:** `uhrzeitText` (components/betrieb/texte.ts) folgt derselben Tabelle: punkt `TT.MM.`, sonst ISO.
- **Geburtsdatum auf Listen** (`geburtsdatumAufListe`): Die Regel wird ausdrücklich `sprache === 'de' ? … : TT/MM/JJJJ`
  (Regel 960 Pkt. 3.7). UIM-Listen bleiben englisch, darum ändert sich in der Sache nichts.
- **Eingabe:**
  - DatumFeld zeigt das Muster aus `date.pattern` des Katalogs, je Sprache eigens geschrieben, z. B. cs `DD.MM.RRRR`,
    fi `PP.KK.VVVV`.
  - `liesDatum` (lib/datum.ts) liest weiter ISO und Tag zuerst mit `.` oder `/`.
  - Neu liest es auch einen Punkt am Ende (`01.12.2019.`, hr/lv), Leerzeichen nach den Punkten (`1. 12. 2019`, cs/sk)
    und das Jahr zuerst mit Punkten (`2019. 12. 01.`, hu). Steht das Jahr vorn, ist das nie mehrdeutig. Ein
    Schrägstrich heißt weiter immer: Tag zuerst.
  - Das ist unabhängig von der Sprache. Kopfkommentar und datum.test.ts werden nachgezogen.
- **Dezimalzeichen:** `dezimalzeichen(locale)` aus SPRACHDATEN; alle neun neuen Sprachen schreiben ein Komma.
  - Damit wird jede Stelle ersetzt, die heute binär entscheidet (`=== 'de'` oder `=== 'en'`): lib/ergebnisText.ts
    (dezimal, dezimalZeichen, zeitRoh), domain/gewicht.ts `gewichtText(kg, Locale)`, components/wkr/texte.ts,
    WkrZiffern.vue, WkrZeiten.vue und WkrStarterKarte.vue.
  - UIM-Listen bleiben englisch und schreiben deshalb weiter einen Punkt.
- **Wächter-Test (neu):** Er durchsucht `src/**/*.{ts,vue}` nach `=== 'de'`, `=== 'en'`, `!== 'de'`, `!== 'en'` und
  `'de' | 'en'` und lässt nur Stellen einer kurzen, begründeten Ausnahmeliste zu, z. B. DM = de oder die
  Geburtsdatum-Regel. So bleibt keine versteckte Zweisprachigkeit stehen. Heute sind es rund 20 solcher Stellen.

### 1.4 Rückfall fehlender Texte

- **Kette in `tIn`:** Sprache → en → de → Schlüssel. Bei UIM ist Englisch die Sprache des Regelwerks. Ein Loch auf
  einer tschechischen Tafel zeigt so Englisch, nicht Deutsch.
- **`catalogOf(id)`** wirft nicht mehr bei einer unbekannten id. Es gibt dann den englischen Katalog zurück.
  - Das ist für Geräte wichtig. Ein Gerät mit älterem Programm kann eine Tafel-Sprache bekommen, die es nicht kennt.
    Heute bleiben Tafel und Zuschauerliste dann leer, weil `LOCALES.find(...)!` wirft.
  - Dazu prüft `geraete/geraet.ts` die `sicht.sprache` mit `isLocale` und fällt sonst auf `en` zurück.
- **Kataloge vollständig:** Jeder Katalog ist vollständig und wird von vue-tsc geprüft, wie heute en.ts. Der Rückfall
  ist nur ein Netz für Fassungen, die zwischen Host und Gerät auseinanderlaufen.
  Teilkataloge wären die Alternative (SP-11).
- **Browsersprache:** Ist die Browsersprache unbekannt, gilt künftig `en` statt `de` (SP-09), z. B. bei fr oder it.
  Eine gespeicherte Wahl geht wie heute vor.

### 1.5 Sprachwahl in der Oberfläche

- **Kopf (LocaleSelect.vue):** Die Auswahlliste bleibt und wächst mit LOCALES. Sie zeigt Eigennamen, nie übersetzte
  Namen. `.lang-list` in app.css bekommt `max-height` und `overflow-y: auto`, damit elf Einträge auch am Handy passen.
- **Flaggen (LocaleFlag.vue):** Statt zweier gezeichneter SVGs kommt das Bild aus `flaggen/bilder.ts` (`flaggenSvg`)
  über `SPRACHDATEN[id].staat`. country-flag-icons ist schon gebündelt und hat alle neun Flaggen. Die beiden
  gezeichneten bleiben als Rückfall.
- **Sprachnamen aus SPRACHDATEN:** Diese Schlüssel je Sprache entfallen: `listopt.language.de|en|de+en`
  (SettingsView 463/1070) und `wkr.geraet.sprache.de|en` (WkrMehr 312). Paare heißen „Čeština + English“.
- **Sätze, die genau zwei Sprachen aufzählen,** werden in de und en neu gefasst, z. B. „in den Sprachen des Regelwerks“:
  - `listopt.language.sheets` („deutsch, englisch, zweisprachig“);
  - `listopt.language.sheetsFixed` („keine englischen Texte“);
  - `wkr.languageNote` („DE, EN, DE+EN“);
  - `assist.positionNameEn*`: bleibt „Englischer Name“, siehe A-18.
- **Geräte-Rahmen** (`#/sehen`, `#/koppeln`, `#/geraet`, `#/uebung`): Vorschlag ist eine kleine Sprachwahl
  (LocaleSelect) in der Leiste (SP-10). Ohne sie folgt das Gerät der Browsersprache. Mit elf Sprachen passt das meist
  von selbst.
- **WKR-Gerät:** Unter „Mehr → Sprache“ steht ein Raster mit allen LOCALES statt zweier Knöpfe (siehe 3).

### 1.6 Adressen

- **Lesen und Schreiben:** `lib/adressen.ts` ADRESSEN liest heute jede Sprache und schreibt in der Oberflächensprache.
- **Neue Sprachen:** Sie schreiben die englischen Wörter. Die Tabelle wird aus `ADRESSEN.en` abgeleitet, z. B. über
  `adressTabelle(id)`. Das gilt auch für das Vollbild: `#/display`, `#/spectators`.
- **Gründe:**
  - Links reisen zwischen den Nationen.
  - Die Wörter bleiben ASCII.
  - Es entstehen keine Mehrdeutigkeiten. Ein tschechisches Wort `listy` könnte mit anderen kollidieren.
  - Lese- und Koppel-Links sind ohnehin sprachneutral (`sehen`, `koppeln`, `geraet`, `uebung`).
- **router.ts:** `TABELLEN: Record<Locale, AdressTabelle>` bleibt. Die Einträge sind dann abgeleitet.
- **adressen.test.ts:** Die Schleifen über `['de','en']` (Z. 120, 223, 255, 268) laufen künftig über LOCALES.

### 1.7 README-Ziel der Anleitung

- `lib/build.ts` `anleitungUrl(id)`: de `#readme`, sonst `${GITHUB_URL}/blob/master/README.<id>.md`. en behält
  `README.en.md`. Der Wert wird abgeleitet statt von Hand je Sprache eingetragen.
- **App.test.ts** (Z. 146–161) prüft über alle LOCALES, dass die Datei existiert. Der Doku-Test (A8) prüft das per `fs`.
  Eine Sprache lässt sich also nur mit ihrer README eintragen.

### 1.8 Länder und Intl

- **Staatennamen erkennen:** `domain/flaggen.ts` staatMap und `domain/kuerzel.ts` defaultMap erkennen Namen über
  `Intl.DisplayNames` in allen elf `SPRACH_CODES`, nicht nur in LOCALES. „Česko“, „Polska“, „Magyarország“ und „Suomi“
  bekommen so schon in Phase A eine Flagge und ein Kürzel. Geprüft: Über alle elf Sprachen gibt es keine Kollision.
  Folge der Erkennung: de, en vor den neuen.
- **`flaggenName`:** Die eigenen Einträge (GB-ENG/SCT/WLS/NIR, EU) fallen außerhalb von de/en auf den englischen Namen
  zurück statt auf den Code.
- **Herkunft auf Tafel und Zuschauerliste** (lib/origin.ts:102): heute nur bei `en` übersetzt. Vorschlag (SP-07):
  `sprache !== 'de'` → `flaggenName(erkannt, sprache)`, z. B. auf einer tschechischen Tafel „Německo“. Wertungslisten
  bleiben englisch mit IOC-Kürzel (Regel 209).
- **Sortierung:** Im Reducer bleibt sie fest `Intl.Collator('de')` (reihenfolge.ts, startnumbers, pokal, gewicht,
  starterlisten), damit jedes Fenster gleich sortiert. Nur Sortierungen der Oberfläche folgen der Sprache, z. B.
  ZuschauerListe mit `sicht.sprache`.
- **Dateinamen:** `persistenz/backup.ts` slug ersetzt zusätzlich `ł→l` und `đ→d`. Heute werden beide zu „-“.

### 1.9 Laden der Kataloge

- Vorschlag (SP-16): Alle Kataloge werden sofort und statisch geladen. `t()` bleibt synchron, Ein-Datei-Fassung und
  Offline-Betrieb bleiben einfach.
- Nach Phase B wird gemessen (Bündel, Start am Handy). Erst wenn es stört, kommen die Mittel aus Risiko 7.1 dran.
  de bleibt in jedem Fall sofort geladen (Quelle der Schlüssel), en ebenso (UIM-Listen, Rückfall).

---

## 2. Regelwerkstexte und Listen für N Sprachen

### 2.1 Typ der Listensprache

- **`Sprache` (types/bogen.ts):** `Locale | \`${Exclude<Locale, 'en'>}+en\``. Zweisprachig gibt es nur „X + English“,
  mit X zuerst, wie heute „de+en“ (SP-02). Es gibt keine Paare ohne Englisch.
- **Neue Hilfe:** `teileSprache(s) → [erste, zweite?]`.
- **`SPRACHEN` und `isSprache` (config/sprache.ts)** werden aus SPRACHDATEN erzeugt: elf Einzelsprachen und zehn Paare.
  Kurzformen für die Zelle: `CS`, `CS+EN` …
- **Regelwerk-YAML `sprachen`:** nennt die Sprachen, für die das Regelwerk Texte hat. Ein Paar geht, wenn beide Teile
  angeboten werden.
  - UIM: `[de, en, cs, sk, pl, hr, hu, lt, lv, et, fi]`, `listenSprache: en` bleibt.
  - DM: ohne `sprachen`, also `[de]`.
- **`bietetEnglisch(regelwerk)`** wird ersetzt durch `angeboteneSprachen(regelwerk): Sprache[]` und
  `waehlbar = Länge > 1` (lib/listensprache.ts).
  - Nutzer: SettingsView 269, WkrEinteilung 71, migrate 397, wkr/sicht 428.
  - `wkrSpracheFuer` prüft, ob die gespeicherte Sprache angeboten wird; sonst gilt die Vorgabe.

### 2.2 Ablage der Übersetzungen

Vorschlag: je Sprache **eine Datei `config/i18n/<id>.yaml`**, gebaut wie en.yaml und um einen Teil für die Regelwerke
erweitert. Warum eine Datei je Sprache: So arbeiten die Übersetzungen parallel, ohne sich in derselben Datei zu
begegnen. Das DM-YAML bleibt unberührt. Und jede Sprache lässt sich für sich prüfen.

```yaml
uebersetzungen:
  cs:
    texte:          { "Tor 1": "Brána 1", … }    # Titel/Spalten der Positionen, nach deutschem Wortlaut (wie en)
    hinweise:       { blickrichtung: …, knoten: …, parcours: … }
    bezeichnungen:  { <schema>: { seiteAlang: …, … } }
    menue:          { "Zeitnahme": …, … }        # nur wenn SP-08 = ja
regelwerke:
  uim-2026:                                       # nach Code/Buchstabe/ID geschlüsselt, NICHT nach deutschem Wortlaut
    quelle: …
    einheit: …
    fehlerHinweis: …
    disqualifikationen: { A: …, B: …, … }
    kataloge: { tor5: { titel: …, fehler: { "1": …, … } }, … }
    direktpunkte: { … }
    legendeHinweise: [ … ]
    laufzettel: { … }                             # nur wenn der Laufzettel wählbar wird (SP-01)
```

- **Englisch bleibt, wo es ist:** inline in uim-2026.yaml (`en`, `titelEn`, `fehlerHinweisEn` …) und wörtlich nach
  dem Rulebook, mit Beleg. Die Positionen bleiben in en.yaml. Englisch wird damit nicht umgebaut.
  Der Kurzform-Snapshot bleibt dadurch unverändert.
- **Regelwerkstexte nach Code schlüsseln:** Ändert jemand den deutschen Text eines Codes, reißt die Übersetzung nicht
  ab. Die Positionen bleiben beim deutschen Wortlaut wie en.yaml, damit es keinen zweiten Mechanismus gibt. Die
  Prüfung meldet jeden Bruch (2.5).
- **Einlesen:** `aufbauten.yaml` `sprachen` listet alle zehn Fremdsprachen. merge-positionen.ts kann N Dateien schon.
  `schema.ts` bekommt `RawRegelwerkTexte` und `uebersetzungen[s].menue`. Neu in `validate.ts` ConfigInput: Die Datei
  hält eine eigene Kopie der Typen; ohne diesen Eintrag liefen die neuen Felder ungeprüft durch.
- **Kopfkommentar von en.yaml:** Die veralteten Teile werden nachgezogen, nämlich `config:sync`, `public/config` und
  „Menüs bleiben deutsch“.
- **Umfang je Sprache:**
  - UIM-Texte: 35, rund 1.780 Zeichen;
  - Positionen: 80, rund 1.085 Zeichen;
  - optional `menue`: 23, rund 640 Zeichen.

### 2.3 Feste Bogen- und Legendentexte

- **Über die i18n-Kataloge:** Die festen Texte aus `bogenTexte()` (config/sprache.ts, 23 Paare plus Rückseite) und die
  vier Legenden-Überschriften aus build.ts werden **i18n-Schlüssel** in einer neuen Bereichsdatei `de/bogen.ts`
  bzw. `<id>/bogen.ts` mit dem Präfix `bogen.*`.
  - Damit sind sie in jedem vollständigen Katalog von selbst da und von vue-tsc geprüft.
  - Zahlformen und Platzhalter gehen wie überall, z. B. `bogen.lauf: '{n}. Lauf' / 'Attempt {n}'`,
    `bogen.seite: 'Seite {n} / {von}'`.
  - Die Anzeigetafel braucht dieselben Texte (Klasse, Lauf, Runde, Parcoursname) und bekommt sie in jeder Sprache.
  - Die doppelten Rundennamen (`parallel.round.*` und `bogenTexte().runde`) werden eins. Der Gleichlauf-Test in
    parallelRunden.test.ts wird dann zur Prüfung, dass beide denselben Schlüssel lesen.
  - Die Belege (Regel 960 Pkt. …) wandern als Kommentar nach `en/bogen.ts`.
- **Zusammensetzen:** `bogenTexte(sprache)` setzt je Teil des Paars `tIn(teil, key)` zusammen. `uebersetzt(sprache,
  texte: { de: string } & Partial<Record<Locale, string>>)`: Erster Teil, Trenner wie heute (` / ` bzw. ` · `, wenn der
  Text selbst ` / ` enthält), zweiter Teil. Fehlt ein Teil, gilt: Sprache → en → de. `uebersetztBlock` geht ebenso.
- **`parcoursName`:** „Parcours n“ ↔ „Course n“ wird ein Schlüssel `bogen.parcours` mit `{n}`.
- **Import:** config/sprache.ts importiert dafür `i18n/kern.ts`, das rein ist (1.1). `lib/parcoursNachweis.ts` nimmt
  dieselbe Paar-Logik.

### 2.4 Aufbau der Konfiguration (build.ts, konfig.ts)

- **`Uebersetzer`:** statt `(de, en?)` nimmt er eine Texttabelle `{ de, en?, … }`. build.ts füllt sie je Eintrag aus
  dem Inline-`en` und aus `uebersetzungen[s]`/`regelwerke[id]`. Betroffen sind katalogRows, katalogTitel, toColumn,
  resolveDisq, allDisqs, schritt, buildLegende und title.
- **Welche Sprache gilt (build.ts:367):** Statt „Regelwerk hat en“ gilt: Jeder Teil der gewünschten Sprache wird
  angeboten, sonst gilt die Regelwerkssprache. Das betrifft auch die Erfassung (lib/konfig.ts useKonfig). Heute fällt
  sie auf `de` zurück; künftig nimmt sie die Regelwerkssprache, unter UIM also `en` statt Deutsch (A-17).
- **Legende:** Die Spalten `noteDe`/`noteEn` (build.ts 403–457) werden „erster/zweiter Teil des Paars“. `quelle` wird
  ohne `sprache === 'de' ? 'de' : 'en'` gebildet.
- **`RegelwerkInfo.listenSprache`:** Typ `Locale`, gefiltert gegen SPRACH_CODES statt de/en.
- **`MAX_GEMERKT`** (config/konfig.ts:321) steigt von 12 auf 32. Bögen in mehreren Sprachen, Tafel, Erfassung und
  WKR-Sicht bauen sonst ständig neu. Mit Weg B (3) entfällt auf dem Host die zweite Fassung je Liste.
- **Kommentare:** lib/konfig.ts:46 („mehr als drei entstehen nicht“) und konfig.ts:107 werden nachgezogen.

### 2.5 Prüfung (validate.ts)

- **`BAD_SPRACHE`:** erlaubt sind `SPRACH_CODES` statt nur de/en. Die Meldung nennt die Liste.
- **`MISSING_EN` wird `MISSING_TEXT { sprache }`:** Die Prüfung läuft für jede Sprache aus `sprachen` außer de. Geprüft
  werden Disq., Kataloge, Direktpunkte, fehlerHinweis, legendeHinweise, Titel, Hinweise, Spalten und
  Bezeichnungs-Schemata.
  - Für en wird aus den Inline-Feldern und en.yaml geprüft, für die übrigen Sprachen aus `config/i18n/<id>.yaml`.
  - Überzählige Codes in der Ablage sind ebenfalls ein Fehler (`UNKNOWN_TEXT`), etwa ein Tippfehler im Code.
- **`EN_TITEL_FEHLT`:** bleibt ein Hinweis für eigene Aufbauten und gilt nur für en (A-18). Die i18n-Texte
  `own.issue.*` werden nachgezogen.
- **Tests:** validate.test.ts prüft MISSING_TEXT mit einer gebauten Eingabe. regelwerke.test.ts:221 wird erweitert:
  UIM hat elf Sprachen, DM `['de']`. lib/bogen.test.ts:291 prüft BAD_SPRACHE.

### 2.6 Welche Liste in welcher Sprache

| Liste | heute unter UIM | Vorschlag (SP-01) |
|---|---|---|
| Wertungslisten (Lauf, Gesamt, Parallel Results), Einzel-, Mannschaftswertung | en fest | **bleibt en**: Regel 209 schreibt Englisch bzw. IOC-Kürzel vor; Aushang = Ausschreibung |
| Starter-, Gewichts-, Team-, Ausgleichslisten, A4-Aushang der Codes, Druckdatei | en fest | **bleibt en** (`listenSprache`) |
| Laufzettel | en fest | **bleibt en**; Alternative: wählbar wie die Bögen |
| WKR-Bögen (je Parcours/Racecourse × Liste) | de / en / de+en | **jede Sprache des Regelwerks + „X + English“** (bis 21 Wahlen je Zelle) |
| WKR-Gerät (Maske) | Liste + `andere` (de↔en) | **jede Sprache des Regelwerks**, gerätelokal (3) |
| Anzeigetafel, Zuschauerliste | regelwerk / de / en | **regelwerk + alle elf**; unter DM wie heute regelwerk/de/en (SP-06) |
| Erfassung am Bildschirm | Oberfläche, wenn angeboten, sonst de | Oberfläche, wenn angeboten, sonst Regelwerkssprache |
| Listentitel in der Freigabe-Sicht | Tafel-Sprache | unverändert, folgt der Tafel-Sprache |

- **Bedienung:**
  - WkrEinteilung.vue: In jeder Zelle steht eine Auswahl aus den angebotenen Sprachen und Paaren. Die Knopfreihe
    „Alle auf …“ wird zu einer Auswahl mit Knopf.
  - SettingsView: `ANZEIGE_SPRACHEN` = `['regelwerk', ...angebotene ∪ {de, en}]`.
  - `AnzeigeSprache` = `'regelwerk' | Locale` (types/betrieb.ts:120, state/reducer/betrieb.ts:87, betrieb/annahmen.ts:651).
- **Rückfall der Tafel:** `betrieb/sicht.ts anzeigeSprache` fällt auf die Regelwerkssprache zurück, wenn eine gemerkte
  Tafel-Sprache nicht mehr angeboten wird, etwa nach einem Wechsel UIM → DM mit `cs`.
- **Fassung:** Neue Werte auf der Leitung bedeuten SICHT_FASSUNG `sv` (siehe 3.3).

---

## 3. Geräte: WKR-Maske in jeder Sprache, ohne die Sicht aufzublähen

### 3.1 Heute

- **Die Sicht:** `sichtListe` baut die Masken in der Sprache der Liste. Nur unter UIM hängt sie **genau eine** zweite
  Sprache als `andere` an, also nur Texte, je nach Liste de oder en. Das ist bis zu 43 % der Sicht (gate135 mit
  allen Klassen: 24,6k von 57,8k JSON).
- **Gemessen, versiegelt:**

  | Liste | ohne `andere` | mit `andere` | elf Sprachen auf der Leitung |
  |---|---|---|---|
  | gate135 | 2.237 | 2.765 | ≈ 9.300 |
  | steg | 1.738 | 1.958 | ≈ 6.400 |

  Die Grenze für eine Nachricht im Text (INLINE_GRENZE) liegt bei 4.096 Zeichen. Inline passen also höchstens die
  Listensprache und etwa zwei weitere. Alle Sprachen mitzuschicken scheidet aus: Die Sicht ginge dann als Anhang, mit
  rund 300 kB je Liste im localStorage des Geräts.

### 3.2 Vorschlag: Weg B, die Übersetzung entsteht auf dem Gerät

- **Was die Sicht trägt:** zusätzlich `rw` (Regelwerk-ID), `bs` (Beschriftungsschema), `ab` (Aufbau-ID je Klasse bzw.
  Liste, wie `maskenJeKlasse(…, aufbauId)` sie braucht) und `eigen: true`, wenn die Position aus einem eigenen Aufbau
  stammt. **`andere` entfällt.**
- **Neue reine Funktion `wkr/sprache.ts sichtInSprache(sicht, sprache)`:**
  - Ist die Wahl die Sprache der Liste oder wird sie vom Regelwerk nicht angeboten, kommt die Sicht unverändert
    zurück (gleiche Referenz).
  - Sonst holt sie `configFor({ regelwerk: rw, sprache, beschriftung: bs })` und rechnet `maskenTexte(maskenJeKlasse(…))`.
    Das ist genau der Weg, auf dem der Host heute `andere` baut, darum ist das Risiko klein.
  - Danach ersetzt sie in einer Kopie der Sicht **nur Texte**. Zugeordnet wird nach `kennung` bzw. `code`. Was nicht
    trifft, behält den Text der Liste.
  - Struktur, Codes, Punkte, `max`, `danach` und Buchstaben kommen immer vom Host. Eine abweichende Programmfassung
    auf dem Gerät kann so nichts kaputt machen, schlimmstenfalls bleibt ein Text in der Listensprache.
  - Titel der Liste, Bereich (Parcours, Racecourse, Am Tisch), Punkt- und Starttitel („Attempt 1“, „Preliminary heat“)
    baut sie ebenfalls neu, aus `bogen.*` und den IDs.
- **Eigene Aufbauten (`eigen`):** Nur Katalog- und Disq.-Texte werden übersetzt, denn sie hängen am Regelwerk. Spalten-
  und Bojenköpfe bleiben in der Sprache der Liste, denn das Gerät kennt den eigenen Aufbau nicht.
  Weg A (der Host schickt höchstens zwei gewünschte Sprachen) bleibt die Reserve, falls eigene Aufbauten unter UIM
  wirklich vorkommen.
- **Was entfällt:** Der Parameter `'liste' | 'andere'` entfällt überall: maske.ts maskeFuer/probeMaske, bild.ts
  bildTreffer/probeBild, tabelle.ts tabellenSpalten, WkrMaske, WkrPruefliste und WkrGeraet `spracheWahlVon`.
  Die Verbraucher bekommen die übersetzte Sicht.
- **WkrGeraet:**
  - Die Sprache ist `ansicht.sprache ?? hauptSprache(sicht.sprache)`; aus „X+en“ wird X, wie heute aus de+en Deutsch (G9).
  - `sichtVon(liste)` läuft durch `sichtInSprache(…, sprache)`. Das Ergebnis wird je Sicht und Sprache zwischengespeichert.
  - Die Vorgabe bleibt die Sprache der Liste (L5, SP-05).
- **WkrMehr:** Ein Raster mit allen LOCALES unter Eigennamen. Sprachen, die das Regelwerk nicht übersetzt (unter DM
  alle außer de), zeigen den Hinweis „Codes in der Sprache der Liste“. `nurBedien` wird dafür neu gefasst.
- **geraete/ablage.ts:** `GeraetAnsicht.sprache` wird `Locale` und mit `isLocale` geprüft. Heute fällt eine gemerkte
  Wahl wie `cs` beim nächsten Laden weg.
- **Übung (wkr/uebung.ts, geraete/uebung.ts, WkrUebung.vue):**
  - Sie baut ohnehin lokal; künftig gleich in der gewählten Sprache, ohne `andere`.
  - Ein Wechsel unter „Mehr“ baut die Übungssicht neu. Heute wirkt er erst beim nächsten Öffnen.
  - Die Vorgabe des Regelwerks folgt der Gerätesprache: de → DM, sonst UIM (A-21).
- **Kosten:** 0 Byte auf der Leitung. Die Sicht wird unter UIM um bis zu 43 % kleiner. Jede Sprache steht sofort und
  auch ohne Netz bereit, Übung und echte Liste gehen denselben Weg.
- **Auslegungen in `wkr/annahmen.ts`:** neue, datierte Einträge **SG1–SG6** (Sprache am Gerät, „noch zu bestätigen“):
  - SG1 Maske in jeder Sprache des Regelwerks, gerätelokal;
  - SG2 Vorgabe = Sprache der Liste, „X+en“ → X;
  - SG3 eigene Aufbauten nur Codes/Disq.;
  - SG4 Titel und Punkte in der Maskensprache;
  - SG5 Übung in der Gerätesprache;
  - SG6 Hinweis bei unübersetzter Wahl.

  Abgelöst werden G9, H5 und L5, jeweils mit Verweis.

### 3.3 Fassungen

| Wann | LISTEN_SICHT_FASSUNG (`lv`) | SICHT_FASSUNG (`sv`) | Warum |
|---|---|---|---|
| A7 (Weg B) | 14 → 15 | 9 → 10 | Form der ListenSicht ändert sich (`rw`/`bs`/`ab`/`eigen`, ohne `andere`); nur `sv` lässt alte Geräte neu laden (F7, CP9) |
| B4 (Sprachen eingetragen) | – | 10 → 11 | neue Werte `sicht.sprache` (cs …): Geräte sollen die neuen Kataloge holen, statt still Englisch zu zeigen |

- Der Test „Fassungen“ in sicht.test.ts hält `lv` und `sv` zusammen fest.
- PAKET_FASSUNG, PROTOKOLL_FASSUNG und FREIGABE_SICHT_FASSUNG bleiben.
- Danach braucht eine weitere Sprache nur noch den Sprung von `sv`. Den Absturz alter Geräte fängt der Rückfall aus
  1.4 ab, der ab A1 im Programm ist.
- **Größen-Test (sicht.test.ts 339ff.):** Er misst künftig die versiegelte Länge mit `sealGruppe` gegen INLINE_GRENZE,
  statt deflate < 4096 zu prüfen. Versiegelt liegt das Budget bei etwa 2.800 Byte deflate.

---

## 4. Scheiben

**Reihenfolge:** Phase A (Infrastruktur, nur de/en, alles grün, äußerlich fast nichts neu) → Phase B (Übersetzungen,
parallel je Sprache und Dateigruppe) → Phase C (Doku und Bilder).

- In Phase A wird keine neue Sprache eingetragen.
- In Phase B ändern die Übersetzer nur **neue** Dateien. Eingetragen wird gesammelt in B1 und B4.

Jede Scheibe endet mit `npx vue-tsc -b` und gezielten Tests. Am Ende jeder Phase laufen `npm run check` und
`npm run build:all`.

### Phase A: Infrastruktur für N Sprachen (nur de/en)

**A1 Sprachkern**
- Dateien:
  - neu `src/i18n/sprachen.ts` (SPRACHDATEN für alle elf) und `src/i18n/kern.ts` (LOCALES, catalogOf mit Rückfall,
    tIn mit Kette en → de, tnIn über `waehleForm`, Datum über `datum`, `dezimalzeichen`, texteIn);
  - `src/i18n/index.ts` wird schlank (reaktiv, Weiterreichen, Rückfall `en` nach SP-09);
  - `betrieb/sicht.ts` und `betrieb/meldungen.ts` importieren aus kern.ts;
  - `geraete/geraet.ts` prüft `sicht.sprache` mit isLocale.
- Tests:
  - i18n.test.ts: Zahl der Formen je Sprache, `waehleForm` mit den Folgen von cs/pl/lv/lt/hr, Intl-Kategorien
    0…1000 ⊂ Folge, `catalogOf('xx')` wirft nicht, Datum/Zeit je Form;
  - teile.test.ts: alle Ordner unter `src/i18n/*/` gegen `de/`, über `import.meta.glob('./*/*.ts')` und nicht über
    LOCALES. So prüft der Test auch Ordner, die noch nicht eingetragen sind (wichtig für B).
- Grün: `npx vitest run src/i18n src/betrieb src/geraete/geraet`. Für de/en ist die Ausgabe gleich.

**A2 Zahlen, Datum, Dezimal an einer Stelle**
- Dateien:
  - lib/ergebnisText.ts, domain/gewicht.ts (`gewichtText(kg, Locale)`; vue-tsc meldet die rund zehn Aufrufer);
  - components/wkr/texte.ts, WkrZiffern.vue, WkrZeiten.vue, WkrStarterKarte.vue;
  - components/betrieb/texte.ts uhrzeitText;
  - lib/datum.ts liesDatum (Schlusspunkt, Leerzeichen, Jahr zuerst mit Punkten);
  - persistenz/backup.ts slug (ł, đ);
  - domain/geschlecht.ts `geschlechtAufListe(…, Locale)` und import/tsv.ts `formatStartersTsv(state, Locale)`:
    Für neue Sprachen gilt das englische M/F/D/n/a, die Köpfe bleiben deutsch (A-13).
  - neuer Wächter-Test `src/i18n/zweisprachig.test.ts` (1.3).
- Tests: lib/datum.test.ts, ergebnisText-, gewicht- und teamListe-Tests, backup-Test für slug.
- Grün: `npx vitest run src/lib/datum src/lib/ergebnis src/domain src/lib/teamListe src/persistenz src/components/wkr src/i18n`.

**A3 Sprachwahl, Namen, Flaggen, Adressen, Anleitung**
- Dateien:
  - components/LocaleSelect.vue, LocaleFlag.vue (flaggenSvg), styles/app.css `.lang-list`;
  - i18n de/+en/listenoptionen.ts und wkrGeraet.ts: Sprachnamen-Schlüssel entfernen, die Sätze aus 1.5 neu fassen;
  - SettingsView.vue: Namen aus SPRACHDATEN;
  - lib/adressen.ts `adressTabelle`, lib/router.ts;
  - lib/build.ts `anleitungUrl`;
  - AnzeigeApp.vue: `html lang`;
  - GeraetApp.vue: Sprachwahl im Rahmen (nur wenn SP-10 = ja).
- Tests: adressen.test.ts, App.test.ts und FremdeBestandteile.test.ts über LOCALES; LocaleSelect-Test mit Eigennamen.
- Grün: `npx vitest run src/lib/adressen src/App src/components/FremdeBestandteile src/components/LocaleSelect src/views/SettingsView src/GeraetApp`.

**A4 Länder in allen Sprachen**
- Dateien: domain/flaggen.ts (staatMap über SPRACH_CODES, Rückfall GB-*/EU), domain/kuerzel.ts (defaultMap),
  lib/origin.ts (nach SP-07).
- Tests:
  - flaggen.test.ts: Die Namen aller elf Sprachen führen zum selben Code, ohne Kollision; Stichproben „Česko“,
    „Polska“, „Suomi“, „Magyarország“, „Lietuva“, „Latvija“, „Eesti“, „Hrvatska“, „Slovensko“;
  - kuerzel-Tests, origin.flaggen.test.ts.
- Grün: `npx vitest run src/domain src/lib/origin`.

**A5 Listensprache und Regelwerkstexte für N Sprachen (die größte Scheibe)**
- Dateien:
  - types/bogen.ts (`Sprache`, teileSprache), types/zustand.ts (Doku `wkrSprachen`);
  - config/sprache.ts (SPRACHEN erzeugt, `uebersetzt(sprache, texte)`, bogenTexte über `bogen.*`, parcoursName);
  - neue Bereichsdateien i18n/de/bogen.ts und en/bogen.ts, eingehängt in de.ts/en.ts, Tabelle in i18n/CLAUDE.md;
  - parallel.round.* mit bogen.runde vereinheitlichen;
  - config/build.ts (Uebersetzer-Tabelle, Legenden-Überschriften, Wahl der Sprache, noteDe/En → Teile),
    config/schema.ts, config/merge-positionen.ts;
  - config/validate.ts (BAD_SPRACHE, MISSING_TEXT, UNKNOWN_TEXT, ConfigInput);
  - config/konfig.ts MAX_GEMERKT 32;
  - lib/laufzettelText.ts (Locale), lib/parcoursNachweis.ts, lib/konfig.ts (Rückfall Regelwerkssprache);
  - i18n `own.issue.*`.
- Tests: validate.test.ts (MISSING_TEXT mit einer gebauten Eingabe für eine angenommene Sprache, UNKNOWN_TEXT),
  bogen.test.ts, regelwerke.test.ts, parallelRunden.test.ts, blatt.test.ts. Der Kurzform-Snapshot bleibt.
- Gleichstand während der Arbeit (nicht eingecheckt): Vor A5 wird `configFor` für (uim × de/en/de+en) und (dm × de)
  samt bogenTexte und Legende als JSON in ein Arbeitsverzeichnis außerhalb des Repos geschrieben, nach A5 verglichen. Ziel: keine Abweichung.
- Grün: `npx vitest run src/config src/lib/bogen src/lib/paging src/lib/laufzettel src/planung src/components/bogen src/i18n`.

**A6 Wählbarkeit und Tafel**
- Dateien:
  - lib/listensprache.ts (angeboteneSprachen, waehlbar, wkrSpracheFuer);
  - state/migrate.ts (alteWkrSprachen ohne bietetEnglisch);
  - components/WkrEinteilung.vue (Auswahl je Zelle, „Alle auf …“);
  - views/SettingsView.vue (ANZEIGE_SPRACHEN, Hinweis Listensprache);
  - types/betrieb.ts AnzeigeSprache, state/reducer/betrieb.ts SPRACHEN aus SPRACH_CODES, betrieb/annahmen.ts;
  - betrieb/sicht.ts anzeigeSprache mit Rückfall, geraete/host.ts konfigDerTafel.
- Tests: views/Listenoptionen.test.ts:338 (Optionen aus dem Regelwerk statt `['de','en','de+en']`),
  state/reducer.test.ts:396 und migrate.test.ts:162 (`'fr'` bleibt ungültig, neu: `'cs'` unter DM ungültig),
  betrieb/sicht.test.ts, SettingsView-Tests.
- Grün: `npx vitest run src/lib/listensprache src/state src/views src/components/WkrEinteilung src/betrieb`.

**A7 WKR-Gerät nach Weg B**
- Dateien:
  - wkr/sicht.ts (rw, bs, ab, eigen; ohne `andere`; LISTEN_SICHT_FASSUNG 15), betrieb/sicht.ts SICHT_FASSUNG 10;
  - neu wkr/sprache.ts;
  - wkr/maske.ts, bild.ts, tabelle.ts (Parameter fällt weg);
  - components/wkr/WkrGeraet, WkrMaske, WkrPruefliste, WkrProbe, WkrMehr (Raster);
  - geraete/ablage.ts (Locale);
  - wkr/uebung.ts, geraete/uebung.ts (neu bauen beim Wechsel), components/wkr/WkrUebung.vue;
  - wkr/annahmen.ts SG1–SG6, wkr/CLAUDE.md.
- Tests:
  - wkr/sicht.test.ts: Positivliste, „Fassungen“, Größe versiegelt;
  - neu wkr/sprache.test.ts: de ↔ en ergibt dieselben Texte wie das alte `andere`; eigener Aufbau nur Codes/Disq.;
    fremde Kennungen bleiben;
  - maske.test.ts:457, tabelle.test.ts:106, uebung.test.ts:28, GeraetWkr.test.ts:1251 (Wechsel en ↔ de),
    geraete/wkr.test.ts.
- Grün: der wkr-Block aus wkr/CLAUDE.md „Tests“ und `src/geraete`.

**A8 Prüfwerkzeuge für Übersetzungen und Doku**
- Dateien:
  - i18n.test.ts erweitert;
  - neues Skript `scripts/sprachen-bericht.ts` (siehe 5.4). Es wird nicht gebündelt und läuft mit `node`.
  - neuer Doku-Test `src/doku.test.ts` (fs):
    - je Locale gibt es eine README;
    - alle Sprachleisten nennen dieselben Sprachen;
    - jedes verlinkte Bild existiert und ist ≤ 250 KB;
    - die Ordner `docs/bilder/<id>/` haben dieselben Dateinamen.
  - betrieb/meldungen.test.ts und lib/teamListe.test.ts laufen über LOCALES.
- Grün: `npm run check`, `npm run build:all`. Das Bündel wird gemessen; dist/index.js liegt heute bei 2,74 MB.

### Phase B: Übersetzungen

**B0 Glossar und Stilregeln** (vor jeder Übersetzung)
- Neu `src/i18n/glossar.yaml` (nicht gebündelt, nur von Test und Bericht gelesen) – gebaut als Ordner
  `src/i18n/glossar/`: `begriffe.yaml` (Begriffe für alle Sprachen) und `<id>.yaml` je Sprache (Übersetzung, Stil):
  - rund 80 Begriffe × elf Sprachen, je Eintrag mit kurzer Erklärung und Beleg (Rulebook-Begriff bzw. „Organisation“);
  - Stilregeln je Sprache: förmliche bzw. unpersönliche Anrede (cs/sk Vy, pl unpersönlich statt Pan/Pani, hr Vi,
    hu Ön, lt/lv Jūs, et Teie, fi passiv bzw. Te); Knöpfe nach der Gewohnheit der Plattform (cs/sk Infinitiv, pl/hr
    Imperativ …); Anführungszeichen (cs/sk/lt/et „…“, pl/hu/hr „…”, fi ”…”, lv “…” bzw. «…»); Muster `date.pattern`;
    Dezimalkomma; was unübersetzt bleibt.
- Ein Agent schreibt den Entwurf, je Sprache prüft ein zweiter.
- Ergebnis ist ein Commit mit Glossar und Abschnitt in i18n/CLAUDE.md, ohne Code.

**B1 Pilotsprache cs, von vorn bis hinten**
- Warum cs: drei Zahlformen, viele diakritische Zeichen, lange Wörter, Punkt-Datum, Komma. Fast jede Falle tritt also
  einmal auf, bevor acht Sprachen parallel laufen.
- Alle sechs Pakete aus 5.2:
  - `src/i18n/cs/*.ts` (13 + bogen), `src/i18n/cs.ts`;
  - `config/i18n/cs.yaml`;
  - `README.cs.md` (vorläufig mit den Bildern aus `docs/bilder/en/`).
- Eintragen:
  - SPRACHDATEN ist schon da; LOCALES-Eintrag;
  - uim-2026.yaml `sprachen`, aufbauten.yaml `sprachen`;
  - regelwerke.test.ts;
  - Sprachleiste in README.md/README.en.md.
- Review (5.4), dann drei Probebilder: Starter, WKR-Handy, Anzeigetafel. Die Erkenntnisse gehen zurück in Stilregeln
  und Längengrenzen.
- Grün: `npm run check`, `npm run build:all`.

**B2 Acht Sprachen parallel**
- Die Sprachen sk, pl, hr, hu, lt, lv, et, fi mit je sechs Paketen ergeben 48 Pakete.
- Jedes Paket schreibt **nur seine eigenen neuen Dateien**.
- Ein Paket ist fertig, wenn vue-tsc auf seinen Teil-Dateien grün ist (`satisfies Record<keyof typeof de…>`) und
  teile.test.ts/i18n.test.ts auf dem noch nicht eingetragenen Ordner grün sind. Das gilt dank A1 auch ohne Eintrag.

**B3 Review je Sprache** (neun Agenten, auch cs noch einmal nach B2)
- Glossar-Bericht, Längenbericht, Kopien-Bericht.
- Rückübersetzung als Stichprobe: alle Kurztexte und 150 zufällige Schlüssel.
- Die Korrekturen schreibt der Review-Agent selbst ins Paket.

**B4 Eintragen**
- Die acht Sprachen kommen in LOCALES, `<id>.ts`, `sprachen` (UIM, aufbauten), regelwerke.test.ts und die Sprachleisten.
- SICHT_FASSUNG steigt auf 11.
- Danach: `npm run check` und `npm run build:all`, die Bündelgröße gegen Risiko 7.1 messen und den Start am Handy
  kurz prüfen (`npm run dev:https`).

### Phase C: Doku und Bilder

**C1 Beispieldaten für die Bilder**
- `domain/generate.ts` LAENDER bekommt die fehlenden WM-Nationen Croatia, Finland und Ireland, dazu United Arab
  Emirates (SP-14).
- Optional erfundene Namen je Nation (`data/names.ts` NAMEN_JE_LAND): häufige Vor- und Nachnamen, frei kombiniert.
  Sie gelten nur bei Herkunft „Land“ und nie aus dem PDF.
- Optional international neutrale Bootsnamen (`data/boote.ts`).
- Tests: generate.test.ts:72, EventView.test.ts:555, teamListe.test.ts:144.

**C2 Bilder aufnehmen** (9 Sprachen × 12 Bilder = 108)
- Je Sprache dieselben zwölf Dateinamen wie in der README, ohne laufzettel.png.
- Inhalt:
  - Oberfläche in der Sprache, UIM, erfundener Veranstaltungsname in der Sprache (z. B. „Přístavní pohár“, ohne Jahr),
    Herkunft „Land“;
  - WKR-Bogen, Tafel, Zuschauerliste und WKR-Maske in der Sprache;
  - Wertungsliste, Mannschaftswertung und Parallel Results englisch (2.6). Die Bildertabelle in technik.md sagt das.
- Werkzeug, Vorschlag SP-15:
  - ein Aufnahme-Skript über das Chrome DevTools Protocol mit dem vorhandenen `chromium --headless` und dem
    eingebauten WebSocket von Node 26, also ohne neue Abhängigkeit;
  - Ablauf: Stand einmal über die Beispieldaten erzeugen und als Sicherung außerhalb des Repos ablegen, dann je Sprache
    `alcatraz:ui-locale` und den Stand setzen, Adresse, Fenstergröße, Ausschnitt, Bild;
  - danach `magick` (64–256 Farben) und `oxipng`, ≤ 250 KB.
- Jedes Bild wird angesehen. Überläufe gehen als Korrektur zurück an die Übersetzung (B3).

**C3 READMEs**
- `README.<id>.md` × 9 bekommen die eigenen Bilder `docs/bilder/<id>/`.
- Sprachleiste mit allen elf Eigennamen in jeder README.
- Eine Zeile „Übersetzung maschinell, vorläufig, Korrekturen willkommen“ mit Link zu einem Issue (SP-12).
- „Mehr lesen“ verweist auf `docs/en/` (SP-03).
- Lizenz-Links: deed.<id> bzw. freesoftware.<id>.html, wo vorhanden, sonst .en.
- README.md und README.en.md zählen die Sprachen auf (Z. 56 bzw. 59).
- Grün: der Doku-Test.

**C4 Doku und Karten**
- docs/technik.md + en:
  - „Sprachen“ (Z. 25);
  - „Doku und Bilder“ (Z. 216–264): README in allen Sprachen, docs/ de+en, die Bildertabelle je Sprache;
  - die Adressregel;
  - das Aufnahme-Skript.
- docs/funktionen.md + en (Z. 63–67, 144: Sprachen, Bögen, Ländererkennung), docs/betrieb.md + en (Z. 550:
  Sprache am WKR-Gerät), docs/stand.md + en.
- docs/entscheidungen.md: datierter Eintrag 28.11.2026 mit den Antworten auf SP-01…SP-16.
- CLAUDE.md:
  - Wurzel Z. 25, 65, 87–114, 201–213, 239: N Sprachen, Zahlformen, Datum je Sprache, Doku-Regel;
  - i18n/, config/, wkr/, views/, state/, components/ergebnis/.
- Grün: volle Suite, `npm run build:all`.

---

## 5. Übersetzungsarbeit

### 5.1 Was zu übersetzen ist (je Sprache)

| Datei | Schlüssel | Zeichen en | Wörter en | Zahlformen |
|---|---|---|---|---|
| allgemein | 69 | 1.891 | 307 | 1 |
| aufbauten | 143 | 5.667 | 1.013 | 2 |
| betrieb | 584 | 26.328 | 4.820 | 11 |
| erfassung | 107 | 7.663 | 1.399 | 10 |
| listen | 142 | 10.680 | 1.923 | 12 |
| listenoptionen | 214 | 18.183 | 3.308 | 6 |
| parallel | 114 | 13.535 | 2.420 | 3 |
| starter | 166 | 13.268 | 2.372 | 21 |
| veranstaltung | 113 | 7.602 | 1.300 | 5 |
| verlauf | 147 | 8.397 | 1.474 | 6 |
| verzahnung | 88 | 4.149 | 715 | 4 |
| wertung | 167 | 13.625 | 2.361 | 7 |
| wkrGeraet | 356 | 9.708 | 1.804 | 6 |
| **i18n zusammen** | **2.410** | **140.696** | **25.216** | **94** |
| bogen (neu, A5) | ≈ 30 | ≈ 600 | | 0–1 |
| config/i18n/<id>.yaml: UIM-Regelwerk | 35 | ≈ 1.780 | | |
| config/i18n/<id>.yaml: Positionen | 80 | ≈ 1.085 | | |
| config/i18n/<id>.yaml: `menue` (SP-08) | 23 | ≈ 640 | | |
| README.<id>.md | | ≈ 10.500 | | |
| **je Sprache** | | **≈ 155.000** | | |

Für neun Sprachen sind das rund 1,4 Mio. Zeichen. Würde die ganze Doku übersetzt (SP-03, Alternative), kämen je
Sprache rund 281.000 Zeichen dazu, zusammen 2,5 Mio.

### 5.2 Zuschnitt

Sechs Pakete je Sprache, je 20.000–32.000 Zeichen, also eine Arbeitssitzung eines Agenten:

| Paket | Inhalt | ≈ Zeichen |
|---|---|---|
| P1 Rahmen | allgemein, veranstaltung, verzahnung, aufbauten, verlauf | 27.700 |
| P2 Betrieb | betrieb (Start-Freigabe, Tafel, Zuschauer, Geräte) | 26.300 |
| P3 Listen und Wertung | listen, wertung, erfassung (Rulebook-Begriffe!) | 32.000 |
| P4 Einstellungen und Regelwerk | listenoptionen, bogen, config/i18n/<id>.yaml | 22.000 |
| P5 Starter und Parallel | starter, parallel | 26.800 |
| P6 Gerät und README | wkrGeraet (kurze Knopftexte!), README.<id>.md | 20.200 |

- **Ablauf:**
  - B0 Glossar;
  - B1 cs mit sechs Paketen und Review;
  - B2 48 Pakete parallel (im Rahmen des Limits: etwa eine Sprache zur Zeit mit ihren sechs Paketen nebeneinander,
    siehe Gedächtnis „Sparsam mit dem Limit“);
  - B3 neun Reviews;
  - B4 Eintragen.
- **Jedes Paket bekommt:**
  - de- und en-Datei als Quelle; Englisch geht im Zweifel vor, weil es am Rulebook steht;
  - Glossar und Stilregeln;
  - Zahlformen der Sprache mit Beispielen;
  - die Liste der Kurzschlüssel mit Längengrenze;
  - den Hinweis, dass Kommentare mit Belegen aus en übernommen werden.

### 5.3 Glossar (Auszug der Begriffe)

- **Aus dem UIM Rulebook, Regel 960** (englisch fest, dazu die Entsprechung je Sprache):
  - driver, race official, racecourse, course, attempt, preliminary heat, semi-finals, small final, final, re-run;
  - O.O.D. (Officer of the Day; die Abkürzung bleibt, erklärt einmal in `listopt`);
  - parallel slalom, class Dolphin (bleibt „Dolphin“), gate, buoy, pontoon, man-over-board (MOB);
  - penalty (points), disqualification, protest judge;
  - results, nationality, weight/ballast (Ausgleichsgewicht);
  - start, finish, knot.
- **Organisation** (das Rulebook hat kein Wort dafür): interleaving (Verzahnung), start release (Start-Freigabe),
  display board (Anzeigetafel), spectator list, pontoon entry (Vorsteg), casting off / mooring (Ablegen/Anlegen),
  run sheet (Laufzettel), team classification (Mannschaftswertung), individual classification, results list
  (Wertungsliste), co-pilot, substitute, timing, start number, origin (Herkunft), club, country, federal state, dummy.
- **Bedienung:** pair (koppeln), read link (Lese-Link), device, backup (Sicherung), template (Vorlage), history
  (Verlauf), sample data (Beispieldaten), print, sheet/page, column, settings, lock, withdraw/reinstate
  (abmelden/wieder aufnehmen).
- **Unübersetzt** bleiben:
  - Codes und Disq.-Buchstaben (A, B, …, X) und die Bojen-Kürzel H/R, R/L (en.yaml-Kopf: „bleiben in allen Sprachen
    gleich“);
  - „Dolphin“, IOC-Kürzel, Eigennamen, Lizenznamen (AGPL, Unlicense, CC BY-NC-SA), URLs, Platzhalter.
- **„WKR“** (Wettkampfrichter) wird zur Entsprechung von „race official“, z. B. cs „rozhodčí“, pl „sędzia“, hu
  „versenybíró“, fi „tuomari“. Die Abkürzung je Sprache legt das Glossar fest.

### 5.4 Qualität

- **Automatisch** (i18n.test.ts, nach A8; ein Fehler bricht den Test ab):
  - vollständig und nicht leer (vue-tsc und Test);
  - dieselben Platzhalter `{name}` wie im deutschen Text;
  - die Zahl der Formen = Folge der Sprache;
  - Text in Unicode-NFC, ohne Zeichen außerhalb der Schrift der Sprache (Latein + Erweiterungen, Ziffern,
    Satzzeichen);
  - Meldungsvorlagen ≤ MELDUNG_MAX (meldungen.test.ts über LOCALES; fi, hu und et werden hier zuerst knapp);
  - **Kopien:** Höchstens 5 % der Werte gleichen dem englischen oder deutschen Text. Ausnahmen kommen aus dem Glossar
    („Start“, „Dummy“, „Dolphin“, Codes). Darüber schlägt der Test fehl und nennt die Schlüssel.
- **Bericht** (`scripts/sprachen-bericht.ts`, warnt nur):
  - **Länge:** Kurzschlüssel (nav.*, Reiter, Knöpfe in wkr.geraet.*, results.col.*, short.*, Spaltenköpfe in
    config/i18n) über max(1,5 × en, en + 6 Zeichen);
  - **Glossar:** Schlüssel, deren englischer Text einen Glossarbegriff enthält, im Zieltext aber den Stamm des
    Glossareintrags nicht. Je Sprache ist ein Stamm angegeben, wegen der Fälle.
  - **Uneinheitlich:** derselbe englische Text in verschiedenen Schlüsseln, aber unterschiedlich übersetzt.
- **Review-Agent je Sprache (B3):** Er arbeitet den Bericht ab und prüft per Rückübersetzung eine Stichprobe. Auf
  Listen und Bögen prüft er die Rulebook-Nähe.
- **Bilder (C2):** Überläufe und abgeschnittene Knöpfe am Handy (390 px), am Pad und auf Bögen sichtbar machen.
- **Muttersprachler:** Es gibt keine im Projekt. Darum steht in der README der Hinweis „vorläufig“, und es gibt eine
  Issue-Vorlage „Übersetzung“ (SP-12).

---

## 6. Auslegungen beim Bau (Vorschlag) und Fragen an den Nutzer

### 6.1 Auslegungen (werden beim Bau so getroffen und als „noch zu bestätigen“ vermerkt)

| Nr. | Auslegung | Vorschlag |
|---|---|---|
| A-1 | Module | `i18n/sprachen.ts` (Daten aller elf, rein), `i18n/kern.ts` (rein), `i18n/index.ts` (reaktiv) |
| A-2 | Zahlformen | ` \| `-Formen in fester Folge je Sprache (1.2), Auswahl über Intl.PluralRules, Bruch → letzte Form |
| A-3 | Datum/Zeit schreiben | punkt `TT.MM.JJJJ` bzw. ISO je SPRACHDATEN; Zeitstempel punkt ohne Komma; Geburtsdatum auf Nicht-de-Listen TT/MM/JJJJ |
| A-4 | Datum lesen | liesDatum zusätzlich: Schlusspunkt, Leerzeichen nach Punkt, Jahr zuerst mit Punkten; Schrägstrich immer Tag zuerst |
| A-5 | Dezimalzeichen | Komma in allen neun neuen Sprachen, Punkt nur en, an einer Stelle (`dezimalzeichen`) |
| A-6 | Rückfall | tIn: Sprache → en → de → Schlüssel; catalogOf und Gerät mit isLocale, nie Absturz |
| A-7 | Adressen | neue Sprachen schreiben die englischen Wörter (abgeleitet), lesen alle |
| A-8 | Anleitung | `README.<id>.md` auf master; de `#readme`, en `README.en.md` |
| A-9 | Paare | nur „X + English“ (X zuerst) und weiter de+en |
| A-10 | Ablage | `config/i18n/<id>.yaml` je Sprache; Regelwerk nach Code, Positionen nach deutschem Wortlaut; Englisch bleibt inline |
| A-11 | Bogen-/Legendentexte | i18n-Bereich `bogen.*` (Kataloge), Rundennamen eins mit parallel.round.* |
| A-12 | Prüfung | MISSING_TEXT {sprache} und UNKNOWN_TEXT je Sprache in `sprachen`; BAD_SPRACHE gegen SPRACH_CODES |
| A-13 | Geschlecht, Excel | neue Sprachen behalten M/F/D/n/a (lt „M“ = moteris, hu „F“ = férfi kippten den Import); Excel-Köpfe bleiben deutsch, keine fremden Aliase |
| A-14 | Sortierung | Reducer weiter `Collator('de')`; Oberfläche nach Sprache |
| A-15 | Ländererkennung | über alle elf SPRACH_CODES, unabhängig von den Katalogen |
| A-16 | WKR-Gerät | Weg B (3.2), SG1–SG6; Fassungen nach 3.3 |
| A-17 | Erfassung/Tafel ohne Angebot | Rückfall auf die Regelwerkssprache (UIM en), nicht auf de |
| A-18 | Eigene Aufbauten | Assistent fragt weiter nur den englischen Titel; neue Sprachen fallen auf en zurück; EN_TITEL_FEHLT bleibt Hinweis |
| A-19 | Dateinamen | slug ersetzt ł → l, đ → d |
| A-20 | Sprachwahl | Eigennamen, Folge de, en, dann nach Eigennamen; Flagge aus country-flag-icons |
| A-21 | Übung | Sprache = Gerätesprache, wenn das Regelwerk sie hat; Vorgabe-Regelwerk de → DM, sonst UIM |
| A-22 | Stil | förmliche Anrede, Knöpfe nach Plattform, Anführungszeichen der Sprache, „Dolphin“ unübersetzt, Codes unübersetzt |
| A-23 | Silbentrennung | `hyphens: auto` mit korrektem `lang` (html, Tafel, Bögen über `:lang`) nur an Fließtext und Knopfbeschriftung der WKR-Maske, nie an Zahlen/Codes |
| A-24 | Vollständigkeit | jeder Katalog vollständig (vue-tsc); jeder neue Text künftig in elf Sprachen (sonst SP-11) |

### 6.2 Fragen an den Nutzer

**SP-01 In welchen Listen erscheint die Landessprache unter UIM?**
- Hintergrund: Regel 209 verlangt die Nationalität „in English language“ bzw. das IOC-Kürzel. Heute stehen unter UIM
  alle Listen außer den WKR-Bögen englisch (`listenSprache: en`).
- Beispiel: Ein litauischer WKR am Tor bekommt Bogen und Maske litauisch. Die ausgehängte Wertungsliste bleibt
  englisch.
- Vorschlag: In der Landessprache wählbar sind WKR-Bögen, WKR-Gerät, Anzeigetafel und Zuschauerliste, dazu die
  Erfassung nach der Oberfläche. Wertungs-, Starter-, Gewichts-, Team- und Ausgleichslisten, Laufzettel, Aushang der
  Codes und Druckdatei bleiben englisch.
- Alternative A: Der Laufzettel ist zusätzlich wählbar, weil er mit den Läufern geht.
- Alternative B: Eine Einstellung der Veranstaltung „Listensprache“ für alle Listen.

**SP-02 Welche zweisprachigen Bögen soll es geben?**
- Hintergrund: Heute gibt es de+en, Deutsch zuerst.
- Beispiel: „Brána 1 / Gate 1“.
- Vorschlag: de+en und je neue Sprache „X + English“, X zuerst. Das sind bis 21 Wahlen je Zelle.
- Alternative: nur Einzelsprachen und de+en, dann sind es elf Wahlen.

**SP-03 Wie viel der Doku wird übersetzt?**
- Hintergrund: Die READMEs sind rund 10.500 Zeichen lang. docs/en/ hat rund 281.000 Zeichen je Sprache, und jede
  künftige Änderung müsste in elf Sprachen nachgezogen werden.
- Vorschlag: README je Sprache mit eigenen Bildern. Die übrige Doku bleibt de+en, und die neuen READMEs verweisen auf
  docs/en/.
- Alternative: alle sechs Doku-Dateien × 9, zusammen rund 2,5 Mio. Zeichen.

**SP-04 Welches Datumsformat haben die neuen Sprachen?**
- Hintergrund: Die Regel lautet „nie mm/dd“. Alle neun Länder schreiben Tag zuerst oder Jahr zuerst.
- Vorschlag: `TT.MM.JJJJ` in cs, sk, pl, hr, lv, et, fi und `JJJJ-MM-TT` in hu, lt. Gelesen werden auch die
  Landesformen „01. 12. 2019.“ und „2019. 12. 01.“. Das Geburtsdatum auf UIM-Listen bleibt TT/MM/JJJJ.
- Alternative: ISO für alle neun, wie Englisch. Das ist am einfachsten, für Helfer aber ungewohnt.

**SP-05 Welche Sprache hat die WKR-Maske, ohne eigene Wahl?**
- Hintergrund: Heute gilt L5, die Sprache der Liste. Mit Weg B lässt sich jede Sprache des Regelwerks wählen.
- Beispiel: Der Bogen „Tor 1“ ist englisch, der Helfer hat ein tschechisches Handy.
- Vorschlag: Vorgabe bleibt die Sprache der Liste, dann heißen Gerät, Bogen und Rückfragen gleich. Die Wahl unter
  „Mehr“ gilt für alle Listen des Geräts.
- Alternative: Vorgabe ist die Gerätesprache, wenn das Regelwerk sie hat.

**SP-06 Wie viele Tafel-Sprachen gibt es, und folgt die Zuschauerliste dem Handy?**
- Hintergrund: Die Inhaltstexte (Klasse, Lauf, Parcours, Meldung) kommen fertig in der Tafel-Sprache vom Host.
- Vorschlag: eine Tafel-Sprache für alle Geräte, unter UIM wählbar aus allen elf, Vorgabe „wie das Regelwerk“
  (englisch). Unter DM bleibt es wie heute bei regelwerk/de/en.
- Alternative: Die Zuschauerliste folgt am Handy der Gerätesprache. Dann muss die Sicht IDs statt fertiger Texte
  tragen. Das ist ein eigener Umbau und braucht `sv`.

**SP-07 Werden Staatennamen auf Tafel und Zuschauerliste übersetzt?**
- Hintergrund: Heute wird nur auf Englisch übersetzt.
- Beispiel: Die tschechische Tafel zeigt „Německo“ statt „Deutschland“.
- Vorschlag: ja, über Intl. Wertungslisten bleiben englisch bzw. bei IOC-Kürzeln.
- Alternative: Der Name steht immer wie eingetragen.

**SP-08 Werden die Menü-Namen der Positionen (`menue`) übersetzt?**
- Hintergrund: Es sind 23 Namen. Sie stehen heute auch unter englischer Oberfläche deutsch, auf WKR-Listen, in der
  Erfassung und auf dem Laufzettel, sobald zwei Listen denselben Titel haben.
- Beispiel: „Steg (Ablegen / Anlegen)“.
- Vorschlag: ja, auch Englisch. Das sind rund 640 Zeichen je Sprache.
- Alternative: Die Namen bleiben deutsch.

**SP-09 Was gilt bei unbekannter Browsersprache?**
- Hintergrund: Heute gilt Deutsch. Bei einer WM kommen Geräte aus vielen Ländern.
- Vorschlag: Englisch, z. B. für ein italienisches Handy. Eine gespeicherte Wahl geht vor.
- Alternative: Es bleibt Deutsch.

**SP-10 Bekommen Geräte eine eigene Sprachwahl?**
- Gemeint sind Lese-Link, Koppeln, Freigabe-Handy und Übungswahl.
- Hintergrund: Heute gilt nur die Browsersprache.
- Vorschlag: eine kleine Auswahl in der Leiste, getrennt von der Maskensprache (L5).
- Alternative: Es bleibt bei der Browsersprache.

**SP-11 Kommt jeder neue Text künftig in alle elf Sprachen?**
- Hintergrund: Jede Funktion bringt im Mittel rund 20 neue Schlüssel, also 180 Übersetzungen mehr.
- Vorschlag: ja, vollständige Kataloge, von vue-tsc geprüft. Die Übersetzung macht der Agent mit, nach Glossar.
- Alternative: Teilkataloge mit englischem Rückfall und ein Bericht über die Abdeckung. Neue Funktionen sind dann
  schneller fertig, zeigen aber eine Zeit lang Englisch.

**SP-12 Wer prüft die Übersetzungen?**
- Hintergrund: Die Übersetzungen entstehen maschinell. Das Rulebook gibt es nur englisch.
- Vorschlag: In jeder neuen README steht „vorläufig, Korrekturen willkommen“, dazu kommt eine Issue-Vorlage
  „Übersetzung“.
- Frage: Gibt es Kontakte aus den Teams der WM, die eine Sprache gegenlesen könnten? Ohne Namen im Repo.

**SP-13 Wird Arabisch aufgenommen (VAE, Gastgeber Fujairah, mit eigenen Startern)?**
- Hintergrund: Arabisch wird von rechts nach links geschrieben. Das wäre ein eigener Umbau von Layout und Druck.
- Vorschlag: nein. Die VAE nutzen Englisch und kommen nur als Land in die Beispieldaten.
- Alternative: als zehnte Sprache in einer eigenen späteren Etappe.

**SP-14 Was zeigen die Beispieldaten auf den Bildern?**
- Vorschlag:
  - LAENDER mit allen WM-Nationen;
  - erfundene Namen je Nation, damit ein tschechisches Bild nicht nur „Müller“ zeigt;
  - der Veranstaltungsname je Sprache übersetzt, z. B. „Harbour Cup“ → „Přístavní pohár“.
- Alternative: Wie heute stehen deutsch geprägte Namen und „Harbour Cup“ überall.

**SP-15 Wie entstehen die Bilder?**
- Hintergrund: Es sind 108 Bilder, und sie müssen nachgezogen werden, wann immer sich die Oberfläche ändert.
- Vorschlag: ein Aufnahme-Skript über das DevTools-Protokoll mit dem vorhandenen Chromium, ohne neue Abhängigkeit.
  Es kommt nach `scripts/bilder.ts`, damit das Nachziehen wiederholbar ist.
- Alternative A: Das Skript bleibt außerhalb des Repos.
- Alternative B: von Hand mit festen Schritten in technik.md.

**SP-16 Bleibt es bei der Bündelgröße?**
- Hintergrund: Alle Kataloge sofort geladen kosten rund +1,9–2,3 MB. Die Ein-Datei-Fassung wüchse von 3,0 auf
  rund 5,2 MB, gezippt von 0,84 auf rund 1,45 MB. Der Offline-Speicher jedes Geräts wüchse von rund 5,9 auf rund
  10 MB.
- Vorschlag: zuerst so lassen, nach B4 messen (Start am Handy) und erst bei Bedarf eines der Mittel aus Risiko 7.1.
- Alternative: Gleich nachladen je Sprache (nur Pages).

---

## 7. Risiken

### 7.1 Größe der Ein-Datei-Fassung und des Offline-Speichers

- **Zahlen:**
  - Der englische Katalog ist minifiziert 212,5 KB groß (gzip 58,6 KB). Rund 58 KB davon sind Schlüssel, die jeder
    Katalog wiederholt.
  - Neun weitere Kataloge kommen auf rund +1,9–2,3 MB, weil Diakritika und längere Wörter in fi/hu/et mehr Platz
    brauchen.
  - Pages-JS wächst damit von 2,74 auf rund 4,8 MB, die Ein-Datei-Fassung von 3,0 auf rund 5,2 MB.
  - Der Service Worker lädt auf **jedem** Gerät `dist/` samt alcatraz.html vorab, auch auf Zuschauer- und
    WKR-Handys. Das sind dann rund 10 MB.
- **Mittel, wenn es stört:**
  1. Schlüssel nur einmal mitführen: Die Kataloge werden beim Bauen zu Feldern in der Schlüsselfolge von de. Das spart
     rund 0,5 MB, ohne Laufzeitlogik.
  2. alcatraz.html nicht auf Geräten vorab laden. Das spart rund 3–5 MB je Gerät.
  3. Kataloge auf Pages je Sprache nachladen: `t()` wird beim Start und bei `setLocale` asynchron vorbereitet; de und
     en bleiben fest. Gespart wird nur Auswertungszeit, kein Download, denn der Service Worker lädt alles vorab.

### 7.2 Layout mit längeren Wörtern

- **Wo es knapp wird:**
  - Ungarisch, Finnisch und Estnisch bilden lange Zusammensetzungen.
  - Die slawischen und baltischen Sprachen werden durch Fälle und Diakritika länger.
  - Am knappsten sind die Reiter im Kopf (acht Reiter), die Knöpfe der WKR-Maske (festes Raster, 390 px), die
    Steg-Reiter, die Spaltenköpfe der Wertungslisten (`results.col.*`) und der WKR-Bögen (Breiten in mm aus dem
    YAML), die Tafel und die Meldungsvorlagen (MELDUNG_MAX).
- **Gegenmittel:**
  - Längenbericht und Grenzen für Kurzschlüssel (5.4);
  - Glossar mit festen Kurzformen (z. B. die Abkürzung für „race official“);
  - `hyphens: auto` mit richtigem `lang` (A-23);
  - Tafel über lib/fit.ts;
  - Durchsicht aller 108 Bilder (C2);
  - Probebilder schon mit der Pilotsprache (B1).

### 7.3 Druck

- **Was sich verschiebt:**
  - Bögen in „X + English“ haben zweizeilige Köpfe. Längere Köpfe erhöhen die Kopfzeile, und dann passen weniger
    Zeilen auf eine Seite.
  - ListenDokument und BogenBlatt messen die Zeilen und zählen die Seiten selbst. Die Seitenzahlen bleiben also
    richtig, aber die Zahl der Seiten kann wachsen.
- **Was zu prüfen ist:**
  - Legendenhinweise in zwei Spalten (legendNoteSpalten) mit langen Sätzen;
  - die Rückseite (`bogen.rueckseite`).
- Die Schriften sind Systemschriften (Arial, system-ui) und haben alle Zeichen von Latin Extended-A. Webfonts gibt es
  keine, Lücken bei den Zeichen sind also nicht zu erwarten.

### 7.4 Tests

- **Laufzeit:** Die Suite wird nur wenig länger, nämlich elf Kataloge in den i18n-Tests und einige Schleifen über
  LOCALES.
- **Versteckte Zweisprachigkeit:** Rund 20 Tests nehmen wörtlich `['de','en']` an oder „die andere Sprache“. Sie werden
  in A3–A7 einzeln umgestellt. Der Wächter-Test (1.3) findet die Stellen im Code.
- **Rückfall `en` statt `de`:** Er kann Tests treffen, die mit happy-dom und ohne gemerkte Sprache „deutsch“ erwarten.
  Vor A1 wird geprüft, was `navigator.language` in test-setup.ts ist.
- **Wackel-Tests:** Die beiden in GeraetWkr sind unabhängig davon. A7 fasst aber GeraetWkr.test.ts an, darum wird
  dort mit `ALCATRAZ_WACKELTESTS=1` geprüft.

### 7.5 Fassungen zwischen Host und Gerät

- **Altes Gerät:** Ein Gerät mit altem Programm bekommt `sicht.sprache = 'cs'`. Den Absturz fangen der Rückfall in
  catalogOf und isLocale ab (A1). Dazu laden die Sprünge von `sv` (A7, B4) die Geräte neu.
- **Weg B:** Unterschiedliche Programmfassungen übersetzen nur Texte und behalten im Zweifel die der Liste.

### 7.6 Pflege

- **Mehr Arbeit:** Jeder neue Text kommt künftig in elf Sprachen (SP-11). Die Doku-Regel für README und Bilder hat
  dann neun Sprachen mehr.
- **Gegenmittel:** Glossar und Bericht im Repo, ein festes Vorgehen in i18n/CLAUDE.md, das Aufnahme-Skript.

### 7.7 Qualität und Recht

- **Maschinelle Übersetzung:** Fachbegriffe können falsch sein. Darum bleiben die Rulebook-Listen englisch (Regel 209),
  und die Landessprache steht nur auf Arbeitspapieren und Anzeigen.
- **Hinweis:** In jeder README steht „vorläufig“.

### 7.8 Datenschutz

- Das PDF enthält echte Namen und Ergebnisse. Den Übersetzungs- und Bild-Agenten wird es nie gegeben, nur die Liste
  der Nationen.
- Beispielnamen je Nation sind frei kombinierte häufige Namen (`data/names.ts`). Die Regel „nie Herkunft Verein auf
  Bildern“ gilt weiter.

### 7.9 Browser

- `Intl.PluralRules` und `Intl.DisplayNames` gibt es seit iOS 13 bzw. 14.5. Für ältere Geräte gibt es den Rückfall
  (1.2): Die Zahlform fällt auf n === 1 zurück, bei Staatennamen steht der Name wie eingetragen.
