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
				kicker: "Schedule",
				title: "Every chair. Every minute.",
				body: "Drag appointments, spot the gaps and keep the whole clinic in rhythm."
			},
			patients: {
				name: "Patients",
				kicker: "Records",
				title: "One tap. The whole story.",
				body: "Charting, notes, x-rays and history in a single patient timeline."
			},
			charting: {
				name: "Charting",
				kicker: "Clinical",
				title: "Teeth, mapped.",
				body: "A complete odontogram with conditions, procedures and treatment plans, tooth by tooth."
			},
			billing: {
				name: "Payments",
				kicker: "Billing",
				title: "Invoices that settle themselves.",
				body: "Split payments, instalments, discounts and receipts, in whatever currency you work in."
			},
			insights: {
				name: "Insights",
				kicker: "Numbers",
				title: "See the practice breathe.",
				body: "Revenue, no-shows and chair time, measured the moment they happen."
			},
			offline: {
				name: "Offline",
				kicker: "Local first",
				title: "The internet is optional.",
				body: "Everything keeps working on the local network. No connection, no lost notes."
			},
			sync: {
				name: "Sync",
				kicker: "Devices",
				title: "Every device. Same truth.",
				body: "Phones, tablets and desktops fall into step the moment they meet."
			},
			ownership: {
				name: "Ownership",
				kicker: "Your server",
				title: "Your data. Your server.",
				body: "Self-host in minutes, with encrypted backups and nobody else's cloud."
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
				kicker: "الجدولة",
				title: "كل كرسي. كل دقيقة.",
				body: "اسحب المواعيد وأفلتها، واكتشف الفراغات، وأبقِ العيادة كلها على الإيقاع."
			},
			patients: {
				name: "المرضى",
				kicker: "السجلات",
				title: "لمسة واحدة. القصة كاملة.",
				body: "المخطط السني والملاحظات والأشعة والتاريخ في خط زمني واحد للمريض."
			},
			charting: {
				name: "المخطط السني",
				kicker: "سريري",
				title: "الأسنان، مرسومة.",
				body: "مخطط سني كامل بالحالات والإجراءات وخطط العلاج، لكل سن على حدة."
			},
			billing: {
				name: "المدفوعات",
				kicker: "الفواتير",
				title: "فواتير تُسوّى بنفسها.",
				body: "دفعات مقسّمة وأقساط وخصومات وإيصالات، بأي عملة تعمل بها."
			},
			insights: {
				name: "الإحصاءات",
				kicker: "الأرقام",
				title: "شاهد العيادة تتنفس.",
				body: "الإيرادات والغياب ووقت الكرسي، تُقاس لحظة بلحظة."
			},
			offline: {
				name: "دون اتصال",
				kicker: "محلي أولًا",
				title: "الإنترنت اختياري.",
				body: "كل شيء يعمل على الشبكة المحلية. لا اتصال، ولا فقدان لأي ملاحظة."
			},
			sync: {
				name: "المزامنة",
				kicker: "الأجهزة",
				title: "كل جهاز. الحقيقة نفسها.",
				body: "الهواتف والأجهزة اللوحية والحواسيب تبقى متزامنة لحظة التقائها."
			},
			ownership: {
				name: "الملكية",
				kicker: "خادمك",
				title: "بياناتك. خادمك.",
				body: "استضف بنفسك خلال دقائق، بنسخ احتياطية مشفّرة، وبلا سحابة أحد آخر."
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
				name: "Calendario",
				kicker: "Agenda",
				title: "Cada sillón. Cada minuto.",
				body: "Arrastra citas, encuentra los huecos y mantén toda la clínica a ritmo."
			},
			patients: {
				name: "Pacientes",
				kicker: "Historial",
				title: "Un toque. Toda la historia.",
				body: "Odontograma, notas, radiografías e historial en una sola línea de tiempo."
			},
			charting: {
				name: "Odontograma",
				kicker: "Clínica",
				title: "Dientes, mapeados.",
				body: "Un odontograma completo con hallazgos, tratamientos y planes de cuidado, diente a diente."
			},
			billing: {
				name: "Pagos",
				kicker: "Facturación",
				title: "Facturas que se liquidan solas.",
				body: "Pagos divididos, plazos, descuentos y recibos, en cualquier moneda."
			},
			insights: {
				name: "Análisis",
				kicker: "Números",
				title: "Mira respirar tu clínica.",
				body: "Ingresos, ausencias y tiempo de sillón, medidos al instante."
			},
			offline: {
				name: "Sin conexión",
				kicker: "Local primero",
				title: "Internet es opcional.",
				body: "Todo sigue funcionando en la red local. Sin conexión no se pierde nada."
			},
			sync: {
				name: "Sincronización",
				kicker: "Dispositivos",
				title: "Cada dispositivo. La misma verdad.",
				body: "Móviles, tablets y ordenadores se ponen al día en cuanto se encuentran."
			},
			ownership: {
				name: "Propiedad",
				kicker: "Tu servidor",
				title: "Tus datos. Tu servidor.",
				body: "Autoaloja en minutos, con copias cifradas y la nube de nadie más."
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
				kicker: "Πρόγραμμα",
				title: "Κάθε καρέκλα. Κάθε λεπτό.",
				body: "Σύρετε ραντεβού, γεμίστε τα κενά και κρατήστε όλο το ιατρείο σε ρυθμό."
			},
			patients: {
				name: "Ασθενείς",
				kicker: "Φάκελοι",
				title: "Ένα άγγιγμα. Όλη η ιστορία.",
				body: "Οδοντογράφημα, σημειώσεις, ακτινογραφίες και ιστορικό σε ένα χρονολόγιο."
			},
			charting: {
				name: "Οδοντογράφημα",
				kicker: "Κλινικά",
				title: "Δόντια, χαρτογραφημένα.",
				body: "Πλήρες οδοντογράφημα με ευρήματα, πράξεις και πλάνα θεραπείας, δόντι-δόντι."
			},
			billing: {
				name: "Πληρωμές",
				kicker: "Τιμολόγηση",
				title: "Τιμολόγια που τακτοποιούνται μόνα τους.",
				body: "Μερικές πληρωμές, δόσεις, εκπτώσεις και αποδείξεις, σε κάθε νόμισμα."
			},
			insights: {
				name: "Στατιστικά",
				kicker: "Αριθμοί",
				title: "Δείτε το ιατρείο να αναπνέει.",
				body: "Έσοδα, ακυρώσεις και χρόνος καρέκλας, μετρημένα τη στιγμή που συμβαίνουν."
			},
			offline: {
				name: "Εκτός σύνδεσης",
				kicker: "Τοπικά πρώτα",
				title: "Το internet είναι προαιρετικό.",
				body: "Όλα δουλεύουν στο τοπικό δίκτυο. Χωρίς σύνδεση δεν χάνεται τίποτα."
			},
			sync: {
				name: "Συγχρονισμός",
				kicker: "Συσκευές",
				title: "Κάθε συσκευή. Η ίδια αλήθεια.",
				body: "Τηλέφωνα, tablet και υπολογιστές συγχρονίζονται μόλις βρεθούν."
			},
			ownership: {
				name: "Ιδιοκτησία",
				kicker: "Ο διακομιστής σας",
				title: "Τα δεδομένα σας. Ο διακομιστής σας.",
				body: "Αυτοφιλοξενία σε λεπτά, με κρυπτογραφημένα αντίγραφα και το cloud κανενός άλλου."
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
				kicker: "خشتەبەندی",
				title: "هەر کورسییەک. هەر خولەکێک.",
				body: "چاوپێکەوتنەکان ڕابکێشە، بۆشاییەکان پڕ بکەرەوە و هەموو کلینیک لە ڕیتم بهێڵە."
			},
			patients: {
				name: "نەخۆشەکان",
				kicker: "تۆمارەکان",
				title: "یەک دەستلێدان. هەموو چیرۆکەکە.",
				body: "نەخشەی ددان، تێبینی، تیشک و مێژوو لە یەک هێڵی کاتیدا."
			},
			charting: {
				name: "نەخشەی ددان",
				kicker: "کلینیکی",
				title: "ددانەکان، نەخشێنراو.",
				body: "نەخشەیەکی تەواوی ددان بە دۆخ و کردار و پلانی چارەسەر، ددان بە ددان."
			},
			billing: {
				name: "پارەدانەکان",
				kicker: "پسوولە",
				title: "پسوولە کە خۆیان چارەسەر دەبن.",
				body: "پارەدانی دابەشکراو، قیست، داشکاندن و وەسڵ، بە هەر دراوێک."
			},
			insights: {
				name: "شیکاری",
				kicker: "ژمارەکان",
				title: "بینینی هەناسەی کلینیک.",
				body: "داهات، ئامادەنەبوون و کاتی کورسی، لە هەمان ساتەدا دەپێورێن."
			},
			offline: {
				name: "بێ هێڵ",
				kicker: "سەرەتا ناوخۆیی",
				title: "ئینتەرنێت ئارەزوومەندانەیە.",
				body: "هەموو شتێک لەسەر تۆڕی ناوخۆیی کار دەکات. بێ پەیوەندی هیچ تێبینییەک لەدەست ناچێت."
			},
			sync: {
				name: "هاوکاتکردن",
				kicker: "ئامێرەکان",
				title: "هەموو ئامێرێک. هەمان ڕاستی.",
				body: "مۆبایل و تابلێت و کۆمپیوتەر هاوکات دەبنەوە هەر کاتێک یەکتر دەبینن."
			},
			ownership: {
				name: "خاوەندارێتی",
				kicker: "ڕاژەکارەکەت",
				title: "داتاکانت. ڕاژەکارەکەت.",
				body: "لە چەند خولەکدا خۆت میوانداری بکە، بە پاڵپشتی شفرەکراو و بێ هەوری هیچ کەسێکی تر."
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
				kicker: "برنامه‌ریزی",
				title: "هر یونیت. هر دقیقه.",
				body: "نوبت‌ها را جابه‌جا کنید، فضاهای خالی را پر کنید و کل مطب را هماهنگ نگه دارید."
			},
			patients: {
				name: "بیماران",
				kicker: "پرونده‌ها",
				title: "یک لمس. تمام داستان.",
				body: "ادنتوگرام، یادداشت‌ها، رادیوگرافی و سابقه در یک خط زمانی."
			},
			charting: {
				name: "ادنتوگرام",
				kicker: "بالینی",
				title: "دندان‌ها، نقشه‌برداری‌شده.",
				body: "ادنتوگرام کامل با وضعیت‌ها، اقدامات و طرح‌های درمان، دندان به دندان."
			},
			billing: {
				name: "پرداخت‌ها",
				kicker: "صورتحساب",
				title: "صورتحساب‌هایی که خودشان تسویه می‌شوند.",
				body: "پرداخت‌های تقسیمی، اقساط، تخفیف‌ها و رسیدها، به هر ارزی."
			},
			insights: {
				name: "تحلیل",
				kicker: "اعداد",
				title: "مطب را در حال نفس کشیدن ببینید.",
				body: "درآمد، غیبت‌ها و زمان یونیت، همان لحظه اندازه‌گیری می‌شوند."
			},
			offline: {
				name: "آفلاین",
				kicker: "اول محلی",
				title: "اینترنت اختیاری است.",
				body: "همه‌چیز روی شبکه محلی کار می‌کند. بدون اتصال هیچ یادداشتی از دست نمی‌رود."
			},
			sync: {
				name: "همگام‌سازی",
				kicker: "دستگاه‌ها",
				title: "هر دستگاه. همان حقیقت.",
				body: "گوشی‌ها، تبلت‌ها و رایانه‌ها همان لحظه‌ای که به هم می‌رسند همگام می‌شوند."
			},
			ownership: {
				name: "مالکیت",
				kicker: "سرور شما",
				title: "داده‌های شما. سرور شما.",
				body: "در چند دقیقه میزبانی شخصی، با پشتیبان‌های رمزنگاری‌شده و بدون ابر هیچ‌کس دیگر."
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
				kicker: "Planning",
				title: "Chaque fauteuil. Chaque minute.",
				body: "Glissez vos rendez-vous, comblez les trous et gardez tout le cabinet au rythme."
			},
			patients: {
				name: "Patients",
				kicker: "Dossiers",
				title: "Un geste. Toute l'histoire.",
				body: "Schéma dentaire, notes, radios et historique sur une seule ligne du temps."
			},
			charting: {
				name: "Schéma dentaire",
				kicker: "Clinique",
				title: "Les dents, cartographiées.",
				body: "Un odontogramme complet avec états, actes et plans de traitement, dent par dent."
			},
			billing: {
				name: "Paiements",
				kicker: "Facturation",
				title: "Des factures qui se règlent seules.",
				body: "Paiements fractionnés, échéances, remises et reçus, dans toutes les devises."
			},
			insights: {
				name: "Analyses",
				kicker: "Chiffres",
				title: "Voyez votre cabinet respirer.",
				body: "Revenus, absences et temps de fauteuil, mesurés à l'instant."
			},
			offline: {
				name: "Hors ligne",
				kicker: "Local d'abord",
				title: "Internet est optionnel.",
				body: "Tout continue sur le réseau local. Sans connexion, rien ne se perd."
			},
			sync: {
				name: "Synchronisation",
				kicker: "Appareils",
				title: "Chaque appareil. La même vérité.",
				body: "Téléphones, tablettes et ordinateurs se synchronisent dès qu'ils se retrouvent."
			},
			ownership: {
				name: "Propriété",
				kicker: "Votre serveur",
				title: "Vos données. Votre serveur.",
				body: "Hébergez chez vous en quelques minutes, avec sauvegardes chiffrées et le cloud de personne d'autre."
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
				kicker: "Pianificazione",
				title: "Ogni poltrona. Ogni minuto.",
				body: "Trascina gli appuntamenti, riempi i vuoti e tieni tutto lo studio a ritmo."
			},
			patients: {
				name: "Pazienti",
				kicker: "Cartelle",
				title: "Un tocco. Tutta la storia.",
				body: "Odontogramma, note, radiografie e storico in un'unica linea del tempo."
			},
			charting: {
				name: "Odontogramma",
				kicker: "Clinica",
				title: "Denti, mappati.",
				body: "Un odontogramma completo con condizioni, prestazioni e piani di cura, dente per dente."
			},
			billing: {
				name: "Pagamenti",
				kicker: "Fatturazione",
				title: "Fatture che si saldano da sole.",
				body: "Pagamenti frazionati, rate, sconti e ricevute, in qualsiasi valuta."
			},
			insights: {
				name: "Analisi",
				kicker: "Numeri",
				title: "Guarda lo studio respirare.",
				body: "Ricavi, assenze e tempo poltrona, misurati sul momento."
			},
			offline: {
				name: "Offline",
				kicker: "Prima in locale",
				title: "Internet è facoltativo.",
				body: "Tutto continua in rete locale. Senza connessione non si perde nulla."
			},
			sync: {
				name: "Sincronizzazione",
				kicker: "Dispositivi",
				title: "Ogni dispositivo. La stessa verità.",
				body: "Telefoni, tablet e computer si allineano appena si incontrano."
			},
			ownership: {
				name: "Proprietà",
				kicker: "Il tuo server",
				title: "I tuoi dati. Il tuo server.",
				body: "Ospita in pochi minuti, con backup cifrati e il cloud di nessun altro."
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
				kicker: "Planlama",
				title: "Her koltuk. Her dakika.",
				body: "Randevuları sürükleyin, boşlukları doldurun ve tüm kliniği ritimde tutun."
			},
			patients: {
				name: "Hastalar",
				kicker: "Kayıtlar",
				title: "Tek dokunuş. Tüm hikâye.",
				body: "Diş şeması, notlar, röntgenler ve geçmiş tek bir zaman çizelgesinde."
			},
			charting: {
				name: "Diş şeması",
				kicker: "Klinik",
				title: "Dişler, haritalandı.",
				body: "Durumlar, işlemler ve tedavi planlarıyla eksiksiz bir odontogram, diş diş."
			},
			billing: {
				name: "Ödemeler",
				kicker: "Faturalama",
				title: "Kendi kendine kapanan faturalar.",
				body: "Parçalı ödemeler, taksitler, indirimler ve makbuzlar, her para biriminde."
			},
			insights: {
				name: "Analiz",
				kicker: "Sayılar",
				title: "Kliniğin nefes alışını görün.",
				body: "Gelir, gelmeyenler ve koltuk süresi, tam o anda ölçülür."
			},
			offline: {
				name: "Çevrimdışı",
				kicker: "Önce yerel",
				title: "İnternet isteğe bağlı.",
				body: "Her şey yerel ağda çalışmaya devam eder. Bağlantı yoksa hiçbir not kaybolmaz."
			},
			sync: {
				name: "Eşitleme",
				kicker: "Cihazlar",
				title: "Her cihaz. Aynı gerçek.",
				body: "Telefonlar, tabletler ve bilgisayarlar buluşur buluşmaz eşitlenir."
			},
			ownership: {
				name: "Sahiplik",
				kicker: "Sunucunuz",
				title: "Verileriniz. Sunucunuz.",
				body: "Dakikalar içinde kendi sunucunuzda barındırın; şifreli yedekler, başkasının bulutu yok."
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
				kicker: "شیڈولنگ",
				title: "ہر کرسی۔ ہر لمحہ۔",
				body: "اپائنٹمنٹس گھسیٹیں، خالی جگہیں بھریں اور پورے کلینک کو رفتار میں رکھیں۔"
			},
			patients: {
				name: "مریض",
				kicker: "ریکارڈ",
				title: "ایک لمس۔ پوری کہانی۔",
				body: "ڈینٹل چارٹ، نوٹس، ایکس رے اور تاریخ ایک ہی ٹائم لائن میں۔"
			},
			charting: {
				name: "ڈینٹل چارٹ",
				kicker: "کلینیکل",
				title: "دانتوں کا نقشہ۔",
				body: "مکمل اوڈونٹوگرام، حالتوں، طریقہ کار اور علاج کے منصوبوں کے ساتھ، دانت بہ دانت۔"
			},
			billing: {
				name: "ادائیگیاں",
				kicker: "بلنگ",
				title: "خود نمٹنے والے بل۔",
				body: "تقسیم شدہ ادائیگیاں، اقساط، رعایتیں اور رسیدیں، کسی بھی کرنسی میں۔"
			},
			insights: {
				name: "تجزیات",
				kicker: "اعداد و شمار",
				title: "کلینک کی سانس دیکھیں۔",
				body: "آمدنی، غیر حاضری اور کرسی کا وقت، اسی لمحے ناپا گیا۔"
			},
			offline: {
				name: "آف لائن",
				kicker: "پہلے مقامی",
				title: "انٹرنیٹ اختیاری ہے۔",
				body: "سب کچھ مقامی نیٹ ورک پر چلتا رہتا ہے۔ کنکشن نہ ہو تو کوئی نوٹ ضائع نہیں ہوتا۔"
			},
			sync: {
				name: "ہم آہنگی",
				kicker: "ڈیوائسز",
				title: "ہر ڈیوائس۔ ایک ہی حقیقت۔",
				body: "فون، ٹیبلٹ اور کمپیوٹر ملتے ہی ہم آہنگ ہو جاتے ہیں۔"
			},
			ownership: {
				name: "ملکیت",
				kicker: "آپ کا سرور",
				title: "آپ کا ڈیٹا۔ آپ کا سرور۔",
				body: "منٹوں میں خود میزبانی کریں، خفیہ شدہ بیک اپ کے ساتھ، کسی اور کا کلاؤڈ نہیں۔"
			}
		}
	}
};
