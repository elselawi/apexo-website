/* Apexo — language table and copy for the landing page.
   Missing keys fall back to English at runtime. */
window.APEXO = window.APEXO || {};

window.APEXO.LANGS = [
	{ code: "en", native: "English", english: "English", short: "EN", dir: "ltr" },
	{ code: "ar", native: "العربية", english: "Arabic", short: "AR", dir: "rtl" },
	{ code: "es", native: "Español", english: "Spanish", short: "ES", dir: "ltr" },
	{ code: "el", native: "Ελληνικά", english: "Greek", short: "EL", dir: "ltr" },
	{ code: "ckb", native: "کوردیی ناوەندی", english: "Central Kurdish", short: "KU", dir: "rtl" },
	{ code: "fa", native: "فارسی", english: "Persian", short: "FA", dir: "rtl" },
	{ code: "fr", native: "Français", english: "French", short: "FR", dir: "ltr" },
	{ code: "it", native: "Italiano", english: "Italian", short: "IT", dir: "ltr" },
	{ code: "tr", native: "Türkçe", english: "Turkish", short: "TR", dir: "ltr" },
	{ code: "ur", native: "اردو", english: "Urdu", short: "UR", dir: "rtl" }
];

window.APEXO.I18N = {

	/* ------------------------------------------------------------------ en */
	en: {
		meta: {
			title: "Apexo — open-source dental practice management",
			description: "A free, open-source, offline-first dental practice manager. Your clinic, your data, your server."
		},
		ui: {
			skip: "Skip to content",
			tagline: "Open-source dental practice management",
			navDocs: "Docs",
			navDemo: "Demo",
			navChangelog: "Changelog",
			navGithub: "GitHub",
			menu: "Menu",
			explore: "Explore",
			close: "Close",
			language: "Language",
			download: "Download",
			downloadFor: "Download for",
			getItOn: "Get it on",
			useAs: "Use as",
			allPlatforms: "All platforms",
			morePlatforms: "More platforms",
			detected: "Your device",
			free: "Free & open source",
			selfhost: "Create your own server",
			selfhostSub: "Self-host in minutes",
			scroll: "Scroll to explore",
			prev: "Previous feature",
			next: "Next feature",
			carousel: "Apexo features",
			downloadAria: "Download Apexo for {platform}",
			privacy: "Privacy",
			terms: "Terms",
			gdpr: "GDPR",
			disclaimer: "Disclaimer",
			support: "Support",
			source: "Source code",
			menuNote: "Free forever. Licensed under GNU GPLv3.",
			madeBy: "Made with care by Dr. Ali Saleem"
		},
		features: {
			calendar: {
				name: "Calendar",
				kicker: "The day sheet",
				title: "The day, already in order.",
				body: "Colour-coded appointment blocks, a filter per doctor, and the follow-ups still owed — one day sheet, zero guesswork."
			},
			patients: {
				name: "Patients",
				kicker: "Records",
				title: "Ten thousand charts. One glance.",
				body: "Age, phone, visits, balance and flags in a single row — sort by anything, share a QR code, add a patient in seconds."
			},
			charting: {
				name: "Charting",
				kicker: "Clinical",
				title: "A chart that remembers everything.",
				body: "Permanent and primary teeth, tooth by tooth, with every exam plotted on a timeline across the top."
			},
			voice: {
				name: "Voice charting",
				kicker: "Hands-free",
				title: "Say it. It is charted.",
				body: "Dictate tooth numbers and conditions while you work. The chart fills itself; your gloves stay on."
			},
			notes: {
				name: "Notes",
				kicker: "Team board",
				title: "The clinic's to-do list, finally visible.",
				body: "To do, in progress, waiting, done — recurring tasks and overdue flags move with the team, not against it."
			},
			insights: {
				name: "Insights",
				kicker: "Numbers",
				title: "Watch the practice breathe.",
				body: "Appointment activity, payments against expenses, missed visits and cumulative cash flow — by doctor, by range."
			},
			expenses: {
				name: "Expenses",
				kicker: "Suppliers",
				title: "Every receipt, filed the same day.",
				body: "Supplier orders with due and paid totals, item lists and a photo of the invoice, in one ledger."
			},
			team: {
				name: "Team",
				kicker: "Access",
				title: "Everyone sees exactly their part.",
				body: "Per-user permissions: hide revenue from one account, give another patients only. Set once, respected everywhere."
			},
			server: {
				name: "Your server",
				kicker: "Ownership",
				title: "Point it at your own server.",
				body: "Type a URL and log in. Your clinic's data stays on hardware you control — no subscription, no lock-in."
			}
		}
	},

	/* ------------------------------------------------------------------ ar */
	ar: {
		meta: {
			title: "أبيكسو — إدارة عيادات الأسنان مفتوحة المصدر",
			description: "مدير عيادة أسنان مجاني ومفتوح المصدر يعمل دون اتصال. عيادتك، بياناتك، خادمك."
		},
		ui: {
			skip: "تجاوز إلى المحتوى",
			tagline: "إدارة عيادات الأسنان مفتوحة المصدر",
			navDocs: "المستندات",
			navDemo: "عرض تجريبي",
			navChangelog: "سجل التغييرات",
			navGithub: "GitHub",
			menu: "القائمة",
			explore: "استكشف",
			close: "إغلاق",
			language: "اللغة",
			download: "تنزيل",
			downloadFor: "تنزيل لـ",
			getItOn: "احصل عليه من",
			useAs: "استخدمه كـ",
			allPlatforms: "كل المنصات",
			morePlatforms: "منصات أخرى",
			detected: "جهازك",
			free: "مجاني ومفتوح المصدر",
			selfhost: "أنشئ خادمك الخاص",
			selfhostSub: "استضافة ذاتية في دقائق",
			scroll: "مرّر للاستكشاف",
			prev: "الميزة السابقة",
			next: "الميزة التالية",
			carousel: "ميزات أبيكسو",
			downloadAria: "تنزيل أبيكسو لـ {platform}",
			privacy: "الخصوصية",
			terms: "الشروط",
			gdpr: "GDPR",
			disclaimer: "إخلاء المسؤولية",
			support: "الدعم",
			source: "الشيفرة المصدرية",
			menuNote: "مجاني للأبد. بترخيص GNU GPLv3.",
			madeBy: "صُنع بعناية بواسطة د. علي سليم"
		},
		features: {
			calendar: {
				name: "التقويم",
				kicker: "جدول اليوم",
				title: "يومك مرتّب قبل أن يبدأ.",
				body: "مواعيد ملوّنة، وتصفية لكل طبيب، والمراجعات المستحقة — في جدول يوم واحد، بلا تخمين."
			},
			patients: {
				name: "المرضى",
				kicker: "السجلات",
				title: "آلاف الملفات في نظرة واحدة.",
				body: "العمر والهاتف والزيارات والرصيد والملاحظات في صف واحد — رتّب كما تشاء، وشارك رمز QR، وأضف مريضًا في ثوانٍ."
			},
			charting: {
				name: "مخطط الأسنان",
				kicker: "سريري",
				title: "مخطط يتذكّر كل شيء.",
				body: "الأسنان الدائمة واللبنية، سنًّا سنًّا، وكل فحص مرسوم على خط زمني في الأعلى."
			},
			voice: {
				name: "التدوين الصوتي",
				kicker: "بلا استخدام اليدين",
				title: "قلها… فتُدوَّن.",
				body: "انطق أرقام الأسنان والحالات أثناء عملك، فيمتلئ المخطط تلقائيًا وتبقى قفازاتك في مكانها."
			},
			notes: {
				name: "الملاحظات",
				kicker: "لوحة الفريق",
				title: "قائمة مهام العيادة، أخيرًا واضحة.",
				body: "للإنجاز، قيد العمل، بانتظار، منجز — المهام المتكررة والمتأخرة تتحرك مع الفريق لا ضده."
			},
			insights: {
				name: "الإحصاءات",
				kicker: "الأرقام",
				title: "شاهد عيادتك تتنفّس.",
				body: "حركة المواعيد، والمدفوعات مقابل المصاريف، والزيارات الفائتة، والتدفق النقدي التراكمي — بحسب الطبيب والفترة."
			},
			expenses: {
				name: "المصاريف",
				kicker: "المورّدون",
				title: "كل فاتورة تُؤرشف في يومها.",
				body: "طلبات المورّدين بإجمالي المستحق والمدفوع، وقوائم الأصناف، وصورة الفاتورة — في دفتر واحد."
			},
			team: {
				name: "الفريق",
				kicker: "الصلاحيات",
				title: "كلٌّ يرى ما يخصّه وحده.",
				body: "صلاحيات لكل مستخدم: أخفِ الإيرادات عن حساب، وامنح آخر المرضى فقط. تُضبط مرة وتُحترم دائمًا."
			},
			server: {
				name: "خادمك",
				kicker: "ملكية البيانات",
				title: "وجّهه إلى خادمك أنت.",
				body: "اكتب عنوان الخادم وسجّل الدخول. تبقى بيانات عيادتك على عتاد تملكه — بلا اشتراك وبلا قيود."
			}
		}
	},

	/* ------------------------------------------------------------------ es */
	es: {
		meta: {
			title: "Apexo — gestión odontológica de código abierto",
			description: "Un gestor de clínica dental gratuito, open source y offline-first. Tu clínica, tus datos, tu servidor."
		},
		ui: {
			skip: "Saltar al contenido",
			tagline: "Gestión odontológica de código abierto",
			navDocs: "Documentación",
			navDemo: "Demo",
			navChangelog: "Novedades",
			navGithub: "GitHub",
			menu: "Menú",
			explore: "Explorar",
			close: "Cerrar",
			language: "Idioma",
			download: "Descargar",
			downloadFor: "Descargar para",
			getItOn: "Disponible en",
			useAs: "Úsala como",
			allPlatforms: "Todas las plataformas",
			morePlatforms: "Más plataformas",
			detected: "Tu dispositivo",
			free: "Gratis y open source",
			selfhost: "Crea tu propio servidor",
			selfhostSub: "Autoalojado en minutos",
			scroll: "Desliza para explorar",
			prev: "Función anterior",
			next: "Función siguiente",
			carousel: "Funciones de Apexo",
			downloadAria: "Descargar Apexo para {platform}",
			privacy: "Privacidad",
			terms: "Términos",
			gdpr: "RGPD",
			disclaimer: "Aviso legal",
			support: "Soporte",
			source: "Código fuente",
			menuNote: "Gratis para siempre. Licencia GNU GPLv3.",
			madeBy: "Hecho con cariño por el Dr. Ali Saleem"
		},
		features: {
			calendar: {
				name: "Agenda",
				kicker: "El día",
				title: "El día, ya en orden.",
				body: "Bloques de cita con color, un filtro por doctor y los seguimientos pendientes: una sola hoja, cero conjeturas."
			},
			patients: {
				name: "Pacientes",
				kicker: "Fichas",
				title: "Diez mil fichas. Un vistazo.",
				body: "Edad, teléfono, visitas, saldo y etiquetas en una fila: ordena por lo que quieras, comparte un QR y añade pacientes en segundos."
			},
			charting: {
				name: "Odontograma",
				kicker: "Clínico",
				title: "Una ficha que lo recuerda todo.",
				body: "Dentición permanente y temporal, diente a diente, con cada revisión trazada en una línea de tiempo."
			},
			voice: {
				name: "Dictado",
				kicker: "Manos libres",
				title: "Dilo. Queda registrado.",
				body: "Dicta números de diente y hallazgos mientras trabajas. El odontograma se rellena solo; los guantes se quedan puestos."
			},
			notes: {
				name: "Notas",
				kicker: "Tablero",
				title: "La lista del equipo, por fin visible.",
				body: "Por hacer, en curso, en espera, hecho: las tareas recurrentes y los avisos vencidos avanzan con el equipo."
			},
			insights: {
				name: "Métricas",
				kicker: "Números",
				title: "Mira respirar la clínica.",
				body: "Actividad de citas, pagos frente a gastos, ausencias y flujo de caja acumulado, por doctor y por periodo."
			},
			expenses: {
				name: "Gastos",
				kicker: "Proveedores",
				title: "Cada recibo, archivado el mismo día.",
				body: "Pedidos a proveedores con totales pendientes y pagados, listas de artículos y foto de la factura en un solo libro."
			},
			team: {
				name: "Equipo",
				kicker: "Accesos",
				title: "Cada uno ve solo su parte.",
				body: "Permisos por usuario: oculta ingresos a una cuenta, deja a otra solo pacientes. Se ajusta una vez y se respeta siempre."
			},
			server: {
				name: "Tu servidor",
				kicker: "Propiedad",
				title: "Apúntalo a tu propio servidor.",
				body: "Escribe la URL y entra. Los datos de tu clínica se quedan en un equipo que controlas: sin suscripción ni ataduras."
			}
		}
	},

	/* ------------------------------------------------------------------ el */
	el: {
		meta: {
			title: "Apexo — διαχείριση οδοντιατρείου ανοιχτού κώδικα",
			description: "Δωρεάν, ανοιχτού κώδικα, offline-first διαχείριση οδοντιατρείου. Το ιατρείο σας, τα δεδομένα σας, ο διακομιστής σας."
		},
		ui: {
			skip: "Μετάβαση στο περιεχόμενο",
			tagline: "Διαχείριση οδοντιατρείου ανοιχτού κώδικα",
			navDocs: "Τεκμηρίωση",
			navDemo: "Επίδειξη",
			navChangelog: "Αλλαγές",
			navGithub: "GitHub",
			menu: "Μενού",
			explore: "Εξερεύνηση",
			close: "Κλείσιμο",
			language: "Γλώσσα",
			download: "Λήψη",
			downloadFor: "Λήψη για",
			getItOn: "Διαθέσιμο στο",
			useAs: "Χρήση ως",
			allPlatforms: "Όλες οι πλατφόρμες",
			morePlatforms: "Άλλες πλατφόρμες",
			detected: "Η συσκευή σας",
			free: "Δωρεάν & ανοιχτού κώδικα",
			selfhost: "Δημιουργήστε τον διακομιστή σας",
			selfhostSub: "Αυτοφιλοξενία σε λεπτά",
			scroll: "Κύλισε για εξερεύνηση",
			prev: "Προηγούμενη λειτουργία",
			next: "Επόμενη λειτουργία",
			carousel: "Λειτουργίες Apexo",
			downloadAria: "Λήψη Apexo για {platform}",
			privacy: "Απόρρητο",
			terms: "Όροι",
			gdpr: "GDPR",
			disclaimer: "Αποποίηση",
			support: "Υποστήριξη",
			source: "Πηγαίος κώδικας",
			menuNote: "Δωρεάν για πάντα. Άδεια GNU GPLv3.",
			madeBy: "Φτιαγμένο με φροντίδα από τον Dr. Ali Saleem"
		},
		features: {
			calendar: {
				name: "Ημερολόγιο",
				kicker: "Η μέρα",
				title: "Η μέρα, ήδη σε τάξη.",
				body: "Ραντεβού με χρώματα, φίλτρο ανά γιατρό και οι εκκρεμείς επανέλεγχοι: ένα φύλλο ημέρας, καμία εικασία."
			},
			patients: {
				name: "Ασθενείς",
				kicker: "Φάκελοι",
				title: "Δέκα χιλιάδες φάκελοι. Μια ματιά.",
				body: "Ηλικία, τηλέφωνο, επισκέψεις, υπόλοιπο και ετικέτες σε μία σειρά: ταξινόμηση κατά πάντα, QR και νέος ασθενής σε δευτερόλεπτα."
			},
			charting: {
				name: "Οδοντογράφημα",
				kicker: "Κλινικά",
				title: "Ένα γράφημα που θυμάται τα πάντα.",
				body: "Μόνιμη και νεογιλή οδοντοφυΐα, δόντι με δόντι, με κάθε εξέταση πάνω σε χρονογραμμή."
			},
			voice: {
				name: "Φωνητική καταχώριση",
				kicker: "Χωρίς χέρια",
				title: "Πες το. Καταγράφηκε.",
				body: "Υπαγόρευσε νούμερα δοντιών και καταστάσεις ενώ εργάζεσαι. Το γράφημα συμπληρώνεται μόνο του."
			},
			notes: {
				name: "Σημειώσεις",
				kicker: "Πίνακας ομάδας",
				title: "Η λίστα της κλινικής, επιτέλους ορατή.",
				body: "Προς εκτέλεση, σε εξέλιξη, σε αναμονή, έγινε: επαναλαμβανόμενες εργασίες και καθυστερήσεις κινούνται με την ομάδα."
			},
			insights: {
				name: "Μετρήσεις",
				kicker: "Αριθμοί",
				title: "Δες την κλινική να αναπνέει.",
				body: "Κίνηση ραντεβού, πληρωμές έναντι εξόδων, χαμένες επισκέψεις και σωρευτική ροή μετρητών, ανά γιατρό και περίοδο."
			},
			expenses: {
				name: "Έξοδα",
				kicker: "Προμηθευτές",
				title: "Κάθε απόδειξη, αρχειοθετημένη αυθημερόν.",
				body: "Παραγγελίες προμηθευτών με οφειλές και πληρωμές, λίστες ειδών και φωτογραφία τιμολογίου σε ένα καθολικό."
			},
			team: {
				name: "Ομάδα",
				kicker: "Πρόσβαση",
				title: "Ο καθένας βλέπει μόνο το κομμάτι του.",
				body: "Δικαιώματα ανά χρήστη: κρύψε τα έσοδα από έναν λογαριασμό, δώσε σε άλλον μόνο ασθενείς. Ρυθμίζεται μία φορά."
			},
			server: {
				name: "Ο διακομιστής σου",
				kicker: "Ιδιοκτησία",
				title: "Στρέψε το στον δικό σου διακομιστή.",
				body: "Πληκτρολόγησε URL και συνδέσου. Τα δεδομένα της κλινικής μένουν σε υλικό που ελέγχεις: χωρίς συνδρομή."
			}
		}
	},

	/* ------------------------------------------------------------------ ckb */
	ckb: {
		meta: {
			title: "Apexo — بەڕێوەبردنی کلینیکی ددان بە سەرچاوەی کراوە",
			description: "بەڕێوەبەرێکی کلینیکی ددان بەخۆڕایی و سەرچاوە کراوە کە بێ ئینتەرنێت کار دەکات. کلینیکەکەت، داتاکانت، ڕاژەکارەکەت."
		},
		ui: {
			skip: "بازدان بۆ ناوەڕۆک",
			tagline: "بەڕێوەبردنی کلینیکی ددان بە سەرچاوەی کراوە",
			navDocs: "بەڵگەنامەکان",
			navDemo: "نمایش",
			navChangelog: "گۆڕانکاریەکان",
			navGithub: "GitHub",
			menu: "مێنیو",
			explore: "بگەڕێ",
			close: "داخستن",
			language: "زمان",
			download: "داگرتن",
			downloadFor: "داگرتن بۆ",
			getItOn: "وەریبگرە لە",
			useAs: "بەکاری بهێنە وەک",
			allPlatforms: "هەموو پلاتفۆرمەکان",
			morePlatforms: "پلاتفۆرمەکانی تر",
			detected: "ئامێرەکەت",
			free: "بەخۆڕایی و سەرچاوە کراوە",
			selfhost: "ڕاژەکاری خۆت دروست بکە",
			selfhostSub: "خۆ میوانداریکردن لە چەند خولەکدا",
			scroll: "بسوڕێوە بۆ گەڕان",
			prev: "تایبەتمەندی پێشوو",
			next: "تایبەتمەندی داهاتوو",
			carousel: "تایبەتمەندیەکانی Apexo",
			downloadAria: "داگرتنی Apexo بۆ {platform}",
			privacy: "تایبەتێتی",
			terms: "مەرجەکان",
			gdpr: "GDPR",
			disclaimer: "ئاگادارکردنەوە",
			support: "پشتگیری",
			source: "کۆدی سەرچاوە",
			menuNote: "هەمیشە بەخۆڕایی. لە ژێر GNU GPLv3.",
			madeBy: "بە خۆشەویستی لەلایەن د. علی سەلیم"
		},
		features: {
			calendar: {
				name: "ڕۆژژمێر",
				kicker: "ڕۆژی کار",
				title: "ڕۆژەکە، پێشوەخت ڕێکخراوە.",
				body: "چاوپێکەوتنی ڕەنگاوڕەنگ، پاڵاوتن بۆ هەر پزیشکێک و پەیوەندییە دواخراوەکان — لە یەک خشتەی ڕۆژدا، بەبێ گومان."
			},
			patients: {
				name: "نەخۆشەکان",
				kicker: "تۆمارەکان",
				title: "دە هەزار تۆمار. یەک نیگا.",
				body: "تەمەن، تەلەفۆن، سەردانەکان، باڵانس و تاگەکان لە یەک ڕیزدا — بە هەر شتێک ڕیزبەندی بکە و لە چرکەدا نەخۆش زیاد بکە."
			},
			charting: {
				name: "نەخشەی ددان",
				kicker: "کلینیکی",
				title: "نەخشەیەک کە هەموو شتێک دەبیرێت.",
				body: "دانی هەمیشەیی و شیری، ددان بە ددان، و هەر پشکنینێک لەسەر هێڵی کات لە سەرەوە نیشان دراوە."
			},
			voice: {
				name: "تۆمارکردنی دەنگی",
				kicker: "بێ دەست",
				title: "بیڵێ. تۆمار کرا.",
				body: "ژمارەی ددانەکان و حاڵەتەکان بە دەنگ بڵێ کاتێک کار دەکەیت؛ نەخشەکە خۆی پڕ دەبێتەوە و دەستکێشەکانت لە دەستت دەمێنن."
			},
			notes: {
				name: "تێبینییەکان",
				kicker: "بۆردی تیم",
				title: "لیستی کارەکانی کلینیک، لە کۆتاییدا دیارە.",
				body: "بۆ ئەنجامدان، لە کاردا، چاوەڕوان، ئەنجامدراو — کارە دووبارەبووەکان و ئاگادارکردنەوە دواکەوتووەکان لەگەڵ تیم دەجوڵێن."
			},
			insights: {
				name: "ئامارەکان",
				kicker: "ژمارەکان",
				title: "ببینە کلینیکەکە هەناسە دەدات.",
				body: "جووڵەی چاوپێکەوتنەکان، پارەدان بەرامبەر خەرجی، سەردانی لەدەستچوو و ڕەوتی کاش — بەپێی پزیشک و ماوە."
			},
			expenses: {
				name: "خەرجییەکان",
				kicker: "دابینکەران",
				title: "هەر وەسڵێک، هەمان ڕۆژ ئەرشیف دەکرێت.",
				body: "داواکاری دابینکەران لەگەڵ کۆی قەرز و دراو، لیستی کاڵاکان و وێنەی پسووڵە — لە یەک تۆماردا."
			},
			team: {
				name: "تیم",
				kicker: "دەستگەیشتن",
				title: "هەر کەسێک تەنها بەشی خۆی دەبینێت.",
				body: "دەسەڵات بۆ هەر بەکارهێنەرێک: داهات لە حسابێک بشارەوە، بە یەکێکی تر تەنها نەخۆشەکان بدە. جارێک ڕێک دەخرێت و هەمیشە پارێزراوە."
			},
			server: {
				name: "سێرڤەرەکەت",
				kicker: "خاوەندارێتی",
				title: "ئاراستەی سێرڤەری خۆت بکە.",
				body: "ناونیشانێک بنووسە و بچۆ ژوورەوە. داتای کلینیکەکەت لەسەر ئامێرێک دەمێنێت کە خۆت کۆنترۆڵی دەکەیت — بێ ئابوونە و بێ سنوور."
			}
		}
	},

	/* ------------------------------------------------------------------ fa */
	fa: {
		meta: {
			title: "Apexo — مدیریت مطب دندانپزشکی متن‌باز",
			description: "مدیر مطب دندانپزشکی رایگان، متن‌باز و آفلاین‌محور. مطب شما، داده‌های شما، سرور شما."
		},
		ui: {
			skip: "پرش به محتوا",
			tagline: "مدیریت مطب دندانپزشکی متن‌باز",
			navDocs: "مستندات",
			navDemo: "دمو",
			navChangelog: "تغییرات",
			navGithub: "GitHub",
			menu: "منو",
			explore: "کاوش",
			close: "بستن",
			language: "زبان",
			download: "دانلود",
			downloadFor: "دانلود برای",
			getItOn: "دریافت از",
			useAs: "استفاده به‌عنوان",
			allPlatforms: "همه پلتفرم‌ها",
			morePlatforms: "پلتفرم‌های دیگر",
			detected: "دستگاه شما",
			free: "رایگان و متن‌باز",
			selfhost: "سرور خودت را بساز",
			selfhostSub: "میزبانی شخصی در چند دقیقه",
			scroll: "برای کاوش اسکرول کنید",
			prev: "ویژگی قبلی",
			next: "ویژگی بعدی",
			carousel: "ویژگی‌های Apexo",
			downloadAria: "دانلود Apexo برای {platform}",
			privacy: "حریم خصوصی",
			terms: "شرایط",
			gdpr: "GDPR",
			disclaimer: "سلب مسئولیت",
			support: "پشتیبانی",
			source: "کد منبع",
			menuNote: "همیشه رایگان. تحت مجوز GNU GPLv3.",
			madeBy: "ساخته‌شده با عشق توسط دکتر علی سلیم"
		},
		features: {
			calendar: {
				name: "تقویم",
				kicker: "برنامهٔ روز",
				title: "روز، از پیش مرتب.",
				body: "بلوک‌های رنگی نوبت‌ها، فیلتر برای هر پزشک و پیگیری‌های باقی‌مانده — همه در یک برگهٔ روز، بدون حدس."
			},
			patients: {
				name: "بیماران",
				kicker: "پرونده‌ها",
				title: "ده هزار پرونده. یک نگاه.",
				body: "سن، تلفن، مراجعات، مانده‌حساب و برچسب‌ها در یک ردیف — هر طور بخواهید مرتب کنید و در ثانیه‌ها بیمار بسازید."
			},
			charting: {
				name: "نمودار دندان",
				kicker: "بالینی",
				title: "نموداری که همه چیز را به یاد می‌آورد.",
				body: "دندان‌های دائمی و شیری، دندان به دندان، و هر معاینه بر خط زمانی بالای صفحه."
			},
			voice: {
				name: "ثبت صوتی",
				kicker: "بدون دست",
				title: "بگو؛ ثبت شد.",
				body: "شمارهٔ دندان‌ها و وضعیت‌ها را هنگام کار بگویید؛ نمودار خودش پر می‌شود و دستکش‌ها سر جایشان می‌مانند."
			},
			notes: {
				name: "یادداشت‌ها",
				kicker: "تختهٔ تیم",
				title: "فهرست کارهای کلینیک، بالاخره دیده می‌شود.",
				body: "انجام‌نشده، در دست، در انتظار، انجام‌شده — کارهای تکرارشونده و هشدارهای عقب‌افتاده با تیم حرکت می‌کنند."
			},
			insights: {
				name: "تحلیل‌ها",
				kicker: "اعداد",
				title: "نفس کشیدن مطب را ببینید.",
				body: "فعالیت نوبت‌ها، پرداخت‌ها در برابر هزینه‌ها، مراجعات ازدست‌رفته و جریان نقدی تجمعی — به تفکیک پزشک و بازه."
			},
			expenses: {
				name: "هزینه‌ها",
				kicker: "تأمین‌کنندگان",
				title: "هر رسید، همان روز بایگانی.",
				body: "سفارش‌های تأمین‌کننده با جمع بدهی و پرداختی، فهرست اقلام و عکس فاکتور — در یک دفتر."
			},
			team: {
				name: "تیم",
				kicker: "دسترسی",
				title: "هر کس دقیقاً بخش خودش را می‌بیند.",
				body: "مجوز جداگانه برای هر کاربر: درآمد را از یک حساب پنهان کنید و به دیگری فقط بیماران را بدهید. یک بار تنظیم، همیشه رعایت."
			},
			server: {
				name: "سرور شما",
				kicker: "مالکیت",
				title: "آن را به سرور خودتان وصل کنید.",
				body: "نشانی را بنویسید و وارد شوید. دادهٔ کلینیک روی سخت‌افزاری می‌ماند که خودتان کنترل می‌کنید — بی‌اشتراک و بی‌قفل."
			}
		}
	},

	/* ------------------------------------------------------------------ fr */
	fr: {
		meta: {
			title: "Apexo — gestion de cabinet dentaire open source",
			description: "Un gestionnaire de cabinet dentaire gratuit, open source et offline-first. Votre cabinet, vos données, votre serveur."
		},
		ui: {
			skip: "Aller au contenu",
			tagline: "Gestion de cabinet dentaire open source",
			navDocs: "Documentation",
			navDemo: "Démo",
			navChangelog: "Nouveautés",
			navGithub: "GitHub",
			menu: "Menu",
			explore: "Explorer",
			close: "Fermer",
			language: "Langue",
			download: "Télécharger",
			downloadFor: "Télécharger pour",
			getItOn: "Disponible sur",
			useAs: "Utiliser comme",
			allPlatforms: "Toutes les plateformes",
			morePlatforms: "Autres plateformes",
			detected: "Votre appareil",
			free: "Gratuit et open source",
			selfhost: "Créez votre propre serveur",
			selfhostSub: "Auto-hébergé en quelques minutes",
			scroll: "Faites défiler",
			prev: "Fonction précédente",
			next: "Fonction suivante",
			carousel: "Fonctions d'Apexo",
			downloadAria: "Télécharger Apexo pour {platform}",
			privacy: "Confidentialité",
			terms: "Conditions",
			gdpr: "RGPD",
			disclaimer: "Avertissement",
			support: "Assistance",
			source: "Code source",
			menuNote: "Gratuit pour toujours. Sous licence GNU GPLv3.",
			madeBy: "Fait avec soin par le Dr Ali Saleem"
		},
		features: {
			calendar: {
				name: "Agenda",
				kicker: "La journée",
				title: "La journée, déjà réglée.",
				body: "Des rendez-vous colorés, un filtre par praticien et les contrôles à rappeler : une seule feuille, aucune approximation."
			},
			patients: {
				name: "Patients",
				kicker: "Dossiers",
				title: "Dix mille dossiers. Un regard.",
				body: "Âge, téléphone, visites, solde et étiquettes sur une ligne : triez comme vous voulez, partagez un QR et créez un patient en secondes."
			},
			charting: {
				name: "Schéma dentaire",
				kicker: "Clinique",
				title: "Un schéma qui se souvient de tout.",
				body: "Dents permanentes et temporaires, dent par dent, avec chaque examen tracé sur une frise chronologique."
			},
			voice: {
				name: "Dictée",
				kicker: "Mains libres",
				title: "Dites-le. C'est noté.",
				body: "Dictez numéros de dents et constats pendant que vous soignez. Le schéma se remplit seul ; vos gants restent en place."
			},
			notes: {
				name: "Notes",
				kicker: "Tableau d'équipe",
				title: "La liste du cabinet, enfin visible.",
				body: "À faire, en cours, en attente, fait : tâches récurrentes et rappels en retard avancent avec l'équipe, pas contre elle."
			},
			insights: {
				name: "Indicateurs",
				kicker: "Chiffres",
				title: "Regardez le cabinet respirer.",
				body: "Activité des rendez-vous, paiements face aux dépenses, absences et trésorerie cumulée, par praticien et par période."
			},
			expenses: {
				name: "Dépenses",
				kicker: "Fournisseurs",
				title: "Chaque reçu, classé le jour même.",
				body: "Commandes fournisseurs avec restes à payer et montants réglés, listes d'articles et photo de la facture, dans un seul journal."
			},
			team: {
				name: "Équipe",
				kicker: "Accès",
				title: "Chacun ne voit que sa part.",
				body: "Des droits par utilisateur : masquez le chiffre d'affaires à un compte, ne donnez que les patients à un autre. Réglé une fois, respecté partout."
			},
			server: {
				name: "Votre serveur",
				kicker: "Propriété",
				title: "Pointez-le vers votre serveur.",
				body: "Saisissez une URL et connectez-vous. Les données du cabinet restent sur un matériel que vous contrôlez : sans abonnement, sans verrou."
			}
		}
	},

	/* ------------------------------------------------------------------ it */
	it: {
		meta: {
			title: "Apexo — gestione dello studio dentistico open source",
			description: "Un gestionale gratuito, open source e offline-first per lo studio dentistico. Il tuo studio, i tuoi dati, il tuo server."
		},
		ui: {
			skip: "Vai al contenuto",
			tagline: "Gestione dello studio dentistico open source",
			navDocs: "Documentazione",
			navDemo: "Demo",
			navChangelog: "Novità",
			navGithub: "GitHub",
			menu: "Menu",
			explore: "Esplora",
			close: "Chiudi",
			language: "Lingua",
			download: "Scarica",
			downloadFor: "Scarica per",
			getItOn: "Disponibile su",
			useAs: "Usa come",
			allPlatforms: "Tutte le piattaforme",
			morePlatforms: "Altre piattaforme",
			detected: "Il tuo dispositivo",
			free: "Gratuito e open source",
			selfhost: "Crea il tuo server",
			selfhostSub: "Self-hosting in pochi minuti",
			scroll: "Scorri per esplorare",
			prev: "Funzione precedente",
			next: "Funzione successiva",
			carousel: "Funzioni di Apexo",
			downloadAria: "Scarica Apexo per {platform}",
			privacy: "Privacy",
			terms: "Termini",
			gdpr: "GDPR",
			disclaimer: "Avvertenza",
			support: "Supporto",
			source: "Codice sorgente",
			menuNote: "Gratuito per sempre. Licenza GNU GPLv3.",
			madeBy: "Fatto con cura dal Dr. Ali Saleem"
		},
		features: {
			calendar: {
				name: "Agenda",
				kicker: "La giornata",
				title: "La giornata, già in ordine.",
				body: "Appuntamenti colorati, un filtro per dentista e i richiami ancora da fare: un solo foglio, zero incertezze."
			},
			patients: {
				name: "Pazienti",
				kicker: "Cartelle",
				title: "Diecimila cartelle. Uno sguardo.",
				body: "Età, telefono, visite, saldo e tag in una riga: ordina come vuoi, condividi un QR e crea un paziente in pochi secondi."
			},
			charting: {
				name: "Odontogramma",
				kicker: "Clinico",
				title: "Una cartella che ricorda tutto.",
				body: "Dentatura permanente e decidua, dente per dente, con ogni visita tracciata su una linea del tempo."
			},
			voice: {
				name: "Dettatura",
				kicker: "A mani libere",
				title: "Dillo. È registrato.",
				body: "Dettare numeri dei denti e condizioni mentre lavori: l'odontogramma si compila da solo e i guanti restano su."
			},
			notes: {
				name: "Note",
				kicker: "Bacheca",
				title: "La lista dello studio, finalmente visibile.",
				body: "Da fare, in corso, in attesa, fatto: attività ricorrenti e avvisi scaduti si muovono con il team."
			},
			insights: {
				name: "Analisi",
				kicker: "Numeri",
				title: "Guarda respirare lo studio.",
				body: "Attività degli appuntamenti, incassi contro spese, visite perse e flusso di cassa cumulato, per dentista e periodo."
			},
			expenses: {
				name: "Spese",
				kicker: "Fornitori",
				title: "Ogni ricevuta, archiviata lo stesso giorno.",
				body: "Ordini ai fornitori con totali dovuti e pagati, elenchi di articoli e foto della fattura in un unico registro."
			},
			team: {
				name: "Team",
				kicker: "Accessi",
				title: "Ognuno vede solo la sua parte.",
				body: "Permessi per utente: nascondi gli incassi a un account, lascia a un altro solo i pazienti. Si imposta una volta e vale sempre."
			},
			server: {
				name: "Il tuo server",
				kicker: "Proprietà",
				title: "Puntalo sul tuo server.",
				body: "Scrivi l'URL ed entra. I dati dello studio restano su hardware che controlli tu: nessun abbonamento, nessun vincolo."
			}
		}
	},

	/* ------------------------------------------------------------------ tr */
	tr: {
		meta: {
			title: "Apexo — açık kaynak diş kliniği yönetimi",
			description: "Ücretsiz, açık kaynak ve çevrimdışı öncelikli diş kliniği yönetimi. Kliniğiniz, verileriniz, sunucunuz."
		},
		ui: {
			skip: "İçeriğe geç",
			tagline: "Açık kaynak diş kliniği yönetimi",
			navDocs: "Belgeler",
			navDemo: "Demo",
			navChangelog: "Sürüm notları",
			navGithub: "GitHub",
			menu: "Menü",
			explore: "Keşfet",
			close: "Kapat",
			language: "Dil",
			download: "İndir",
			downloadFor: "İndir",
			getItOn: "İndir",
			useAs: "Tarayıcıda kullan",
			allPlatforms: "Tüm platformlar",
			morePlatforms: "Diğer platformlar",
			detected: "Cihazınız",
			free: "Ücretsiz ve açık kaynak",
			selfhost: "Kendi sunucunu kur",
			selfhostSub: "Dakikalar içinde kendi sunucunuzda",
			scroll: "Keşfetmek için kaydır",
			prev: "Önceki özellik",
			next: "Sonraki özellik",
			carousel: "Apexo özellikleri",
			downloadAria: "Apexo'yu {platform} için indir",
			privacy: "Gizlilik",
			terms: "Koşullar",
			gdpr: "KVKK / GDPR",
			disclaimer: "Yasal uyarı",
			support: "Destek",
			source: "Kaynak kodu",
			menuNote: "Sonsuza kadar ücretsiz. GNU GPLv3 lisanslı.",
			madeBy: "Dr. Ali Saleem tarafından özenle yapıldı"
		},
		features: {
			calendar: {
				name: "Takvim",
				kicker: "Gün planı",
				title: "Gün, çoktan düzende.",
				body: "Renk kodlu randevular, doktor bazlı filtre ve bekleyen kontroller: tek bir gün sayfası, hiç tahmin yok."
			},
			patients: {
				name: "Hastalar",
				kicker: "Kayıtlar",
				title: "On bin dosya. Tek bakış.",
				body: "Yaş, telefon, ziyaretler, bakiye ve etiketler tek satırda: istediğin gibi sırala ve saniyeler içinde hasta ekle."
			},
			charting: {
				name: "Diş şeması",
				kicker: "Klinik",
				title: "Her şeyi hatırlayan bir şema.",
				body: "Kalıcı ve süt dişleri, diş diş, her muayene üstteki zaman çizelgesinde."
			},
			voice: {
				name: "Sesli kayıt",
				kicker: "Eller serbest",
				title: "Söyle. Kaydedildi.",
				body: "Çalışırken diş numaralarını ve durumları dikte et. Şema kendi kendine dolar, eldivenler elinde kalır."
			},
			notes: {
				name: "Notlar",
				kicker: "Ekip panosu",
				title: "Kliniğin yapılacaklar listesi, sonunda görünür.",
				body: "Yapılacak, sürüyor, bekliyor, bitti: tekrarlayan işler ve geciken uyarılar ekiple birlikte ilerler."
			},
			insights: {
				name: "Analizler",
				kicker: "Sayılar",
				title: "Kliniğin nefes alışını izle.",
				body: "Randevu hareketi, gelir-gider dengesi, kaçırılan ziyaretler ve kümülatif nakit akışı; doktor ve dönem bazında."
			},
			expenses: {
				name: "Giderler",
				kicker: "Tedarikçiler",
				title: "Her fiş, aynı gün dosyada.",
				body: "Tedarikçi siparişleri, borç ve ödenen toplamlar, kalem listeleri ve faturanın fotoğrafı tek defterde."
			},
			team: {
				name: "Ekip",
				kicker: "Erişim",
				title: "Herkes yalnızca kendi kısmını görür.",
				body: "Kullanıcı başına yetki: bir hesaptan ciroyu gizle, diğerine sadece hastaları ver. Bir kez ayarla, her yerde geçerli."
			},
			server: {
				name: "Sunucun",
				kicker: "Sahiplik",
				title: "Kendi sunucuna bağla.",
				body: "URL yaz ve giriş yap. Klinik verisi kontrol ettiğin donanımda kalır: abonelik yok, kilit yok."
			}
		}
	},

	/* ------------------------------------------------------------------ ur */
	ur: {
		meta: {
			title: "Apexo — اوپن سورس ڈینٹل کلینک مینجمنٹ",
			description: "مفت، اوپن سورس اور آف لائن پہلے ڈینٹل کلینک مینیجر۔ آپ کا کلینک، آپ کا ڈیٹا، آپ کا سرور۔"
		},
		ui: {
			skip: "مواد پر جائیں",
			tagline: "اوپن سورس ڈینٹل کلینک مینجمنٹ",
			navDocs: "دستاویزات",
			navDemo: "ڈیمو",
			navChangelog: "تبدیلیاں",
			navGithub: "GitHub",
			menu: "مینو",
			explore: "دیکھیں",
			close: "بند کریں",
			language: "زبان",
			download: "ڈاؤن لوڈ",
			downloadFor: "ڈاؤن لوڈ برائے",
			getItOn: "یہاں سے حاصل کریں",
			useAs: "بطور استعمال کریں",
			allPlatforms: "تمام پلیٹ فارم",
			morePlatforms: "دیگر پلیٹ فارم",
			detected: "آپ کا ڈیوائس",
			free: "مفت اور اوپن سورس",
			selfhost: "اپنا سرور بنائیں",
			selfhostSub: "منٹوں میں خود میزبانی",
			scroll: "دیکھنے کے لیے اسکرول کریں",
			prev: "پچھلی خصوصیت",
			next: "اگلی خصوصیت",
			carousel: "Apexo کی خصوصیات",
			downloadAria: "{platform} کے لیے Apexo ڈاؤن لوڈ کریں",
			privacy: "رازداری",
			terms: "شرائط",
			gdpr: "GDPR",
			disclaimer: "اعلانِ دستبرداری",
			support: "معاونت",
			source: "سورس کوڈ",
			menuNote: "ہمیشہ مفت۔ GNU GPLv3 لائسنس کے تحت۔",
			madeBy: "ڈاکٹر علی سلیم کی محنت سے تیار کردہ"
		},
		features: {
			calendar: {
				name: "کیلنڈر",
				kicker: "دن کا شیڈول",
				title: "دن، پہلے ہی ترتیب میں۔",
				body: "رنگ دار اپائنٹمنٹس، ہر ڈاکٹر کے لیے فلٹر اور باقی رہنے والے فالو اپس — ایک ہی دن کا شیٹ، کوئی اندازہ نہیں۔"
			},
			patients: {
				name: "مریض",
				kicker: "ریکارڈز",
				title: "دس ہزار فائلیں۔ ایک نظر۔",
				body: "عمر، فون، وزٹس، بقایا اور ٹیگز ایک ہی قطار میں — جس ترتیب سے چاہیں دیکھیں اور سیکنڈوں میں مریض شامل کریں۔"
			},
			charting: {
				name: "دانتوں کا چارٹ",
				kicker: "کلینیکل",
				title: "ایک چارٹ جو سب کچھ یاد رکھے۔",
				body: "مستقل اور دودھیا دانت، دانت بہ دانت، اور ہر معائنہ اوپر ٹائم لائن پر۔"
			},
			voice: {
				name: "آواز سے اندراج",
				kicker: "بغیر ہاتھ",
				title: "کہہ دیں۔ درج ہو گیا۔",
				body: "کام کرتے ہوئے دانتوں کے نمبر اور حالت بتائیں؛ چارٹ خود بھر جاتا ہے اور دستانے ہاتھ میں رہتے ہیں۔"
			},
			notes: {
				name: "نوٹس",
				kicker: "ٹیم بورڈ",
				title: "کلینک کی فہرستِ کام، آخرکار سامنے۔",
				body: "کرنا ہے، جاری ہے، انتظار میں، ہو گیا — بار بار آنے والے کام اور تاخیر کی یاد دہانیاں ٹیم کے ساتھ چلتی ہیں۔"
			},
			insights: {
				name: "تجزیے",
				kicker: "اعداد",
				title: "کلینک کی سانسیں دیکھیں۔",
				body: "اپائنٹمنٹس کی حرکت، آمدن بمقابلہ اخراجات، چھوٹے ہوئے وزٹس اور مجموعی کیش فلو — ڈاکٹر اور مدت کے حساب سے۔"
			},
			expenses: {
				name: "اخراجات",
				kicker: "سپلائرز",
				title: "ہر رسید، اسی دن محفوظ۔",
				body: "سپلائر کے آرڈرز، واجب اور ادا شدہ رقوم، اشیاء کی فہرست اور بل کی تصویر — ایک ہی کھاتے میں۔"
			},
			team: {
				name: "ٹیم",
				kicker: "رسائی",
				title: "ہر شخص صرف اپنا حصہ دیکھتا ہے۔",
				body: "ہر صارف کے لیے الگ اجازت: کسی اکاؤنٹ سے آمدن چھپائیں اور دوسرے کو صرف مریض دیں۔ ایک بار سیٹ، ہمیشہ لاگو۔"
			},
			server: {
				name: "آپ کا سرور",
				kicker: "ملکیت",
				title: "اسے اپنے سرور پر لگائیں۔",
				body: "URL لکھیں اور لاگ اِن ہوں۔ کلینک کا ڈیٹا ایسے ہارڈویئر پر رہتا ہے جو آپ کے کنٹرول میں ہے — نہ سبسکرپشن، نہ پابندی۔"
			}
		}
	}
};
