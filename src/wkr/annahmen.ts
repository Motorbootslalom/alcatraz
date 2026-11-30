// Auslegungen der digitalen WKR-Erfassung (Etappe W1) – an EINER Stelle, nach dem Muster von BETRIEB_ANNAHMEN und
// PARALLEL_ANNAHMEN. Grundlage: docs/vorschlag-wkr-erfassung.md (§12, Antworten des Nutzers vom 21.11.2026 auf F1–F17)
// und docs/plan-wkr-w1.md §9. Was mit „noch zu bestätigen“ markiert ist, hat der Nutzer noch nicht gesehen; alle
// Auslegungen aus W1 und W2 (Fragen W1-01…W1-15, W2-01…W2-30) hat er am 21.11.2026 mit „passt“ bestätigt. Die
// Runden 3–6 der Fragenseite (W3-01…W3-52, P-01…P-19, W4-01…W4-35, R6-01…R6-17) hat er am 21.11.2026 abends
// beantwortet: Was er mit „passt“ bestätigte, trägt hier „bestätigt 21.11.2026 (Frage)“; wo er anders entschied, steht
// „NICHT bestätigt“ mit seiner Entscheidung – der Code gilt dort, bis er umgebaut ist (docs/entscheidungen.md
// „Antworten 21.11.2026 abends (Runden 3–6)“). Damals nicht gefragt: P15, U1, U3, U4 (U1/U4 umgebaut nach W4-12, U2
// ersetzt durch BZ1–BZ5), V3 (22.11.2026, ersetzt V1/V2), Z1–Z7, Y1–Y3 – bestätigt 22.11.2026, U3 anders entschieden.
// Die Runden 7–8 (R7-01…R7-52, R8-01…R8-42) hat er am 22.11.2026 beantwortet: Ein Eintrag mit „Bestätigt 22.11.2026
// (Frage)“ gilt seitdem als bestätigt; „NICHT bestätigt 22.11.2026“ trägt seine Entscheidung, der Code gilt dort bis
// zum Umbau (docs/entscheidungen.md „Antworten 22.11.2026 (Runden 7–8)“). Die Runden 9–15 (23.–29.11.2026) ebenso je
// Eintrag „Bestätigt <Datum> (Frage)“. Das veraltete „noch zu bestätigen“ an schon bestätigten Einträgen ist seit dem
// 27.11.2026 (nach Runde 13) gestrichen: Offen ist nur noch, was hier „noch zu bestätigen“ oder „vom Nutzer zu
// bestätigen“ trägt (docs/entscheidungen.md „Offen“). Die
// Werte, die der Code liest, sind hier umstellbar; die übrigen Einträge halten fest, wie der Code gebaut ist.

import type { ListenTeil } from '../lib/eingaben'

/** Die Spalten (Spalten-Keys des Bogens, `Feld.zelle`) eines Teils einer Liste. */
export interface ListenTeile {
  ab: readonly string[]
  an: readonly string[]
  /** Spalten, die beide Teile beschreiben: Disq.-Buchstaben werden vereinigt, Bemerkungen angehängt. */
  gemeinsam: readonly string[]
}

