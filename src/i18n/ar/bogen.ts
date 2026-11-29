import type de from '../de/bogen'

/**
 * Arabisch zu de/bogen.ts – genau dieselben Schlüssel. Vorlage ist der englische Wortlaut nach dem UIM Circuit
 * Rulebook, Regel 960 (Belege in en/bogen.ts), die Wörter nach dem Glossar (src/i18n/glossar/ar.yaml). Sprache des
 * BOGENS über config/sprache.ts bogenText; ein Paar „ar+en“ isoliert jeden Teil selbst (RTL4) – hier keine
 * Richtungszeichen.
 */
export default {
  // Kurzform von „race number“ (Glossar race_number, kurz „رقم“).
  'bogen.nr': 'رقم',
  'bogen.klasseKurz': 'فئة',
  // „race official“ (Regel 960, Pkt. 1: „all race officials must be familiar with the UIM Formula Future rules“).
  // „Judge“ ist dort allein der „Protest Judge“ (Pkt. 3.6) – eine andere Rolle; darum nie „قاضٍ“ (Glossar race_official).
  'bogen.wkr': 'حكم السباق',
  'bogen.wkrPlatzhalter': 'اسم حكم السباق',
  'bogen.unterschrift': 'توقيع حكم السباق',
  'bogen.rueckseite': 'الوصف (الجزاءات، حالات الاستبعاد، المسار) على ظهر الاستمارة - للقراءة تُقلب الورقة إلى الأعلى.',
  'bogen.klasse': 'الفئة',
  'bogen.klassen': 'الفئات',
  'bogen.fortsetzung': 'تتمة',
  'bogen.nachmeldungen': 'التسجيلات المتأخرة',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) – auch für die Läufe des Manövrierens. Die Ziffer steht
  // hinter dem Nomen (Glossar ar.yaml, Stil `ordnungszahlen`).
  'bogen.lauf': 'المحاولة {n}',
  // „course“ (Pkt. 4.3.2); ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts parcoursName).
  'bogen.parcours': 'المضمار {n}',
  'bogen.seite': 'صفحة',
  // Spaltenkopf „Start“: in den lateinischen Schriften „Start“ (A-22), arabisch „الانطلاق“ (Glossar start, kurz –
  // Entscheidung Claude 28.11.2026, noch zu bestätigen; lateinisch stand er im arabischen Bild fremd neben „النهاية“).
  'bogen.start': 'الانطلاق',
  'bogen.attempt': 'المحاولة',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt unübersetzt (Glossar dummy).
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'ملغاة',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“).
  'bogen.racecourse': 'المسار {kennung}',
  'bogen.tisch': 'على الطاولة',
  'bogen.alleStarter': 'كل المتسابقين',
  'bogen.legende.titel': 'مفتاح الرموز: الجزاءات وحالات الاستبعاد',
  'bogen.legende.fehlercodes': 'رموز الجزاء',
  'bogen.legende.ohneCode': 'بلا رمز (إدخال الجزاء مباشرة)',
  'bogen.legende.punkte': 'نقاط',
  'bogen.disq': 'الاستبعاد',
} satisfies Record<keyof typeof de, string>
