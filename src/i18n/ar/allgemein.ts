import type de from '../de/allgemein'

/** Arabisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'العودة إلى الأعلى',
  'app.subtitle': 'احتساب النتائج في Formula Future',
  // Zahlformen zero | one | two | few | many | other (SPRACHDATEN.ar.plural, Glossar ar.yaml `zahlformen`).
  'app.starters': '{n} متسابق | متسابق واحد | متسابقان | {n} متسابقين | {n} متسابقًا | {n} متسابق',
  'app.footer': 'مراجعة الشيفرة {commit} · تاريخ البناء {time}',
  'app.unknown': 'غير معروف',
  'app.guide': 'الدليل على GitHub',
  'app.guide.title': 'يفتح الدليل (README) في المستودع على GitHub في علامة تبويب جديدة – يتطلب اتصالًا بالإنترنت.',
  'app.language': 'اللغة',
  'app.notSaved':
    'تعذّر حفظ البيانات في هذا المتصفح. يُرجى الآن تنزيل نسخة احتياطية من «الإعدادات».',
  'app.recovered':
    'تمت الاستعادة بعد انقطاع: فقد المتصفح آخر التغييرات، وقد تم أخذها من المخزن الثاني (المحفوظ في {time}). يُرجى التحقق من آخر القيم التي تم إدخالها.',
  'app.recovered.ok': 'مفهوم',

  'nav.veranstaltung': 'الفعالية',
  'nav.starter': 'المتسابقون',
  'nav.verwiegung': 'التوزين',
  'nav.verzahnung': 'التناوب',
  'nav.listen': 'القوائم',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg.
  'nav.betrieb': 'التشغيل',
  'nav.einstellungen': 'الإعدادات',
  'nav.erfassung': 'إدخال البيانات',

  'common.copied': '✓ تم النسخ',
  'common.remove': 'إزالة',
  'common.cancel': 'إلغاء',
  'common.add': 'إضافة',
  'common.print': 'طباعة',
  'common.class': 'الفئة {id}',
  'common.classShort': 'فئة',
  'common.lastName': 'اسم العائلة',
  'common.firstName': 'الاسم الأول',
  'common.nameBoth': 'اسم العائلة، الاسم الأول',
  'common.club': 'النادي',
  'common.state': 'الولاية',
  'common.country': 'الدولة',
  'common.size': 'المقاس',
  'common.birthdate': 'تاريخ الميلاد',
  'common.startNr': 'رقم',
  'common.boat.klein': 'صغير',
  'common.boat.gross': 'كبير',
  'common.and': 'و',

  // Datumsmuster lateinisch (Glossar ar.yaml `datum`): Ziffern und „-“ laufen auch im gespiegelten Feld von links nach
  // rechts, arabische Wörter liefen gegenläufig.
  'date.pattern': 'YYYY-MM-DD',
  'date.title': 'التاريخ بصيغة {pattern} – ويُقبل أيضًا: 01.12.2019، 1.12.2019، 01/12/2019 (مع الشرطة المائلة يأتي اليوم أولًا دائمًا).',
  'date.invalid': 'تاريخ غير صالح: {text} غير موجود.',
  'date.invalidSlash': 'تاريخ غير صالح: {text} – مع الشرطة المائلة يأتي اليوم أولًا دائمًا (يوم/شهر/سنة).',
  'date.unknown': 'لم يتم التعرف على أي تاريخ: «{text}». يُرجى إدخاله بصيغة {pattern}، مثلًا {example}.',

  'licences.title': 'المكونات الخارجية والتراخيص',
  'licences.programm': 'برنامج Alcatraz نفسه: برمجية حرة بموجب GNU Affero General Public License 3.0 أو أي إصدار لاحق. الشيفرة المصدرية والدليل والترخيص في المستودع:',
  'licences.flags.countries': 'أعلام الدول: الحزمة «country-flag-icons»، © 2020 @catamphetamine، بموجب ترخيص MIT:',
  'licences.flags.states': 'أعلام الولايات الألمانية: رسوم من Wikimedia Commons، ملك عام (أعمال رسمية) – لكل ولاية العلم الذي يحق لأي شخص رفعه.',
  'licences.tweetnacl': 'التشفير والتواقيع عند العمل مع أجهزة أخرى: الحزمة «tweetnacl» (TweetNaCl.js)، مهداة إلى الملك العام بموجب «The Unlicense».',
  'licences.parcours': 'رسوم مسار السباق على استمارات الحكم وفي المعالج:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'الانتقال إلى قسم',

  'theme.title': 'المظهر',
  'theme.hint': 'يسري نظام الألوان والوضع الفاتح/الداكن على هذا الجهاز فقط، مثل اللغة. وتبقى القوائم عند الطباعة بالأسود على الأبيض.',
  'theme.scheme': 'نظام الألوان',
  'theme.mode': 'السطوع',
  'theme.mode.auto': 'مثل الجهاز',
  'theme.mode.light': 'فاتح',
  'theme.mode.dark': 'داكن',
  'theme.toDark': 'التبديل إلى المظهر الداكن',
  'theme.toLight': 'التبديل إلى المظهر الفاتح',
  'theme.scheme.steg': 'فيروزي',
  'theme.scheme.blau': 'أزرق',
  'theme.scheme.indigo': 'نيلي',
  'theme.scheme.violett': 'بنفسجي',
  'theme.scheme.beere': 'توتي',
  'theme.scheme.rot': 'أحمر',
  'theme.scheme.kupfer': 'نحاسي',
  'theme.scheme.bronze': 'برونزي',
  'theme.scheme.wald': 'أخضر الغابات',
  'theme.scheme.graphit': 'غرافيتي',
} satisfies Record<keyof typeof de, string>