export const WKR_ANNAHMEN = {
  /**
   * (Plan §9.1) Übernahmeregel: Ein Wert vom Gerät wird übernommen, wenn der Stand gleich `vorher` (das, was das
   * Gerät dort erwartet; beim ersten Mal leer) oder gleich dem neuen Wert ist. Sonst bleibt der Stand und es entsteht
   * eine Rückfrage – nie still überschrieben. Hat der Bediener eine vom Gerät gesetzte Zelle geleert, ist das eine
   * Rückfrage, keine leere Zelle. 21.11.2026, bestätigt 21.11.2026.
   */
  uebernahmeNurVorher: true,
  /**
   * (Plan §9.3) Zeilen zu nicht gezeigten Starts (auch die ohne Netz geschätzten) werden ganz zur Rückfrage (Grund
   * `start`), nie still übernommen. Ausnahme: der Vorsteg sieht die nächsten freien Starts schon vor dem Zeigen
   * (Vorschlag §2). 21.11.2026, bestätigt 21.11.2026.
   */
  nichtGezeigtRueckfrage: true,
  /**
   * (Plan §9.4, F16) Steg in zwei Teilen: Ablegen und Anlegen schicken getrennt, je mit Teilhaken
   * (`erfasst.ab@steg`, `erfasst.an@steg`); beide zusammen setzen `erfasst@steg`. Die Teile sind die Spalten
   * `fehlerAB`/`fehlerAN` (Spalten-Keys aus config/aufbauten/gemeinsam.yaml, die Feld-Kennungen sind die Kataloge);
   * Disq. und Bemerkung gehören beiden (Disq. vereinigt, Bemerkung mit „; “ angehängt, nie ersetzt). Die
   * Anlegen-Schlange sind alle gezeigten Starts ohne Anlegen-Haken, auch wenn das Ablegen auf Papier ist.
   * 21.11.2026, bestätigt 21.11.2026.
   */
  teile: { steg: { ab: ['fehlerAB'], an: ['fehlerAN'], gemeinsam: ['disq', 'bemerkung'] } } as Readonly<Record<string, ListenTeile>>,
  /**
   * (F5, 21.11.2026 bestätigt) Ein X „nicht gestartet“ vom Gerät nur am Steg (Teil Ablegen – ein Gerät für den
   * ganzen Steg darf es auch, nur nicht in der Spalte des Anlegens) und am Vorsteg. Sonst lehnt der Bedienrechner die
   * Zeile ab (`x-nicht-erlaubt`).
   * Teilweise NICHT mehr gültig 24.11.2026: Für „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8) gilt die Grenze
   * nicht – X allein im Disq.-Feld geht auf jeder Liste und in jedem Steg-Teil ({@link nichtGestartetUeberall}, NG2).
   * Weiter gilt sie für X neben anderem und in anderen Zellen, also für die Disq.-Knöpfe ({@link xKnoepfeNurF5}, NG3).
   */
  xListen: ['steg', 'vorsteg'] as readonly string[],
  /** Der Teil, in dem am Steg das X erlaubt ist (F5). */
  xTeil: 'ab' as ListenTeil,
  /**
   * (Plan §9.5, F1) Pausieren und Abmelden gelten für die Liste, nicht für ein Gerät. P („Papier“) = die Starts,
   * die beim Pausieren offen waren, und alle, die während der Pause gezeigt wurden. 21.11.2026, bestätigt 21.11.2026.
   */
  pauseJeListe: true,
  /**
   * (Plan §9.5 mit F16, Prüfbefund 21.11.2026) Am Steg mit Teil-Kopplung pausiert bzw. meldet ein Teil-Gerät nur
   * SEINEN Teil ab (WkrListe.teile): Das andere Handy erfasst weiter, P gilt nur für diesen Teil. Ein Gerät für den
   * ganzen Steg und der Bedienrechner wirken auf die ganze Liste. Sonst wartete die Freigabe auf einen Teil, der
   * längst auf Papier ist – gegen F1. 21.11.2026, bestätigt 21.11.2026.
   */
  pauseJeTeil: true,
  /**
   * (Plan §9.6) Modus: Eine Liste ohne Eintrag ist Papier; das erste „digital“ (oder „beides“) setzt `seit`. Die
   * Schlange beginnt erst dort – ältere Starts tippt man vom Bogen ab. Ein Wechsel von Papier zurück auf digital
   * setzt `seit` neu. Zeilen einer Liste auf Papier (oder ohne Eintrag) werden Vorschläge. 21.11.2026, bestätigt
   * 21.11.2026.
   */
  ohneEintragPapier: true,
  /**
   * (Plan §9.7, F7, F8) Abschluss je Liste und Punkt (Lauf bzw. Runde), mit Namen des Wettkampfrichters – die
   * digitale Unterschrift. Er wird angenommen, wenn nichts mehr offen ist oder „Rest auf Papier“ gewählt ist; sonst
   * ändert er nichts. Weicht die geprüfte Fassung des Geräts vom Stand ab, wird das je Start vermerkt (W2 zeigt es),
   * ohne Sperre. Danach werden Korrekturen vom Gerät zu Vorschlägen. 21.11.2026, bestätigt 21.11.2026.
   * Prüfbefunde 21.11.2026: Am Steg je Teil (eigener Eintrag `punkt|ab`/`punkt|an`, wkr/abschluss.ts) – der Abschluss
   * des Ablegens macht Zeilen des Anlegens nicht zu Vorschlägen und überschreibt nie dessen Unterschrift; die ganze
   * Liste gilt mit beiden Teilen als abgeschlossen. Nur für einen Punkt, der im Bereich begonnen hat. Starts, die mit
   * „Rest auf Papier“ aufs Papier gingen, und der abgeschlossene Punkt fehlen danach in der Schlange.
   */
  abschlussJePunkt: true,
  /**
   * (F11, Prüfbefund 21.11.2026) Die Sicht der Liste ist EIN Inhalt der Listen-Gruppe: `steht` einer Rückfrage,
   * Ablehnungen und Hinweise sieht jedes Gerät DERSELBEN Liste (am Steg auch das des anderen Teils), nie ein Gerät
   * einer anderen Liste oder der Tafel. Es sind dieselben Wettkampfrichter derselben Liste; eine eigene Nachricht je
   * Gerät (d-Thema) kostete Kontingent. 21.11.2026, bestätigt 21.11.2026.
   */
  rueckfrageInListe: true,
  /**
   * Listen, die die nächsten Starts schon vor dem Zeigen sehen (Vorschlag §2: „Vorsteg sieht die nächsten Starts schon
   * vor dem Zeigen“): so viele freie, wie die Zuschauerliste am und vor dem Steg zählt (`anzeige.amSteg + vorSteg`).
   * Ihre Zeilen gelten als gezeigt. 21.11.2026. Seit dem Nutzerbefund 21.11.2026 auch das Steg-Ablegen, aber nur so
   * viele wie „Am Steg“ ({@link stegAblegenVorab}, wkr/schlange.ts vorabStarts).
   */
  vorabListen: ['vorsteg'] as readonly string[],
  /**
   * Ein Start, dessen Klasse die Liste nicht hat (MüB erst ab Klasse 4), steht in der Schlange grau als „entfällt“
   * – nur solange er der zuletzt gezeigte Start des Bereichs ist; mit dem nächsten Start schließt er sich von
   * selbst (Vorschlag §2). Beim Bau von W1.1, 21.11.2026, bestätigt 21.11.2026.
   */
  entfaelltNurAktuell: true,
  /**
   * (Plan §9.9) Knoten und andere Listen ohne Lauf erst mit W5: W1 kennt nur Listen mit Lauf
   * (wkr/liste.ts `listenDerVeranstaltung`). Seit W5.3 (22.11.2026, KN1) `false`: Listen ohne Lauf sind eigene Listen
   * im Bereich `tisch` (Knoten-Prüfliste).
   */
  listenOhneLaufErstW5: false,
  /**
   * Vorsteg mit „Versuche direkt nacheinander“: Die Zeile gilt für jeden Versuch – wie in der Erfassungstabelle
   * (lib/erfassung.ts `zeilenSchluesselAlle`). Geprüft wird gegen den ersten Versuch, geschrieben in alle.
   */
  vorstegAlleVersuche: true,
  /** (Plan §9.11) Zahlen: Bündel ≤ 8 Zeilen, Schlange ≤ 12, „danach“ ≤ 5, „zuletzt“ ≤ 20 Zeilen je Gerät. */
  buendel: 8,
  schlange: 12,
  danach: 5,
  zuletzt: 20,
  /** (Plan §9.11) Lebenszeichen nach so vielen Sekunden Stille (nur mit Liste und laufendem Punkt). */
  lebenszeichenSek: 60,
  /** Höchstlänge eines Textwerts vom Gerät (Bemerkung), wie in der Erfassungstabelle getrimmt. */
  textMax: 200,
  /** Höchstlänge des Namens beim Abschluss (Plan §5). */
  nameMax: 60,
  /** (Plan §6, F7) Modus beim ersten Koppeln einer Liste – nur wenn sie noch keinen Eintrag hat. */
  modusBeimKoppeln: 'digital',

  // --- W2 Bedienrechner (docs/plan-wkr-w2.md §9, 21.11.2026, alle bestätigt 21.11.2026) ------------------
  /**
   * (A1) Der Unterreiter im Betrieb heißt „WKR“ (englisch „Race officials“), nicht „Erfassung“ – das ist schon der
   * Hauptreiter zum Abtippen; zwei Dinge mit demselben Namen führen am Wettkampftag zu „wo war das noch?“.
   */
  unterreiterWkr: true,
  /**
   * (A2) Die Matrix zeigt die letzten `matrixStarts` gezeigten Starts des laufenden Punkts, umschaltbar auf alle des
   * Punkts – bei 60 Startern passt kein ganzer Lauf in die Breite, und was älter ist und ✓ hat, braucht niemand.
   */
  matrixStarts: 12,
  /**
   * (A3) Läuft im Bereich kein Punkt, „ruht“ jedes Gerät (grau) statt ✕: Die Geräte schicken nur während eines Laufs
   * Lebenszeichen (W1, Kontingent); in der Mittagspause würde sonst nach 5 min jedes Handy rot – ein Fehlalarm.
   */
  ruhtOhnePunkt: true,
  /**
   * (A4, F4) Rückstand = offene gezeigte Starts der Liste (Schlange ohne Vorsteg-Vorschau und „entfällt“). Am Steg mit
   * Teil-Geräten zählt der Teil, der weiter zurück ist. Pausiert, abgemeldet und Papier zählen nie (F1) – sonst wäre
   * Pausieren sinnlos.
   * Geändert nach dem Feldtest 21.11.2026 (Befund 8, Nutzer: „nächster Starter sollte nicht einfach möglich sein, wenn
   * der WKR noch nicht fertig ist“): gewarnt wird AB R offenen Starts (`rueckstandAbR`, vorher „mehr als R“), Vorgabe
   * R = 1 (vorher 2) und „nachfragen“ (`warnungVorgabe`, vorher „warnen“). Wer mit 2–3 Booten auf dem Wasser Tor 5 oder
   * Anlegen digital führt, stellt R in den Einstellungen höher. Gesperrt wird weiter nie (N8).
   * A4 bestätigt 21.11.2026 – in DIESER geänderten Fassung (R = 1, nachfragen); N8 selbst bleibt unten offen.
   */
  rueckstandVorgabe: 1,
  /** (N8) `warnt` ab `zahl >= R` (wkr/lage.ts erfassungsLage); „überfällig“ (A5) bleibt bei MEHR als R jüngeren Starts. */
  rueckstandAbR: true,
  /**
   * (N8) „Überfällig“ (A5, „Papier ansehen“ in der Erfassung) erst bei mehr als max(R, `ueberfaelligMin`) jüngeren
   * gezeigten Starts – so streng wie bis zum Feldtest mit der alten Vorgabe R = 2. Die strengere Vorgabe R = 1 gilt der
   * Rückfrage der Start-Freigabe, nicht den Marken der Erfassung (sonst wäre bei Tor 5 fast jede Zeile markiert).
   */
  ueberfaelligMin: 2,
  /** (N8) Vorgabe der Einstellung „Bei Rückstand“ (`anzeige.wkrWarnung`): vor jedem Zeigen nachfragen. */
  warnungVorgabe: 'nachfragen',
  /** Grenzen von R in der Einstellung (SettingsView `#betrieb`). */
  rueckstandMin: 1,
  rueckstandMax: 20,
  /**
   * (A5, F4) „Papier ansehen“ an der Zeile in der Erfassung, wenn der Start auf Papier ging (Pause, „Papier ab“, Rest
   * auf Papier, vor `seit`), überfällig ist (mehr als R jüngere gezeigte Starts derselben Liste dahinter) oder offen,
   * während jedes Gerät der Liste `weg` ist; an der Zelle, wenn nur ein Steg-Teil fehlt (dessen Spalten) oder genau
   * dort eine Rückfrage steht. „Beides“ wie digital; eine Liste ohne Eintrag oder auf Papier bekommt keine Marken (dort
   * ist der Bogen ohnehin die Quelle). Ein gerade erst gezeigter Start ist noch nicht verdächtig.
   * Beim Bau 21.11.2026 dazu: Ist kein Gerät der Liste bekannt (Raum zu, Bedienfenster ohne Register), zählt „offen“
   * nicht als „weg“ – ohne Angaben lässt sich nicht urteilen, sonst wäre jede offene Zeile markiert.
   */
  papierAnsehen: true,
  /**
   * (A6, §8 Vorrang 5, §7) Zeilen zu Starts, die schon aufs Papier gingen (papierStarts der Liste bzw. des Teils),
   * werden Vorschlag `papier` – nicht still übernommen, nicht verworfen: Ein wiederbelebtes Handy schriebe sonst still
   * in schon abgetippte Zeilen. Beim Bau 21.11.2026 dazu: Eine ganze Zeile einer geteilten Liste (Steg ohne Teil)
   * wird es schon, wenn EIN Teil den Start auf Papier hat (wie beim Abschluss, `zeileAbgeschlossen`).
   */
  papierStartVorschlag: true,
  /** (A7) Überschreiben eines Gerätewerts beim Abtippen fragt einmal je Zelle, solange sie den Fokus hat. */
  ueberschreibenEinmalJeFokus: true,
  /** (A8, F4) „nachfragen“ gilt für jedes Zeigen (Nächster Start und „Anderen Starter wählen“); gesperrt wird nie. */
  nachfragenJedesZeigen: true,
  /**
   * (A9, F17) Auf dem Freigabe-Handy nur Listenname, Ampel, Zahl und Startnummern der offenen Starts, keine
   * Gerätenamen, keine Werte – in einer eigenen Gruppe, nicht in der Sicht der Anzeigetafel. Seit dem 27.11.2026 (R13-01,
   * fv 3) dazu die IDs der Abgemeldeten unter den gefahrenen Starts des Bereichs – IDs, keine Namen, nur zum Ausgrauen der
   * Wahl „Wiederholung (Ausfall)“ (BETRIEB_ANNAHMEN.wiederholungHandyAbmeldungen).
   */
  freigabeOhneNamen: true,
  /**
   * (A10) „Papier ab Start …“ meldet die Liste (bzw. den Steg-Teil) ab: Status `abgemeldet`, die Pause beginnt mit der
   * Zeit, zu der der Start gezeigt wurde (sonst jetzt), P = die Schlange ab diesem Start, die Startnummer steht im
   * Stand (`WkrPause.ab`). „Weiter digital“ gilt ab dem nächsten gezeigten Start – rückwirkend würden Starts, die schon
   * vom Bogen abgetippt werden, wieder vom Gerät erwartet. Beim Bau 21.11.2026 dazu: Ist die Liste schon pausiert
   * oder abgemeldet, bekommt die offene Pause das `ab` und die Starts ab dort dazu (keine zweite Pause).
   */
  papierAbMeldetAb: true,
  /** (A11) ⧗ („laut Gerät abgeschickt“) nur als Zahl wartender Zeilen je Gerät, nicht je Zelle – das Lebenszeichen trägt nur die Zahl. */
  wartendNurZahl: true,
  /** (A12) Eine getrennte Kontingentanzeige der Erfassung erst mit dem Feldtest; die Gesamtzählung (E8) warnt weiter. */
  kontingentErfassungErstFeldtest: true,
  /** (A13, Vorschlag §6.1) Gerätezustand: ● unter `ampelStillSek`, ◐ bis `ampelWegSek`, ✕ darüber; Akku nur, wo gemeldet. */
  ampelStillSek: 90,
  ampelWegSek: 300,
  // --- W2.2 Matrix und Eingang, beim Bau 21.11.2026 (bestätigt 21.11.2026) ----------------------------------------
  /**
   * (B1) Unterreiter in der Folge Start-Freigabe, Startliste, WKR, Geräte (Adresse `#/betrieb/wkr`, englisch
   * `#/operation/officials` – „race-officials“ heißt schon die WKR-Liste unter „Lists“). Der Zähler „WKR: ! n“ im
   * Kopf jedes Unterreiters zählt ALLE offenen Rückfragen (alle Parcours); Vorschläge nicht – sie warten ohne Eile.
   */
  zaehlerNurRueckfragen: true,
  /**
   * (B2) Der Bediener kann den Modus jeder Liste jederzeit umstellen, auch ohne gekoppeltes Gerät (F1: „immer
   * wählbar“; papier → digital setzt `seit` wie beim ersten Koppeln). Pausieren/Abmelden/Weiter und „Papier ab“ gibt
   * es nur bei „digital“ oder „beides“ – auf Papier gibt es nichts zu pausieren.
   */
  modusOhneGeraet: true,
  /**
   * (B3) „Weiter digital“ schickt den Geräten der Liste immer den Hinweis `weiter-digital` – nach „Papier ab“ wie nach
   * Pausieren/Abmelden –, damit auf dem Handy nicht „Papier ab Nr.“ stehen bleibt. Hinweise („Papier ab“, „Bitte
   * Nr. prüfen“) gehen nur bei offenem Raum hinaus; ohne Raum ändert „Papier ab“ nur den Stand.
   */
  weiterMitHinweis: true,
  /** (B4) „Papier ab Start …“ wählt unter den gezeigten Starts der Matrix-Spalten; vorgewählt ist der zuletzt gezeigte. */
  papierAbVorgabeLetzter: true,
  /**
   * (B5) Die Karte einer Matrix-Zelle zeigt nur belegte Felder (mit ◆ nur, solange der Gerätewert unverändert steht,
   * geraete/wkrEingang.ts herkunftGilt). Ein Gerät, das es im Register nicht mehr gibt, heißt im Eingang
   * „entkoppeltes Gerät“ (F10: im Stand steht nie ein Name).
   */
  karteNurBelegte: true,
  /**
   * (B6) `zuletzt gehört` zieht das Führungsfenster höchstens alle 5 s nach (geraete/host.ts ZULETZT_NACHZIEHEN_MS,
   * nach echter Zeit): Die Ampel kennt Stufen von 90 s und 5 min, schneller muss die Oberfläche nicht folgen.
   */
  zuletztGedrosselt: true,
  // --- W2.3 Erfassung: ◆ und „Papier ansehen“, beim Bau 21.11.2026 (bestätigt 21.11.2026) -------------------------
  /**
   * (C1) ◆ steht an JEDER Zelle, deren Wert noch der vom Gerät ist – auch wenn das Feld auf mehreren Listen steht
   * (gemeinsame Felder); der Titel nennt die Liste des Geräts. Marken („Papier ansehen“, Rückfrage) dagegen nur für die
   * Liste des Bogens. Ohne Host (kein Bedienfenster) weder ◆ noch Marken noch Nachfrage.
   */
  rauteJedeListe: true,
  /**
   * (C2) Die Nachfrage vor dem Ersetzen eines Gerätewerts (Vorrang 3) kommt bei der ersten Änderung, auch beim Leeren
   * der Zelle; der Haken „abgetippt“ und „leere Zeilen bestätigen“ fragen nicht (sie ändern keinen Gerätewert). Die
   * Antwort „Ersetzen“ gilt, bis die Zelle den Fokus verliert (A7); „Behalten“ stellt den Wert zurück. Zeitfelder
   * bekommen danach den Fokus nicht zurück (sie markierten ihren Inhalt, die nächste Ziffer überschriebe ihn).
   * Geändert nach den Prüfbefunden 21.11.2026 (E4): Bei Zeitfeldern schreibt „Ersetzen“ nichts – nur Freigabe und
   * Fokus zurück; „Behalten“ wie bisher ohne Fokus.
   */
  ersetzenFragtErsteAenderung: true,
  /**
   * (C3) Gezählt („n Zeilen: Papier ansehen“) wird jede Zeile mit Marke an der Zeile ODER an einer Zelle (Steg-Teil);
   * Rückfragen stehen getrennt daneben mit dem Verweis auf Betrieb → WKR des Bereichs (dort wird entschieden, nicht in
   * der Erfassung – ein Tippen in die Zelle entscheidet die Rückfrage nicht).
   */
  papierZahlMitZellen: true,
  /** (C4) Die Erfassung rechnet „Gerät weg“ (A5) mit einer Uhr im 30-s-Takt – die Ampel kennt Stufen von 90 s und 5 min. */
  erfassungUhrSek: 30,
  // --- W2.4 Start-Freigabe und Freigabe-Handy, beim Bau 21.11.2026 (bestätigt 21.11.2026) -------------------------
  /**
   * (D1) Die Geräteleiste der Start-Freigabe nennt JEDE Liste des Bereichs, sobald eine einen Eintrag hat – Listen
   * ohne Eintrag als ▭ (Papier). Je Liste: schlechteste Ampel ihrer Geräte, „n offen“ bzw. ✓, ⧗ wartende Zeilen, „!“
   * bei offener Rückfrage. Rot (und einmal hervorgehoben, wenn es neu so wird) bei ✕ oder „!“; kein Ton, kein Dialog.
   * Den Rückstand je Steg-Teil zeigt die Matrix, nicht die Leiste (½ wäre am Steg-Handy ohne Spalten unverständlich).
   */
  leisteAlleListen: true,
  /**
   * (D2) Die Freigabe-Sicht trägt über A9 hinaus nur zwei abgeleitete Angaben: die ZAHL offener Rückfragen (für „!“) und
   * `warnt` (am Host gerechnet, damit Handy und Bedienrechner dieselbe Grenze R anwenden). Keine Startnummer einer
   * Rückfrage, kein „Papier ab“, keine Abschlüsse.
   */
  freigabeRueckfragenNurZahl: true,
  /**
   * (D3) Die Listennamen der Freigabe-Sicht stehen in der Sprache der Anzeigetafel (wie Parcours- und Klassennamen der
   * Start-Freigabe), am Bedienrechner in der Sprache der Oberfläche (wie die Matrix).
   */
  freigabeTitelTafelSprache: true,
  /**
   * (D4) Ohne Zustandsänderung rechnet das Führungsfenster die Freigabe-Sicht alle `freigabeTaktSek` neu (die Ampel
   * altert mit der Uhr); gesendet wird nur bei geändertem Inhalt. Ein Bereich, dessen Listen alle ohne Eintrag sind,
   * schickt nichts, solange noch nichts hinausging.
   */
  freigabeTaktSek: 15,
  /**
   * (D5) „Nachfragen“ (F4, A8) fragt in der Start-Freigabe vor JEDEM Zeigen, solange eine Liste des Bereichs warnt –
   * auch aus „Anderen Starter wählen“, aus den Zurückgestellten und Nachzuholenden. „Lauf beginnen“, „Zurück“ und
   * Zurückstellen fragen nicht (sie zeigen keinen neuen Start). Am Handy genauso, sobald die Freigabe-Sicht dort ist.
   */
  nachfragenVorJedemZeigen: true,
  // --- Prüfbefunde W2, 21.11.2026 (bestätigt 21.11.2026) ------------------------------------------------------------
  /**
   * (E1) „Erledigt“ für Zellstand, Rückstand und „Papier ansehen“ (wkr/lage.ts): Haken ODER eigene Werte der Liste –
   * wie lib/erfassung.ts zeileErfasst; am Steg je Teil nur die Felder des Teils (gemeinsame Disq./Bemerkung zählen
   * nicht, wie bei der Prüfsumme). Wer vom Bogen abtippt, setzt den Haken nicht – sonst bliebe ▭ stehen und die
   * Warnung käme vor jedem Start. Die Schlange der Geräte (schlange.ts) bleibt beim Haken: Ein Wert, den der Bediener
   * in einer offenen Zeile tippt (etwa eine Disq. nach Protest), nähme dem WKR sonst die Zeile weg; was das Gerät
   * danach schickt, prüft die Übernahme gegen `vorher` (gleich → nichts, anders → Rückfrage).
   */
  abgetipptErledigt: true,
  /**
   * (E2) ◆ auch nach einer Entscheidung im Eingang: „Gerät übernehmen“ (Rückfrage; bei `vereinige` der vereinigte
   * Wert) und „Übernehmen“ (Vorschlag) schreiben die Herkunft – nur, wo danach der Gerätewert steht; Gerätename aus
   * dem Register, sonst „entkoppeltes Gerät“ (geraete/host.ts merkeEntscheid, Vorschlag §5/§6.2).
   */
  rauteNachEntscheid: true,
  /**
   * (E3) Hinweise „Papier ab“ und „weiter digital“ gehen am Steg mit Teil nur an die Geräte dieses Teils und an
   * Geräte ohne Teil (F16); „Papier ab“ nennt im Parallelslalom die Startnummer der eigenen Seite, bei leerer Seite
   * keine. Die Auswahl „Papier ab Start …“ hält die Wahl des Bedieners, auch wenn ihr Start aus den Matrix-Spalten
   * fällt (erst ein neuer Punkt räumt sie); ungewählt folgt sie dem zuletzt gezeigten.
   */
  hinweisJeTeil: true,
  /**
   * (E4) Die Freigabe „Ersetzen“ (A7) gilt nur für den Gerätewert, nach dem gefragt wurde (Zeit des
   * Herkunftseintrags): Kommt ein neuer Gerätewert in die Zelle, fragt die nächste Eingabe wieder. Rückfragen zu
   * nicht gezeigten Starts (Grund `start`) bekommen in der Erfassung ebenfalls „!“.
   */
  freigabeJeGeraetewert: true,
  // --- W3 Handy-Maske „Knöpfe“ (docs/plan-wkr-w3.md §9, G1–G16, 21.11.2026 beim Planen) ---------------------------
  // Bestätigt 21.11.2026 bis auf G1, G3, G6, G11, G13, G15 (Nutzer entschied anders, je Eintrag vermerkt).
  /**
   * (G1) Sonnenmodus (schwarz auf weiß, hoher Kontrast) ist Vorgabe jedes WKR-Geräts; Hell/Dunkel wählbar, gemerkt je
   * Gerät.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-01, P-18): Vorgabe ist der Hell/Dunkel-Modus des Geräts; der WKR kann
   * jederzeit wechseln (auch auf Sonne). Umgebaut 21.11.2026 ({@link wieGeraetVorgabe}, GF1): Vorgabe „Wie Gerät“.
   */
  sonneVorgabe: false,
  /**
   * (G2) Masken nur für Listen, deren Felder alle Katalog, Disq. oder Text sind (Steg, Vorsteg, Tor 5, Tor 5 +
   * Parcours ohne Bojen, MüB) – erkannt an den Feldarten (wkr/maske.ts maskenArt), nicht an der Listen-ID: eigene
   * Aufbauten gelten so von selbst. Listen mit Bojen, Zeit oder Punkten sind `spaeter` (W4/W5) – Bojen auf dem
   * Fahrweg haben seit W4.1 die Maske `bojen` (P1). Bestätigt 21.11.2026 (W3-02). Seit W5.3/W5.4 (22.11.2026): Knoten
   * (`pruefliste`, KN7) und Zeit (`zeit` bzw. Bojen mit Zeit-Abschnitt, {@link zeitMaske}) haben eine Maske; `spaeter`
   * bleiben nur Punkte-Felder und Bojen außerhalb des Fahrwegs auf Listen mit Lauf.
   */
  maskeNachFeldarten: true,
  /**
   * (G3, F15) Handy eine Liste, Pad zwei – nur als Hinweis am Bedienrechner; erzwungen bleibt LISTEN_JE_GERAET = 2.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-03): Handy eine, Pad zwei ist nur eine Empfehlung; mehr Listen sollen
   * gehen, auf dem Pad nebeneinander. Umgebaut 21.11.2026 ({@link listenEmpfehlung}, GF8): LISTEN_JE_GERAET = 4,
   * „Handy eine, Pad zwei“ nur noch Hinweis nach der Art des Geräts.
   */
  handyEineListe: false,
  /**
   * (G4, F14) Maskenvorgabe `maske`/`fest` an der Aufgabe; in W3 nur `knoepfe`, ohne Wahl – nur Anzeige.
   * Bestätigt 21.11.2026 (W3-04).
   */
  maskeVorgabeNurKnoepfe: true,
  /**
   * (G5) Doppeltipp-Schutz: Nach dem Abschicken bleibt die Startnummer stehen, dann wechselt sie (Blitz, Vibration),
   * und `sperreMs` lang nimmt die Maske KEINE Eingabe an – auch Codes und Disq., nicht nur den Hauptknopf (ein Tropfen
   * auf „Code 1“ ist so schlimm wie auf „Fehlerfrei“). Bis zum Feldtest 21.11.2026 stand die Nummer fest 2 s mit
   * „● gesendet“ (`weiterNachMs`) – „als ob es ein Problem gibt“; seitdem Overlay mit Quittung, siehe N1.
   * Bestätigt 21.11.2026 (W3-05).
   */
  sperreMs: 1000,
  /**
   * (N1, Feldtest 21.11.2026, Befund 13; bestätigt 21.11.2026, P-01) Nach „Fehlerfrei“/„Abschicken“ sofort ein
   * Overlay über die ganze Maske: „wird übertragen …“ (im Ausgang) bzw. „gesendet – wartet auf Bestätigung …“, mindestens
   * `uebertragenMinMs` (kein Flackern), bis zur Quittung; dann `uebernommenMs` „✓ übernommen“ (bei Rückfrage/Ablehnung
   * deren Zeichen und Wort), dann der nächste Start. Ohne Quittung nach `uebertragenMaxMs` weg (nie dauerhaft
   * gesperrt), siehe N2. Das Overlay hat keine Knöpfe (ein zweiter Tipp landet auf ihm, nicht auf der Maske);
   * „Rückgängig“ ist danach wieder erreichbar (G8: wartet die Zeile nicht mehr, öffnet es die Korrektur).
   * wkr/maske.ts wechselTakt/wechselNach, components/wkr/WkrUebertragen.vue.
   */
  uebertragenMinMs: 600,
  uebernommenMs: 800,
  uebertragenMaxMs: 3000,
  /**
   * (§5.2) Ohne Quittung nach so vielen ms im Kopf „Keine Bestätigung – Verbindung prüfen“ – nie gesperrt.
   * Bestätigt 21.11.2026 (W3-06).
   */
  ohneQuittungMs: 10_000,
  /** (§5.6) Ohne Verbindung ab so vielen Sekunden „Länger weg? Papierbogen ab Nr. x“. Bestätigt 21.11.2026 (W3-06). */
  papierHinweisSek: 300,
  /**
   * (G6) Codes „ab Klasse n“ bleiben drückbar – die Kataloge tragen die Klasse nur als Text (ein YAML-Feld `abKlasse`
   * käme später).
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-07): Codes, die in der Klasse nicht gelten, ausgegraut, aber drückbar (die
   * Besprechung kann sie für weitere Klassen freigeben). Braucht die Klasse je Code im Katalog. Umgebaut 21.11.2026
   * ({@link codesNachKlasse}, GF2).
   */
  codesAlleKlassen: false,
  /**
   * (G7) Suche nach Startnummer nur in Schlange, „danach“ und „Zuletzt“; eine Nummer außerhalb wird nicht angeboten.
   * Bestätigt 21.11.2026 (W3-08).
   */
  sucheNurBekannte: true,
  /**
   * (G8) „Rückgängig“ `rueckgaengigMs` nach dem Abschicken: Wartet die Zeile noch im Ausgang, holt sie
   * geraete/erfassen.ts holeZurueck zurück (Werte wieder im Entwurf); ist sie schon unterwegs, öffnet der Knopf die
   * Korrektur – kein automatisches Hinterherschicken. Bestätigt 21.11.2026 (W3-09).
   */
  rueckgaengigMs: 6000,
  /**
   * (§5.5) Die Leiste „Zuletzt“ zeigt die letzten so vielen eigenen Zeilen (die Liste dahinter bis `zuletzt`).
   * Bestätigt 21.11.2026 (W3-10).
   */
  zuletztLeiste: 5,
  /**
   * (G9, F13) Sprache der Maske: Vorgabe die der Liste, `de+en` → `de` (zwei Zeilen je Knopf kosten Platz im
   * Daumenbereich). Umschalten wechselt Bedientexte immer, Kataloge und Titel nur, wenn die Sicht `andere` trägt –
   * also das Regelwerk beide Sprachen hat (UIM; DM hat kein Englisch). Bestätigt 21.11.2026 (W3-11).
   * Abgelöst 28.11.2026 durch SG1/SG2 (Plan Sprachen, Scheibe A7): jede Sprache des Regelwerks, „X+en“ → X, ohne
   * `andere` – der Grundsatz (eine Sprache je Knopf, Vorgabe die der Liste) bleibt.
   */
  spracheDerListe: true,
  /**
   * (G10) Probe beim Einrichten einmal je Raum und Liste, überspringbar; nichts geht an den Bedienrechner.
   * Bestätigt 21.11.2026 (W3-12).
   */
  probeJeRaumUndListe: true,
  /**
   * (G11, F8) WKR-Name nur beim Abschluss, kein „WKR wechseln“ in W3 – wer übernimmt, schließt mit seinem Namen ab.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-13, W3-41): Name vorbelegt aus der WKR-Einteilung der Veranstaltung
   * (Parcours × Liste), unter „Mehr“ jederzeit änderbar, am Bedienrechner unter Betrieb → WKR/Geräte gezeigt; weicht er
   * von der Einteilung ab, nur ein Hinweis – übernehmen unter Veranstaltung oder auf dem Gerät überschreiben. Der
   * zuletzt eingegebene Name (G12, bestätigt) bliebe der Rückfall ohne Eintrag in der Einteilung – Auslegung
   * 21.11.2026, als WN3 bestätigt 22.11.2026 (R7-37).
   * Umgebaut 21.11.2026 (Plan docs/plan-antworten-runde3-6.md §6, {@link wkrNameNurEigeneListe} WN1,
   * {@link wkrNameImLebenszeichen} WN2, {@link wkrNameOhneEinteilung} WN3).
   */
  nameNurBeimAbschluss: false,
  /**
   * (G12) Der zuletzt eingegebene WKR-Name ist vorbelegt (Geräteablage), gelöscht mit „Raum verlassen“/Entkoppeln.
   * Bestätigt 21.11.2026 (W3-14).
   */
  nameVorbelegt: true,
  /**
   * (G13) Übung ohne Netz: erfundene Starts 1–20 ohne Namen in den Klassen des Regelwerks, Quittung nach
   * `uebungQuittungMs`, eine Beispiel-Rückfrage beim `uebungRueckfrageBei`. Start; erreichbar ohne Kopplung; nichts außer
   * der Ansicht wird abgelegt. `uebungTaktSek` ist seit 21.11.2026 nur noch der Rückfall, wenn der WKR so lange
   * nichts tut (Y1–Y3 unten); sonst kommt der nächste Start 2–6 s nach dem Abschicken.
   * Übung NICHT als Ganzes bestätigt – Nutzer 21.11.2026 (W3-15, „Das ist der Hammer“): gewünscht dazu „Übung
   * beenden/Abbrechen“ unter den Knöpfen beim Hochziehen (statt Neuladen) und die Erklärung (Starts 1–20 ohne Namen in
   * den Klassen des Regelwerks, Bestätigung kurz nach dem Senden, gelegentlich Rückfrage, Starts nach und nach) in der
   * Übung selbst. Umgebaut 21.11.2026 ({@link uebungErklaert}, GF4).
   */
  uebungQuittungMs: 300,
  uebungRueckfrageBei: 5,
  uebungStarts: 20,
  uebungTaktSek: 30,
  /**
   * (G14) Liste ohne Maske: Das Gerät sagt „Papier“ und bietet „Pausieren“ an; der Bedienrechner kennzeichnet sie beim
   * Koppeln.
   * Bestätigt 21.11.2026 (W3-16).
   */
  ohneMaskePapier: true,
  /**
   * (G15) „Nicht vorbeigekommen“ erst mit W4 (Protokoll, Reducer, Matrix); bis dahin Bemerkung oder nichts schicken.
   * Eingelöst mit W4.3 (21.11.2026, P16 – `nichtVorbei*` unten).
   * NICHT bestätigt in dieser Form – Nutzer 21.11.2026 (W3-17): „nicht vorbeigekommen“ ist Disq. J (Parcours verlassen
   * bzw. falscher Parcours), kein eigenes Kennzeichen; W4.3 baute ⊘. Umgebaut 21.11.2026 ({@link nichtVorbeiAlsJ},
   * GF10/GF11): J, wo die Liste J kennt, sonst ⊘.
   * NICHT mehr gültig 24.11.2026: „nicht vorbeigekommen“ gibt es nicht mehr – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeigekommenErstW4: false,
  /**
   * (G16) Band „Liste abschließen“, sobald der eigene Punkt nicht mehr läuft und nicht abgeschlossen ist; unter „Mehr“
   * immer.
   * Bestätigt 21.11.2026 (W3-18).
   */
  abschlussBand: true,
  // --- W3.1 beim Bau, 21.11.2026 (H1–H5 bestätigt 21.11.2026) ---
  /**
   * (H1) Ein Disq.-Buchstabe in der Maske ist ein Schalter (zweiter Tipp nimmt ihn wieder heraus) und steht im
   * Disq.-Feld in Tipp-Reihenfolge („A, X“ – so lässt sanitizeDisq ihn unverändert); hat die Liste kein eigenes
   * Disq.-Feld, gehen die Buchstaben in das erste Code-Feld des Teils (normalizeCodeCell sortiert sie dort).
   * Bestätigt 21.11.2026 (W3-19).
   */
  disqAlsSchalter: true,
  /**
   * (H2) Ein Code-Tipp zählt +1 („2x20“); „↩ Rückgängig“ nimmt den letzten Tipp – Code ODER Disq. – zurück, der
   * Text der Bemerkung zählt nicht als Tipp (er hat sein eigenes Feld). Bestätigt 21.11.2026 (W3-20).
   * Nutzer 24.11.2026: Der Knopf heißt „↶ Rückgängig“ (en „↶ Undo“), vorher „− letzte zurück“; seitdem zählt ein Code
   * höchstens bis zu seinem `max` (CM1–CM4).
   * Nutzer 26.11.2026 (R11-30 (2)): „Der Pfeil … soll nach links und nicht nach unten zeigen“ – „↩ Rückgängig“ (en
   * „↩ Undo“). Der Pfeil ist eine Zeichnung im Knopf (components/wkr/WkrFuss.vue `.wkr-pfeil`), kein Schriftzeichen:
   * ↩ (U+21A9) fehlt in den Schriften der App (system-ui, Roboto, Segoe UI, Helvetica, Arial – geprüft 26.11.2026) und
   * käme auf Handys als buntes Emoji. Der Text heißt nur „Rückgängig“; „Rückgängig“ in der Leiste „Zuletzt“ (G8) trug
   * nie ein Zeichen und bleibt so. Angeglichen 27.11.2026: auch „Rückgängig“ („Undo“) im Aufbau-Assistenten (Bojen im
   * Bild zuordnen, components/ZuordnungImBild.vue) trägt den gezeichneten Pfeil nach links statt ↶ – bestätigt
   * 27.11.2026 (R12-18 (2)).
   */
  zurueckLetzterTipp: true,
  /**
   * (H3) Schlange je Steg-Teil auf dem Gerät: Eine eigene Zeile nimmt den Start nur aus der Schlange IHRES Teils
   * (eine Zeile ohne Teil aus beiden); ein Gerät für den ganzen Steg behält den Start in der gemeinsamen Schlange,
   * bis beide Teile erledigt sind (eigene Zeile oder `teile` der Sicht). Bestätigt 21.11.2026 (W3-21).
   */
  schlangeJeTeil: true,
  /**
   * (H4) Entwürfe liegen im Ausgang (36 h, gehen mit „Raum verlassen“), je Liste, Start und Teil; `schicke` räumt den
   * Entwurf dieses Starts und Teils. Nach dem Entzug bleiben sie lesbar (zum Übertragen aufs Papier).
   * Bestätigt 21.11.2026 (W3-22).
   */
  entwurfImAusgang: true,
  /**
   * (H5) Die Übungs-Sicht nimmt die Sprache des Regelwerks (DM deutsch, UIM englisch) wie eine echte Liste.
   * Bestätigt 21.11.2026 (W3-23). Abgelöst 28.11.2026 durch SG5 (Übung in der Gerätesprache, wenn das Regelwerk sie
   * hat; sonst weiter die des Regelwerks).
   */
  uebungSpracheRegelwerk: true,
  // --- W3.2 Bedienrechner: Liste zuweisen (beim Bau 21.11.2026, J1–J5; J4, J5 bestätigt 21.11.2026, J1–J3 nicht) ---
  /**
   * (J1) „Maske folgt – Papier“ beim Zuweisen (wkr/maske.ts listeMitMaske): eine Liste hat in W3 eine Maske, wenn
   * JEDE Klasse der Starter, die sie hat, nur Katalog/Disq./Text trägt; ohne Starter zählen alle Klassen der Liste.
   * Offen – Nutzer 21.11.2026 (W3-24) meldete statt einer Antwort einen Befund: Bekommt ein Gerät ohne Liste eine
   * Liste, bleibt es auf „verbinde zum Bedienrechner“, bis man neu lädt – soll von selbst gehen und/oder per Knopf.
   * Umgebaut 21.11.2026 ({@link ersteListeOhneNeuladen}, GF6). J1 selbst gilt weiter.
   */
  maskeNachStarterKlassen: true,
  /**
   * (J2) Der Hinweis „Handy: eine Liste“ (G3) richtet sich nach dem Gerätenamen: Das Register kennt keine Geräteart,
   * der Name ist aber bis zum Umbenennen die übersetzte Art (geraete.name.iphone / android-handy, de oder en).
   * Ein umbenanntes Handy bekommt den allgemeinen Hinweis „Handy eine, Pad höchstens zwei“.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-25): Das Gerät teilt seine Art beim Koppeln mit, der Bedienrechner
   * speichert sie im Register (Anzahl der Listen bleibt Empfehlung, W3-03). Umgebaut 21.11.2026 ({@link artBeimKoppeln},
   * GF7).
   */
  handyNachName: false,
  /**
   * (J3) Mit nur einem Parcours ist die Start-Freigabe beim Koppeln vorgewählt (wie seit E7) – aber nur, solange keine
   * WKR-Liste gewählt ist: Ein Handy für eine Liste bekommt die Freigabe nur, wenn man sie ausdrücklich anhakt.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-26): Die Start-Freigabe ist nie vorgewählt, sie ist ein Recht wie die
   * Listen (hatte verwirrt). Umgebaut 21.11.2026: nie vorgewählt (components/betrieb/GeraeteKoppeln.vue).
   */
  freigabeVorwahlOhneListe: false,
  /**
   * (J4) Beim Koppeln genau eine Liste (oder keine); eine zweite gibt erst die Geräteliste (F15, Pad). Teil: Vorgabe
   * „ganz“.
   * Bestätigt 21.11.2026 (W3-27).
   */
  koppelnEineListe: true,
  /**
   * (J5) Verweis „Gerät koppeln“ in der Matrix an jeder Liste ohne Gerät – auch ohne offenen Raum (er führt dann zu
   * „Gerätebetrieb einschalten“) und auch bei Listen ohne Maske (dort steht beim Koppeln „Maske folgt – Papier“).
   * Bestätigt 21.11.2026 (W3-28).
   */
  koppelnVerweisImmer: true,
  // --- W3.3 Handy-Maske „Knöpfe“ mit Rahmen (beim Bau 21.11.2026, K1–K9; bis auf K7 bestätigt 21.11.2026) ---
  /**
   * (K1) Disq. auf dem Handy: Der erste Tipp merkt den Buchstaben nur vor („noch einmal tippen“), der zweite setzt ihn;
   * ein gesetzter geht mit EINEM Tipp wieder heraus. X fragt danach noch einmal groß (F5). components/wkr/WkrDisq.vue.
   * Bestätigt 21.11.2026 (W3-29).
   */
  disqZweiterTipp: true,
  /**
   * (K2) Gesperrt (inert + Prüfung in jedem Tipp) ist die Mitte samt Ausweichen und der Fuß vom Abschicken bis zum
   * Ende von `sperreMs` nach dem Wechsel – auch während des Overlays (N1), nicht erst nach dem Wechsel (sonst landete
   * ein Tipp auf dem schon gesendeten Start). „Zuletzt“, „Rückgängig“ und die Bänder liegen außerhalb (seit N1 vom
   * Overlay verdeckt, solange es steht); eine Korrektur oder „Rückgängig“ beendet den Takt.
   * Bestätigt 21.11.2026 (W3-30).
   */
  sperreAuchGesendet: true,
  /**
   * (K3) Nach dem Entzug bleibt die Erfassung des Geräts offen (kein stop), damit nicht abgeschickte Entwürfe lesbar
   * bleiben (§5.6 „auf Papier übertragen“); sie schickt dann nichts mehr (erfassen.ts ohneListen). Gestoppt wird beim
   * Unmount, beim Entkoppeln und wenn GeraetFreigabe ein anderes Gerät öffnet. Bestätigt 21.11.2026 (W3-31).
   */
  erfassungBleibtNachEntzug: true,
  /**
   * (K4) Der Entwurf geht bei JEDEM Tipp in den Ausgang (nicht erst beim Wechsel) – so überlebt er auch ein Neuladen
   * mitten im Start.
   * Bestätigt 21.11.2026 (W3-32).
   */
  entwurfJeTipp: true,
  /**
   * (K5) Pausiert/abgemeldet zeigt statt ausgegrauter Codes nur das große Band „Papierbogen gilt“ mit „Weiter digital“
   * (Zuletzt bleibt für Korrekturen) – ausgegraute Knöpfe verleiten in der Sonne zum Tippen.
   * Bestätigt 21.11.2026 (W3-33).
   */
  pauseOhneKnoepfe: true,
  /**
   * (K6) Gerät mit Start-Freigabe UND Liste: unten Reiter „Freigabe“ / Listenname, Vorgabe „Freigabe“ (Steg b vor Steg
   * a).
   * Bestätigt 21.11.2026 (W3-34).
   */
  reiterFreigabeZuerst: true,
  /**
   * (K7) „So lassen“ an einer Rückfrage/Ablehnung legt das Band nur auf dem Gerät weg – keine Nachricht; der Bediener
   * entscheidet ohnehin.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-35): Der Bedienrechner soll erfahren, dass der WKR „So lassen“ gewählt hat
   * (sonst kein Feedback auf die Rückfrage). Umgebaut 21.11.2026 ({@link soLassenAmBedienrechner}, GF5).
   */
  soLassenNurLokal: false,
  /**
   * (K8) Ziffernfeld der Suche mit einer Taste je Buchstaben vor den bekannten Startnummern (Schlange, „danach“,
   * „Zuletzt“): „E“ (E01), auch „D“ (Buchstabe der Klasse E, AppState.dolphinPraefix; seit 24.11.2026 auch unter DM) – Prüfbefund W3 21.11.2026,
   * vorher nur „E“. Verglichen wird ohne führende Nullen und ohne Groß/Klein („e1“ = „E01“, „d3“ = „D03“). Gesucht wird
   * in Schlange und „danach“ des gewählten Teils, dann in „Zuletzt“. Bestätigt 21.11.2026 (W3-36).
   */
  sucheMitE: true,
  /**
   * (K9) Hauptknopf mit Einträgen: „Abschicken · 5 Pkt. · Disq. P“ (Punkte nur der Codes, Disq. als Buchstaben), nur
   * Disq.: „Abschicken · Disq. A“; am Steg „Abschicken Ablegen · …“. Die Maske spricht die Sprache der Liste (tIn),
   * die Reiter der Freigabe die des Geräts. Bestätigt 21.11.2026 (W3-37).
   */
  hauptknopfMitDisq: true,
  // --- W3.4 Abschluss, Ansicht, Probe, Übung (beim Bau 21.11.2026, L1–L9; bis auf L3, L4 bestätigt 21.11.2026) ---
  /**
   * (L1) Korrektur aus der Prüfansicht („Liste abschließen“) nur für Starts, deren neueste eigene Zeile noch in
   * „Zuletzt“ steht (≤ `zuletzt` Zeilen) – der Kern korrigiert über die Zeilennummer. Ältere Zeilen stehen nur zum Lesen da.
   * Bestätigt 21.11.2026 (W3-38).
   */
  pruefKorrekturNurZuletzt: true,
  /**
   * (L2) Band „Liste abschließen“ (G16) konkret: der letzte eigene Punkt (neueste eigene Zeile) ist nicht der laufende
   * der Sicht – der nächste Lauf begann mit dem Zeigen seines ersten Starts – oder Schlange und „danach“ sind leer;
   * nicht bei Papier-Modus, abgeschlossenem Punkt (am Steg des eigenen Teils) oder eigenem Abschluss unterwegs/angenommen.
   * Bestätigt 21.11.2026 (W3-39).
   */
  abschlussBandRegel: true,
  /**
   * (L3) „Mehr → Liste abschließen“ nahm den Punkt des Bands, sonst den laufenden, sonst den letzten eigenen.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-40): „Mehr → Liste abschließen“ ist unklar (warum mitten im Lauf, gilt für
   * alle Klassen) – herausnehmen oder den Zweck erklären. Umgebaut 21.11.2026 (AM10, {@link abschlussNurBand}): der
   * Eintrag unter „Mehr“ ist weg, abgeschlossen wird nur über das Band nach dem Lauf.
   */
  abschlussPunktWahl: false,
  /**
   * (L4) Der WKR-Name wird beim Abschicken des Abschlusses gemerkt (auch wenn der Bedienrechner ihn ablehnt) – in der
   * Übung nie (dort bleibt nur die Ansicht, G13).
   * Offen – Nutzer 21.11.2026 (W3-41) fragte nach; durch W3-13 überholt (Name aus der Einteilung, unter „Mehr“
   * änderbar). Seit dem Umbau 21.11.2026 nur noch der Rückfall G12 für Listen OHNE Eintrag in der Einteilung (WN3):
   * Der beim Abschluss eingegebene Name wird weiter gemerkt und dort vorbelegt.
   */
  nameBeimAbschicken: true,
  /**
   * (L5) Sprache: Die Wahl der Sprache der Liste heißt „keine eigene Wahl“ (das Gerät folgt dann der Liste); eine
   * andere Wahl gilt für alle Listen des Geräts. Zweisprachige Liste (`de+en`): Vorgabe deutsch (G9).
   * Bestätigt 21.11.2026 (W3-42). Abgelöst 28.11.2026 durch SG2 (dieselbe Regel für jede Sprache, „X+en“ → X).
   */
  spracheListeOhneWahl: true,
  /**
   * (L6) Probe nur, wenn die Liste eine Maske hat (wkr/maske.ts probeMaske – erste Klasse mit Maske); Steg ganz übt
   * das Ablegen; Vorsteg ohne X nur „In Ordnung“. Übersprungen zählt als erledigt. In der Übung kommt sie nie von
   * selbst, nur über „Mehr → Probe“ (und wird dort nicht abgelegt). Bestätigt 21.11.2026 (W3-43).
   */
  probeNurMitMaske: true,
  /**
   * (L7) Übung: Adresse `#/uebung` in jeder Sprache gleich (fest im Koppel-Formular); die Wahl spricht die Sprache der
   * Geräte-Oberfläche, die Maske die des Regelwerks (H5). Verweis auch ohne Kopplung („Kein Gerät“/„entkoppelt“);
   * „Übung verlassen“ führt zur Wahl zurück, „Zum Koppeln“ nach `#/geraet`. Bestätigt 21.11.2026 (W3-44).
   */
  uebungAdresseFest: true,
  /**
   * (L8) „Mehr“ steht auch in Zuständen ohne Arbeit (außer „Verbinde …“): Ansicht, Sprache, Probe, Abschluss bleiben
   * erreichbar.
   * Bestätigt 21.11.2026 (W3-45).
   */
  mehrAuchInRuhe: true,
  /**
   * (L9) Eine eigene Zeile ohne Eintrag mehr im Ausgang gilt in der Prüfansicht als „✓ übernommen“ (nur Quittiertes
   * verlässt ihn).
   * Bestätigt 21.11.2026 (W3-46).
   */
  pruefOhneStufeUebernommen: true,
  // --- Prüfbefunde W3 (21.11.2026, M1–M6; bis auf M5 bestätigt 21.11.2026) ---
  /**
   * (M1) Gemeinsame Felder des Stegs (Disq., Bemerkung) merkt das Gerät je Teil: `vorher` einer Zeile eines Teils kommt
   * für sie nur aus Zeilen DIESES Teils; leer und ohne eigenes `vorher` gehen sie gar nicht hinaus. Am Bedienrechner
   * vereinigt `vereinige` (Disq. nur dazu, Wegfall = Rückfrage `entfernt`). Der Stand ohne Teil (Prüfsumme, Prüfansicht
   * des ganzen Stegs) vereinigt beide Teile wie der Bedienrechner. Vorher löschte ein Gerät für den ganzen Steg mit
   * „Anlegen OK ✓“ still die Disq. und Bemerkung seines Ablegens. Bestätigt 21.11.2026 (W3-47).
   */
  gemeinsameFelderJeTeil: true,
  /**
   * (M2) Korrektur: Entwurf und „alt“ im Dialog aus dem eigenen Stand des Starts und Teils (Kern `stand(z)`), nie aus
   * den Zellen der Zeile – Korrekturzeilen tragen nur das Geänderte. Bestätigt 21.11.2026 (W3-48).
   */
  korrekturAusStand: true,
  /**
   * (M3) Ein vorgemerkter Disq.-Buchstabe (K1) gilt nur für diesen Start und Teil (WkrDisq je Start neu); in der Sperre
   * nach dem Abschicken merkt ein Tipp nichts vor. Bestätigt 21.11.2026 (W3-49).
   */
  disqVormerkenJeStart: true,
  /**
   * (M4) Bedienung über den Neuaufbau der Maske hinweg (Reiter Freigabe ↔ Liste, zwei Listen): „getrennt seit“ und
   * „wartend seit“ zählt der Kern (Wanduhr), „So lassen“ und „behalten“ hält ein Gedächtnis je Quelle und Liste im
   * Arbeitsspeicher (components/wkr/gedaechtnis.ts) – nach dem Neuladen der Seite kommen sie wieder.
   * Bestätigt 21.11.2026 (W3-50).
   */
  gedaechtnisUeberReiter: true,
  /**
   * (M5) Bildschirm: Der Fuß mit dem Hauptknopf klebt unten (sticky); „Rückgängig“ steht in der Zeile der Leiste
   * „Zuletzt“ (feste Höhe), „Keine Bestätigung“ legt sich über den Kopf – was ohne Tipp kommt und geht, verschiebt die
   * Codes nicht. Das rote „Keine Verbindung“, Hinweise des Bedienrechners, verwaiste Entwürfe und das Abschluss-Band
   * stehen weiter im Fluss (selten, und sie brauchen ihre Knöpfe). Auf niedrigen Bildschirmen (≤ 700 px hoch) ist die
   * Startnummer 80 px statt 96 px groß.
   * NICHT bestätigt – Nutzer 21.11.2026 (W3-51): Der Umschalter Ablegen/Anlegen (Gerät für den ganzen Steg) muss immer
   * sichtbar sein, sonst weiß man nicht, dass im anderen Teil jemand wartet – gern mit Zeichen „fertig/offen“ je Teil.
   * Sonst bleibt M5. Umgebaut 21.11.2026 ({@link stegReiterImmer}, GF3).
   */
  bildschirmOhneNachrutschen: true,
  /**
   * (M6) Entwürfe nach dem Entzug: mit Titel und Bereich der Liste, Steg-Teil und Feldüberschriften, wie die Sicht sie
   * beim Ablegen nannte (im Ausgang mitgemerkt, `papier`) – nie ein Name. Bestätigt 21.11.2026 (W3-52).
   */
  entwurfFuersPapier: true,
  // --- Feldtest mit echtem Handy (21.11.2026, Befunde 1–4, 10, 11, 13, 14; N1–N7; bis auf N4 bestätigt 21.11.2026) ---
  // N1 steht bei den Zahlen oben (uebertragenMinMs, uebernommenMs, uebertragenMaxMs).
  /**
   * (N2) Ohne Quittung nach `uebertragenMaxMs`: Overlay weg, über dem Kopf (wie „Keine Bestätigung“, ohne die Codes
   * zu verschieben) „Start n gesendet – Bestätigung folgt“, bis die Zeile eine Antwort hat; ab `ohneQuittungMs`
   * übernimmt „Keine Bestätigung – Verbindung prüfen“. Bestätigt 21.11.2026 (P-02).
   */
  bestaetigungFolgtBand: true,
  /**
   * (N3) Nie abgeschnittener Text (Befund 1): Umbruch überall, Silbentrennung nach Sprache, Nummern brechen nie; Code-
   * Knopf mit fester Spalte für Nummer und Zähler (der erste Tipp verschiebt nichts), Punkte neben dem Text, notfalls
   * darunter; Fuß: Nebenknöpfe höchstens 45 % der Breite. Ausnahme bleibt die Leiste „Zuletzt“ (M5: eine Zeile fester
   * Höhe, rechts fallen ältere Nummern weg – die Liste dahinter zeigt alle). Bestätigt 21.11.2026 (P-17).
   */
  textNieAbschneiden: true,
  /**
   * (N4) Farben (Befunde 2, 11): Ursache waren gleichnamige Klassen in styles/app.css, die nach wkr-geraet.css geladen
   * werden und gewannen (Leiste „Zuletzt“ bekam unter System-Dunkelmodus die dunkle Fläche der App). Klassen der Maske
   * gibt es nur noch in wkr-geraet.css (Test), jede Fläche setzt Grund UND Schrift, `color-scheme` folgt dem Modus der
   * Maske, nie dem System.
   * Teil „color-scheme folgt dem Modus der Maske, nie dem System“ NICHT bestätigt – Nutzer 21.11.2026 (P-18):
   * Hell/Dunkel des Geräts ist Vorgabe (für Geräteeigentümer „heilig“), abändern darf der WKR. Klassen nur in
   * wkr-geraet.css bleibt. Umgebaut 21.11.2026 (GF1): `color-scheme` folgt weiter der Maske, die Maske aber ohne Wahl
   * dem System (components/wkr/systemModus.ts).
   */
  farbenNurMaske: true,
  /**
   * (N5) Ende der Probe (Befund 4): „Probe fertig. Ab jetzt wird gesendet: …“ mit „Los geht's“ und klein „Probe
   * wiederholen“; das gelbe Band sagt dann „Probe beendet“. In der Übung statt „wird gesendet“ „gesendet wird nichts“.
   * Bestätigt 21.11.2026 (P-15).
   */
  probeEndeSatz: true,
  /**
   * (N6) Umschaltknopf im Fuß (Befund 10) nennt das Ziel: „DISQ“ bei offenen Codes, „FEHLER“ bei offenen
   * Disq.-Buchstaben (englisch „PENALTY“, kurz für schmale Handys); über der offenen Liste steht „Disq.“ wie „Fehler“
   * über den Codes. „Nr.“ heißt „Andere Startnummer …“ und steht über die volle Breite (Befund 3).
   * Bestätigt 21.11.2026 (P-16).
   */
  umschaltenNenntZiel: true,
  /**
   * (N7) Bildschirm (Befund 14a): Kann die Maske den Bildschirm nicht wach halten (lib/wachBleiben.ts: http ohne
   * Zertifikat, altes Gerät, Energiesparen), steht oben ein gelbes Band mit dem Tipp „Display-Zeit am Handy
   * verlängern“; „Ausblenden“ gilt bis zum Neuladen der Seite (nicht gemerkt – am nächsten Tag soll es wieder da sein).
   * Bestätigt 21.11.2026 (P-14).
   */
  wachHinweisInMaske: true,
  // --- Feldtest 21.11.2026, Start-Freigabe (Befunde 8, 9, 12; N9, N10 bestätigt, N8 neu gefasst) ---
  /**
   * (N8, Befund 8, ändert F4/A4) Die Start-Freigabe fragt schon ab EINEM offenen Start nach („Mann-über-Bord hat 604
   * noch nicht abgeschickt – trotzdem weiter?“), Vorgaben `rueckstandVorgabe` 1 und `warnungVorgabe` „nachfragen“.
   * Hart gesperrt wird nie: Ein Gerät kann ausfallen, der Bediener entscheidet; „Papier ab“ bleibt der Weg, eine Liste
   * aufs Papier zu nehmen. Das Freigabe-Handy fragt genauso (`warnt` und `warnung` rechnet der Host, D2).
   * Prüfbefund 21.11.2026, OFFEN (dem Nutzer vorgelegt): Der gerade gezeigte Start zählt schon als offen. Bei Listen,
   * die erst abschließen können, wenn das Boot den Parcours verlassen hat (Mann-über-Bord, Tor 5, Steg-Anlegen),
   * käme mit 2–3 Booten auf dem Wasser vor JEDEM „Nächster Start“ die Frage – Gewöhnung an den Dialog. Denkbar: R je
   * Listenart (1 für Ablegen/Vorsteg, 2 für Listen mit Boot auf dem Wasser) oder der zuletzt gezeigte Start zählt
   * nicht, solange er läuft. Bis zur Entscheidung gilt R = 1 für alle Listen; wer es lockerer will, stellt R höher.
   * Für das Steg-Anlegen entschieden vom Nutzer 21.11.2026 (Steg-Zeitversatz, {@link stegAnlegenNachlaufend}): Der
   * Start im Boot zählt dort nicht. Mann-über-Bord und Tor 5 bleiben offen.
   * Ein W2-Stand mit der alten Vorgabe 2/„warnen“ wird beim Laden einmal auf 1/„nachfragen“ gehoben
   * (state/reducer/betrieb.ts WKR_VORGABE_FASSUNG), sonst wirkte N8 bei schon angelegten Veranstaltungen nicht.
   * Neu gefasst vom Nutzer 21.11.2026 (P-03, P-04; P-05 Hebung bestätigt): Die Start-Freigabe gilt nur dem Parcours,
   * nie Steg oder Vorsteg (laufen autark). Gezeigter Start → Ampel grün; ab der Durchfahrt Start/Ziel rot, rot auch
   * nach dem Verlassen, bis alle Parcours-WKR abgeschickt haben; dann der Nächste. Auto-Modus „weiter, wenn alle
   * abgeschickt“ nur, wenn alle Parcours-Listen ein Gerät haben. Umgebaut 21.11.2026 (AM5, {@link nachfrageNurParcours}):
   * Steg und Vorsteg warnen nie; für die Parcours-Listen zählt der gezeigte Start erst ab rot.
   */
  nachfrageAbEinem: false,
  /**
   * (N9, Befunde 9 und 12) Das Zeichen eines Feldes der Geräteleiste nennt den ERFASSUNGSSTAND, nicht die Verbindung:
   * ✓ fertig (grün, nichts offen), ⧗ wartet n (gelb/orange), ✕ Gerät weg (rot, schlechteste Ampel `weg` – auch wenn
   * noch etwas offen ist), ▭ Papier (kein Eintrag, Modus Papier, pausiert, abgemeldet). Die Verbindung steht klein
   * dahinter (● ◐ ○, ohne Gerät „–“); der grüne Punkt neben „1 offen“ las sich als „fertig“. Zeilen, die laut
   * Lebenszeichen noch im Gerät warten (A11), heißen „n im Gerät“ – ⧗ ist jetzt „wartet“.
   * Prüfbefund 21.11.2026: Digital und aktiv mit offenen Starts, aber OHNE Gerät (nie gekoppelt, entzogen) – da sendet
   * niemand, „⧗ wartet“ hieße „kommt gleich“. Also wie „Gerät weg“: ✕ rot, Text „kein Gerät · wartet n“.
   * Bestätigt 21.11.2026 (P-06, P-07).
   */
  leisteZeichenNachStand: true,
  /**
   * (N10, Befund 8) Der Dialog nennt je warnender Liste, welche Startnummern noch nicht abgeschickt sind; Titel
   * „Trotzdem weiter?“, Knopf „Trotzdem weiter“. Die Fokus-Vorgabe bleibt „Abbrechen“ (ein Enter zeigt nicht still).
   * Bestätigt 21.11.2026 (P-08).
   */
  frageNenntNummern: true,
  /**
   * (Befund 15, Prüfbefund 21.11.2026) Je Gerät sendet nur EIN Tab: der zuletzt geöffnete (geraete/tabWache.ts). Zwei
   * Tabs derselben Kopplung hielten je eine Sende-Schlange; kam die höhere Nummer des einen vor der niedrigeren des
   * anderen an, verwarf der Host die niedrigere still – ✓ am Handy, offen am Bedienrechner. Der ältere Tab zeigt
   * „In einem anderen Tab geöffnet“ mit „Hier weitermachen“. Bestätigt 21.11.2026 (P-09).
   */
  einTabSendet: true,
  // --- Feldtest 21.11.2026, nach dem Neuladen und „Bitte Nr. prüfen“ (N11–N13, bestätigt 21.11.2026) ---------------
  /**
   * (N11, Befund mit Bild: nach dem Neuladen sofort roter Kasten „Keine Verbindung – weiter erfassen, 0 Zeilen
   * warten“, „○ getrennt“ und „geschätzt (ohne Verbindung)“, obwohl nur der Aufbau lief) In den ersten
   * `verbindeKarenzSek` nach dem Öffnen der Erfassung zeigt die Maske neutral „◌ verbinde …“ – kein Rot, keine
   * geschätzten Starts. Rot erst, wenn die Karenz ohne Verbindung um ist oder eine bestehende Verbindung abreißt
   * (geraete/erfassen.ts `verbindung`). 12 s: Der Aufbau (WebSocket, Abo mit `since`, Begrüßung) dauert im Mobilnetz
   * meist 1–5 s; ein Funkloch, das länger dauert, soll der WKR bald sehen. 21.11.2026, bestätigt 21.11.2026 (W4-01).
   */
  verbindeKarenzSek: 12,
  /**
   * (N12, selber Befund) Die Zahl wartender Zeilen steht nur, wenn sie größer als 0 ist – „0 Zeilen warten“ hieß nichts
   * und las sich wie ein Fehler. Ohne wartende Zeile sagt das Band nur „Keine Verbindung – weiter erfassen“.
   * 21.11.2026, bestätigt 21.11.2026 (W4-02).
   */
  wartendNurUeberNull: true,
  /**
   * (N13, Nutzer: „Da kommt nur eine gelbe Meldung und ein Gesehen-Button. Ich komme aber nicht in diese Startnummer
   * rein.“) „Bitte Nr. prüfen“ vom Bedienrechner zeigt auf dem Handy „Bediener bittet: Start 601 prüfen“ mit dem
   * Hauptknopf „601 öffnen“: schon gesendet → Korrektur mit den bisherigen eigenen Werten (`stand(z)`); noch offen in
   * der Schlange bzw. „danach“ → Eingabe dieses Starts; auf dem Gerät unbekannt → Suche mit 601 vorbelegt (und dem
   * Satz „nicht in der Folge“). Gesendet geht vor offen, außer die eigene Zeile wurde abgelehnt (dann steht der Start
   * wieder offen). Das Öffnen meldet den Hinweis zugleich als gesehen – der WKR hat reagiert; „Gesehen“ steht klein
   * daneben für „schon erledigt“. 21.11.2026, bestätigt 21.11.2026 (W4-03).
   */
  pruefenOeffnet: true,
  // --- W4 Bojen-Maske (docs/plan-wkr-w4.md §10, P1–P15 und P17; 21.11.2026 beim Planen bzw. Bau W4.1) -------------
  // Bestätigt 21.11.2026 bis auf P9 (überholt, W4-12) und P10 (W4-13); P15 nicht gefragt, weiter offen.
  /**
   * (P1) Bojen-Maske an den Feldern erkannt: Ein `buoy`-Feld ist eine Boje der Maske, wenn seine Kennung auf dem
   * Fahrweg (config/kurzform.ts FAHRWEG) oder dem Parallel-Fahrweg (wkr/bojen.ts PARALLEL_FAHRWEG) liegt; sonst
   * (Knoten, eigene ausführliche Aufbauten) bleibt die Liste Papier. Listen mit Zeit- oder Punktfeldern bleiben
   * `spaeter` (W5) – seit W5.4 (22.11.2026, {@link zeitMaske}) nur noch die mit Punktfeldern. Gemischte Listen (Bojen + Einfahrt Tor 5 / MüB, Disq., Bemerkung) bekommen EINE Maske.
   * 21.11.2026, bestätigt 21.11.2026 (W4-04).
   */
  bojenAmFahrweg: true,
  /**
   * (P2, F2) Schalter und Zähler: Zähler nur die Torbojen von Tor 5 (je Richtung ein Feld); Start/Ziel, Tore 1–4,
   * Speedbojen und die Bojen des Parallelslaloms sind Schalter. Unter UIM gleich (Regel 960 Pkt. 5.3 nennt nur
   * „Touching of a buoy“; die Spalten sind dieselben). 21.11.2026, bestätigt 21.11.2026 (W4-05).
   */
  zaehlerNurTor5: true,
  /**
   * (P3) Tor 1 auf der Rückfahrt: zwei Zeilen mit je einem Schalter je Boje (Felder `t1b`, `t1c`); die zweite
   * („2. Durchfahrt“, `durchfahrt: 2`) an ihrem Platz nach Sp. 2 – kein Zähler 0–2, weil der Bogen zwei Spalten hat.
   * 21.11.2026, bestätigt 21.11.2026 (W4-06).
   */
  tor1ZweiZeilen: true,
  /**
   * (P4) Punkte je Berührung fest 5 – DM „je Boje und je Fahrtrichtung 5“, „Tor 5 … je Boje und Berührung 5“, UIM
   * „Touching of a buoy 5“ (Regelwerk `direktpunkte`, wkr/bojen.test.ts vergleicht). Zellwert = Punkte („5“, Zähler
   * „10“), wie auf dem Papier. 21.11.2026, bestätigt 21.11.2026 (W4-07).
   * Auftrag W4-07 (Nutzer: „Früher hatten wir 10 Punkte pro Boje“) geprüft 21.11.2026: dm-2026.yaml `direktpunkte` 5 je
   * Boje und Fahrtrichtung bzw. je Berührung an Tor 5 (Reglement C5 b, c), uim-2026.yaml „Touching of a buoy“ 5 –
   * nirgends 10.
   */
  bojenPunkte: 5,
  /**
   * (P5) Ein Zähler nimmt höchstens so viele Tipps je Feld an (danach sagt der Knopf es kurz); zurück nur über
   * „↩ Rückgängig“. 9 × 5 = 45 Punkte an einer Torboje – mehr ist am Wasser nicht zu sehen, ein Hänger am Knopf
   * soll keine Zahl erzeugen, die keiner bemerkt. 21.11.2026, bestätigt 21.11.2026 (W4-08).
   */
  bojenZaehlerMax: 9,
  /**
   * (P6) Fahrtfolge: Zeilen nach FAHRWEG, nicht nach den Spalten des Bogens (frontal135 hat dieselbe Folge wie
   * gate135, obwohl der Bogen Tor 5 rück vor hin stellt); Katalog-Abschnitte an ihrem Platz – Einfahrt Tor 5
   * zwischen Tor 5 hin und rück (zählt zum Hinweg), MüB nach Tor 1 R (Rückweg), ein Katalog ohne Platz ans Ende.
   * Parallelslalom: Folge der Spalten, Boje 5 (Wende) zum Hinweg. 21.11.2026, bestätigt 21.11.2026 (W4-09).
   */
  fahrtfolge: true,
  /**
   * (P7) Seiten nach Blick: zwei Knopfspalten in der Reihenfolge der Unterspalten auf dem Bogen dieser Liste (die
   * Kurzform ordnet sie nach `blick`; maßgeblich ist die erste Spalte mit zwei verschiedenen Bojen); Einzelboje in der
   * Spalte ihrer Seite; Speedboje, Parallel-Bojen 1–5 und Listen ganz ohne zweibojiges Tor volle Breite. Beschriftung
   * = Kopf der Unterspalte wie auf dem Bogen (Beschriftungsschema wirkt von selbst). 21.11.2026, bestätigt 21.11.2026
   * (W4-10).
   */
  seitenNachBlick: true,
  /**
   * (P8) Umschalter Hinweg/Rückweg erst bei MEHR als so vielen Zeilen (Halte + Codes der Katalog-Abschnitte) der
   * Klasse – gate135 Klasse 4 (7 Zeilen) ohne, Klassen 5–7 mit. Wechselt nie von selbst; neuer Start auf „Hinweg“,
   * ein Start mit Entwurf auf seiner letzten Seite; Zahl der Einträge je Seite am Reiter (wkr/maske.ts eintraegeAuf).
   * 21.11.2026, bestätigt 21.11.2026 (W4-11).
   */
  bojenZeilenEineSeite: 7,
  /**
   * (P9, ersetzt durch U1 am 21.11.2026) Bis dahin: Disq. auf Bojen-Listen immer ins Disq.-Feld der Liste, kein „an
   * welcher Boje?“. Der Nutzer fragte am 21.11.2026 („Was ist der Stand mit den Disq. und der Zuordnung an die Boje?
   * Aktuell kann ich das noch nicht eingeben.“) – seitdem gilt {@link WKR_ANNAHMEN.disqAnBoje}. Disq. ohne Boje
   * gehen weiter über den DISQ-Knopf ins Disq.-Feld.
   * Nutzer 21.11.2026 (W4-12): Boje bzw. Tor bei Disq. immer abfragen (zum Prüfen, wo es geschah); dieselbe Bojenzelle
   * muss Punkte UND Disq.-Buchstaben zugleich halten können. Umgebaut 21.11.2026: {@link WKR_ANNAHMEN.disqFragtBoje}
   * (BZ4), {@link WKR_ANNAHMEN.bojenZelle} (BZ1).
   */
  disqNieInBoje: false,
  /**
   * (U1, Nutzer 21.11.2026) Disq. an der Boje wie auf dem Papier: Die Bojenzelle nimmt einen erlaubten
   * Disq.-Buchstaben (lib/disq.ts sanitizeBuoy) – genau das schickt das Gerät; angeboten werden alle Buchstaben, die
   * die Zelle annimmt, wie beim Abtippen (keine engere Auswahl nach Bedeutung). Nach dem Setzen zeigt die Maske wieder
   * die Bojen (ein Disq. je Gang, kein zweiter aus Versehen – seit BZ7 22.11.2026 Mehrfachwahl bis „Fertig“). 21.11.2026.
   * Umgebaut 21.11.2026 nach W4-12: Der Buchstabe steht NEBEN den Punkten (BZ1, vorher „statt 5/0“); „Disq. an Boje …“
   * ist nur noch ein Einstieg in die Ortswahl (BZ4, components/wkr/WkrDisqOrt.vue), es gibt keinen eigenen Disq.-Modus
   * mehr; herausnehmen = in der Ortswahl die Boje und den gesetzten Buchstaben noch einmal tippen.
   * Bestätigt 22.11.2026 (R7-18: alle Buchstaben, die die Zelle annimmt).
   */
  disqAnBoje: true,
  /**
   * (U2, ersetzt 21.11.2026) Bis dahin ersetzte ein Buchstabe die Berührungen DIESER Boje (`disqBojeErsetztPunkte`).
   * Der Nutzer entschied am 21.11.2026 (W4-12): „Wichtig ist auch, dass es dann passieren kann, dass Fehlerpunkte (5)
   * und ein Disq.-Grund in der gleichen Bojenspalte stehen können müssen.“ Seitdem (BZ1–BZ3): Setzen lässt die
   * Berührungen stehen, Herausnehmen nimmt nur den Buchstaben, eine Boje mit Buchstaben nimmt weiter Tipps (wkr/maske.ts
   * tippeBoje, tippeBojenDisq); „↩ Rückgängig“ nimmt einen Buchstaben wie jeden Tipp zurück (ein ersetzter
   * Buchstabe kommt wieder – seit BZ7 22.11.2026 ersetzt keiner mehr, jeder Buchstabe kommt dazu). 21.11.2026.
   * Bestätigt 22.11.2026 (R7-19).
   */
  disqBojeMitPunkten: true,
  /**
   * (BZ1, W4-12, 21.11.2026) Zellform einer Bojenzelle: Ziffern, dahinter höchstens EIN Buchstabe, ohne Leerzeichen
   * gespeichert – „5“, „J“, „5J“, „10G“ (Tor 5 Zähler). Eingabe tolerant („5 j“, „j5“, „5,J“ → „5J“; bei mehreren
   * Buchstaben gilt der erste erlaubte), lib/disq.ts sanitizeBuoy; gelesen nur über lib/scoring.ts bojenWert (alle
   * Ziffern, erster Buchstabe). Anzeige in Erfassung und Wertungsliste ebenso („5J“, ohne Komma – lib/ergebnis.ts
   * zellText nur für Bojenzellen; Fehler-Spalten bleiben „5, D“). Alte Werte („5“, „J“) sind unverändert gültig –
   * keine Migration (migrate prüft nichts Neues). 21.11.2026.
   * NICHT bestätigt 22.11.2026 (R7-14) – Nutzer: „Es können pro Boje auch mehrere Disq. eingetragen werden. Bei der
   * Eingabe kann flexibel geparst werden. Also mit Leerzeichen, ohne oder mit Komma. Angezeigt wird es dann aber
   * mit Komma.“ Also mehrere Buchstaben je Bojenzelle, Eingabe tolerant, Anzeige mit Komma (nicht „5J“). Bis zum
   * Umbau gilt der Code wie beschrieben (docs/entscheidungen.md „Antworten 22.11.2026 (Runden 7–8)“).
   * Umgebaut 22.11.2026 (R7-14): mehrere Buchstaben je Zelle, Form „5, J, D“ – siehe {@link WKR_ANNAHMEN.bojenZelleMitKomma}
   * (BZ6), {@link WKR_ANNAHMEN.disqBojeMehrfachwahl} (BZ7), {@link WKR_ANNAHMEN.bojenZelleFassung} (BZ8). Neuer Wortlaut
   * BZ1: Zellform einer Bojenzelle = Punkte zuerst, dahinter JEDER erlaubte Disq.-Buchstabe, getrennt mit „, “; Eingabe
   * tolerant (Leerzeichen, Komma, Semikolon oder nichts; alle Ziffern = eine Zahl wie bisher, „5 5“ = „55“), lib/disq.ts
   * sanitizeBuoy/bojenZelle; gelesen nur über lib/scoring.ts bojenWert ({punkte, disq: string[]}, je Buchstabe ein
   * DisqHit). Anzeige = Speicherform, auch auf der Wertungsliste (zellText ohne Sonderweg für das Komma). Keine Migration:
   * „5J“ aus alten Ständen liest bojenWert weiter richtig, sanitizeBuoy schreibt es beim nächsten Tippen „5, J“.
   * 22.11.2026.
   * Folge (Prüfbefund 22.11.2026, bewusst so gelassen): wkr/uebernahme.ts wendeZeileAn vergleicht Zellen als Text (BZ5).
   * Eine vor dem Umbau abgetippte Zelle „5J“ gilt darum gegenüber „5, J“ vom Gerät als abweichend → Rückfrage am
   * Bedienrechner (nichts geht still verloren), und die Erfassung zeigt „5J“, bis sie neu getippt wird. Kein
   * Vergleich über bojenWert, weil die Übernahme die Feldart nicht kennt und „5J“ nur aus Entwicklungsständen kommen
   * kann (Wurzel-CLAUDE.md: keine Abwärtskompatibilität während der Entwicklung).
   * Bestätigt 23.11.2026 (R9-01) in der neuen Fassung: Punkte zuerst, Buchstaben in Katalogfolge mit „, “ (BZ6).
   */
  bojenZelle: true,
  /**
   * (BZ6, 22.11.2026, R7-14) Speicherform = Anzeigeform: „5“, „J“, „5, J“, „5, J, D“, „10, G“, „J, D“. Die Buchstaben
   * stehen in der Folge des Disq.-Katalogs der Zelle (nicht in Tippfolge), damit zwei Zellen mit gleichem Inhalt
   * String-gleich sind (BZ5 bleibt einfach); Dubletten fallen weg, fremde Buchstaben ebenso, X steht allein (BZ2:
   * „5, X“ und „J, X“ → „X“). wertGilt nimmt vom Gerät nur genau diese Form an („5J“ = `wert-ungueltig`). Die Tabelle
   * meldet `zeichen-fremd` nur noch für Buchstaben, die die Zelle nicht kennt. Erfassung: ein Feld mit mehr als vier
   * Zeichen wird breiter (`.erf-feld--boje-lang`), Wertungsliste bricht um statt abzuschneiden. Beim Bau
   * 22.11.2026.
   * Bestätigt 23.11.2026 (R9-01).
   */
  bojenZelleMitKomma: true,
  /**
   * (BZ7, 22.11.2026, R7-14) Disq.-Wahl an einer Boje ist eine Mehrfachwahl: Jeder Buchstabe schaltet sich an bzw.
   * aus (zweiter Tipp setzt, H1), die Wahl bleibt offen, „Fertig“ (`disq-ort-fertig`, zeigt „Fertig · J, D“) schließt
   * und zeigt die Bojen wieder – in WkrDisqOrt und im Bild (WkrBild). Vorher schloss der erste Buchstabe, ein zweiter
   * ersetzte ihn. „↩ Rückgängig“ nimmt den zuletzt gesetzten Buchstaben heraus (Merker je Buchstabe in
   * wkr/maske.ts, der Ersetzt-Merker entfällt). In der Probe ist der Schritt „Disq. an Boje“ erst mit „Fertig“
   * erledigt. Beim Bau 22.11.2026.
   * Bestätigt 23.11.2026 (R9-02).
   */
  disqBojeMehrfachwahl: true,
  /**
   * (BZ8, 22.11.2026, R7-14) LISTEN_SICHT_FASSUNG 9 → 10 (wkr/sicht.ts): Die Form der Sicht bleibt, aber ein Gerät
   * älterer Fassung schickte „5J“ (jetzt ungültig) und läse „5, J, D“ nur mit einem Buchstaben – es lädt über F7 neu.
   * Protokoll unverändert (der Zellwert ist ein String). Beim Bau 22.11.2026. Keine eigene Frage: folgt der
   * Entscheidung R7-14 (docs/entscheidungen.md: „BZ8 … folgen früheren Entscheidungen“).
   * Prüfbefund 27.11.2026: „es lädt über F7 neu“ stimmte nicht – F7 hängt nur an `sv`, die blieb; das alte Gerät
   * verwarf die neue Sicht still. Seit CP9 hebt jede neue `lv` `sv` mit an.
   */
  bojenZelleFassung: 10,
  /**
   * (BZ2, 21.11.2026) X „nicht gestartet“ steht nie mit Punkten: Wer nicht gestartet ist, hat keine Boje berührt.
   * sanitizeBuoy macht aus „5X“ ein „X“ (Abtippen), wertGilt lehnt „5X“ vom Gerät ab (`wert-ungueltig`), ein solcher
   * Wert aus alten Ständen trägt den Hinweis `bojePunkte` (lib/erfassung.ts zeilenHinweise). 21.11.2026.
   * Bestätigt 22.11.2026 (R7-15).
   */
  xNieMitPunkten: true,
  /**
   * (BZ3, 21.11.2026) Wertung einer Bojenzelle „5J“: Die Punkte zählen in die Strafpunkte, der Buchstabe
   * disqualifiziert den Lauf (wie bisher je Lauf); die Punkte bleiben auf der Wertungsliste sichtbar – wie
   * Fehlerpunkte neben einem Disq. in einer Fehler-Spalte (MüB „5, D“). Der Hinweis `bojePunkte` prüft nur den
   * Ziffernteil. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-16).
   */
  punkteNebenDisq: true,
  /**
   * (BZ4, W4-12, 21.11.2026) Auf Bojen-Listen fragt DISQ (Fuß) – ebenso „Disq. an Boje …“ über den Bojen – IMMER
   * zuerst „an welcher Boje?“: die Bojen der Klasse in Fahrtfolge (je Halt eine Zeile, zwei Knopfspalten wie in der
   * Maske, nur Bojen mit Buchstaben; Titel mit „Hin“/„Rück“, wo es beide Wege gibt) und „Keine Boje / ganzer Parcours“
   * (nur mit Disq.-Feld) → Disq.-Feld der Liste; danach die Buchstaben DIESER Zelle (zweiter Tipp setzt, H1). Nach
   * der Wahl an einer Boje zeigt die Mitte wieder die Bojen, bei „keine Boje“ bleibt die Liste offen (mehrere
   * Buchstaben möglich). Katalog-Listen (Tor 5 ohne Bojen, MüB) bleiben ohne Ortswahl. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-17).
   */
  disqFragtBoje: true,
  /**
   * (BZ5, 21.11.2026) Übernahme: abweichend heißt String-ungleich – ein Papierwert „5“ und ein Gerätewert „5, J“ sind
   * abweichend (Rückfrage, wkr/uebernahme.ts wendeZeileAn), kein Zusammenführen von Punkten und Buchstaben.
   * Keine Protokolländerung: Der Zellwert war immer ein String. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-20).
   */
  papierGegenGeraetAbweichend: true,
  /**
   * (U3) Langes Drücken auf eine Boje als zweiter Weg zum Disq. (Handschuhe). Bis 22.11.2026 NICHT gebaut (Frage an
   * den Nutzer: Lange Tipps sind mit Handschuhen schwer abzugrenzen und kollidierten mit dem Prellschutz S1).
   * NICHT bestätigt 22.11.2026 (R7-21) – Nutzer: „Ja“. Umgebaut 22.11.2026 (R7-21, Schalter vorher
   * `disqBojeOhneLangdruck`): Ein langer Druck auf einen Bojen-Knopf (WkrBojen) öffnet die Disq.-Buchstaben DIESER Boje
   * (WkrDisqOrt direkt im Schritt 2, Mehrfachwahl BZ7); „Disq. an Boje …“ und DISQ im Fuß bleiben. Einzelheiten LD1–LD4
   * (components/wkr/langdruck.ts).
   * Umbau Bestätigt 23.11.2026 (R9-03, R9-04 – Einzelheiten LD1–LD4).
   */
  disqBojeLangdruck: true,
  /**
   * (LD1, R7-21/R8-23, 22.11.2026) Ab wann ein Druck auf eine Boje (Knopf bzw. Trefferkreis im
   * Bild) lang ist: 800 ms – deutlich über einem festen Tipp mit Handschuh (≈ 150–300 ms), aber kurz genug, dass der
   * WKR nicht unsicher wird. Eine Boje ohne Disq.-Buchstaben kennt keinen Langdruck: Dort zählt auch ein langer Druck
   * als Tipp (sonst ginge eine Berührung still verloren).
   * Bestätigt 23.11.2026 (R9-03).
   */
  langdruckMs: 800,
  /**
   * (LD2, 22.11.2026) Ein Langdruck zählt NIE zusätzlich als Tipp: Der Tipp zählt beim Loslassen
   * (pointerup), nicht beim Aufsetzen; ist der Langdruck ausgelöst, wird der Tipp verworfen. Tastatur (Enter/Leertaste)
   * bleibt kurzer Tipp.
   * Bestätigt 23.11.2026 (R9-04).
   */
  langdruckNieTipp: true,
  /**
   * (LD3, 22.11.2026) Abbruch ohne Tipp und ohne Langdruck: Bewegung über langdruckWegPx (Wischen,
   * Scrollen) oder pointercancel. Kontextmenü, Textauswahl und iOS-Callout auf den Knöpfen unterdrückt
   * (styles/wkr-geraet.css). Rückmeldung: Füllring nach langdruckRingMs, beim Auslösen kurz vibrieren (wo es geht).
   * Bestätigt 23.11.2026 (R9-03: Füllring ab 300 ms, Abbruch ab 10 px).
   */
  langdruckWegPx: 10,
  langdruckRingMs: 300,
  /**
   * (LD4, 22.11.2026) Prellschutz S1 (bojenSchalterPrellMs) gilt unverändert für kurze Tipps – die
   * Zeitmarke entsteht beim gezählten Tipp, also beim Loslassen; ein Langdruck setzt keine. Gesperrte Maske
   * (Übertragen, Pause) → kein Langdruck.
   * Bestätigt 23.11.2026 (R9-04: Prellschutz misst ab dem Loslassen).
   */
  langdruckPrellschutz: true,
  /**
   * (U4) Die Probe hat auf Bojen-Listen einen Schritt „Disq. an Boje“ (vor dem Hauptknopf): an der ersten Boje mit
   * Buchstaben im RECHTEN Knopf der ersten zweibojigen Zeile (bzw. der ersten Boje), mit ihrem ersten Buchstaben – der
   * Hauptknopf heißt danach „Abschicken“. Mit Umschalter (Fahrtfolge) liegt die Boje auf der gerade offenen Seite:
   * nach dem Rückweg-Schritt auf dem Rückweg, ohne Buchstaben dort kommt der Schritt vor den Rückweg-Schritt
   * (Prüfbefund 21.11.2026 – sonst stand die genannte Boje nicht auf dem Bildschirm). 21.11.2026.
   * Umgebaut 21.11.2026 nach W4-12 (BZ1/BZ4): Der Schritt übt Punkt UND Buchstabe – Berührung an dieser Boje, dann
   * „Disq. an Boje …“, in der Ortswahl dieselbe Boje, Buchstabe; fertig, wenn die Boje beides trägt (Reihenfolge
   * egal). „FEHLER“ im Fuß erscheint in der Probe nur bei offener Ortswahl (zurück zu den Bojen).
   * Bestätigt 22.11.2026 (R7-22).
   */
  probeDisqAnBoje: true,
  /**
   * (V3, Nutzer 22.11.2026, ersetzt V1 `bojenNachLage` und V2 `bojenSpiegeln` vom 21.11.2026 – beide samt Lagequelle
   * BOJEN_LAGE, Start oben/unten und „Bojen links/rechts tauschen“ entfernt): „Deine Implementierung ‚Wie der Parcours
   * liegt‘ ist leider Müll. Es ging mir bei dem Punkt darum, dass du bei Hin eine andere Zeilenreihenfolge (Start/Ziel,
   * Tor 1, Tor 3, Tor 5) hast als beim Rück-Tab (Tor 5, Tor 3, Tor 1, Start/Ziel). Den zweiten Tab wollte ich gedreht
   * haben. Du kannst auch die beiden alten Tabs optional auch untereinander schreiben.“ Mehr → Ansicht → „Bojen“, je
   * Gerät und Liste gemerkt (ablage.ts `bojenFolge`), wkr/maske.ts BojenFolge/bojenAbschnitte:
   * - „Rückweg gedreht“ (`gedreht`, VORGABE): der Rück-Reiter in derselben Folge wie Hin – Ziel unter Start, jedes Tor
   *   unter seinem Gegenstück (Tor 1 R unter Tor 1 H …; Parallel: Boje 1 R unter Boje 1 H);
   * - „Fahrtfolge“ (`fahrt`): der Rück-Reiter, wie das Boot fährt (Tor 5, Tor 3, Tor 1, Ziel – der Stand bis 21.11.2026);
   * - „Alles untereinander“ (`untereinander`): ein Reiter ohne Umschalter, Hinweg und Rückweg in Fahrtfolge mit den
   *   Kopfzeilen HINWEG/RÜCKWEG (wie Listen mit wenigen Zeilen ohnehin).
   * Auslegungen 22.11.2026: (a) Was auf dem Hinweg kein Gegenstück hat (Speedbojen, Tor 1 der
   * Speedrunde, MüB), steht unter „gedreht“ direkt VOR seinem Vorgänger in der Fahrtfolge – der Rück-Reiter ist so in
   * jeder Liste genau die umgekehrte Fahrtfolge (Klasse 7: Ziel, Tor 1 (2.), Speed 2, Tor 1 R, Tor 3, Tor 5), die Tore
   * stehen untereinander wie auf Hin (Prüfbefund 22.11.2026; vorher standen sie unter den Toren in Fahrtfolge – das war
   * weder „gedreht“ noch Fahrtfolge); (b) Listen ohne Umschalter (bis bojenZeilenEineSeite Zeilen) zeigen in jeder Folge alles untereinander
   * in Fahrtfolge; (c) die Ortswahl der Disq. (WkrDisqOrt) zeigt Hin, dann Rück so, wie sein Reiter ihn zeigt; (d) die
   * Probe nimmt für „Disq. an Boje“ die erste passende Zeile des Rück-Reiters in seiner Folge (unter „gedreht“ Tor 1 R
   * statt Tor 3 R; ein Tor der 2. Durchfahrt nur, wenn es kein anderes gibt – Prüfbefund 22.11.2026) und hat unter „untereinander“ keinen Rückweg-Schritt; (e) die Knopfspalten folgen in jeder Folge dem
   * Blick des Bogens (P7) – ein Tauschen gibt es nicht mehr; (f) eine gemerkte alte Ansicht (`bojen`) räumt das Gerät
   * beim Lesen weg und zeigt die Vorgabe; (g) „Zuletzt“, Korrektur-Dialog (alt → neu) und Prüfansicht nennen die Bojen
   * als Text weiter in Fahrtfolge (components/wkr/texte.ts zellenText) – sie haben keinen Reiter, und „alt → neu“
   * bleibt so in jeder Folge vergleichbar; die Korrektur selbst öffnet die Maske in der gewählten Folge.
   * Bestätigt 22.11.2026 (R8-01 Vorgabe „Rückweg gedreht“ und (a), R8-02 (b), R8-03 (c), R8-04 (d), R8-05 (e),
   * R8-06 (f), R8-07 (g)).
   */
  bojenFolge: true,
  /**
   * (P10) Klassenwechsel: Hat der Start andere Halte als der zuvor gezeigte, liegt so lange ein Band „Klasse n –
   * andere Halte“ über der Mitte, ohne Knöpfe zu verschieben und ohne einen Tipp zu nehmen. 21.11.2026.
   * Text seit 23.11.2026 (Nutzer: „Statt ‚Andere Halte‘ sollte hier eher ‚Achtung, Klassenwechsel!‘
   * stehen“): „Achtung, Klassenwechsel! Klasse n“.
   * NICHT bestätigt in dieser Form – Nutzer 21.11.2026 (W4-13): Band nur beim ERSTEN Start einer neuen Klasse; beim
   * Hochwischen soll die Parcours-Zeichnung mit angezeigt werden. Sonst gut. Umgebaut 21.11.2026
   * ({@link klassenWechselNurErster}, GF9).
   */
  klassenWechselMs: 2000,
  /**
   * (P11) Probe auf Bojen-Listen an der Klasse mit den meisten Zeilen (wkr/maske.ts probeMaske; zeigt Speedrunde und
   * Umschalter), mit Bojen-Schritten (Schalter, zurück, ggf. Zähler, ggf. Umschalter, Fehlerfrei); Katalog-Teile
   * gemischter Listen übt sie nicht. 21.11.2026, bestätigt 21.11.2026 (W4-21).
   */
  probeMeisteZeilen: true,
  /**
   * (P12) Übung mit Bojen-Listen: Tor 1/3/5, Tor 2/4/5, Parcours mit Start/Ziel; unter UIM Parallelslalom
   * Racecourse A nur als Maske (ohne Paar, ohne Attempt-Wechsel). 21.11.2026, bestätigt 21.11.2026 (W4-22).
   */
  uebungBojen: true,
  /**
   * (P13) „Fehlerfrei“ auf Bojen-Listen = Zeile mit leeren Feldern wie W3; „Abschicken · n Pkt.“ zählt Bojen und
   * Codes (wkr/maske.ts punkteVon). 21.11.2026, bestätigt 21.11.2026 (W4-14).
   */
  bojenFehlerfrei: true,
  /**
   * (P14) Texte in Zuletzt, Korrektur und Prüfansicht: „Tor 1 H L: 5 · Tor 5 H R: 10“ (Kopf wie auf dem Bogen);
   * Punkte in der Prüfansicht auch bei Bojen. 21.11.2026, bestätigt 21.11.2026 (W4-15).
   */
  bojenTexteWieBogen: true,
  /**
   * (P15) Sicht: `MaskenFeld.boje` {halt, weg, folge, titel, unter, spalte, zaehler?, durchfahrt?} – nur Bogentexte
   * und Fahrweg-Angaben, keine Werte; `AndereFeld.boje` {titel, unter}; LISTEN_SICHT_FASSUNG 4. Die Seitenfolge
   * kommt aus der ganzen Liste, nicht der Klasse (dieselbe Boje steht in jeder Klasse in derselben Spalte).
   * 21.11.2026.
   * Bestätigt 22.11.2026 (R7-52).
   */
  bojenInSicht: true,
  /**
   * (P17) Startnummer auf Bojen-Listen 80 px statt 96 px (styles/wkr-geraet.css `.wkr-maske--bojen`) – die Zeilen
   * brauchen den Platz; sonst wie W3. 21.11.2026, bestätigt 21.11.2026 (W4-18).
   */
  bojenStartnr80: true,
  // --- W4.2 beim Bau (Oberfläche Bojen-Maske, 21.11.2026, Q1–Q7; bis auf Q2 bestätigt 21.11.2026) ---
  /**
   * (Q1) Probe, erster Schritt: der LINKE Knopf (Spalte 0) der ersten zweibojigen Zeile – gate135 „Tor 1 · H R“. Der
   * Plan §5.3 nennt die Regel „linker Knopf“, sein Beispiel aber „H L“ (rechts); es gilt die Regel. Nach dem
   * Zähler-Schritt stehen Berührungen im Entwurf: Der letzte Schritt heißt dann „Abschicken“ statt „Fehlerfrei“.
   * 21.11.2026, bestätigt 21.11.2026 (W4-21).
   */
  probeLinkerKnopf: true,
  /**
   * (Q2) Klassenwechsel-Band (P10) liegt unter der Starterkarte über dem Anfang der Mitte (absolut): Die Startnummer
   * bleibt lesbar, kein Knopf rutscht; Tipps auf seiner Fläche fängt es ab (darunter liegen höchstens „Ausweichen“
   * bzw. die ersten Knöpfe). Nicht beim ersten Start der Maske, nicht in der Korrektur; nur auf Bojen-Listen.
   * 21.11.2026.
   * Lage bestätigt 21.11.2026; Auslösung neu (W4-13): nur beim ersten Start einer neuen Klasse, dazu die
   * Parcours-Zeichnung beim Hochwischen – umgebaut als GF9 ({@link klassenWechselNurErster}), bestätigt 22.11.2026
   * (R7-33).
   */
  klassenWechselUnterKarte: true,
  /**
   * (Q3) Zähler am Höchstwert (P5): „höchstens 9×“ steht dauerhaft im Knopf neben „9× = 45“ statt einer kurzen
   * Meldung – eine kommende und gehende Zeile würde die Knöpfe darunter verschieben (M5). 21.11.2026, bestätigt
   * 21.11.2026 (W4-20).
   */
  zaehlerMaxImKnopf: true,
  /**
   * (Q4) Seite des Umschalters je Start und Steg-Teil im Gedächtnis der Maske (components/wkr/gedaechtnis.ts `wege`,
   * je Quelle und Liste, nur Arbeitsspeicher): übersteht Ausweichen und Reiterwechsel, nicht das Neuladen. Eine
   * Korrektur beginnt wie ein neuer Start auf „Hinweg“. 21.11.2026, bestätigt 21.11.2026 (W4-19).
   */
  wegJeStart: true,
  /**
   * (Q5) Beschriftung: Eine Boje ohne Unterspalte (Speedboje, Parallel-Bojen 1–5) heißt im Knopf „Berührt“ (der
   * Titel steht schon links); in Zuletzt/Korrektur/Prüfansicht trägt die 2. Durchfahrt den Vermerk „(2. Durchf.)“
   * („Tor 1 (2. Durchf.) R L: 5“), und die Texte folgen der Maske (Fahrtfolge, Disq., Bemerkung), nicht den Zellen.
   * 21.11.2026, bestätigt 21.11.2026 (W4-16).
   */
  bojenBeschriftung: true,
  /**
   * (Q6) Ohne Umschalter (≤ bojenZeilenEineSeite Zeilen) stehen beide Wege untereinander mit den Kopfzeilen HINWEG
   * und RÜCKWEG (nur wenn es beide gibt) – der Plan zeigt sie nur am Umschalter. 21.11.2026, bestätigt 21.11.2026
   * (W4-17).
   */
  wegKopfOhneUmschalter: true,
  /**
   * (Q7) Übung (P12): Zur Wahl stehen nur Listen des gewählten Regelwerks – der Parallelslalom nur unter UIM
   * (config/catalog.ts hasParallel); wer mit „Parallelslalom“ gewählt auf DM wechselt, landet bei Tor 5. In der Übung
   * hat der Parallelslalom normale Übungsstarts (Klasse, Lauf), kein Paar und keinen Attempt-Wechsel. 21.11.2026,
   * bestätigt 21.11.2026 (W4-22).
   */
  uebungListenDesRegelwerks: true,
  // --- Prüfbefunde W4 (21.11.2026, S1–S5, bestätigt 21.11.2026) ---
  /**
   * (S1) Prellschutz der Bojen-Schalter: Ein zweiter Tipp auf denselben Schalter innerhalb dieser Zeit wird verworfen
   * (components/wkr/WkrMaske.vue tippeBojeKnopf, Zeitmarke je Feld). Sonst nähme ein prellender Handschuh-Tipp oder ein
   * ungeduldiger zweiter Tipp die Berührung still wieder weg, und „Fehlerfrei“ schickte den Start ohne die 5 Punkte.
   * Wegnehmen bleibt per Tipp möglich (danach, oder über „↩ Rückgängig“). Zähler (Tor 5) zählen jeden Tipp – die
   * Zahl zeigt es. 400 ms: länger als ein Prellen, kürzer als ein bewusstes „doch nicht“. 21.11.2026, bestätigt
   * 21.11.2026 (W4-23).
   */
  bojenSchalterPrellMs: 400,
  /**
   * (S2) „Bitte Nr. prüfen“ (N13) sucht die gesendete Zeile nur im laufenden Punkt (Lauf, Attempt): „Zuletzt“ reicht
   * über Punkte hinweg, die Nummer kommt in Lauf 1 und 2 vor. Keine Zeile im laufenden Punkt → offen bzw. unbekannt
   * (Suche vorbelegt; von dort erreicht der WKR auch eine Zeile eines früheren Punkts). 21.11.2026, bestätigt
   * 21.11.2026 (W4-24).
   */
  pruefenNurLaufenderPunkt: true,
  /**
   * (S3) Das Band „Nr. n ist nicht in der Folge“ nach „n öffnen“ in der Ruhe verschwindet, sobald ein Start gezeigt
   * wird, beim Abschicken, „Nicht vorbeigekommen“ und Öffnen einer Korrektur – und hat „Gesehen“. 21.11.2026,
   * bestätigt 21.11.2026 (W4-25).
   */
  unbekanntBandKurz: true,
  /**
   * (S4) Tor-5-Zähler bei 360 px: Ohne Berührung steht „0×“ statt „Berührungen“ (das Wort passte nicht in den halben
   * Knopf); am Höchstwert steht „höchstens 9×“ als eigene Zeile unter „9× = 45“, der Stand bricht an Leerzeichen um,
   * die Zahl nie (N3: nichts abgeschnitten, nichts über den Knopfrand). 21.11.2026, bestätigt 21.11.2026 (W4-20).
   */
  zaehlerStandZweiZeilen: true,
  /**
   * (S5) „Bediener bittet: Start n prüfen“ kommt ohne Tipp: Es liegt wie „Keine Bestätigung“ ÜBER Kopf und Karte
   * (`.wkr-kopf-ueber`), statt den Kopf zu verlängern – sonst rutschten alle Bojen- und Code-Knöpfe um gut 100 px,
   * und ein Tipp in dem Moment träfe eine andere Boje (M5). Es deckt solange die Starterkarte; „n öffnen“ bzw.
   * „Gesehen“ nehmen es weg. Vorrang: getrennt (rot) bleibt im Fluss, der Hinweis liegt über „Keine Bestätigung“.
   * 21.11.2026, bestätigt 21.11.2026 (W4-26).
   */
  hinweisUeberKopf: true,
  // --- W4.3 „Nicht vorbeigekommen“ (Plan docs/plan-wkr-w4.md §6, 21.11.2026, P16 und R1–R8 beim Bau) ---------------
  // Ablauf bestätigt 21.11.2026 (W4-27…W4-35); die FORM aber nicht: W3-17 – „nicht vorbeigekommen“ ist Disq. J
  // (Parcours verlassen bzw. falscher Parcours), kein eigenes Kennzeichen ⊘. Umgebaut 21.11.2026 (GF10/GF11).
  // ALLES NICHT mehr gültig 24.11.2026 (P16, R1–R8): Nutzer „‚Nicht vorbeigekommen Disq J‘ ist falsch. Das meint hier eher
  // ‚Nicht gestartet Disq X‘.“ – ersetzt durch „Nicht gestartet · Disq. X“ ({@link nichtGestartetMehr}, NG1–NG8 unten).
  // Das Kennzeichen ⊘ samt Stand, Protokoll, Matrix, Verlauf und Abschluss-Nummern ist entfernt (NG6); die Werte
  // stehen auf `false` und halten nur fest, wie es war.
  /**
   * (P16, löst G15 ein) „Nicht vorbeigekommen“ unter „Mehr“ mit großer Rückfrage: Zeile ohne Zellen mit `n`
   * (GeraeteZeile.n, nur mit leerem `c`, sonst `wert-ungueltig`), setzt den Haken (Schlange und Rückstand gehen weiter
   * – das Boot kommt ja nicht) und das Kennzeichen WkrStand.nichtVorbei; kein X, keine Wertung. Matrix „⊘“ gelb mit
   * Wort, Erfassung „Papier ansehen“, LISTEN_SICHT_FASSUNG 5. 21.11.2026, bestätigt 21.11.2026 (W4-27).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbei: false,
  /**
   * (P16, R1) Nicht dort, wo X erlaubt ist (`xListen`/`xTeil`, F5): Vorsteg und Steg-Ablegen – dort kommt jedes Boot
   * vorbei oder startet nicht. Abgelehnt mit eigenem Code `nv-nicht-erlaubt` (nicht `teil-fremd`, damit das Gerät
   * sagen kann, warum). Ein Gerät für den ganzen Steg schickt es nur für den Teil Anlegen; die Maske bietet es dort
   * nur im Reiter „Anlegen“ an. 21.11.2026, bestätigt 21.11.2026 (W4-28).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiNichtBeiX: false,
  /**
   * (R2) Kennzeichen am Bedienrechner nur, wo die Zeile gilt: direkt übernommen, oder als Vorschlag (Punkt
   * abgeschlossen, Papier) bzw. Rückfrage (Start nicht gezeigt) erst mit „Übernehmen“ bzw. „Gerät übernehmen“. Vorschlag
   * und Rückfrage tragen es mit (WkrVorschlag/WkrRueckfrage `nichtVorbei`, `teil`), der Eingang zeigt „⊘ nicht
   * vorbeigekommen“. Geändert mit dem Prüfbefund 21.11.2026 (vorher fiel es dort still weg, die Matrix zeigte ✓).
   * 21.11.2026, bestätigt 21.11.2026 (W4-29).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiNurDirekt: false,
  /**
   * (R3) Aufgehoben wird das Kennzeichen von jeder späteren Zeile desselben Starts (und Teils) OHNE `n` – auch einer
   * leeren „fehlerfrei“-Korrektur („doch vorbei“) –, aber wie beim Setzen (R2) erst, wenn sie gilt: direkt übernommen
   * bzw. Vorschlag übernommen / Rückfrage für das Gerät entschieden; ein verworfener Vorschlag lässt ⊘ stehen
   * (Prüfbefund 21.11.2026). Ebenso von eigenen Werten der Liste in der Zelle (Abtippen am Bedienrechner; am Steg Werte
   * des Anlegens). Der Haken bleibt. 21.11.2026, bestätigt 21.11.2026 (W4-30).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiAufheben: false,
  /**
   * (R4) Zellstand `nv` in der Matrix (wkr/lage.ts): Vorrang nach Rückfrage und Vorschlag, vor dem Haken; zählt nicht
   * als Rückstand (der Haken ist ja gesetzt); am Steg: Anlegen `nv` und Ablegen erfasst → ganze Zelle `nv`. Die
   * Erfassung markiert die Zeile „Papier ansehen“ (am Steg die Zellen des Anlegens) – ob der Bogen etwas sagt. Die
   * Start-Freigabe warnt nicht. 21.11.2026, bestätigt 21.11.2026 (W4-31).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiZelle: false,
  /**
   * (R5) Abschluss: Der Bedienrechner nennt je Abschluss die Startnummern mit Kennzeichen in diesem Punkt (und Teil)
   * („1 nicht vorbeigekommen: 27“); die Prüfansicht des Geräts zählt sie aus dem eigenen Ausgang. Der Abschluss selbst
   * speichert sie nicht (das Kennzeichen kann später fallen). 21.11.2026, bestätigt 21.11.2026 (W4-32).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiImAbschluss: false,
  /**
   * (R6) Gerät: „Nicht vorbeigekommen“ unter „Mehr“ nur, wenn ein Start gezeigt wird, nicht in der Korrektur, nicht in
   * der Probe; es verwirft einen Entwurf dieses Starts (die Rückfrage sagt „Es wird nichts eingetragen.“). Eine
   * Korrektur einer ⊘-Zeile beginnt leer; „Abschicken“ (auch leer = fehlerfrei) hebt es auf. 21.11.2026, bestätigt
   * 21.11.2026 (W4-33).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiMehr: false,
  /**
   * (R7) Verlauf: WKR_ZEILEN, deren Zeilen alle „nicht vorbeigekommen“ sind, heißen `wkrNichtVorbei` (Liste + Gerät);
   * gemischte Bündel bleiben `eingabeGeraet`. 21.11.2026, bestätigt 21.11.2026 (W4-34).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiVerlauf: false,
  /**
   * (R8) Übung (geraete/uebung.ts): „Nicht vorbeigekommen“ geht wie echt (Zuletzt ⊘, Prüfansicht), erledigt den Start;
   * die Ablehnung am Vorsteg/Ablegen prüft die Übung nicht nach – die Maske bietet es dort gar nicht an. 21.11.2026,
   * bestätigt 21.11.2026 (W4-35).
   * NICHT mehr gültig 24.11.2026 – ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8).
   */
  nichtVorbeiUebung: false,
  // --- „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026; ersetzt W4.3 P16/R1–R8, GF10/GF11, G15; docs/entscheidungen.md
  // „Nicht gestartet statt nicht vorbeigekommen“) --------------------------------------------------------------------
  // Nutzer 24.11.2026: „‚Nicht vorbeigekommen Disq J‘ ist falsch. Das meint hier eher ‚Nicht gestartet Disq X‘.“ Auf
  // Rückfrage: „Ein J kommt, wenn der Starter seine Linie verlassen hat und zum Beispiel ein Tor ausgelassen hat. Hier
  // kommt dann in eine Boje von dem Tor ein J rein. Du hast diesen Punkt unter den Parcours als ganzes. Dort würde aber
  // nur ein Nicht gestartet mit einem X Sinn machen.“
  /**
   * (NG1) „Mehr → Nicht gestartet · Disq. X“ (englisch „Did not start · Disq. X“, Text von X in uim-2026.yaml) für den
   * gezeigten Start auf JEDER Liste mit eigenem Disq.-Feld: Tore und Parcours aller Aufbauten, Tor 5 (auch mit
   * Parcoursüberwachung), MüB, Parallelslalom (Fahrweg je Racecourse), Steg (Ablegen, Anlegen, ganz) und Vorsteg – in
   * DM und UIM (X steht in beiden Regelwerken ohne `bereiche`, gilt also in jedem Disq.-Feld). Nicht auf Listen ohne
   * Disq.-Feld: Zeit (dort „keine Zeit“, ZT4) und Knoten am Tisch – für die Zeitnahme beim Bau ausgelegt 24.11.2026
   * (Prüfbefund), bestätigt 27.11.2026 (R13-03, ebenso Knoten am Tisch): Ihre Liste hat nur Zeitfelder, ein X müsste
   * in das Disq.-Feld einer ANDEREN Liste
   * (etwa Steg, lib/abmeldung.ts abmeldeZiel) – das erlaubt pruefeZeile keinem Gerät. Nicht in der Korrektur, nicht
   * in der Probe. Große Rückfrage „23 nicht gestartet?“ mit dem Satz, was eingetragen wird; ein Entwurf des Starts
   * fällt weg. Die Zeile ist
   * eine gewöhnliche: X allein im Disq.-Feld (BZ2) und der Haken der Liste bzw. des Teils (wkr/maske.ts
   * nichtGestartetZellen). Zuletzt, Korrektur und Prüfansicht nennen sie „nicht gestartet (Disq. X)“, die Prüfansicht
   * zählt sie unter „X“. Kein automatisches J mehr: J setzt der WKR an der Boje des ausgelassenen Tors (U1/BZ7).
   * 24.11.2026.
   */
  nichtGestartetMehr: true,
  /**
   * (NG2) Am Bedienrechner gilt genau diese Zeile – X allein im Disq.-Feld (Feldart `disq`), jede andere Zelle der Zeile
   * leer – auf jeder Liste und in jedem Steg-Teil (wkr/zeile.ts pruefeZeile). F5 (`xListen`/`xTeil`) gilt nur noch für
   * X neben anderem bzw. in anderen Zellen (Bojen, Code-Felder) – das geht weiter nur am Steg-Ablegen und am Vorsteg,
   * sonst `x-nicht-erlaubt`. 24.11.2026.
   */
  nichtGestartetUeberall: true,
  /**
   * (NG3) Die Disq.-Knöpfe (auch an der Boje, im Bild und in der Maske „Tabelle“) bieten X weiter NUR am Steg-Ablegen
   * und am Vorsteg an; an Toren, Tor 5, MüB, Parallelslalom und im Steg-Anlegen gibt es X nur über „Mehr → Nicht
   * gestartet“ – ein bewusster, rückgefragter Schritt, kein Fehler an einer Stelle (Vorgabe 24.11.2026).
   */
  xKnoepfeNurF5: true,
  /**
   * (NG4) Wirkung: Ein X vom Gerät ist ein X wie vom Steg oder vom Bedienrechner – lib/erfassung.ts nichtGestartet liest
   * jede Disq.-Zelle des Laufs. Wertung „nicht gestartet“ (lib/ergebnis.ts); die Erfassung schraffiert die Zeilen des
   * Starters in allen Listen des Laufs und zeigt das X mit ◆; der Start entfällt in der Folge des Betriebs
   * (BETRIEB_ANNAHMEN.abgemeldetNurDurchX), fällt aus jeder Schlange (auch der anderen Geräte); die Matrix zeigt ✕ auf
   * allen Listen; die Parcours-Ampel gilt als durch (AM4). Keine Abmeldung: `AppState.abgemeldet` bleibt unberührt, es
   * betrifft nur diesen Lauf. Steg, Gerät nur für „Anlegen“ (beim Bau
   * ausgelegt 24.11.2026, bestätigt 26.11.2026): X ins gemeinsame `disq@steg` wie im Ablegen, mit dem Haken des Anlegens –
   * an Stelle des früheren ⊘. 24.11.2026. Steht im gemeinsamen Feld schon ein Buchstabe des anderen Teils, kommt X
   * nicht dazu (kein „A, X“), sondern wird eine Rückfrage (NG6, Prüfbefund 24.11.2026).
   * Bestätigt 26.11.2026 (R11-10: auch ein Gerät nur fürs Anlegen meldet „Nicht gestartet“; R11-12: Rückfrage im
   * gemeinsamen Feld).
   */
  nichtGestartetWirkung: true,
  /**
   * (NG5) „Doch gestartet“: Die Korrektur einer X-Zeile beginnt, wo die Knöpfe kein X anbieten, ohne X (wie R6 beim ⊘);
   * „alt → neu“ zeigt „nicht gestartet (Disq. X)“ → das Neue; Abschicken (auch „fehlerfrei“) schickt die Disq.-Zelle
   * leer mit `vorher` X – der Bedienrechner nimmt es heraus wie jede Korrektur (uebernahmeNurVorher). Am Steg
   * (gemeinsames Feld) ebenso, solange dort nur das eigene X steht; steht dort mehr (der Bediener hat „X, A“
   * geschrieben – still kommt seit NG6 kein Buchstabe mehr neben X), wird der Wegfall eine Rückfrage `entfernt` (F16).
   * Am Steg-Ablegen und Vorsteg bleibt X im Entwurf (dort gibt es den Knopf). Beim Bau ausgelegt 24.11.2026. Dieselbe
   * Regel (wkr/maske.ts ohneFremdesX) gilt seit dem Prüfbefund 24.11.2026 auch für „Rückgängig“
   * einer noch wartenden X-Zeile (holeZurueck legt ihre Zellen als Entwurf zurück): Der Start steht ohne X wieder da,
   * der Entwurf im Ausgang zieht mit – vorher zeigte der Fuß „Disq. X“, abgeschickt kam aber „fehlerfrei“ an.
   * Bestätigt 26.11.2026 (R11-30 (3)).
   */
  nichtGestartetKorrektur: true,
  /**
   * (NG6) Übernahme am Bedienrechner wie jede Zeile (uebernahmeNurVorher): Steht im Disq.-Feld schon etwas anderes, wird
   * es eine Rückfrage – auch am Steg im gemeinsamen Feld (Prüfbefund 24.11.2026: die X-Zelle kommt ohne `vereinige`,
   * wkr/zeile.ts; und umgekehrt wird ein Buchstabe des anderen Teils neben einem stehenden X eine Rückfrage `zelle`,
   * wkr/uebernahme.ts – X nie still neben anderen Buchstaben, BZ2); stehen nur in ANDEREN Zellen schon Werte
   * (abgetippt), kommt X ohne Rückfrage dazu – die Erfassung zeigt den Starter dann als nicht gestartet neben seinen
   * Werten (beim Bau ausgelegt 24.11.2026).
   * Das Kennzeichen ⊘ und alles daran (WkrStand.nichtVorbei, GeraeteZeile.n, Ablehnung `nv-nicht-erlaubt`, Matrix ⊘,
   * „Papier ansehen“, Verlauf `wkrNichtVorbei`, Abschluss „n nicht vorbeigekommen“) ist entfernt – X ersetzt es ganz,
   * ein alter Stand verliert es beim Laden (keine Abwärtskompatibilität nötig). Im Verlauf ist eine X-Zeile „Eingabe vom
   * Gerät“. 24.11.2026.
   * Bestätigt 26.11.2026 (R11-12): Werte in anderen Zellen → X ohne Rückfrage dazu; ein anderer Buchstabe im
   * Disq.-Feld (auch im gemeinsamen Feld am Steg, in beide Richtungen) → Rückfrage jedes Mal.
   */
  nichtGestartetStattKennzeichen: true,
  /**
   * (NG7) Übung wie echt (geraete/uebung.ts): dieselbe Zeile; keine Beispiel-Rückfrage auf einer X-Zeile. 24.11.2026.
   * Prüfbefund 24.11.2026: Eine Zeile mit X erledigt auf dem Übungsgerät für den ganzen Steg beide Teile – wie echt
   * fällt der Start aus jeder Schlange, das Anlegen bekommt ihn nie.
   */
  nichtGestartetUebung: true,
  /**
   * (NG8) Fassung der Listen-Sicht seit „Nicht gestartet“ (wkr/sicht.ts LISTEN_SICHT_FASSUNG 13): Die Form bleibt, aber
   * ein altes Gerät schickte `n` ohne Zellen (der Bedienrechner nähme das jetzt als „fehlerfrei“) bzw. J. 24.11.2026.
   * Prüfbefund 27.11.2026: Ohne neue `sv` lud das alte Gerät nicht neu, es verwarf die neue Sicht still (CP9).
   */
  nichtGestartetFassung: 13,
  // --- Nutzer 21.11.2026: Steg-Zeitversatz und „Abmelden“ am Gerät (T1–T10; bis auf T9 bestätigt 21.11.2026) ---
  /**
   * (T1, Nutzer 21.11.2026: „Eine Startnummer kann nicht gleichzeitig am Steg und im Parcours sein. Steg läuft deswegen
   * beim Ablegen etwas vor der Tafel und dem Parcours und beim Anlegen hinterher.“) Ablegen ist VORAB wie der Vorsteg:
   * Die Schlange des Ablegens (und eines Geräts für den ganzen Steg) enthält schon die nächsten freien Starts, bevor die
   * Start-Freigabe sie zeigt – so viele, wie „Am Steg“ der Anzeige zählt (`anzeige.amSteg`, mindestens 1 = „Als
   * Nächstes“). Die Boote am Steg legen als Nächste ab; „Vor Steg“ wartet noch an Land. Zeilen dieser Starts gelten als
   * gezeigt (wie am Vorsteg), sie zählen erst ab dem Zeigen als Rückstand. Der Papierbogen „Steg“ bleibt, wie er ist.
   * 21.11.2026, bestätigt 21.11.2026 (R6-05).
   */
  stegAblegenVorab: true,
  /**
   * (T2, selber Befund) Anlegen ist NACHLAUFEND: Ein Start kommt erst in die Schlange des Anlegens, wenn er nicht mehr
   * „Im Boot“ ist – ein späterer Start wurde gezeigt, oder in seinem Punkt (Lauf, Runde) steht kein Start mehr aus
   * (frei, zurückgestellt, „Boot fehlt“, nachzuholen – Prüfbefund 21.11.2026, vorher nur frei) und – seit 29.11.2026,
   * {@link verspaetetImBoot} – auch sonst keiner frei ist bzw. ein späterer Lauf nach seinem Zeigen begonnen hat; der letzte Start eines
   * Laufs bleibt zwar auf der Tafel stehen, kommt aber zurück (Nutzer: „bzw. Lauf/Punkt endet“), damit das Anlegen-Gerät
   * ihn noch erfassen und die Liste abschließen kann. Die Matrix zeigt das Anlegen im Boot als „kommt noch“ (`spaeter`).
   * Den Rückstand vor „Nächster Start“ zählt das Anlegen des Starts auf der Tafel (`aktuell`) NIE – auch am Ende eines
   * Punkts nicht (Prüfbefund 21.11.2026: sonst fragte die Start-Freigabe mit R = 1 an jeder Laufgrenze; Nutzer:
   * „Anlegen des aktuellen Starts zählt NICHT als offen“). 21.11.2026, bestätigt 21.11.2026 (R6-06, R6-07).
   */
  stegAnlegenNachlaufend: true,
  /**
   * (T3) Ein Gerät für den ganzen Steg zeigt nie denselben Starter zugleich im Ablegen und im Anlegen: Steht ein Start
   * noch in der Schlange des Ablegens (Ablegen nie abgeschickt), wartet sein Anlegen, bis das Ablegen geschickt ist –
   * am Steg kommt zuerst das Ablegen. Nur auf dem Gerät (geraete/erfassen.ts, geraete/uebung.ts); am Bedienrechner
   * sind beide Teile offen, wie sie sind (zwei Teil-Geräte sehen jedes seinen Teil). 21.11.2026, bestätigt 21.11.2026
   * (R6-08).
   */
  stegGanzAblegenZuerst: true,
  /**
   * (T4) Ohne Verbindung schätzt das Gerät aus „danach“ nur das Ablegen weiter – nie das Anlegen (es kommt erst nach
   * dem Zeigen). 21.11.2026, bestätigt 21.11.2026 (R6-09).
   */
  stegAnlegenNieGeschaetzt: true,
  /**
   * (T9) „Liste abschließen“ (Anlegen bzw. ganzer Steg) rechnet mit derselben Schlange wie das Gerät: Der Start im Boot
   * zählt dort nicht als offen. Die Prüfansicht des Geräts kennt ihn ebenso wenig – sonst lehnte der Bedienrechner einen
   * Abschluss mit „offen“ ab, den das Gerät als vollständig zeigt. Abgeschlossen wird ohnehin nach dem Lauf (dann gilt
   * der letzte Start als zurück, T2, und zählt wieder); ein Anlegen, das nach einem verfrühten Abschluss kommt, wird
   * Vorschlag. 21.11.2026.
   * Pause, Abmelden und „Papier ab“ dagegen nehmen das Anlegen des Starts im Boot MIT in P (Prüfbefund 21.11.2026):
   * Das Boot kommt während der Pause zurück, der WKR schreibt das Anlegen auf den Bogen. Ohne P fiele es nach „Weiter“
   * (bzw. neu Zuweisen und „Weiter“) wieder offen in die Schlange, stünde doppelt auf dem Gerät und ließe die
   * Start-Freigabe fragen.
   * NICHT bestätigt – Nutzer 21.11.2026 (R6-10): Abschließen, solange der Lauf noch läuft, immer mit Rückfrage. Der
   * Teil „Pause, Abmelden, Papier ab nehmen das Anlegen im Boot mit in P“ ist bestätigt (R6-11).
   * Umgebaut 21.11.2026 (R6-10, {@link abschlussFragtWennLaufLaeuft}): Die Schlange bleibt wie hier beschrieben, aber
   * „Liste abschließen“ fragt auf dem Gerät immer nach, solange der Lauf läuft.
   */
  stegAbschlussOhneImBoot: true,
  /**
   * (T5, Nutzer 21.11.2026: „Beim Abmelden auf dem WKR-Gerät bleibt die Position trotzdem offen und es wird der nächste
   * Starter angezeigt. … Das muss so sein, als ob ich die Liste von dem Gerät entferne.“) „Abmelden“ am Gerät wirkt wie
   * das Entfernen der Liste am Bedienrechner, ausgelöst vom Gerät: Der Host setzt die Liste (Teil-Gerät: seinen Teil)
   * `abgemeldet` – P wie bisher, zählt nicht als offen, keine Rückfrage vor „Nächster Start“, Matrix und Leiste ▭ –,
   * nimmt dem Gerät die Aufgabe `liste` (Register, neuer Schlüssel der Listen-Gruppe wie beim Entzug) und quittiert
   * direkt. Das Gerät zeigt sofort (ohne auf die Quittung zu warten) die Ruhe-Ansicht „Von Liste X abgemeldet“ mit
   * seinen Entwürfen und „Zuletzt“ zum Übertragen aufs Papier; ein „Weiter digital“ gibt es dort nicht mehr. Wieder
   * dabei nur über neues Zuweisen bzw. Koppeln am Bedienrechner (dann gilt `weiter` wie bisher über den Bediener).
   * Pausieren bleibt, wie es ist. Das Gerät verlässt die Ruhe beim neuen Zuweisen, sobald es die Liste fehlen sah ODER
   * eine Sicht der Liste kommt, die die Abmeldung schon verarbeitet hat (`bis` ≥ ihre Nummer – lesbar nur mit dem neuen
   * Schlüssel; Prüfbefund 21.11.2026: Gerät schlief bzw. lud neu, Entzug und Zuweisung im selben Takt). 21.11.2026,
   * bestätigt 21.11.2026 (R6-12).
   */
  abmeldenWieEntfernen: true,
  /**
   * (T6) Hat nach dem Abmelden KEIN Gerät mehr diese Liste (auch nicht für den anderen Teil), wird die ganze Liste
   * abgemeldet – sonst bliebe ein Teil digital ohne Gerät „offen“ und die Start-Freigabe fragte weiter (Ursache des
   * Befunds, Teil-Gerät „Ablegen“ allein). Hat ein anderes Gerät die Liste noch, wird nur abgemeldet, was danach kein
   * Gerät mehr abdeckt (Prüfbefund 21.11.2026, „wie Entfernen bei EINEM Gerät“): am Steg der eigene Teil bzw. beim Gerät
   * für den ganzen Steg der Teil, den das andere nicht hat (WKR_ANNAHMEN.pauseJeTeil); deckt das andere alles ab (auch
   * jede ungeteilte Liste), ändert sich am Status nichts, nur die Aufgabe fällt weg. Das Entfernen einer Liste am
   * Bedienrechner (Geräteliste) setzt weiter keinen Status: Dort ist es oft ein Umhängen auf ein anderes Gerät, und ein
   * neues Zuweisen holt eine abgemeldete Liste nicht von selbst zurück. 21.11.2026, bestätigt 21.11.2026 (R6-13,
   * R6-14).
   */
  abmeldenLetzterGanz: true,
  /**
   * (T7) Kein Knopf „Bitte wieder zuweisen“ in der Ruhe-Ansicht: Das Gerät hat nach dem Abmelden keine Rechte an der
   * Liste mehr, eine Bitte bräuchte eine neue Nachrichtenart; der WKR sagt es dem Bediener (Funk, Zuruf). Die Ansicht
   * nennt den Weg („am Bedienrechner neu zuweisen“). Nach dem Neuladen des Geräts ohne Liste steht nur die
   * Start-Freigabe bzw. „keine Liste“ – die Entwürfe liegen weiter im Ausgang. 21.11.2026, bestätigt 21.11.2026
   * (R6-15).
   */
  abmeldenOhneBitte: true,
  /**
   * (T8) Die Übung (geraete/uebung.ts) behält das alte Abmelden (Ruhe „Papierbogen gilt“ mit „Weiter digital“) – dort
   * gibt es keinen Bedienrechner, der neu zuweisen könnte. 21.11.2026, bestätigt 21.11.2026 (R6-16).
   */
  abmeldenUebungWieBisher: true,
  /**
   * (T10, Nutzer 21.11.2026: „Die Pad-Geräte-Listen … sehen auf dem Pad noch sehr komisch aus“) Bis W5 zeigt ein
   * breiter Bildschirm (ab 700 px) dieselbe Handy-Maske als mittige Spalte von 560 px; links und rechts ein ruhiger
   * Rand je Modus (styles/wkr-geraet.css `--wkr-umfeld`), Fuß mit Hauptknopf, Reiter und Leiste genauso breit
   * (styles/geraet.css). Keine größeren Knöpfe und keine zwei Listen nebeneinander – das sind die Pad-Masken von W5.
   * 21.11.2026, bestätigt 21.11.2026 (R6-17). Seit W5.1 (22.11.2026) `false`: Die Pad-Anordnung (wkr/anordnung.ts,
   * PD1–PD6) ersetzt die mittige Spalte – Umfeld-Rand und padding-inline-Spalte (wkr-geraet.css) sind weg, die
   * Freigabe-Hülle (geraet.css) gibt die Breite nur noch für eine Pad-Anordnung frei und hält Banner/Reiter schmal.
   */
  padSpalteBisW5: false,
  // --- Druck nach Modus (Nutzer 21.11.2026: „Warum werden Listen gedruckt, wenn ich beim Betrieb nur Gerät
  // ausgewählt habe und nicht beides? Das müsste bitte noch gefiltert werden.“; wkr/druck.ts) ---
  /**
   * (Z1) Unter Listen → WKR-Bögen und Laufzettel entfallen die Bögen einer Liste mit Modus `digital`; `papier`,
   * `beides` und eine Liste ohne Eintrag (= Papier) werden gedruckt wie bisher. Sie stehen dann auch nicht am Bildschirm
   * (Bildschirmansicht = Druckansicht), ein Hinweis über dem Stapel nennt sie. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-38).
   */
  druckOhneDigital: true,
  /**
   * (Z2) Eine digitale Liste, die gerade pausiert oder abgemeldet ist (ganz oder ein Steg-Teil), wird gedruckt: Dann
   * übernimmt der Papierbogen (F1). Der Druck folgt dem Stand beim Drucken, nicht dem späteren. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-39).
   */
  druckBeiPause: true,
  /**
   * (Z3) Steg digital, aber nur ein Teil auf einem Gerät (Register am Bedienrechner: nur Teil-Geräte eines Teils, z. B.
   * „nur Ablegen“) → der Bogen wird gedruckt, das Anlegen schreibt auf Papier. Der Bogen ist einer für beide Teile –
   * eine halbe Liste gibt es nicht. Ohne gekoppeltes Gerät zählt der Modus allein (der Bediener hat „digital“ gewählt,
   * B2). Der Druck liest das Register nur am Bedienrechner (nie im Stand). 21.11.2026.
   * Bestätigt 22.11.2026 (R7-40).
   */
  druckStegJeTeil: true,
  /**
   * (Z4) Rückfall: Schalter „Trotzdem drucken“ über dem Stapel (Bedienauswahl, lib/merken.ts `listen.wkr.digitalDrucken`,
   * übersteht Neuladen, nie im Stand) druckt auch die nur digitalen – für Ausfall von Netz oder Geräten. Er gilt für
   * Bögen UND Laufzettel. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-41).
   */
  druckRueckfall: true,
  /**
   * (Z5) Laufzettel: ohne die Bögen, die nicht gedruckt werden (kein Kästchen für ein Blatt, das es nicht gibt). Ein
   * Stapel, dessen Bögen alle nur digital sind, hat keinen Zettel. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-42).
   */
  druckLaufzettel: true,
  /**
   * (Z6) Listen ohne Liste der WKR-Erfassung (Positionen außerhalb des Regelwerks; bis W5.3 auch Knoten) werden immer
   * gedruckt (wkr/liste.ts listeVonBogen → null). Die Druckdatei enthält keine WKR-Bögen – dort ändert sich nichts.
   * 21.11.2026. Seit W5.3 (22.11.2026, KN6) hat Knoten eine Liste (Bereich `tisch`) und darf
   * „nur digital“ sein.
   * Bestätigt 22.11.2026 (R7-43).
   */
  druckOhneListeImmer: true,
  /**
   * (Z7) Parallelslalom: dieselbe Regel je Liste und Racecourse (Bereich `parallel`); die Runde gilt nach dem Drucken
   * nur als gebunden, wenn von ihr etwas gedruckt wurde (views/ListsView.vue gedruckteRunden). 21.11.2026.
   * Bestätigt 22.11.2026 (R7-44).
   */
  druckParallelJeRacecourse: true,
  // --- Übungstakt (Nutzer 21.11.2026: „dass der nächste Starter immer erst so 2–6 Sekunden später kommt, nachdem man
  // was geschickt hat. Dann hin und wieder auch mal vorher, wie jetzt auch.“ Y1–Y3,
  // bestätigt 22.11.2026: R7-45 bis R7-47) ---
  /**
   * (Y1) Übung (geraete/uebung.ts): Hat der WKR nach dem Abschicken (auch „Fehlerfrei“, „nicht vorbeigekommen“) keinen
   * gezeigten Start seines Teils mehr vor sich, kommt der nächste nach zufällig 2–6 s (UEBUNG_FOLGE_MS, gleichverteilt,
   * Saat je Übung). „Als Nächstes“ vorab (Vorsteg, Steg-Ablegen) zählt nicht als „vor sich“ – das sieht er immer.
   * Die Übung beginnt mit EINEM gezeigten Start (früher zwei). Korrekturen, Rückfragen und Quittungen bleiben wie
   * bisher (Nutzer: „sehr cool“). 21.11.2026.
   * Bestätigt 22.11.2026 (R7-45) – mit Zusatzwunsch: „man muss auch in der Übung andere Klassen vorziehen können,
   * damit man diese Klasse sehen kann“ – gebaut 22.11.2026 als Y4 (uebungVorziehen).
   */
  uebungFolgeNachSenden: true,
  /**
   * (Y4) „Klasse vorziehen“ in der Übung (Nutzer 22.11.2026, R7-45): „Mehr“ (bzw. am Tisch ein aufklappbarer Eintrag)
   * bietet die Klassen der Liste (Namen wie in der Maske, Klasse E unter UIM „Dolphin“). Die Wahl wirkt EINMAL: Der
   * nächste gezeigte Start ist einer dieser Klasse – der nächste noch nicht gezeigte ihres Blocks im laufenden Lauf,
   * ist der erschöpft, ein erfundener weiterer Start mit neuer Nummer (21, 22 …); danach die normale Folge (übersprungene
   * Nummern kommen nicht doppelt). Steht gerade kein Start vor dem WKR (Takt läuft), kommt er sofort. Am Tisch springt
   * der Vorschlag auf den ersten offenen dieser Klasse, bis die nächste Zeile abgeschickt ist. Rein in wkr/uebung.ts
   * (ziehVor), Kern geraete/uebung.ts zieheKlasseVor; die echte Erfassung hat es nicht. 22.11.2026.
   * Bestätigt 23.11.2026 (R9-13).
   */
  uebungVorziehen: true,
  /**
   * (Y5) Nutzer 24.11.2026: „Klasse vorziehen kann unterhalb von Übung verlassen, da es diese Einstellung normalerweise
   * nicht gibt.“ – in „Mehr“ steht sie seitdem ganz unten unter „Probe · Übung verlassen“ (vor der Namensnennung der
   * Zeichnung), am Tisch (Prüfliste ohne „Mehr“) unter dem Hauptknopf, direkt über „Übung beenden“. Beim Bau
   * 24.11.2026: am Tisch nicht UNTER „Übung beenden“ (das gehört WkrGeraet, nicht der Liste).
   * Bestätigt 26.11.2026 (R11-30 (7)).
   */
  uebungVorziehenUnten: true,
  // --- Übung: Kopf aus dem Bild nach dem Abschicken (Nutzer 24.11.2026: „Bei dem Header ‚So läuft die Übung‘ und
  // ‚ÜBUNG Tor X bla bla‘ soll beim Klicken auf ‚Fehlerfrei/weiter‘ aus dem Screen rutschen, so dass der Block mit der
  // Startnummer am Bildschirmrand ist.“) – seit 26.11.2026 (R11-14) bleibt der Kopf, nur die Erklärung geht (UK7) ---
  /**
   * (UK1) Nach dem Abschicken (Hauptknopf, Enter der Tabelle, „Nicht gestartet“) rollt die Seite in der Übung, bis der
   * Kopf („ÜBUNG“, Liste, Verbindung) und alles darüber („So läuft die Übung“, Bildschirm-Hinweis) oben hinaus sind
   * (components/wkr/WkrMaske.vue kopfAusDemBild, scrollIntoView). Die Fläche „wird übertragen …“ liegt fest darüber;
   * sobald die nächste Karte steht, wird noch einmal ausgerichtet (UK5). Mit „Bewegung reduzieren“ ohne Gleiten.
   * Nur in der Übung: Die echte Maske zeigt im Kopf Verbindung, „Keine Bestätigung“ und „Bitte Nr. prüfen“ – das soll
   * nicht oben hinausrollen (Frage an den Nutzer). Beim Bau 24.11.2026.
   * NICHT bestätigt 26.11.2026 (R11-14) – auf die Frage, ob der Kopf auch am Wettkampftag hinausrollen soll, Nutzer: „Oh,
   * dann besser wieder raus damit. Ich dachte, es ist eine extra Zeile.“ Der Kopf rollt auch in der Übung nicht mehr
   * hinaus; ersetzt durch UK7 ({@link WKR_ANNAHMEN.uebungErklaerungAusDemBild}).
   */
  uebungKopfAusDemBild: false,
  /**
   * (UK7) Nutzer 26.11.2026 (R11-14): Der Kopf der Maske (Liste, Verbindung, Warnungen „Keine Bestätigung“, „Bitte Nr.
   * prüfen“) bleibt immer zu sehen. In der Übung rollt nach dem Abschicken nur die Erklärung „So läuft die Übung“
   * oben hinaus: Die Spalte der Liste kommt an den oberen Rand, also der Kopf mit „ÜBUNG“, darunter Steg-Reiter,
   * „Zuletzt“ mit „↩ Rückgängig“ und die Karte (components/wkr/WkrMaske.vue erklaerungAusDemBild, WkrPruefliste
   * ebenso, systemModus.ts rolleAnDenRand/zielNachErklaerung). Der Hinweis „Bildschirm kann ausgehen“ steht seit
   * 27.11.2026 UNTER der Erklärung und bleibt als Warnung über dem Kopf stehen (Prüfbefund 27.11.2026: er lag darüber
   * und rollte mit hinaus; mit „Ausblenden“ ist er weg – ausgelegt 27.11.2026, bestätigt 27.11.2026, R12-17). UK2 und
   * UK5 gelten weiter. Beim Bau ausgelegt 26.11.2026, bestätigt 27.11.2026 (R12-17): rollen statt die Erklärung nach
   * dem ersten Abschicken zuzuklappen – das
   * Zuklappen ließe die Zeile „So läuft die Übung ▸“ über dem Kopf stehen (der Kopf käme nicht an den Rand) und
   * schöbe die Maske einmal sichtbar nach oben; gerollt bleibt die Erklärung offen und ist mit einem Wisch nach unten
   * wieder da. Am Wettkampftag gibt es keine Erklärung, dort rollt nichts.
   */
  uebungErklaerungAusDemBild: true,
  /**
   * (UK2) Nicht auf dem Pad mit mehreren Spalten (WkrMaske `seite` kompakt): Die Seite rollt für alle Spalten zugleich,
   * eine Liste würde der anderen den Kopf wegschieben. Pad mit einer Spalte und Handy: ja. Beim Bau 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (8)); gilt seitdem für UK7.
   */
  uebungKopfNurEineSpalte: true,
  /**
   * (UK3) Gerollt wird bis zum ersten Element NACH dem Kopf, nicht bis zur Karte selbst: Steg-Reiter, die Zeile
   * „Zuletzt“ mit „↶ Rückgängig“ (6 s, G8) und Rückfrage-Bänder bleiben sichtbar, direkt darunter die Karte. Beim
   * ersten Start (noch nichts in „Zuletzt“) steht die Karte am Rand, danach eine Zeile tiefer. Beim Bau 24.11.2026.
   * Entfällt 26.11.2026 mit UK1 (R11-14): Der Kopf bleibt stehen, „Zuletzt“ und die Karte stehen darunter (UK7).
   */
  uebungKopfZuletztBleibt: false,
  /**
   * (UK4) Pad mit EINER Spalte und eigener Seitenspalte rechts (WkrMaske `seite` rechts): Der Kopf steht in derselben
   * Rasterzeile wie der Anfang der Seitenspalte („Schlange“, gerade aktiver Start). Rollte er hinaus, ginge der mit –
   * darum rollt die Maske dort nur bis zu ihrer eigenen Oberkante: die Übungs-Erklärung geht hinaus, der Kopf mit
   * „ÜBUNG“ bleibt. Seitenspalte unten (Pad hochkant) und Handy: wie UK1. Prüfbefund 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (8)); seit R11-14 die Regel für jede Anordnung (UK7, Ziel ist die Spalte der Liste –
   * so bleiben auch die Reiter der Listen auf dem Pad stehen).
   */
  uebungKopfSeiteRechts: true,
  /**
   * (UK5) Im Übungstakt kommt der nächste Start erst 2–6 s nach dem Abschicken (Y1); bis dahin zeigt die Maske nur
   * „Kein Boot unterwegs.“, die Seite würde kurz und rollte von selbst zurück. Darum: noch einmal ausrichten, sobald
   * wieder eine Karte steht (nicht schon am Ende des Overlays), und bis dahin hält die Maske die Höhe vom Abschicken
   * (min-height) – nichts springt zurück. Danach rollt nichts mehr von selbst bis zum nächsten Abschicken; eine
   * Korrektur dazwischen zählt nicht als neue Karte. Prüfbefund 24.11.2026 (vorher nur am Ende des Overlays – griff nur
   * bei vorab wartendem Start). Gilt seit 26.11.2026 für UK7 (ausgerichtet wird die Spalte samt Kopf).
   * Bestätigt 27.11.2026 mit R12-17 – die Frage beschrieb das Rollen so: „Steht schon alles richtig, bewegt sich nichts;
   * sobald die nächste Karte steht, richtet die App noch einmal aus.“
   */
  uebungKopfMitNaechsterKarte: true,
  /**
   * (UK6) Knoten am Tisch (WkrPruefliste) ebenso: nach „Alle richtig“/„Abschicken“ rollen Erklärung und Kopf mit
   * „ÜBUNG“ hinaus, oben steht der Block „Nr. 9 · Klasse · offen“ mit dem Vorschlag. Ohne Takt und ohne Nachrollen
   * (der nächste Starter ist sofort vorbelegt, KN12); der Kopf steht dort über beiden Pad-Spalten. Prüfbefund
   * 24.11.2026.
   * Umgebaut 26.11.2026 (R11-14) wie UK7: Nur die Erklärung rollt hinaus, der Kopf mit „ÜBUNG“ steht am Rand, darunter
   * der Block „Nr. 9 · Klasse · offen“. Bestätigt 27.11.2026 (R12-17: „Ebenso am Tisch bei der Knoten-Liste („Alle
   * richtig“)“).
   */
  uebungKopfAmTisch: true,
  /**
   * (Y2) „Hin und wieder vorher“: Jeder 4.–6. gezeigte Start (UEBUNG_FRUEH_JEDER, neu gezogen nach jedem) zieht nach
   * 2–6 s einen weiteren nach sich, ohne aufs Abschicken zu warten – dann stehen zwei an. Nie zwei geplant zugleich;
   * „Rückgängig“ vor der Quittung nimmt den geplanten nächsten zurück. 21.11.2026.
   * Bestätigt 22.11.2026 (R7-46).
   */
  uebungFruehHinUndWieder: true,
  /**
   * (Y3) Der 30-s-Takt (uebungTaktSek) läuft nur noch, wenn der WKR so lange nichts schickt oder korrigiert (Uhr
   * beginnt mit jeder Eingabe und jedem gezeigten Start neu). Pausiert/abgemeldet zeigt nichts; „Weiter“ holt den
   * nächsten nach 2–6 s. Am Steg-Anlegen zeigt die Übung so viele, bis einer anlegen kann (der zuletzt gezeigte ist
   * noch im Boot, T1/T2). 21.11.2026.
   * Bestätigt 22.11.2026 (R7-47).
   */
  uebungTaktNurRueckfall: true,
  // --- Parcours-Ampel (Nutzer 21.11.2026, P-03/P-04, R6-10, W3-40; Plan docs/plan-antworten-runde3-6.md §3). Alle
  // 21.11.2026; bestätigt 22.11.2026 (Runde 7), AM1/AM2 nach R7-01 umgebaut. Auto-Modus und Anzeigetafel:
  // BETRIEB_ANNAHMEN AM6–AM8. -------------------------------------------------------------------------------------
  /**
   * (AM1) Parcours-Liste – an den Feldern erkannt, nicht an der Kennung (wkr/liste.ts istParcoursListe): mit Lauf, nicht
   * geteilt (Steg), nicht „einmal je Starter“ (Vorsteg), mindestens ein Feld außer Summe (seit 22.11.2026, R7-01: Zeit
   * zählt). Damit Parcours: alle Tor-Listen (gate…, frontal…, brechts/blinks, moewe135/245, bawue…), tor5, tor5pue,
   * tor5puems, mueb, parcours, parcoursms, moewezeit und bstartziel (Start/Ziel-Bojen sind Bewertung; seit W5.4
   * (22.11.2026, ZT1) mit Maske „Bojen + Zeit“), parallelparcours A/B und die reinen Zeit-Listen `zeit`, `zeit-n` und
   * Parallel „Zeit“ A/B (AM2). Nicht: steg, vorsteg (Nutzer: „nie auf den Steg oder Vorsteg … diese laufen autark“),
   * knoten (kein Lauf).
   * Text ergänzt 22.11.2026 (R7-01) – Nutzer: „Zeit gehört mit zu den Parcours-Listen und ist relevant für die Ampel.“
   */
  parcoursListeAnFeldern: true,
  /**
   * (AM2) Reine Zeit-Listen (`zeit`, `zeit-n`, Parallel „Zeit“ A/B) SIND Parcours-Listen: Sie halten die Ampel auf rot,
   * bis ihre Zeile da ist, zählen in Rückstand, Nachfrage „Trotzdem freigeben?“ und Auto-Modus – wie jede andere
   * Parcours-Liste nur, wenn sie digital und aktiv ist (AM3). Parallel zählen Zeit A/B je Racecourse wie Fahrweg A/B.
   * Umgebaut 22.11.2026 (R7-01) – Nutzer: „Zeit gehört mit zu den Parcours-Listen und ist relevant für die Ampel.“
   * Vorher (21.11.2026): Zeitnahme sei keine Bewertung, Schalter `zeitKeineParcoursListe` – entfallen.
   */
  zeitIstParcoursListe: true,
  /**
   * (AM3) Ampel `aus` (keine Ampel an der Start-Freigabe), solange im Bereich keine Parcours-Liste digital und aktiv
   * ist (Papier, „beides“ zählt als digital; pausiert/abgemeldet nicht) oder kein Start gezeigt ist.
   * Bestätigt 22.11.2026 (R7-04).
   */
  ampelAusOhneDigital: true,
  /**
   * (AM4) Rot = durchgefahren UND noch eine digitale, aktive Parcours-Liste offen. Durchgefahren heißt: „Durchs
   * Start-Tor“ getippt (BereichBetrieb.durchfahrt) ODER irgendeine Parcours-Liste hat für den gezeigten Start schon eine
   * Zeile, einen Haken, einen abgetippten Wert, eine Rückfrage oder einen Vorschlag (wer abschickt, hat ihn gesehen).
   * Ein X (nicht gestartet) des gezeigten Starts gilt als durch und erledigt – auf niemanden ist zu warten. Grün =
   * gezeigt, nicht durch. Frei = durch und keine digitale, aktive Parcours-Liste hat einen offenen gezeigten Start.
   * Papier, Pause, Abmeldung zählen nicht (F1). Parallelslalom: das Paar ist EIN Start; A und B sind zwei Listen, eine
   * leere Seite zählt nicht.
   * Bestätigt 22.11.2026 (R7-02, R7-03 X = durch, R7-11 Paar = ein Start).
   */
  rotDurchErsteZeile: true,
  /**
   * (AM5) Rückstand und Rückfrage vor „Nächster Start“ (`warnt`, Rückstandszeile, „Trotzdem weiter?“) nur noch für
   * Parcours-Listen; der gezeigte Start zählt dort erst ab rot (ein Starter, der noch nicht losfuhr, lässt nie fragen).
   * Ältere offene Parcours-Starts zählen wie bisher (R, warnen/nachfragen). Steg und Vorsteg stehen weiter in Matrix
   * und Leiste (✓/⧗), warnen aber nie. Ersetzt N8 ({@link nachfrageAbEinem}) für Steg/Vorsteg. Nie gesperrt (F4).
   * Bestätigt 22.11.2026 (R7-05).
   */
  nachfrageNurParcours: true,
  /**
   * (AM9) Die Starterkarte eines Parcours-Geräts zeigt am gezeigten Start einen kleinen Punkt mit Wort: grün „Start
   * frei“, rot „im Parcours“, sonst nichts – Farben nur --wkr-*, bei 360 px nie abgeschnitten. Steg/Vorsteg: nichts.
   * Dafür trägt die Listen-Sicht `ampel` {key, ampel} (LISTEN_SICHT_FASSUNG 6).
   * Bestätigt 22.11.2026 (R7-10).
   */
  ampelInDerKarte: true,
  /**
   * (AM10, W3-40) „Mehr → Liste abschließen“ entfällt. Abgeschlossen wird nur über das Band nach dem Lauf (G16, L2);
   * das Band erklärt den Zweck: „Unterschrift für Lauf n – alle Klassen dieses Laufs auf dieser Liste, ersetzt die
   * Unterschrift auf dem Bogen“.
   * Bestätigt 22.11.2026 (R7-12).
   */
  abschlussNurBand: true,
  /**
   * (R6-10) „Liste abschließen“ fragt auf dem Gerät immer nach, solange der Lauf noch läuft: Punkt ist der laufende
   * des Bereichs UND (es gibt in ihm noch freie Starts ODER ein Start ist noch im Boot – zuletzt gezeigt, Punkt nicht
   * fertig – ODER die Parcours-Ampel ist grün/rot ODER die
   * Liste hat den gezeigten Start noch nicht erledigt: letzter Start auf dem Weg zum Anlegen, Prüfbefund 21.11.2026). Text „Lauf 1 läuft noch (604 unterwegs) – trotzdem abschließen?“. Die
   * Listen-Sicht trägt dafür `laeuft` {punkt, unterwegs, offen}. Nie gesperrt.
   * Bestätigt 22.11.2026 (R7-13).
   */
  abschlussFragtWennLaufLaeuft: true,
  // --- Gerät-Feinschliff (Plan docs/plan-antworten-runde3-6.md §5, GF1–GF11, 21.11.2026; bestätigt 22.11.2026,
  // R7-25 bis R7-34) ---
  /**
   * (GF1, P-18/W3-01) Ansicht der Maske: Vorgabe „Wie Gerät“ – Hell/Dunkel des Systems (prefers-color-scheme, live
   * gelesen in components/wkr/systemModus.ts, die Maske setzt `data-modus` hell bzw. dunkel). Unter „Mehr → Ansicht“
   * jederzeit Wie Gerät/Sonne/Hell/Dunkel, gemerkt je Gerät (geraete/ablage.ts liesAnsicht, `modus: 'geraet'`); auch
   * in der Übung und der Übungswahl. `color-scheme` folgt der Maske (N4). Ersetzt G1 ({@link sonneVorgabe}).
   * Bestätigt 22.11.2026 (R7-25).
   */
  wieGeraetVorgabe: true,
  /**
   * (GF2, W3-07) Codes, die laut Regelwerk in der Klasse des Starts nicht gelten, sind ausgegraut (gestrichelt,
   * --wkr-grau, Satz „gilt laut Regelwerk nicht in dieser Klasse“), aber drückbar und OHNE Rückfrage. Quelle: YAML
   * `abKlasse`/`klassen` je Code (dm-2026: Codes 4, 23 ab Klasse 3; 2, 5, 10, 16 ab Klasse 4 – aus den Texten „ab
   * Klasse 3“/„erst ab Klasse 4“; uim-2026 hat keine), config/catalog.ts codeKlassenOf → Sicht `katalog[].aus`.
   * Bestätigt 22.11.2026 (R7-26).
   */
  codesNachKlasse: true,
  /**
   * (GF3, W3-51) Gerät für den ganzen Steg: Umschalter Ablegen/Anlegen immer sichtbar (auch wenn im anderen Teil
   * nichts zu tun ist), je Teil „✓“ (nichts offen) bzw. „· n“ offene Starts (`data-offen`), feste Höhe (zwei Zeilen) –
   * nichts springt, wenn die Zahl kommt oder geht. Teil-Geräte sehen weiter nur ihren Reiter.
   * Bestätigt 22.11.2026 (R7-27).
   */
  stegReiterImmer: true,
  /**
   * (GF4, W3-15) Übung: Erklärung oben („Starts 1–20 ohne Namen in den Klassen des Regelwerks; nach und nach;
   * Bestätigung kurz nach dem Senden; gelegentlich eine Rückfrage“), einklappbar, Zustand gemerkt je Gerät (Ansicht
   * `uebungErklaerungZu`); „Übung beenden“ als breiter Knopf unter der Maske (beim Hochziehen erreichbar) – zurück zur
   * Übungswahl, wie „Mehr → Übung verlassen“; Entwürfe der Übung gehen mit (die Übung legt nichts ab).
   * Bestätigt 22.11.2026 (R7-28).
   */
  uebungErklaert: true,
  /**
   * (GF5, W3-35) „So lassen“ an einer Rückfrage meldet sich am Bedienrechner: Action WKR_SO_LASSEN {liste, z} über die
   * Positivliste (geraete/aufgaben.ts, Geräte-ID aus dem Register → `zeile`), Reducer vermerkt `soLassen` (Zeit des
   * Stores) an den Rückfragen der Zeile – als Feld an der Rückfrage, weil sie selbst im AppState lebt; migrate prüft
   * es. Der Eingang zeigt „WKR: so lassen (Uhrzeit)“, die Rückfrage bleibt offen. Keine neue Protokollart (eine
   * gewöhnliche Geräte-Action, PROTOKOLL_FASSUNG bleibt 2), kein Verlaufseintrag. Bei einer Ablehnung bleibt „So
   * lassen“ lokal (sie steht nicht im Eingang).
   * Bestätigt 22.11.2026 (R7-29).
   */
  soLassenAmBedienrechner: true,
  /**
   * (GF6, W3-24) Erste Liste auf einem Gerät ohne Liste: Ursache vermutet (im nachgebauten ntfy nicht nachstellbar,
   * Tests GeraetWkr „Erste Liste …“ grün) – der Host verteilt die Sicht der neuen Gruppe beim Setzen der Aufgabe, oft
   * VOR dem Schlüssel an das Gerät; das neue Abo beginnt `since` = zuletzt Gesehenes und läuft an ihr vorbei. Darum
   * holt das Gerät nach jedem Schlüssel mit neuen Themen sofort nach (transport.ts holeNach). Dazu nach
   * `verbindeKarenzSek` in „verbinde …“ der Knopf „Neu verbinden“ (lädt die Seite neu; nicht in der Übung).
   * Bestätigt 22.11.2026 (R7-30).
   */
  ersteListeOhneNeuladen: true,
  /**
   * (GF7, W3-25) Das Gerät meldet beim Koppeln seine Art (`hallo.typ`: handy/pad/rechner – Finger + kurze Seite
   * < 600 px = Handy, Finger sonst = Pad, Maus = Rechner; geraete/geraeteName.ts dieserTyp). Der Host speichert sie
   * nur beim ersten Koppeln im Register (gerätelokal, raum.ts `typ`); der Bediener ändert sie in der Geräteliste
   * (host.setzeTyp), eine spätere Anmeldung überschreibt das nicht. Ersetzt J2 ({@link handyNachName}).
   * Bestätigt 22.11.2026 (R7-31).
   */
  artBeimKoppeln: true,
  /**
   * (GF8, W3-03) Listen je Gerät: höchstens 4 (geraete/aufgaben.ts LISTEN_JE_GERAET), empfohlen Handy 1, Pad 2,
   * Rechner 2 (LISTEN_EMPFEHLUNG) – darüber nur ein Hinweis in der Geräteliste (ohne bekannte Art wie ein Pad). Auf dem
   * Gerät: Reiter mit Mindestbreite und waagerechtem Bildlauf (Text bricht um, nie abgeschnitten); auf dem Pad quer
   * (≥ 1000 px) GENAU zwei Listen als zwei Spalten nebeneinander, mehr als zwei: Reiter. Die Probe kommt nebeneinander
   * von selbst nur für die erste Liste, die zweite über „Mehr → Probe“ ihrer Spalte. Seit W5.1 (22.11.2026): „genau zwei,
   * ≥ 1000 px“ ersetzt durch die Anordnung PD1/PD2 (bis vier Spalten, Rest als Reiter); die Probe kommt von selbst je
   * Spalte, die keine erledigt hat.
   * Bestätigt 22.11.2026 (R7-32; die Pad-Anordnung seit W5.1: R8-09).
   */
  listenEmpfehlung: true,
  /**
   * (GF9, W4-13) Klassenwechsel-Band nur beim ERSTEN Start einer Klasse im laufenden Punkt (Gedächtnis der Liste,
   * components/wkr/gedaechtnis.ts `klassenGesehen`), nicht bei jedem Wechsel zwischen verzahnten Klassen. Unter den
   * Knöpfen die Parcours-Zeichnung der Klasse (Sicht `klassen[k].bild` wie das Bild des Bogens: kurse.bilder, Dimmen
   * der Position; gebündeltes SVG, kein Netz; components/wkr/WkrParcoursBild.vue) – nur wo der Bogen ein Bild hat
   * (Bojen-, Tor-5-, MüB-Listen), immer auf weißem Grund (schwarze Linien, auch im Dunkel-Modus). LISTEN_SICHT_FASSUNG 7.
   * Bestätigt 22.11.2026 (R7-33).
   */
  klassenWechselNurErster: true,
  /**
   * (GF10, W3-17) „Nicht vorbeigekommen“ = Disq. J ins Disq.-Feld, wo die Liste J für den Teil kennt (DM/UIM: Bereiche
   * parcours, mueb); der Ablauf bleibt (W4.3: „Mehr“, nur der gezeigte Start, große Rückfrage, Entwurf verworfen) – es
   * ist danach eine gewöhnliche Zeile mit Haken, Matrix ✓ mit „Disq. J“. Wo J fehlt (Steg-Anlegen), bleibt das
   * Kennzeichen ⊘ wie seit W4.3 (wkr/nichtVorbei.ts nichtVorbeiArt).
   * (GF11) Schon stehende ⊘ auf Listen mit J werden nicht in J umgeschrieben – sie bleiben lesbar und gelten
   * (Entwicklung, keine Abwärtskompatibilität nötig).
   * Bestätigt 22.11.2026 (R7-34, GF10 und GF11).
   * NICHT mehr gültig 24.11.2026 (Nutzer: „‚Nicht vorbeigekommen Disq J‘ ist falsch. Das meint hier eher ‚Nicht gestartet
   * Disq X‘.“ – „Ein J kommt, wenn der Starter seine Linie verlassen hat und zum Beispiel ein Tor ausgelassen hat. Hier
   * kommt dann in eine Boje von dem Tor ein J rein.“): Kein automatisches J mehr – J setzt der WKR an einer Boje des
   * ausgelassenen Tors (Disq. an der Boje, U1/BZ7). Ersetzt durch „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, {@link nichtGestartetMehr}, NG1–NG8); wkr/nichtVorbei.ts
   * (nichtVorbeiArt, NICHT_VORBEI_DISQ) ist entfernt.
   */
  nichtVorbeiAlsJ: false,

  // --- WKR-Namen aus der Veranstaltung (Plan docs/plan-antworten-runde3-6.md §6, WN1–WN3, 21.11.2026; bestätigt
  // 22.11.2026, R7-35 bis R7-37) ---
  // Nutzer 21.11.2026 (W3-13, W3-41): „Der Name sollte aus dem Veranstaltungsbereich kommen, wo die Namen der WKR
  // eingetragen werden (können). Man kann es ändern oder so lassen. … unter Mehr ändern/eintragen … unter WKR/Geräte
  // angezeigt … Warnhinweis, dass sich der Name von der Festlegung unter Veranstaltung unterscheidet.“
  /**
   * (WN1, Datenschutz) Der Name aus der WKR-Einteilung geht nur in der verschlüsselten Sicht DER EIGENEN Liste
   * (wkr/sicht.ts `wkrName`, LISTEN_SICHT_FASSUNG 8) – nie in die öffentliche, Zuschauer- oder Freigabe-Sicht und nie
   * in die Sicht einer anderen Liste. Teil-Geräte am Steg bekommen denselben Namen (die Einteilung kennt keine Teile).
   * Auf dem Gerät vorbelegt, unter „Mehr → Name“ jederzeit änderbar (gerätelokal je Raum und Liste, im Ausgang
   * `alcatraz.geraet.wkr`); der Abschluss nimmt den aktuellen Namen. Auslegung 21.11.2026.
   * Bestätigt 22.11.2026 (R7-35).
   */
  wkrNameNurEigeneListe: true,
  /**
   * (WN2) Ein auf dem Gerät geänderter Name geht im Lebenszeichen an den Bedienrechner (`namen` je Liste, nur die
   * eigenen Änderungen) – sofort nach der Änderung und danach in jedem Lebenszeichen, damit er nach einem Abriss
   * wiederkommt. Der Bedienrechner legt ihn im Register ab (gerätelokal, nie im AppState außer im Abschluss) und zeigt
   * unter Betrieb → Geräte bei Abweichung nur einen Hinweis mit „In Veranstaltung übernehmen“ (SET_WKR_NAME). `namen`
   * ist freiwillig (ein Host ohne das Feld liest das Lebenszeichen weiter), PROTOKOLL_FASSUNG bleibt 2.
   * Auslegung 21.11.2026.
   * Bestätigt 22.11.2026 (R7-36).
   */
  wkrNameImLebenszeichen: true,
  /**
   * (WN3) Ohne Eintrag in der Einteilung fragt das Gerät wie bisher beim Abschluss nach dem Namen (vorbelegt mit dem
   * zuletzt eingegebenen, G12); der dort eingegebene Name gilt danach auch als Name der Liste auf diesem Gerät.
   * Auslegung 21.11.2026.
   * Bestätigt 22.11.2026 (R7-37).
   */
  wkrNameOhneEinteilung: true,
  // --- W5.1 Pad-Rahmen, mehrere Listen nebeneinander, Maskenwahl (Plan docs/plan-wkr-w5.md §4, §10; 22.11.2026,
  // beim Bau ohne Rückfrage ausgelegt; bestätigt 22.11.2026, R8-08 bis R8-16) ---
  /**
   * (PD1) Pad oder Handy: die Art aus der Kopplung (das Gerät meldet sie beim Koppeln, GF7 – geraete/gekoppelt.ts
   * `typ`) entscheidet vor der Fenstergröße; `rechner` gilt wie ein Pad. Ohne Art (Übung) ist es ein Pad, wenn die
   * kürzere Fensterseite ≥ padAbKurzeSeite CSS-px ist. Quer/hoch nach dem Fenster (Breite ≥ Höhe = quer). Auslegung
   * 22.11.2026: Die Art, die der Bediener am Bedienrechner umstellt (host.setzeTyp), erfährt das Gerät nicht – es nimmt
   * die eigene Meldung.
   * Bestätigt 22.11.2026 (R8-08).
   */
  padAbKurzeSeite: 600,
  /**
   * (PD1, Prüfbefund 22.11.2026) Bildschirmtastatur: Ändert sich nur die Höhe des Fensters (gleiche Breite), während
   * ein Eingabefeld den Fokus hat (Maske „Tabelle“, Name unter „Mehr“), bleibt die Anordnung bei der alten Höhe
   * (components/wkr/systemModus.ts useFenster) – Android-Browser verkleinern beim Öffnen der Tastatur das Fenster, und
   * ein Pad hochkant spränge sonst auf „quer“, baute die Spalte mit dem Feld ab und schlösse die Tastatur. Echte
   * Drehung ändert immer die Breite. Im Test-DOM nicht nachstellbar wie auf dem Gerät (nur über `resize`); Auslegung
   * – Feldtest docs/feldtest.md „Pad (W5)“.
   * Bestätigt 22.11.2026 (R8-13) – im Feldtest weiter zu prüfen.
   */
  tastaturAendertNichts: true,
  /**
   * (PD2) Spalten: quer floor(Breite / padSpalteMinPx), höchstens padSpaltenMax (4); hoch höchstens padHochSpaltenMax
   * (2) – hoch zählt die Breite je Spalte ab padHochSpalteMinPx (360 px, die geprüfte Handy-Breite), sonst stünde ein
   * 768-px-Pad hochkant immer einspaltig. Was nicht passt, teilt sich als Reiter die letzte Spalte. Ein Gerät für den
   * ganzen Steg bekommt Ablegen und Anlegen als zwei Spalten, wenn beide passen (sonst Steg-Reiter wie auf dem Handy).
   * Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-09).
   */
  padSpalteMinPx: 480,
  padSpaltenMax: 4,
  padHochSpaltenMax: 2,
  padHochSpalteMinPx: 360,
  /**
   * (PD3) Eigene Seitenspalte (Schlange / Zuletzt / Einträge im Klartext, components/wkr/WkrSeite.vue) nur bei genau
   * einer Spalte – quer rechts (≈ 30 %), hoch unten; ab zwei Spalten trägt jede Spalte Schlange und Einträge kompakt
   * unter ihrer Arbeitsfläche. „Zuletzt“ bleibt als Leiste mit Rückfrage-Bändern und „Rückgängig“ in der Maske (die
   * Seite zeigt die Liste dazu, nur zum Lesen und Korrigieren). Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-10, mit seiteSchlange 5).
   */
  padSeiteNurEineSpalte: true,
  /** (PD3) So viele Starts nach dem aktiven zeigt die Schlange der Seitenspalte (Plan §4.2: 4–6). */
  seiteSchlange: 5,
  /**
   * (PD4) Racecourse A und B nebeneinander: EIN Rundenband („Quarterfinal · Attempt 1“) über beiden Spalten nur, wenn
   * beide denselben Start (Runde, Attempt und Paar stecken in der Kennung) als nächsten haben; sonst trägt jede Spalte
   * ihren Lauf im Kopf. Auslegung 22.11.2026: Die Paarnummer „3/8“ steht nicht in der Listen-Sicht und fehlt im Band
   * (sonst neue LISTEN_SICHT_FASSUNG).
   * Bestätigt 22.11.2026 (R8-11).
   */
  rundenBandBeiGleichemPaar: true,
  /**
   * (PD5) Attempt-Wechsel bei derselben Startnummer (Parallelslalom, Vorschlag §4.8): Kommt nach Nummer 23 wieder 23
   * mit einem anderen Start, steht über der Karte invers „23 · ATTEMPT 2“, und attemptSperreMs lang nimmt die Maske
   * nichts an (wie die Sperre nach dem Abschicken). Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-12).
   */
  attemptSperreMs: 1000,
  /**
   * (PD6) Hochwischen (W4-13) auf dem Pad: die Parcours-Zeichnung steht in der Seitenspalte unter den Einträgen,
   * solange die Maske nicht „Bild“ ist; auf dem Handy und in Spalten ohne eigene Seite bleibt sie unter den Knöpfen.
   * Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-10).
   */
  bildInDerSeite: true,
  /**
   * (MW1) Maskenvorgabe ohne Auswahl am Bedienrechner: Pad + Bojen-Liste → „Bild“, sonst „Knöpfe“; Handy immer
   * „Knöpfe“ (Bild auf dem Handy erst W6); „Tabelle“ nie Vorgabe; Zeit/Knoten haben ihre feste Art (W5.3/W5.4). Bis die
   * Maske gebaut ist (wkr/maskenWahl.ts MASKEN_GEBAUT: Bild W5.2, Tabelle W5.5 – beide gebaut 22.11.2026), zeigt das
   * Gerät statt ihrer „Knöpfe“. Tabelle auf dem Handy: TB1. Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-14).
   */
  maskeVorgabePadBild: true,
  /**
   * (MW2) Die Wahl des WKR („Mehr → Ansicht → Maske“, nur wenn der Bedienrechner sie nicht `fest` vorgibt) gilt
   * gerätelokal je Raum und Liste (geraete/ablage.ts GeraetAnsicht.masken, höchstens 8 Listen) und geht mit „Raum
   * verlassen“; eine Wahl, die die Liste nicht (mehr) erlaubt, gilt nicht. Die Übung merkt ihre Wahl unter einem
   * eigenen Raum „uebung“. Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-15).
   */
  maskeWahlJeRaumUndListe: true,
  /**
   * (MW3) Probe je Maske: Der Merker „Probe erledigt“ gilt je Raum, Liste UND Maske (ablage.ts probeErledigt mit
   * `maske`; „Knöpfe“ unter dem alten Schlüssel = der Liste, damit erledigte Proben bleiben). Wechselt die Maske, kommt
   * die Probe der neuen Maske einmal von selbst. Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-16).
   */
  probeJeMaske: true,
  // --- W5.2 Maske „Bild“ (Plan docs/plan-wkr-w5.md §5, §10; 22.11.2026, beim Bau ohne Rückfrage ausgelegt; bestätigt
  // 22.11.2026 (R8-17 bis R8-24) bis auf BD3, BD4, BD7 – umgebaut; BD3 mit BD8–BD10 bestätigt 24.11.2026 (R10-01 bis
  // R10-04), der Langdruck in BD7 23.11.2026 (R9-03, R9-04), BD4 folgt der Entscheidung R8-20) ---
  /**
   * (BD1) innen/außen der Zeichnung ↔ seiteA/B der Feld-Kennung über config/kurzform.ts bildBojeId – dieselbe Regel
   * (SEITE, INNEN), aus der die Kurzform die Unterspalten nach dem Blick ordnet und die Sicht `boje.spalte` liest (P7).
   * wkr/bild.ts BILD_BOJEN. Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-17).
   */
  bildSeitenWieSpalten: true,
  /**
   * (BD2) Hat eine Boje der Liste keine ID in der Zeichnung ihrer Klasse oder steht die ID nicht genau einmal darin
   * (oder fehlt die Zeichnung), zeigt diese Klasse die Knöpfe – nie ein Bild mit stiller Lücke (bild.test.ts über alle
   * Klassen-SVGs × Aufbauten × Klassen). Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-18).
   */
  bildSonstKnoepfe: true,
  /**
   * (BD3) Parallelslalom: schematische Zeichnung je Racecourse (Start/Ziel unten, Bojen 1–4 in einer Reihe, 5 als
   * Wende; seiteA links), B gespiegelt – es gibt kein Parallel-SVG. Start und Ziel sind dasselbe Tor, Boje n hin und
   * rück dieselbe Boje (der Umschalter sagt, welche Fahrt). Auslegung 22.11.2026.
   * NICHT bestätigt 22.11.2026 (R8-19) – Nutzer: „Schau mal im Parcours-Repo, da sollte es einen Parcours für
   * Parallel geben.“ Umgebaut 22.11.2026 (Schalter vorher `bildParallelSchema`, Plan docs/plan-antworten-runde7-8.md
   * §5): Das Bild zeigt die Zeichnung `dist/parallel/en/pontoon_bottom/ParallelSlalom.svg` des Parcours-Repos
   * (src/assets/parcours/Parallel.svg, per `npm run parcours:sync` verkleinert, Namensnennung wie die
   * Klassen-Zeichnungen) – mit beiden Bahnen und Fahrlinien, Drehung 0 („pontoon_bottom“ = Steg unten wie die
   * Klassen-SVGs; wirksameDrehung gilt unverändert). Start und Ziel bleiben dasselbe Tor, Boje n hin und rück dieselbe
   * Boje (der Umschalter sagt, welche Fahrt; PARALLEL_FAHRWEG). Das Schema (wkr/bild.ts schemaParallel) nur noch als
   * Rückfall, wenn die Datei fehlt oder nicht alle IDs trägt.
   * Umgebaut 23.11.2026 (Antworten R9-05 bis R9-07, siehe BD8–BD10): Quelle ist die Ausgabe „eine Bahn ohne Steg“ des
   * Parcours-Repositorys (`dist/parallel/alcatraz_Parcours/ParallelSlalom.svg`, Commit a9c4275) mit dessen IDs; die
   * Zeichnung zeigt nur noch Bahn A mit Fahrlinien, ohne Steg, Logos, Titel und Maße. Zeichnung statt Schema, Start/Ziel
   * ein Tor und Boje n hin und rück dieselbe bleiben.
   * Umbau bestätigt 24.11.2026 (R10-01 bis R10-04, Einzelheiten BD8–BD10).
   */
  bildParallelZeichnung: true,
  /**
   * (BD8) IDs der Parallel-Zeichnung. Bis 23.11.2026 ohne Änderung am Parcours-Repository: Der Sync setzte sie über die
   * Lage (lib/parcoursVertrag.ts parallelZuordnung/machParallel): `P_<A|B>_b1` … `b5` (untere Bahn über die vorhandenen
   * IDs Tor1_aussen … Tor5_unten, obere über die Kopie mit gleichem x), `P_<A|B>_start_seiteA|B`, Fahrlinien und Ziffern.
   * Beim Bau 22.11.2026 mit der Frage, ob die IDs nicht besser im Parcours-Repository vergeben würden (Schalter vorher
   * `bildParallelIdsAusLage`).
   * NICHT bestätigt 23.11.2026 (R9-05) – Nutzer: „Auf dem Parallel-Slalom-Parcours ist A und B dargestellt. Wir brauchen
   * bei dem Bild in der App und auf den WKR-Listen nur einen von beiden. Bitte den Parcours auch unter ../parcours
   * berichtigen und mit A und B in den IDs benennen.“
   * Umgebaut 23.11.2026: Das Parcours-Repository vergibt die IDs je Bahn selbst (Commit a9c4275, README.parallel.md:
   * `A_Boje1` … `A_Boje5`, `A_StartZiel_oben`/`_unten`, `A_StartZiel_Linie`, `A_Nummer_Boje<n>`, `A_Fahrlinie_hin`/
   * `_rueck`, `A_Steg`, `A_Abmessung`; Bahn B ebenso mit `B_`) und gibt eine Bahn einzeln aus. Der Sync benennt nichts
   * mehr um: Er prüft die Pflicht-IDs (PARALLEL_PFLICHT_IDS = Bojen 1–5 und Start/Ziel oben/unten, je genau einmal),
   * dass weder die zweite Bahn (`B_…`) noch Steg oder Maße drin sind, kein Rasterbild, Größe und Lage – und bricht mit
   * einer Meldung ab, die die fehlende ID und ihre Herkunft nennt (parallelBefunde, machParallel). Die Zuordnung nach
   * Lage und der Zuschnitt in der App (PARALLEL_AUSSCHNITT) entfallen. Start/Ziel: seiteA = `A_StartZiel_unten`, seiteB
   * = `A_StartZiel_oben` – dieselbe Regel wie bei den Klassen-Zeichnungen (config/kurzform.ts SEITE).
   * Bestätigt 24.11.2026 (R10-01 bis R10-03): A = obere Bahn, B = untere, deutsche Namen mit Bahn-Buchstaben vorn;
   * die Eine-Bahn-Ausgabe ohne Steg, Maße, Überschrift, Ablauftext und Logos, MIT Fahrlinien; Ordner
   * `dist/parallel/alcatraz_Parcours`; Commit a9c4275 am 24.11.2026 auf GitHub gepusht.
   */
  bildParallelIdsAusParcoursRepo: true,
  /**
   * (BD9) Bis 23.11.2026: Racecourse A ist die Bahn, die vom Steg aus in Fahrtrichtung (Start → Boje 5) LINKS liegt
   * (wie die Vorgabe der Tafel „A links, B rechts“), aus den Lagen gerechnet: in der Zeichnung die obere Bahn (Schalter
   * vorher `bildParallelALinks`).
   * NICHT bestätigt 23.11.2026 (R9-06) – Nutzer: „Für die Eintragung ist das eigentlich egal. Die Zeichnung ist eine
   * schematische Darstellung und variiert von Standort zu Standort. Also was den Steg angeht und ob sie nebeneinander
   * passen. Daher kommt auf den Listen und auf dem Gerät nur einer der zwei Parcours und ohne Steg.“
   * Umgebaut 23.11.2026: Keine Zuordnung Racecourse ↔ Bahn der Zeichnung mehr. Beide Racecourse-Listen zeigen dieselbe
   * eine Bahn (`A_…` der Eine-Bahn-Ausgabe; „A“ ist dort nur der Name der gezeichneten Bahn) und treffen dieselben IDs
   * (wkr/bild.ts parallelBildId ohne Racecourse); welcher Racecourse gemeint ist, sagt allein die Liste (`racecourse`
   * der Zuordnung → `aria-label` „Racecourse B“ und `data-racecourse` in WkrBild). Die Tafel-Vorgabe „A links, B rechts“
   * (docs/parallelslalom.md) betrifft nur die Anzeigetafel.
   * Bestätigt 24.11.2026 (R10-04): genau dieselbe Zeichnung für A und B, ohne Buchstaben im Bild – den Racecourse
   * nennt nur die Überschrift der Liste.
   */
  bildParallelEineBahnFuerBeide: true,
  /**
   * (BD10) Bis 23.11.2026: Das Bild einer Racecourse-Liste zeigte die ganze Zeichnung; die fremde Bahn (alle IDs
   * `P_<andere>_…`) war gedimmt und ohne Trefferkreise, die Stege blieben (Schalter vorher `bildParallelFremdeBahnBlass`).
   * NICHT bestätigt 23.11.2026 (R9-07) – Nutzer: „Nur eine Bahn.“
   * Umgebaut 23.11.2026: Das Bild zeigt nur die eine Bahn ohne Steg (der Zuschnitt kommt aus dem Parcours-Repository,
   * BD8), nichts ist gedimmt (`blass` leer), jede der sieben Bojen hat ihren Trefferkreis. Beim Bau ausgelegt,
   * bestätigt 24.11.2026 (R10-04): Auch das Schema (Rückfall ohne Parallel.svg, wkr/bild.ts schemaParallel) ist seitdem für A und B
   * dasselbe – vorher war B gespiegelt; „nur einer der zwei Parcours“ (R9-06) gilt so auch im Rückfall. Dieselbe Bahn
   * trägt seit 23.11.2026 der Fahrweg-Bogen auf Papier (lib/parallelBogen.ts PARALLEL_BOGEN_BILD, Auslegung dort).
   */
  bildParallelNurEineBahn: true,
  /**
   * (BD4) Bild-Umschalter: Bis 22.11.2026 schaltete der ERSTE Tipp an Tor 5 auf dem Hinweg auf „Rückweg“ (Vorschlag
   * §4.2; anders als P8 bei den Knöpfen).
   * NICHT bestätigt 22.11.2026 (R8-20) – Nutzer: „Den automatischen Wechsel bitte wieder raus.“ Umgebaut 22.11.2026
   * (Schalter vorher `bildRueckNachTor5`, wkr/bild.ts wegNachTipp entfernt): Der Umschalter des Bilds wechselt nur von
   * Hand – wie die Knöpfe (P8). Keine eigene Frage: folgt der Entscheidung R8-20 (docs/entscheidungen.md).
   */
  bildUmschalterNurVonHand: true,
  /**
   * (BD5) Tor 1 der Speedrunde (`t1c`) als eigener Umschalter-Zustand „Rück 2“ – das Bild zeigt Tor 1 nur einmal.
   * Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-21).
   */
  bildRueck2: true,
  /**
   * (BD6) Trefferkreise über den Bojen mindestens bildTrefferMm (15 mm) groß; liegen zwei näher, werden sie
   * auseinandergeschoben und mit einer Linie mit der echten Boje verbunden (wkr/bild.ts schiebeAuseinander). Ohne
   * Lage der Bojen (Test-DOM, getBBox fehlt) zeigt die Maske dieselben Treffer als Knopfliste. Auslegung 22.11.2026.
   * Prüfbefund 22.11.2026: „mm“ sind CSS-mm (an 96 dpi gebunden, auf einem iPad real etwa 11 mm) –
   * echte Millimeter kennt der Browser nicht. Der Kreis ist darum nie kleiner als --wkr-ziel (Handy 64 px, Pad 72 px,
   * CSS `--wkr-bild-kreis`), und der Mindestabstand beim Auseinanderschieben ist dieselbe Größe. Auslegung
   * (Frage war: Pad-Ziele größer, z. B. 88 px, damit es real ≥ 15 mm sind?).
   * Bestätigt 22.11.2026 (R8-22).
   */
  bildTrefferMm: 15,
  /**
   * (BD7) Disq. im Bild: DISQ im Fuß öffnet wie bisher die Ortswahl (WkrDisqOrt); im Bild zusätzlich der Knopf „Disq.
   * an Boje …“ → der nächste Tipp ins Bild wählt die Boje, dann der Buchstabe. Bis 22.11.2026 ohne Langdruck (U3).
   * NICHT bestätigt 22.11.2026 (R8-23) – Nutzer: „Wenn möglich, bitte auch langes Drücken unterstützen.“ Umgebaut
   * 22.11.2026 (Schalter vorher `bildDisqUeberKnopf`): Knopf bleibt, dazu öffnet ein langer Druck auf einen
   * Trefferkreis die Buchstaben DIESER Boje – dieselbe Hilfe wie die Bojen-Knöpfe (LD1–LD4).
   * Langdruck im Bild Bestätigt 23.11.2026 (R9-03, R9-04 – dieselbe Hilfe wie bei den Knöpfen, LD1–LD4).
   */
  bildDisqKnopfUndLangdruck: true,
  /**
   * Beim Bau W5.2 (22.11.2026): Auf dem Handy zeigt das Bild ±90° liegend (wie WkrParcoursBild), nur auf dem Pad
   * gedreht wie auf dem Bogen; die Einträge im Klartext stehen bei „Bild“ immer daneben bzw. darunter (WkrSeite, auf
   * dem Handy kompakt).
   * Bestätigt 22.11.2026 (R8-24, in der Fassung bildDrehungNachPlatz).
   */
  bildDrehungNurPad: true,
  /**
   * Prüfbefund 22.11.2026 (zu bildDrehungNurPad): ±90° auch auf dem Pad nur, wenn die gedrehte Zeichnung im freien Platz
   * (Breite der Fläche × höchste Höhe) nicht kleiner erscheint als die ungedrehte – sonst 0° wie auf dem Handy (wkr/bild.ts
   * wirksameDrehung). Die Zeichnung ist außerdem nie höher als das Fenster abzüglich Kopf, Karte, Umschalter und Fuß
   * (CSS max-height über --wkr-bild-rest, seit 23.11.2026 380 px, mindestens 200 px). Vorher wurde gate135/gate245/moewe (`blick:
   * hinten`) auf dem Pad quer rund 1400 px hoch – Tor 1 bzw. Start/Ziel lagen bei jedem Start außerhalb des Bildschirms.
   * Auslegung (Frage war: lieber immer wie am Ufer gedreht und dafür kleiner?).
   * Bestätigt 22.11.2026 (R8-24).
   */
  bildDrehungNachPlatz: true,
  // --- Lage der Zeichnung nach Wahl des WKR (Nutzer 24.11.2026: „Die Einstellungen mit Bojen (Rückweg gedreht,
  // Fahrtfolge, Alles untereinander) machen keinen Sinn, wenn man Bild ausgewählt hat. Dafür braucht Bild die Auswahl
  // von den 4 Parcours-Himmelsrichtungen.“; wkr/bild.ts BildLage, docs/entscheidungen.md 2026-11-24) ---
  /**
   * (BL1) „Mehr → Ansicht“ zeigt die Bojen-Folge (bojenFolge) nur, wenn die Bojen-KNÖPFE zu sehen sind – nicht bei
   * der Maske „Bild“, nicht bei der Tabelle. Bei „Bild“ steht dort „Lage der Zeichnung“ mit „Automatisch“ und vier
   * Knöpfen „Steg …“. Seit dem Prüfbefund 24.11.2026 (vorher führte kein Weg zurück zur Vorgabe): „Automatisch“ = keine
   * Wahl, die Zeichnung liegt nach Bogen und Platz (wkr/bild.ts wirksameDrehung) – gedrückt, solange nichts gewählt
   * ist; sonst ist die Wahl gedrückt. Ein Satz unter den Knöpfen nennt, wo Start/Ziel und Tor 5 gerade liegen, ohne
   * Wahl dazu „Automatisch: … wie auf dem Bogen, soweit der Platz es zulässt“. Nur unter „Mehr“ der Arbeit, nicht in
   * Ruhe-Zuständen (wie die Bojen-Folge). Beim Bau 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (4)). Die vier Knöpfe heißen seit 26.11.2026 „Start/Ziel …“ (BL7).
   */
  bildLageWahl: true,
  /**
   * (BL2) Benennung: Die Klassen-Zeichnungen sind die Variante „Steg unten“ des Parcours-Repositorys (dist/de/steg_unten:
   * Start/Ziel links, Steg links unten, Tor 5 rechts) ohne den Steg – die Datei heißt darum „Steg unten“ (Vorgabe des
   * Nutzers: „Steg unten (= heutige Zeichnung)“). Gedreht im Uhrzeigersinn: 90° „Steg links“ (Start/Ziel oben), 180°
   * „Steg oben“ (Start/Ziel rechts), 270° „Steg rechts“ (Start/Ziel unten) – wkr/bild.ts BILD_LAGE_SEITE. Es ist eine
   * DREHUNG, keine Spiegelung: „Steg oben“ des Repositorys (Steg links oben, Parcours ungedreht) gibt es so nicht. Die
   * Parallel-Zeichnung hat keinen Steg (R9-06): dieselben Drehungen heißen „Start links/oben/rechts/unten“.
   * Beim Bau 24.11.2026.
   * NICHT bestätigt 26.11.2026 (R11-13) – Nutzer: „Nein, Steg ist hier irreführend. Der steht immer anders.“ Umgebaut
   * 26.11.2026: benannt nach Start/Ziel (BL7, {@link WKR_ANNAHMEN.bildLageNachStartZiel}).
   */
  bildLageNachSteg: false,
  /**
   * (BL7) Nutzer 26.11.2026 (R11-13): Die Lagen heißen auch bei den Klassen nach Start/Ziel wie beim Parallelslalom –
   * „Start/Ziel links“ (0° = die Datei, wie bisher), „Start/Ziel oben“ (90° im Uhrzeigersinn), „Start/Ziel rechts“
   * (180°), „Start/Ziel unten“ (270°), davor „Automatisch“ (BL1). Der Satz darunter nennt Start/Ziel und die Wende:
   * „Start/Ziel oben, Tor 5 unten.“ (Parallelslalom: Knöpfe „Start …“, Satz mit Boje 5). Geprüft 26.11.2026 an allen
   * Klassen-Zeichnungen und Parallel.svg: In der Datei liegt Start/Ziel im linken Viertel, Tor 5 bzw. Boje 5 im rechten
   * (wkr/bild.ts BILD_LAGE_SEITE {start, wende}, Test bild.test.ts „BL7 an den echten Zeichnungen“). Gemerkt wird
   * weiter die Drehung (geraete/ablage.ts GeraetAnsicht.bildLage): ein gemerkter Wert zeigt dieselbe Zeichnung wie
   * vorher, nur der Name ist neu (früher „Steg links“ = 90° = jetzt „Start/Ziel oben“).
   * Bestätigt 27.11.2026 (R12-18 (1)): Klassen „Start/Ziel links/oben/rechts/unten“ (englisch „Start/finish on the
   * left …“), Parallelslalom weiter kurz „Start links/oben/rechts/unten“ (englisch „Start on the left …“).
   */
  bildLageNachStartZiel: true,
  /**
   * (BL3) Die Wahl gilt genau so – auf Handy und Pad, unabhängig vom Platz (wkr/bild.ts wirksameDrehung `wahl`); die
   * Drehung des Bogens (Blick) und bildDrehungNachPlatz gelten nur ohne Wahl. Auf dem Handy wird eine stehende Zeichnung
   * (Steg links/rechts) sogar größer (nutzt die Höhe bis --wkr-bild-rest), die Maske aber länger; die Trefferkreise
   * bleiben ≥ bildTrefferMm und werden wie immer auseinandergeschoben. Gemerkt je Gerät und Liste wie die Bojen-Folge
   * (geraete/ablage.ts GeraetAnsicht.bildLage, ≤ 8 Listen, nur 0/90/180/270), bleibt nach „Raum verlassen“; gilt in
   * Gerät, Übung und Probe am Bild. Beim Bau 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (4)); „Steg links/rechts“ heißen seit BL7 „Start/Ziel oben/unten“.
   */
  bildLageVorPlatz: true,
  /**
   * (BL4) Ziffern und Text der Zeichnung bleiben aufrecht: jedes `<text>` dreht um seine eigene Mitte zurück
   * (wkr/bild.ts aufrechtTransform, im Browser über getBBox) – die Lage im Bild dreht mit, die Schrift nicht („6“ der
   * Schikane bliebe bei 180° sonst eine „9“). Trefferkreise drehen von selbst mit (sie messen die gedrehten Bojen).
   * Beim Bau 24.11.2026, bestätigt 27.11.2026 (R13-14 (4)).
   */
  bildTextAufrecht: true,
  /**
   * (BL5) Das Schema (Rückfall ohne Parallel.svg) dreht nie und bietet keine Lage an. Beim Bau 24.11.2026, noch zu
   * bestätigen.
   */
  bildLageOhneSchema: true,
  /**
   * (BL8) Nutzer 27.11.2026 (Bildschirmfoto Klasse E hochkant auf dem Pad): „Warum hast du den Text hier drin, wenn der
   * Parcours im Hochformat ist?“ – Die Zeichnungen sind quer angelegt, Titel („DMYV-Jugend Motorboot-Slalom Klasse E“)
   * und Fahrweg-Beschreibung („Ablegen - Startlinie - …“) stehen neben dem Parcours. Um ±90° gedreht legte BL4 die
   * breiten Blöcke quer über den hochkant stehenden Parcours. Seitdem stehen hochkant nur die Ziffern an den Bojen
   * (`Nummer_*`, `A_Nummer_*`); Titel, Beschreibung, „Tempo - Runde“ und „Möwe-Parcour“ fehlen (wkr/bild.ts
   * nurBojenZiffern in inlineSvg). Quer (0°, 180°) bleibt aller Text. Beim Bau ausgelegt: auch das kleine „Tempo -
   * Runde“ fällt hochkant weg (eine Regel für alle freien Texte statt einer Liste je Datei). Bestätigt 29.11.2026
   * (R14-11 (2)).
   */
  bildHochkantNurZiffern: true,
  /**
   * (BL6) Die Bojen-Folge wirkt nur, wo sie wählbar ist (BL1): Beim Bild zeigt DISQ im Fuß die Ortswahl „Disq. – an
   * welcher Boje?“ (WkrDisqOrt, BD7) immer in der Vorgabe „Rückweg gedreht“ – nicht in einer Folge, die der WKR früher
   * bei den Knöpfen gewählt hat und beim Bild weder sieht noch ändern kann (WkrMaske bojenFolgeWirksam). Die gemerkte
   * Wahl bleibt für die Knöpfe stehen. Prüfbefund 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (5)).
   */
  bildDisqOrtVorgabeFolge: true,
  // --- W5.3 Listen ohne Lauf und Knoten-Prüfliste (Plan docs/plan-wkr-w5.md §6, 22.11.2026; bestätigt 22.11.2026,
  // R8-25 bis R8-30, KN3/KN7/KN8 umgebaut und mit KN9–KN12 bestätigt 23.11.2026, R9-08 bis R9-10) ---
  /**
   * (KN1) Eine Liste ohne Lauf (Knoten) gibt es EINMAL je Veranstaltung, nicht je Parcours: Bereich `tisch`
   * (wkr/liste.ts TISCH_BEREICH), Kennung `["l","tisch","knoten",null]`. Abgenommen wird am Tisch, nicht am Parcours;
   * jeder Starter einmal. Alle Knoten-Bögen (auch mehrerer Parcours) gehören zu dieser einen Liste (listeVonBogen).
   * Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-25).
   */
  knotenEineListe: true,
  /**
   * (KN2) Ein „Start“ ohne Lauf ist der Starter selbst: Kennung `["o", starterId]` (wkr/liste.ts ohneLaufKennung),
   * Werte unter dem Lauf-Schlüssel `<disziplin>/0` (OHNE_LAUF). Nur Starter der Klassen mit der Liste und nicht
   * abgemeldet (AppState.abgemeldet – „nicht X“; die Knoten-Liste hat selbst keine Disq.-Spalte). Beim Bau 22.11.2026.
   * Bestätigt 22.11.2026 (R8-26).
   */
  ohneLaufStartIstStarter: true,
  /**
   * (KN3) Keine Schlange der Startfolge: Die Sicht einer Liste ohne Lauf trägt `bestand` (Startnummer, Klasse,
   * erledigt – nie Namen, F6) und `offen` {n, m}; die Nummer tippt der WKR ein. „Erledigt“ ist dort der Haken wie in
   * der Schlange (nicht „eigene Werte“ wie lage.ts) – das Gerät soll auch nach einer Eingabe am Bedienrechner noch
   * schicken können. Auslegung 22.11.2026.
   * NICHT bestätigt 22.11.2026 (R8-27) – Nutzer: „Es soll aber der nächste offene laut Ablauf immer vorgeschlagen
   * werden. Ich mache also gerade die 8, dann wird die 9 als nächster vorgeschlagen. Ich kann dann aber die 10
   * tippen und bekomme danach die 11 vorgeschlagen. Wenn ich dann die 9 tippe, dann wird die 11 vorgeschlagen, weil
   * die 10 schon war.“ Bestand ohne Namen und „offen n/m“ bleiben; dazu ein Vorschlag: der nächste offene nach dem
   * zuletzt getippten in der Folge des Bestands.
   * Umgebaut 22.11.2026 (R8-27): Bestand, „offen n/m“ und Eintippen bleiben; dazu der Vorschlag KN9
   * ({@link WKR_ANNAHMEN.tischVorschlag}). Umbau bestätigt 23.11.2026 (R9-08, KN9).
   */
  ohneLaufBestand: true,
  /**
   * (KN4) Die Knoten-Liste hat nie Rückstand, nie Ampel und nie eine Rückfrage vor „Nächster Start“ – sie gehört zu
   * keinem Bereich des Betriebs. Bedienrechner: eigener Block „Knoten: 14 / 38 offen“ (lage.ts tischLage, WkrMatrix).
   * Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-28).
   */
  ohneLaufNieRueckstand: true,
  /**
   * (KN5) Abschluss der ganzen Knoten-Liste (Punkt `ohne`, wkr/abschluss.ts OHNE_PUNKT): offene Starter nur mit „Rest
   * auf Papier“. Eine Pause nimmt keine Starter aufs Papier (es gibt keinen gezeigten Start) – Zeilen während der Pause
   * gelten direkt. Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-29).
   */
  ohneLaufAbschlussGanz: true,
  /**
   * (KN6) Die Knoten-Liste darf „nur digital“ sein wie jede andere (Z6 angepasst: vorher immer gedruckt,
   * druckOhneListeImmer gilt nur noch für Bögen ohne Liste). Auslegung 22.11.2026.
   * Bestätigt 22.11.2026 (R8-30).
   */
  knotenDarfDigital: true,
  /**
   * (KN7) Prüfliste: je Knoten ✓ (= leere Zelle) oder ✗ (= Fehlerpunkte knotenPunkte, „5“ wie P4); Abschicken erst,
   * wenn jeder Knoten gesetzt ist (Hauptknopf vorher gesperrt mit „noch 2 offen“). Auslegung 22.11.2026.
   * NICHT bestätigt 22.11.2026 (R8-31) – Nutzer: „Ja, aber es soll auch einen Button ‚alle richtig‘ geben. Das
   * kann, wie bei den anderen Listen auch, der große Button sein. Also statt ‚5 offen‘. So muss dann nur der
   * falsche markiert werden.“ ✓/✗ und ✗ = 5 bleiben; der Hauptknopf heißt bei offenen Knoten „Alle richtig“ (offene
   * → ✓) statt gesperrt „n offen“.
   * Umgebaut 22.11.2026 (R8-31), neuer Wortlaut: ✓ (= leere Zelle) / ✗ (= „5“) je Knoten bleiben; der Hauptknopf ist
   * aktiv, sobald eine Nummer gewählt ist, und heißt nach Lage „Alle richtig“ / „Rest richtig“ / „Abschicken“ (KN10).
   * Merker vorher `prueflisteAlleGesetzt`.
   * Umbau Bestätigt 23.11.2026 (R9-09, KN10).
   */
  knotenPunkte: 5,
  /**
   * (KN10) Hauptknopf der Prüfliste (Nutzer 22.11.2026, R8-31): Solange Knoten offen sind, heißt er „Alle richtig“ (noch
   * keiner gesetzt) bzw. „Rest richtig · Σ n“ (schon ✓/✗ gesetzt) und ist aktiv – ein Tipp setzt die offenen auf ✓
   * (wkr/maske.ts restRichtig) und schickt ab, wie „Fehlerfrei“ bei den anderen Listen; sind alle gesetzt:
   * „Abschicken · Σ n“. wkr/maske.ts fertig() ist für die Prüfliste wahr, sobald sie Knoten hat; der Sperrtext „noch n
   * offen“ entfällt. `false` = alte Regel KN7 (erst alle gesetzt). Beim Bau 22.11.2026.
   * Bestätigt 23.11.2026 (R9-09).
   */
  prueflisteRestRichtig: true,
  /**
   * (KN8) Am Tisch kein Startwechsel-Takt (kein Overlay, keine Sperrsekunde – es fährt kein Boot): Nach dem Abschicken
   * leert sich das Nummernfeld, die Rückmeldung steht klein darunter („23 ⧗ gesendet“). Eine schon erledigte Nummer
   * öffnet die Korrektur der eigenen Zeile (sonst eine neue Zeile, die der Bedienrechner ggf. als Rückfrage zeigt).
   * Übung: 20 erfundene Starter, ohne Takt. Auslegung 22.11.2026.
   * NICHT bestätigt 22.11.2026 (R8-32) – Nutzer: „Wenn schon erfasst wurde, dann immer nachfragen.“ Kein Takt
   * bleibt; eine schon erfasste Nummer öffnet die Korrektur erst nach einer Rückfrage.
   * Umgebaut 22.11.2026 (R8-32): kein Takt bleibt; vor der Korrektur steht immer die Rückfrage KN11
   * ({@link WKR_ANNAHMEN.tischRueckfrageErfasst}).
   * Umbau Bestätigt 23.11.2026 (R9-10, KN11).
   */
  tischOhneTakt: true,
  /**
   * (KN9) Vorschlag am Tisch (Nutzer 22.11.2026, R8-27): Das leere Nummernfeld zeigt groß „Nächster: 9 (Klasse 2)“
   * (wkr/tisch.ts naechsterOffener): der erste offene Starter NACH dem zuletzt abgeschickten in der Folge des Bestands
   * (= Folge des Starter-Reiters, wkr/liste.ts bestandOhneLauf), dahinter keiner → von vorn; ohne „zuletzt“ der erste
   * offene. Offen = weder in der Sicht erledigt noch von diesem Gerät geschickt (die Quittung kann nachlaufen).
   * „Zuletzt“ = die Startnummer der neuesten eigenen Zeile der Liste – gerätelokal im Kern (geraete/erfassen.ts bzw.
   * geraete/uebung.ts `zuletzt`), nie im AppState; eine Korrektur zählt mit. Antippen übernimmt, Eintippen ersetzt
   * den Vorschlag. Beim Bau 22.11.2026. Frage war: „laut Ablauf“ = Folge des Bestands
   * (Starter-Reiter) oder die Startfolge des Tages (betrieb/folge.ts)? Gebaut: Bestand.
   * Bestätigt 23.11.2026 (R9-08): Folge des Starter-Reiters (Bestand), nicht die Startfolge des Tages.
   */
  tischVorschlag: true,
  /**
   * (KN11) Rückfrage bei erfasster Nummer (Nutzer 22.11.2026, R8-32): Eine Nummer, die laut Sicht erledigt ist oder die
   * dieses Gerät schon geschickt hat – getippt, über den Vorschlag oder die Liste der offenen –, zeigt zuerst „Nr. 23
   * ist schon erfasst – korrigieren?“. Ja → Korrektur der eigenen Zeile bzw. neue Zeile, wenn sie vom Bedienrechner
   * kam (wie bisher KN8); Nein → Feld leer, der Vorschlag bleibt. Beim Bau ausgelegt: die Rückfrage steht IN der Maske
   * an Stelle der Knoten (kein Dialog), damit Weitertippen („1“ → „12“) nicht blockiert; „Korrigieren“ aus der
   * Prüfansicht des Abschlusses ist schon die Antwort und fragt nicht noch einmal. Beim Bau 22.11.2026.
   * Bestätigt 23.11.2026 (R9-10).
   */
  tischRueckfrageErfasst: true,
  /**
   * (KN12) Vorschlag vorbelegt (Prüfbefund 22.11.2026 zu R8-27/R8-31 – Nutzer: „Es soll aber der nächste offene laut
   * Ablauf immer vorgeschlagen werden“, „So muss dann nur der falsche markiert werden“): Bei leerem Nummernfeld gilt der
   * Vorschlag KN9 als gewählt – Kopf „Nr. 9“, Knoten und „✓ Alle richtig“ sofort aktiv; ein fehlerfreier Starter = ein
   * Tipp, ein falscher = ✗ + Hauptknopf. Eintippen ersetzt ihn, Antippen des Vorschlags hält ihn fest. Vorher musste der
   * Vorschlag erst angetippt werden (zwei Tipps je Starter). Auslegung 22.11.2026.
   * Bestätigt 23.11.2026 (R9-09).
   */
  tischVorschlagVorbelegt: true,

  // --- W5.4 Zeit-Listen mit Ziffernblock (Plan docs/plan-wkr-w5.md §7, §10; 22.11.2026, beim Bau ohne Rückfrage ausgelegt,
  // bestätigt 22.11.2026: R8-33, R8-34, R8-36; ZT3 nach R8-35 umgebaut, mit ZT5/ZT6 bestätigt 23.11.2026,
  // R9-11, R9-12) ---
  /**
   * (ZT1) Maske an den Feldern: nur Zeit (+ Disq./Text) → `zeit` (Ziffernblock je Zeitfeld, wkr/maske.ts maskenArt);
   * Bojen auf dem Fahrweg MIT Zeit (`moewezeit`, `bstartziel`) → Bojen-Maske mit Zeit-Abschnitt unter den Bojen (ein
   * Start, eine Zeile). Zeit neben Katalog ohne Bojen gibt es in keinem Aufbau – bleibt `spaeter`. 22.11.2026.
   * Bestätigt 22.11.2026 (R8-33).
   */
  zeitMaske: true,
  /**
   * (ZT2) Zellform der Zeit genau wie die Erfassung am Rechner: die Ziffernfolge, wie getippt, mit Komma (lib/time.ts
   * sanitizeTimeInput – ZeitZelle.vue speichert ebenso die Roh-Eingabe), Lesart parseTime (≥ 20 vor dem Komma =
   * Sekunden, sonst Minuten: „83,45“ = 1:23,45, „1,2345“ = 1:23,45). Auf dem Gerät gibt es nur 0–9, „,“ und ⌫ – keinen
   * Doppelpunkt (die Deutung „= 1 min 23,45 s“ steht groß darunter); eine Zeit aus der Erfassung mit „:“ bleibt beim
   * Korrigieren lesbar. Unlesbar → rot, Hauptknopf gesperrt. 22.11.2026.
   * Bestätigt 22.11.2026 (R8-34).
   */
  zeitWieErfassung: true,
  /**
   * (ZT3) Eine Zeile je Start mit ALLEN Zeitfeldern der Liste (keine Teilkopplung, F16 nur Steg). Auf dem Pad stehen
   * die Felder nebeneinander (das aktive umrandet), auf dem Handy als Feld-Reiter. Pflicht ist nur das erste Zeitfeld
   * (ZT5), nach einer fertigen Zeit springt der Block ins nächste Feld (ZT6).
   * Umgebaut 22.11.2026 (R8-35) – Nutzer: „Weiter springen ist okay, die anderen Zeiten sind optional.“ Vorher
   * (22.11.2026, W5.4): Abschicken erst, wenn jedes Feld eine Zeit oder „keine Zeit“ hat; kein Sprung.
   * Umbau Bestätigt 23.11.2026 (R9-11, R9-12).
   */
  zeitEineZeile: true,
  /**
   * (ZT5) Pflicht ist nur das ERSTE Zeitfeld der Liste (Folge von `aufbau.zeiten` = Folge des Bogens; wkr/maske.ts
   * zeitPflicht): lesbare Zeit oder „keine Zeit“. Weitere Felder dürfen leer bleiben; steht dort etwas, muss es
   * lesbar sein (unlesbar sperrt, rot). Hauptknopf „noch 1 Zeit“ zählt nur das (zeitenOffen). Gilt auch für Bojen +
   * Zeit (moewezeit, bstartziel). Ein leeres weiteres Feld überschreibt nie eine Papierzeit am Bedienrechner: Das Gerät
   * schickt ein leeres Feld nur, wenn es dort vorher selbst eine Zeit gesendet hatte (geraete/erfassen.ts `vorher`,
   * Korrektur → Zelle leeren). Beim Bau ausgelegt 22.11.2026 (R8-35).
   * Bestätigt 23.11.2026 (R9-11).
   */
  zeitNurErstesPflicht: true,
  /**
   * (ZT6) Weiterspringen: Ist die getippte Zeit fertig – lesbar und alle Stellen da, die lib/time.ts parseTime deutet
   * (Sekunden ab 20 mit zwei Hundertsteln „83,45“, Minuten mit Sekunden und Hundertsteln „1,2345“; wkr/maske.ts
   * zeitVollstaendig) –, wird das nächste Zeitfeld aktiv (Pad: Umrandung, Handy: Feld-Reiter). Bei „1,23“ (Minuten
   * ohne Hundertstel) springt nichts, sonst ginge „1,2345“ nicht mehr. Im letzten Feld kein Sprung; ein Sprung leert
   * nichts, zurück per Antippen des Felds. Beim Bau ausgelegt 22.11.2026 (R8-35).
   * Bestätigt 23.11.2026 (R9-12).
   */
  zeitSpringtWeiter: true,
  /**
   * (ZT4) „Keine Zeit“ je Feld mit Grund (`anlage` Zeitanlage ausgefallen, `nichtImZiel`, `anderes`): Zelle leer,
   * Grund als Zeilenfeld `kz` (wkr/zeile.ts, Ablehnung `feld-fremd` bzw. `wert-ungueltig`), im Stand WkrStand.keineZeit
   * (wkr/keineZeit.ts, migrate); ein Wert im Feld hebt es auf. Bedienrechner: Eingang (Satz an Rückfrage und
   * Vorschlag), Matrix „✓ keine Zeit“ (Grund im Titel und in der Karte), Erfassung „Papier ansehen“ an genau diesen
   * Zellen (wkr/lage.ts zeilenMarken). Nie Tafel, Zuschauerliste oder Start-Freigabe (sicht.test.ts). Beim Bau: Entwürfe
   * merken die Zeiten wie getippt, auch halb (wkr/maske.ts entwurfZellen), aber nie „keine Zeit“ (der Entwurf ist eine
   * Zellzeile); eine Korrektur holt „keine Zeit“ aus dem eigenen Stand (Erfassung.keineZeit). 22.11.2026.
   * Bestätigt 22.11.2026 (R8-36).
   */
  keineZeitMitGrund: true,
  // --- W5.5 Maske „Tabelle“ für Geübte (Plan docs/plan-wkr-w5.md §8, §10; 22.11.2026, beim Bau ohne Rückfrage
  // ausgelegt; bestätigt 22.11.2026, R8-38 bis R8-42) ---
  /**
   * (TB1) „Tabelle“ nur auf Pad und Rechner (wkr/maskenWahl.ts maskeAufGeraet): Auf dem Handy ist die Wahl ausgegraut
   * („Mehr → Ansicht → Maske“ und am Bedienrechner in der Geräteliste); eine Vorgabe „Tabelle“ zeigt dort „Knöpfe“.
   * Nie Vorgabe (MW1). 22.11.2026.
   * Bestätigt 22.11.2026 (R8-38).
   */
  tabelleNurPad: true,
  /**
   * (TB2) Keine Probe für die Tabelle – sie ist für Geübte, die die Knöpfe kennen; wer auf „Tabelle“ wechselt, bekommt
   * keine Probe von selbst (WkrGeraet), „Mehr → Probe“ übt weiter die Knöpfe. 22.11.2026.
   * Bestätigt 22.11.2026 (R8-39).
   */
  tabelleOhneProbe: true,
  /**
   * (TB3) Die Zeile wie der Bogen der Klasse (Spalten und Köpfe aus der Sicht, nur Felder, die auch die Knöpfe dieses
   * Teils schicken), jede Eingabe durch dieselben Sanierer wie die Erfassung am Rechner (wkr/tabelle.ts). Was ein
   * Sanierer still wegließe (fremder Buchstabe, unbekannter Code) oder was der Entwurf so nicht trägt (Rund-Probe über
   * wkr/maske.ts entwurfAus → zellenAus), wird nicht verbessert, sondern als Fehler je Zelle gezeigt (Code, Texte
   * `wkr.geraet.tabelle.fehler.*`); solange einer steht, schickt weder Enter noch der Hauptknopf. Geschickt wird über
   * denselben Entwurf wie bei den Knöpfen. Tab/Umschalt+Tab und Enter springen durch die Zellen der Zeile, Enter in der
   * letzten Zelle schickt ab (bzw. fragt in der Korrektur „alt → neu“), Esc bricht eine Korrektur ab. 22.11.2026.
   * Bestätigt 22.11.2026 (R8-40).
   */
  tabelleWieErfassung: true,
  /**
   * (TB4) Bojen als Punkte („5“, Zähler „10“, mit Disq. „5J“), nicht als Zahl der Berührungen – so steht es auf dem Bogen
   * und so tippt die Erfassung ab; ein Wert, der keine ganze Zahl von Berührungen ist („3“, „0“, Schalter „10“), ist
   * ein Fehler `boje-punkte`. Codes als Text wie die Erfassung („2x6, 20“). 22.11.2026.
   * Bestätigt 22.11.2026 (R8-41).
   */
  tabelleBojenAlsPunkte: true,
  /**
   * (TB5) Gezeigt: die letzten fünf eigenen Zeilen der Liste (✓/↑/!/✗ wie „Zuletzt“), die aktive Zeile und die nächsten
   * drei Starts der Schlange (nur Nummer und Klasse). Eine gesendete Zeile korrigiert man in der Tabelle über
   * „Korrigieren“ an ihrer Zeile – derselbe Weg wie „Zuletzt → Korrigieren“ (WkrMaske oeffneKorrektur, Rückfrage alt →
   * neu, nach dem Abschluss „Als Vorschlag“). 22.11.2026.
   * Bestätigt 22.11.2026 (R8-42).
   */
  tabelleZeilen: { gesendet: 5, naechste: 3 },
  // --- Ausgleichsgewicht am Steg (Nutzer 24.11.2026: „Das Ausgleichgewicht wird nicht beim Steg gepflegt. Wenn jemand
  // kein Gewicht hat, wird das später in der Eingabemaske oder im Checkin später nachgetragen und bei einer Papierliste
  // manuell nachgetragen. In den digitalen Listen kommt das dann einfach mit rein.“; docs/entscheidungen.md) ---
  /**
   * (AG1) Datenschutz-Ausnahme (Nutzer 24.11.2026): Die Sicht der Steg-Liste trägt je Start das Ausgleichsgewicht
   * (ListenStart.`ausgleich`, wkr/sicht.ts) – nur in der verschlüsselten Gruppe dieser Liste, nie auf Anzeigetafel,
   * Zuschauerliste oder Start-Freigabe (betrieb/sicht.ts und wkr/freigabe.ts bleiben, wie sie sind). Bei einem
   * leichten Starter lässt es auf das Körpergewicht schließen (Durchschnittsgewicht − Ausgleichsgewicht, so genau wie
   * die Abstufung des Ausgleichsgewichts: Vorgabe 1 kg, bei 0,1 kg auf 0,1 kg – Einstellung seit 24.11.2026, als
   * Rückfrage gegeben; die Hinweise zum Gerätebetrieb, i18n `geraete.wasGeht`/`listopt.geraete.daten`, nennen die
   * Ausnahme seit dem Prüfbefund 24.11.2026) – das gehört zur Entscheidung; Körper- und Durchschnittsgewicht selbst gehen nie auf die Leitung. Vorher
   * (F11, 21.11.2026, docs/vorschlag-wkr-erfassung.md §9): „kein Ausgleichsgewicht“, eigene Entscheidung mit dem
   * Check-In (E10). Welche Listen: diese Positionen.
   * Bestätigt 26.11.2026 (R11-06): Das Gerät zeigt dieselbe gerundete Zahl wie die Papierliste, bei jeder Abstufung
   * (auch 0,1 kg – gröber zeigen ginge nicht, sonst läge am Steg das falsche Gewicht im Boot); eine verschlüsselte
   * Gruppe je Liste, ein Gerät nur fürs Anlegen empfängt den Wert mit und zeigt ihn nicht (AG3).
   */
  ausgleichListen: ['steg'] as readonly string[],
  /**
   * (AG2) Werte und Pflege (Nutzer 24.11.2026): kg aus lib/ausgleich.ts ausgleichAmSteg – EINE Rechnung mit der
   * Papierliste „Ausgleichsgewichte“, gerundet auf die Abstufung der Veranstaltung (AppState.ausgleichStufe, Vorgabe
   * 1 kg = ganze kg; bei 0,5 kg auch „1,5“, seit 24.11.2026) –, 0 = kein Ausgleich nötig, 'fehlt' = noch nicht gewogen; ohne
   * Durchschnittsgewicht der Klasse (Regelwerk bzw. Einstellungen) fehlt das Feld. Am Steg wird nichts gepflegt
   * (keine Eingabe, kein Haken „Gewicht geladen“): Ein in der Verwiegung (später beim Check-in) nachgetragenes Gewicht
   * kommt mit der nächsten Sicht von selbst aufs Gerät (geraete/host.ts verteilt bei jeder Änderung des Stands); auf
   * Papier bleibt bei „nicht gewogen“ ein Feld zum Eintragen von Hand (components/AusgleichListen.vue).
   * Bestätigt 26.11.2026 (R11-29 (3)): kein Haken „Gewicht geladen“ am Steg; „Ablegen OK“ bestätigt nur die Fehler des
   * Ablegens.
   * Prüfbefund 24.11.2026, bestätigt 26.11.2026 (R11-29 (5)): Auf 0 kg gerundet (weniger als eine halbe Stufe leichter)
   * und „gewogen, keines nötig“ sind am Steg dasselbe – das Gerät zeigt beides „kein AG“, die Papierliste beides leer
   * (vorher druckte sie „0 kg“, ein zweiter Text für denselben Starter), die Liste nach Pkt. 3.7 „–“. Die Verwiegung
   * zeigt weiter „0 kg“ bzw. „–“.
   */
  ausgleichNurLesen: true,
  /**
   * (AG3) Wo es steht (beim Bau ausgelegt 24.11.2026): auf der Starterkarte neben der Startnummer,
   * nur im Teil „Ablegen“ – dort kommt das Gewicht ins Boot –, auch auf einem Gerät für den ganzen Steg (im Reiter
   * bzw. in der Pad-Spalte „Ablegen“); im Teil „Anlegen“ nicht. Die Sicht ist EIN Inhalt der Steg-Gruppe: Ein Gerät nur
   * für „Anlegen“ empfängt den Wert verschlüsselt mit (wie `steht`, rueckfrageInListe) und hält ihn mit der Sicht im
   * Ausgang, zeigt ihn aber nicht – eine eigene Gruppe je Steg-Teil gibt es nicht (geraete/wkrGruppen.ts, eine je
   * Liste); als Rückfrage an den Nutzer gegeben (Prüfbefund 24.11.2026, docs/entscheidungen.md „Offen“). Die Schlange auf der
   * Seite des Pads (WkrSeite) zeigt ihn nicht – nur der Start auf der Karte.
   * Bestätigt 26.11.2026 (R11-05: nur auf der Karte im Teil „Ablegen“, nicht im „Anlegen“ und nicht in der Liste der
   * nächsten Starts; R11-06: eine Gruppe je Liste reicht; R11-29 (4): kurz „AG 4 kg“, „kein AG“, „AG: Gewicht fehlt“,
   * englisch „Extra weight 4 kg“, „no extra weight“, „Extra weight: not weighed“, das ganze Wort nur als Tooltip).
   */
  ausgleichTeil: 'ab' as ListenTeil,
  /**
   * (AG4) Übung (beim Bau 24.11.2026): Steg-Listen zeigen erfundene Werte, nur wenn das Regelwerk
   * Durchschnittsgewichte kennt – je Startnummer reihum ein erfundener Abstand des Körpergewichts zum
   * Durchschnittsgewicht der Klasse in kg (`null` = nicht gewogen), gerechnet durch dieselbe Funktion wie am
   * Bedienrechner. So sieht man in der Übung „AG 4 kg“, „kein AG“ und „Gewicht fehlt“. Nichts davon gespeichert.
   * Bestätigt 26.11.2026 (R11-30 (6)).
   */
  ausgleichUebung: [-4.4, 2, -1.6, null, -7.5, 0, -2.5] as readonly (number | null)[],
  // --- Steg-Gerät mit Boot und Co-Piloten (Nutzer 27.11.2026, Bildschirmfoto der Übung am Steg mit den Karten „Ablegen“
  // und „Anlegen“, Pfeile auf den freien Platz in BEIDEN Karten: „Hier beim Steg bitte noch das Boot und ggf. die
  // Co-Piloten mit anzeigen“; docs/entscheidungen.md „Ausgleichsgewicht am Steg“). Damit gilt R12-09 („WKR-Bögen und
  // Steg-Gerät ohne Co-Piloten“, bestätigt 27.11.2026) für das Steg-Gerät nicht mehr; die WKR-Bögen auf Papier bleiben
  // ohne – so bestätigt 29.11.2026 (R14-12: Papier am Steg ohne Co-Piloten und ohne Boot). Das Boot stand im Ernstfall
  // schon auf der Karte (ListenStart.boot an jeder Liste), nur die Übung hatte keines (CP8). ---
  /**
   * (CP1) Zweite Datenschutz-Ausnahme neben AG1: Die Sicht der Steg-Liste trägt die Co-Piloten (Name, wie in der
   * Besetzung eingetragen, Rolle, Ausgleichsgewicht in Klammern; ListenSicht.`coPiloten`, wkr/sicht.ts) – nur in der
   * verschlüsselten Gruppe dieser Liste, nie auf Anzeigetafel, Zuschauerliste, Start-Freigabe oder an einer anderen
   * Liste, nie ein Körpergewicht. Namen nur aus der Besetzung (AppState.coPiloten: Co-Pilot, Ersatz), nie aus der
   * Starterliste und nie am Start – ist ein Co-Pilot selbst Starter (etwa einer höheren Klasse), geht sein Name als
   * Co-Pilot trotzdem hinaus (Prüfbefund 27.11.2026). Die Hinweise zum Gerätebetrieb (i18n `geraete.wasGeht`,
   * `listopt.geraete.daten`) nennen die Ausnahme. Welche Listen: diese Positionen – beim Bau ausgelegt 27.11.2026 (nur
   * der Steg, wie der Nutzer schreibt; der Vorsteg nicht), bestätigt 29.11.2026 (R14-14 (1)).
   */
  coPilotListen: ['steg'] as readonly string[],
  /**
   * (CP2) Je Klasse statt je Start: Die Co-Piloten sind eine Angabe der Klasse (AppState.coPiloten). Die Sicht trägt sie
   * EINMAL je Klasse der Liste (die Klassen der Folge des Bereichs, wie die Masken in `klassen`; nur Klassen, die die
   * Liste haben) – nicht an jedem Start wie Boot und Ausgleichsgewicht des Starters. So wiederholt sich kein Name auf der
   * Leitung, die Karte kennt auch die Klassen, die noch nicht in der Schlange stehen (Platz, CP7), und eine Korrektur
   * findet die Co-Piloten über die Klasse, auch wenn der Start nicht mehr in der Schlange steht. Beim Bau ausgelegt
   * 27.11.2026 (der Auftrag schlug `ListenStart.coPiloten` vor), bestätigt 29.11.2026 (R14-14 (1)).
   */
  coPilotJeKlasse: true,
  /**
   * (CP3) Nur Personen mit Namen (lib/ausgleich.ts coPilotenAmSteg): der Ersatz nur mit Namen wie auf Papier; anders als
   * auf Papier auch der eingeteilte Co-Pilot nur mit Namen – auf der Liste „Ausgleichsgewichte“ bleibt sein Feld zum
   * Eintragen von Hand, am Gerät trägt niemand etwas ein. Hat eine Klasse keinen Co-Piloten mit Namen, fehlt sie (ganz
   * ohne: das Feld fehlt in der Sicht, die Karte zeigt nichts). Steht nur der Ersatz mit Namen, zeigt die Karte nur die
   * Zeile „Ersatz …“. Beim Bau ausgelegt 27.11.2026, bestätigt 29.11.2026 (R14-14 (2)).
   */
  coPilotNurBenannt: true,
  /**
   * (CP4) Ausgleichsgewicht eines Co-Piloten nur, wo die Papierliste eine Klammer druckt: eine Zahl über 0 („(+3 kg)“)
   * oder „(nicht gewogen)“ – über lib/ausgleich.ts coPilotenAmSteg aus coPilotAusgleichVon (DIESELBE Rechnung, Gruppe
   * nach AppState.coPilotAusgleich, gerundet auf AppState.ausgleichStufe wie ausgleichAmSteg). „Gewogen, keines nötig“
   * (der schwerste seiner Gruppe), auf 0 gerundet oder niemand seiner Gruppe gewogen: kein Wert auf der Leitung – die
   * Karte zeigt dann wie das Papier keine Klammer, und eine 0 verriete nur, wer der Schwerste ist. Nie das
   * Körpergewicht. Beim Bau ausgelegt 27.11.2026, bestätigt 29.11.2026 (R14-14 (3)).
   */
  coPilotAusgleichNurKlammer: true,
  /**
   * (CP5) Wo es steht: Boot und Co-Piloten auf der Starterkarte in BEIDEN Teilen des Stegs (die Pfeile des Nutzers
   * zeigen in die Karte „Ablegen“ und die Karte „Anlegen“), auch auf einem Gerät für den ganzen Steg (Reiter bzw.
   * Pad-Spalte) und in der Korrektur. Folge auf der Karte: Klasse, Lauf, Ausgleichsgewicht des Starters (nur Ablegen,
   * AG3), dann die Besetzung der Klasse – Boot, Co-Pilot, darunter kleiner der Ersatz (wie auf der Papierliste), jeweils
   * „Co-Pilot Anna Muster“ / „Ersatz Ben Muster“ (englisch „Co-driver …“ / „Substitute …“). Nicht in der Schlange
   * auf der Seite des Pads (WkrSeite), nicht unter „Andere Startnummer …“ und nicht in der Probe – wie das
   * Ausgleichsgewicht (R11-05). Korrektur eines Starts, der nicht mehr in der Schlange steht (typisch über „Zuletzt“):
   * Boot und Ausgleichsgewicht des Starters kennt die Karte dort nicht (sie stehen am Start der Sicht, und der ist weg);
   * dann steht auch keine Klammer hinter einem Co-Piloten, nur die Namen – sonst zeigte die Karte die Last des
   * Co-Piloten, die des Starters nicht (Prüfbefund 27.11.2026; WkrMaske `zeige.bekannt`). Beim Bau ausgelegt 27.11.2026,
   * bestätigt 29.11.2026 (R14-14 (4)).
   */
  coPilotKarte: true,
  /**
   * (CP6) Die Klammer mit dem Ausgleichsgewicht eines Co-Piloten steht nur im Teil „Ablegen“ (auch in der Korrektur nach
   * ihrem Teil) – wie das Ausgleichsgewicht des Starters (AG3, bestätigt 26.11.2026, R11-05): Beim Ablegen kommt das
   * Gewicht ins Boot, dort braucht der WKR die ganze Last; beim Anlegen ist es schon geladen, dort genügt, wer im Boot
   * sitzt. Die Namen stehen in beiden Teilen. Beim Bau ausgelegt 27.11.2026, bestätigt 29.11.2026 (R14-14 (3)).
   */
  coPilotAusgleichTeil: 'ab' as ListenTeil,
  /**
   * (CP7) Platz auf der Karte: Die Co-Piloten stehen in einer eigenen Zeile über die ganze Breite der Karte, unter
   * Startnummer und Angaben (nicht in der schmalen Spalte neben der Nummer – dort brachen auf dem Handy schon gewöhnliche
   * Namen um, und die Breite hing an der Zahl der Ziffern; Prüfbefund 27.11.2026, gemessen 390 × 844). Der Platz richtet
   * sich nach dem HÖCHSTEN Block aller Klassen der Liste (CP2): Die Blöcke der anderen Klassen liegen unsichtbar in
   * derselben Rasterzelle (`co-pilot-platz`, visibility hidden, für Vorleser verborgen). So springen die Knöpfe darunter
   * weder beim Klassenwechsel noch beim Wechsel von Start 9 auf 10 (wie M5 bildschirmOhneNachrutschen), auch wenn ein
   * langer Name umbricht (nie abgeschnitten); in einer Klasse ohne Co-Piloten bleibt der Platz leer. Die Klammer bricht
   * nie in sich um (wie `.co-pilot-ag` auf Papier). Beim Bau ausgelegt 27.11.2026, nach dem Prüfbefund umgebaut,
   * bestätigt 29.11.2026 (R14-14 (5)).
   */
  coPilotZeilenFrei: true,
  /**
   * (CP8) Übung: erfundene Boote je Klasse aus data/boote.ts (fest nach Klasse, ohne Zufall) an jedem Start – wie im
   * Ernstfall an jeder Liste, nicht nur am Steg –, und an der Steg-Liste erfundene Co-Piloten in den Klassen, in denen
   * das Regelwerk einen vorsieht (lib/besetzung.ts coPilotVorgesehen), Namen aus data/names.ts. Reihum je dieser Klasse
   * die Gewichte von Co-Pilot und Ersatz in kg (`ersatz` fehlt = kein Ersatz, `null` = nicht gewogen), gerechnet durch
   * dieselbe Funktion wie am Bedienrechner („je Klasse“, Stufe 1 kg): Co-Pilot mit „(+6 kg)“ und schwererem Ersatz; nur
   * ein Co-Pilot; Ersatz „(+8 kg)“; Ersatz „(nicht gewogen)“. Nichts davon gespeichert. Ersetzt die Auslegung von W3.1
   * („ohne Boot“, Plan docs/plan-wkr-w3.md §3.3). Beim Bau ausgelegt 27.11.2026, bestätigt 29.11.2026 (R14-14 (6)).
   */
  coPilotUebung: [
    { haupt: 64.2, ersatz: 70.5 },
    { haupt: 78 },
    { haupt: 81.4, ersatz: 73.1 },
    { haupt: 68, ersatz: null },
  ] as readonly { haupt: number | null; ersatz?: number | null }[],
  /**
   * (CP9) Fassung der Listen-Sicht seit den Co-Piloten am Steg (wkr/sicht.ts LISTEN_SICHT_FASSUNG 14): Ein Gerät mit altem
   * Programm zeigte `coPiloten` nicht – der WKR am Steg sähe nicht, wer als Co-Pilot ins Boot gehört. Die neue `lv`
   * allein lädt es aber NICHT neu: `lv` steht nur innen, das alte Gerät verwürfe jede Sicht still und bliebe bei seiner
   * abgelegten stehen (Prüfbefund 27.11.2026). Neu laden lässt nur `sv` (F7) – deshalb zählt betrieb/sicht.ts
   * SICHT_FASSUNG mit auf 9; Tafel und Zuschauer laden dann ebenfalls einmal neu. Regel seitdem: jede neue `lv` hebt
   * `sv` mit an (sicht.test.ts „Fassung“). Ein neues Gerät gegen einen alten Bedienrechner zeigt über dieselbe `sv`
   * „Bedienrechner aktualisieren“. 27.11.2026.
   */
  coPilotFassung: 14,
  /**
   * (CP10) Die Einstellung „Namen“ der Anzeigetafel (voll, gekürzt, ohne) gilt für die Co-Piloten am Steg NICHT: Sie
   * stehen vollständig, wie in der Besetzung eingetragen, auch bei „ohne“ – der WKR am Steg soll prüfen, wer ins Boot
   * steigt, und die Sicht geht nur an die Geräte der Steg-Liste, nie an Tafel oder Zuschauer. Die Hinweise vor dem
   * Einschalten (`geraete.wasGeht`, `listopt.geraete.daten`) sagen das ausdrücklich. Folge: Bei „Namen: ohne“ (etwa einer
   * Jugendveranstaltung) gehen die Namen der Co-Piloten trotzdem verschlüsselt über den fremden Server. Beim Bau
   * ausgelegt 27.11.2026 (Prüfbefund), bestätigt 29.11.2026 (R14-13).
   */
  coPilotNamenVoll: true,
  // --- Höchstzahl je Code und Disq. nach dem 3. Versuch (Nutzer 24.11.2026 zur Maske „Knöpfe“: „Wenn man bei den 2. und
  // 3. Versuch drauf klickt, dann sollte der dritte Klick der passende Disquali werden.“ und zu „nicht mit gesamter Länge
  // eingefahren ×62“: „Das hier macht auch kein Sinn.“; docs/entscheidungen.md „Digitale WKR-Erfassung“) ---
  /**
   * (CM1) Höchstzahl je Code aus dem Regelwerk (YAML `max`, Weg schema → validate → build ErrorDef → Sicht
   * MaskenFeld.katalog `max`/`danach`): DM und UIM „2. und 3. Versuch des Elementes“ (6 Steg-Ablegen, 7 Steg-Anlegen,
   * 20 Tor 5, 19 MüB) höchstens 2× mit `danach: D` („4. Versuch eines Elementes“ bzw. „4th attempt of the
   * racecourse“), Tor 5 Code 1 „nicht mit gesamter Länge eingefahren“ höchstens 1×. Wunsch des Nutzers 24.11.2026.
   */
  codeMaxAusRegelwerk: true,
  /**
   * (CM2) Allgemeine Grenze für Codes ohne eigenes `max` (lib/codes.ts codeHoechstens): 3 je Lauf – ein Element darf
   * höchstens dreimal angefahren werden (der 4. Versuch ist Disq. D), ein Fehler je Versuch also höchstens dreimal.
   * Geprüft 24.11.2026 an jedem Code beider Regelwerke: Leerlauf, Ring, Aufstoppen (MüB), Festmacherleine, Rückwärts zum
   * Steg, Stillstand, Treten auf den Schlauch passen in drei Versuche. Unsicher und als Frage gestellt: Stegberührungen
   * (DM 3 „erneute Stegberührung“, 9 „Massive Stegberührung“; UIM 3, 9 „Stegberührung mit Zurückprallen“) und
   * „Durchreißen der Schaltung“ (DM 2, 5, 10, 16) – beides kann in EINEM Versuch mehrmals passieren. Bis zur Antwort
   * gilt auch dort 3. 24.11.2026.
   * Bestätigt 26.11.2026 (R11-08) – auch für Stegberührungen und „Durchreißen der Schaltung“.
   */
  codeMaxAllgemein: 3,
  /**
   * (CM3) Der Tipp nach `max` auf einen Code mit `danach` (Nutzer 24.11.2026) zählt nicht weiter, sondern setzt den
   * Buchstaben im Disq.-Feld der Liste (am Steg im gemeinsamen `disq@steg`; ohne eigenes Feld im ersten Code-Feld, H1) –
   * wkr/maske.ts tippe. Er steht in der Tipp-Folge wie ein DISQ-Tipp (Merker `#disq:D`): „↩ Rückgängig“ nimmt ihn
   * heraus, der Zähler steht wieder bei 2; ein zweiter Tipp auf DISQ → D ebenso. Steht D schon (über DISQ gesetzt),
   * ändert der Tipp nichts. Der Knopf zeigt bei `max` „nächster = Disq. D“ und danach „Disq. D gesetzt“
   * (components/wkr/WkrKnoepfe.vue, wkr/maske.ts codeStand). Beim Bau ausgelegt 24.11.2026:
   * D schon gesetzt → nichts; Rückgängig = DISQ-Merker. Ein Tipp setzt D – ohne den zweiten Tipp der Disq.-Knöpfe
   * (K1), weil der Nutzer „der dritte Klick“ sagt; gegen Prellen schützt CM8 (Prüfbefund 24.11.2026).
   * Bestätigt 26.11.2026 (R11-09): Der dritte Tipp setzt D sofort. Bestätigt 27.11.2026 (R13-04 (b)): Steht D schon
   * (über DISQ gesetzt), bleibt ein weiterer Tipp ohne Wirkung; der Knopf sagt „Disq. D gesetzt“.
   */
  codeDanachStattZaehler: true,
  /**
   * (CM4) Am Höchstwert (ohne `danach`, bzw. mit gesetztem Buchstaben) nimmt der Knopf nichts mehr an und sagt es
   * dauerhaft in sich („höchstens 1×“) – wie Q3 zaehlerMaxImKnopf bei den Bojen: kein Band, das kommt und geht und die
   * Knöpfe darunter schiebt. Er bleibt drückbar und wird nicht ausgegraut (ausgegraut heißt dort „gilt in dieser Klasse
   * nicht“, GF2). 24.11.2026, bestätigt 27.11.2026 (R13-04 (a): Hinweis im Knopf, nicht ausgegraut, kein Band).
   */
  codeMaxImKnopf: true,
  /**
   * (CM5) Dieselbe Grenze überall, wo ein Gerät Codes schreibt: Maske „Tabelle“ meldet „3x6“ als Fehler der Zelle
   * (`code-zu-oft`, bei Codes mit `danach` `code-danach` – den Buchstaben trägt der WKR selbst unter „Disq.“ ein, die
   * Tabelle wandelt nichts um, TB3); der Bedienrechner lehnt eine Gerätezeile mit mehr als `max` ab (wkr/zeile.ts
   * wertGilt → `wert-ungueltig`). Die Rund-Probe (entwurfAus) zählt höchstens bis `max`. 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (1)).
   */
  codeMaxGeraet: true,
  /**
   * (CM6) Abtippen am Bedienrechner: Was auf dem Papier steht, bleibt stehen („3x6“ wird nicht gekürzt und kein D
   * gesetzt) – die Zeile bekommt einen Hinweis wie andere unplausible Eingaben (lib/erfassung.ts `codeZuOft`, bei
   * Codes mit `danach` `codeDanach` „… Disq. D?“). Entscheiden muss, wer das Papier vor sich hat. 24.11.2026.
   * Bestätigt 26.11.2026 (R11-30 (1)).
   */
  codeMaxAbtippenHinweis: true,
  /**
   * (CM7) Fassung der Listen-Sicht seit der Höchstzahl je Code (wkr/sicht.ts LISTEN_SICHT_FASSUNG 12): Katalog-Einträge
   * tragen `max` (immer, schon aufgelöst) und ggf. `danach` – ein altes Gerät zählte weiter bis „×62“ und schickte
   * Zeilen, die der Bedienrechner jetzt ablehnt. 24.11.2026.
   */
  codeMaxFassung: 12,
  /**
   * (CM8) Prellschutz an Codes mit `danach` (Prüfbefund 24.11.2026): Ein Tipp auf denselben Code innerhalb von
   * `bojenSchalterPrellMs` (S1, 400 ms) nach dem vorigen wird verworfen – beim Tipp, der D setzen würde, UND bei den
   * zählenden davor (ein Prellen beim 2. Versuch machte sonst den echten 3. Versuch schon zu D). Zwei echte Versuche
   * liegen nie so dicht. Codes ohne `danach` zählen weiter jeden Tipp (wie S1 bei Zählern: die Zahl zeigt es, ein
   * Tipp zu viel kostet Punkte, keine Disqualifikation). wkr/maske.ts codeTippPrellt, Uhr in components/wkr/
   * WkrMaske.vue tippeCode; die Probe (WkrProbe) prellt wie bei den Bojen nicht. Statt einer zweiten Bestätigung
   * wie K1 – gefragt: „der dritte Klick“ (Nutzer) gegen „Disq. erst mit dem zweiten Tipp“ (K1). 24.11.2026.
   * Bestätigt 26.11.2026 (R11-09): ein Tipp setzt D, mit Prellschutz.
   */
  codeDanachPrellschutz: true,

  // --- Sprache am Gerät (Plan Sprachen 28.11.2026, docs/plan-sprachen.md §3.2 „Weg B“, Scheibe A7; SG1–SG6 beim Bau
  // 28.11.2026, bestätigt 29.11.2026 (R15-03, R15-13, R15-14) – A-16 in i18n/sprachen.ts
  // SPRACH_ANNAHMEN.maskeAufDemGeraet) ---
  /**
   * (SG1) Die WKR-Maske spricht jede Sprache, die das Regelwerk anbietet (heute UIM de/en, DM nur de; mit Phase B unter
   * UIM alle zwölf) – übersetzt gerätelokal: Die Sicht trägt nur ihre eigene Sprache und dazu Regelwerk, Beschriftung
   * und „eigener Aufbau“ (`rw`/`bs`/`eigen`), wkr/sprache.ts sichtInSprache baut daraus mit configFor dieselben Masken
   * in der gewählten Sprache und übernimmt NUR Texte (nach Kennung bzw. Code). Struktur, Codes, Punkte, `max`,
   * `danach`, Buchstaben kommen immer vom Host; was nicht trifft, behält den Text der Liste. `andere` (die eine zweite
   * Sprache auf der Leitung, bis 43 % der Sicht) entfällt; 0 Byte mehr für jede weitere Sprache, auch ohne Netz.
   * 28.11.2026. Bestätigt 29.11.2026 (R15-03).
   */
  spracheAmGeraet: true,
  /** (SG1) Fassung der Listen-Sicht seit Weg B (wkr/sicht.ts LISTEN_SICHT_FASSUNG 15, mit `sv` 10). 28.11.2026. */
  spracheAmGeraetFassung: 15,
  /**
   * (SG2) Vorgabe ist die Sprache der Liste, aus „X+en“ wird X (wie bisher aus de+en Deutsch, G9) – dann heißen Gerät,
   * Bogen und Rückfragen gleich (SP-05). Die Wahl unter „Mehr“ gilt für alle Listen des Geräts; die Sprache der Liste zu
   * wählen heißt „keine eigene Wahl“ (L5). Gemerkt wird jede Sprache mit Katalog (geraete/ablage.ts, isLocale). Neu beim
   * Bau: Solange noch keine Sicht da ist („Verbinde …“), spricht das Gerät die Sprache seiner Oberfläche (SP-10) statt
   * fest Deutsch. 28.11.2026. Bestätigt 29.11.2026 (R15-03; ohne Sicht R15-05).
   */
  spracheVorgabeListe: true,
  /**
   * (SG3) Eigene Aufbauten (`eigen`): Das Gerät kennt sie nicht – übersetzt werden nur Fehlercodes und Disq.-Buchstaben
   * (sie hängen am Regelwerk) sowie Klasse, Bereich, Punkt und Starts; Spalten- und Bojenköpfe und der Name der Liste
   * bleiben in der Sprache der Liste. Weg A (der Host schickt bis zu zwei gewünschte Sprachen) bleibt die Reserve, falls
   * eigene Aufbauten unter UIM wirklich vorkommen. 28.11.2026, bestätigt 29.11.2026 (R15-13). Prüfbefund 28.11.2026:
   * Gegenüber vorher (`andere` vom Host) ist das ein Verlust – unter UIM sah ein WKR in der anderen Sprache auch die Köpfe eines
   * eigenen Aufbaus übersetzt. Damit die gemischte Maske nicht wie ein Fehler aussieht, sagt „Mehr → Sprache“ es
   * (Satz `eigene-koepfe`, Titel am Knopf; wkr/sprache.ts koepfeBleiben) – so bestätigt (R15-13).
   * Unbekanntes Beschriftungsschema `bs` (Host neuer) oder ein Kopf, den die Liste anders schrieb (andere Fassung der
   * Positionen): Spalten- und Bojenköpfe bleiben ebenso in der Sprache der Liste (SG4-Regel auch für die Köpfe).
   */
  spracheEigeneNurCodes: true,
  /**
   * (SG4) Titel in der Sprache der Maske: Name der Liste, Bereich (Parcours, Racecourse, Am Tisch), Punkt („1. Lauf“,
   * mit „Versuche nacheinander“ alle Läufe, „Preliminary heat“) und die Starts („Attempt 1“) – gebaut aus `bogen.*` und
   * den Kennungen (Liste, Punkt, Lauf-Schlüssel). Ein Titel wechselt nur, wenn die Sprache der Liste ihn GENAU so
   * geschrieben hätte; ein von Hand vergebener Parcours-Name ist ein Eigenname und bleibt. Neu gegenüber `andere`, das
   * nur Liste und Bereich übersetzte. 28.11.2026. Bestätigt 29.11.2026 (R15-03).
   */
  spracheTitelInMaskensprache: true,
  /**
   * (SG5, A-21) Übung in der Gerätesprache (Oberfläche des Geräts, SP-10): Die Liste beginnt in ihr, wenn das Regelwerk
   * sie anbietet, sonst in seiner (vorher immer seine, H5); das Regelwerk der Wahl folgt ihr, bis der WKR eines wählt
   * (wkr/uebung.ts uebungsRegelwerk: Deutsch → DM, sonst UIM). „Mehr → Sprache“ wirkt in der Übung sofort, auf demselben
   * Weg wie bei einer echten Liste (die Übung baut dafür nichts neu). 28.11.2026. Bestätigt 29.11.2026 (R15-14).
   */
  spracheUebungGeraet: true,
  /**
   * (SG6) „Mehr → Sprache“ ist ein Raster aller Sprachen mit Katalog unter ihren Eigennamen (A-20), nicht nur der des
   * Regelwerks. Eine Sprache, die das Regelwerk nicht übersetzt (unter DM alle außer Deutsch), trägt den Satz „Codes und
   * Titel bleiben in der Sprache der Liste …“ als Titel und – gewählt – darunter (`nur-bedientexte`); die Bedientexte
   * wechseln trotzdem. 28.11.2026. Bestätigt 29.11.2026 (R15-03).
   */
  spracheHinweisUnuebersetzt: true,
  /**
   * (VS2) Verspätete Starter (Nutzer 29.11.2026, Zitat bei BETRIEB_ANNAHMEN.verspaeteteStarter): „Bei der digitalen Eingabe
   * am Gerät kommen die Werte von der Startliste. Hier wird der verspätete Starter übersprungen und später am Ende des 2.
   * Laufs wieder angezeigt.“ Der Lauf-1-Start kommt mit seinem Zeigen am Ende von Lauf 2 in die Schlange jeder Liste,
   * unter Lauf 1 – auch wenn die Liste Lauf 1 schon abgeschlossen hat: Ein Abschluss gilt den Starts, die bis dahin
   * gezeigt waren. Ein GAST – gezeigt, nachdem ein späterer Lauf begonnen hatte („Lauf 2 beginnen“, BereichBetrieb.beginn,
   * betrieb/folge.ts spaetereBeginne) –, der nach dem Abschluss gezeigt wird (bzw. am Vorsteg noch nicht gezeigt ist,
   * `vorab`), kommt wieder aufs Gerät (wkr/schlange.ts Gast und `zu` über abschluss.ts abgeschlossenSeit). Prüfbefund
   * 29.11.2026: vorher war Gast, wer nach irgendeinem Start eines späteren Laufs gezeigt wurde – nach einem gezielt
   * gezeigten Start von Lauf 2 mitten in Lauf 1 (B-5) also jeder gewöhnliche Start danach. Seine Zeile wird dort ein
   * Vorschlag „abgeschlossen“ wie die Wiederholung (WH8) – nie still in einen abgeschlossenen Lauf, ein Klick am
   * Bedienrechner. Der Abschluss bleibt. Ein gewöhnlicher Start eines zu früh abgeschlossenen Laufs (gezeigt vor dem
   * Beginn des nächsten) bleibt wie bisher draußen (Prüfbefund W1, 21.11.2026). Vorher fehlte auch der Gast auf dem
   * Gerät, die Matrix zeigte ihn als Papier, und mit „Druck nach Modus“ gab es oft keinen Bogen. Auslegung 29.11.2026 – noch zu bestätigen (Frage: lieber den Abschluss lösen?).
   */
  verspaetetNachAbschluss: true,
  /**
   * (VS3, zu T2 {@link stegAnlegenNachlaufend}) Ein Start bleibt „Im Boot“, solange noch irgendein Start frei ist – nicht
   * nur einer seines Punkts: Der letzte Lauf-2-Start vor dem Lauf 1 eines Verspäteten ist sonst schon im Anlegen, während
   * er noch fährt (in seinem Punkt stand nichts mehr aus). „Lauf/Punkt endet“ heißt organisatorisch: Es folgt kein
   * „Nächster Start“ mehr – oder ein späterer Lauf hat nach seinem Zeigen begonnen („Lauf 2 beginnen“): Dann ist er
   * zurück, auch wenn in seinem Lauf noch ein Start zurückgestellt ist (Prüfbefund 29.11.2026: sonst hielten die Starts
   * von Lauf 2 bzw. der zurückgestellte Verspätete den letzten Start von Lauf 1 „Im Boot“, das Anlegen-Gerät schloss
   * Lauf 1 ohne Rückfrage – der laufende Punkt ist schon Lauf 2, R6-10 – an ihm vorbei ab, und nach dem nächsten Zeigen
   * fehlte sein Anlegen auf Gerät, in der Matrix und im Abschluss). Nicht im Parallelslalom (Runden je Klasse für sich:
   * frei ist dort fast immer ein Paar einer anderen Runde). Am Ende eines Laufs ohne Nachzügler ändert sich nichts
   * (nichts ist frei). wkr/schlange.ts imBoot. 29.11.2026, noch zu bestätigen.
   */
  verspaetetImBoot: true,
  /**
   * (VS4, zu A2 {@link matrixStarts}) Die Matrix der WKR-Erfassung zeigt auch Gäste: Starts eines anderen Punkts, die
   * gezeigt wurden, während der Punkt der Matrix lief (nach seinem Beginn, BereichBetrieb.beginn) – der Lauf 1 eines
   * Verspäteten am Ende von Lauf 2 hat dort eine Spalte (Titel mit seinem Lauf, WkrMatrix.vue), sonst stünde er in keiner
   * Matrix. Rückstand und Ampel zählen ihn ohnehin über die Schlange. Prüfbefund 29.11.2026: vorher ab dem ersten Start
   * des Punkts – nach einem gezielt gezeigten Start von Lauf 2 mitten in Lauf 1 (B-5) stand der ganze Rest von Lauf 1 in
   * der Matrix von Lauf 2. Nicht im Parallelslalom. wkr/lage.ts erfassungsLage. 29.11.2026, noch zu bestätigen.
   */
  verspaetetInDerMatrix: true,
  /**
   * (TX1) Die Texte der Fehlercodes und Disq.-Buchstaben gehen nicht über ntfy: Der Host schickt die Sicht der Liste ohne
   * `text` an Katalog-Einträgen und Buchstaben, das Gerät füllt ihn nach Code aus dem Regelwerk SEINES Programms (in der
   * Sprache der Masken, mit der Beschriftung des Hosts) – wkr/sichtTexte.ts sichtOhneTexte/sichtMitTexten, beim Empfang
   * in geraete/erfassen.ts; abgelegt wird die gefüllte Sicht. Struktur, Codes, Punkte, `max`, `danach`, `aus` und die
   * Spalten- und Bojenköpfe (eigene Aufbauten kennt nur der Host) kommen weiter vom Host. Trägt, weil Codes und
   * Buchstaben je Regelwerk über alle Kataloge eindeutig sind (config/regelwerke.test.ts). Kennt das Gerät Regelwerk
   * oder Code nicht, bleibt der Text leer (Knopf mit Code allein). Gemessen 30.11.2026: DM gate135 mit allen Klassen
   * 4071 → 2221 Byte versiegelt. Nutzer 30.11.2026: „Da die Regel bis jetzt nicht selbst geändert werden kann, sondern
   * immer eingebaut ist, sollte der Ballast aus den ntfy Nachrichten rausgehalten werden.“ Listen-Sicht Fassung 16.
   */
  texteAusDemProgramm: true,
  /**
   * (TX2) Programmfassung abgleichen: Die Sicht der Liste trägt den Commit des Hosts (`pf`, lib/build.ts BUILD_COMMIT).
   * Passt er nicht zum Commit des Geräts, zeigt das Gerät in seiner Leiste (GeraetFreigabe.vue `programmfassung`) beide
   * Kennungen und dass die Texte der Codes vom Papier abweichen können – mit „Neu laden“ (holt dem Gerät die neueste
   * Fassung; ist der Bedienrechner älter, muss er aktualisiert werden). Nur eine Warnung, nichts gesperrt; ohne Kennung
   * auf einer Seite (Entwicklung ohne git, Übung) keine Warnung. Ein Commit mit „+“ (ungesicherte Änderungen) gilt nur
   * gleich sich selbst. Nutzer 30.11.2026: „Gerät und Bedienrechner kann sich über die Commit ID oder hash abgleichen
   * und eine Warnung ausgegeben, wenn beides nicht zusammen passt.“ Ebenso am Bedienrechner (Nutzer 30.11.2026: „ja, am
   * Bedienrechner auch anzeigen“): Jedes gekoppelte Gerät nennt seinen Commit in der Anmeldung (`hallo.pf`, beim Koppeln
   * und nach jedem Start – geraete/gekoppelt.ts), der Host legt ihn im Register ab (register.ts setzeProgramm, ohne
   * `pf` fällt der alte weg), die Geräteliste zeigt je Gerät `geraet-programm` mit beiden Kennungen (GeraeteListe.vue).
   * Lese-Geräte (Tafel, Zuschauer) melden nichts und tragen keine Texte der Codes – dort keine Warnung.
   */
  programmAbgleich: true,
} as const
