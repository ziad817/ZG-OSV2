'use strict';
const translations={
  "en": {
    "appDownload": "Download",
    "downloadOS": "Download ZG OS",
    "downloadVMware": "Download for VMware",
    "downloadAndroid": "Download ZG REMOTO for Android",
    "skip": "Skip to content",
    "language": "Language",
    "navOS": "Experience",
    "navApps": "19 apps",
    "heroKicker": "A new space for your ideas",
    "hero1": "Your space.",
    "hero2": "Your way.",
    "heroDesc": "Discover ZG OS: a Liquid Glass desktop, MIRI with voice and local AI, and 19 apps for work and creativity.",
    "explore": "Explore ZG OS",
    "watch": "Watch the film",
    "appsLabel": "apps to explore",
    "heroFoot": "DESIGNED AROUND YOUR EVERYDAY",
    "osKicker": "THE ZG OS EXPERIENCE",
    "osTitle": "Everything starts with your desktop.",
    "osDesc": "A visual workspace that brings your applications, information and settings together. Explore the actual interface, one detail at a time.",
    "desktopTitle": "Your day, at a glance.",
    "desktopDesc": "A glass-inspired desktop with a clock, weather and system-status widgets. Keep useful information alongside your work.",
    "widgetClock": "Clock and calendar on your desktop",
    "widgetWeather": "Weather at a glance, with location setup",
    "widgetSystem": "CPU, memory and disk status",
    "displayTitle": "Room for your whole setup.",
    "displayDesc": "Explore display settings for connected screens. Arrange an extended workspace and adjust the display options available for your hardware.",
    "launcherTitle": "Your next move, within reach.",
    "launcherDesc": "A glass dock with smooth icon magnification on hover. Open your tools and choose Study, Work, Focus or Do Not Disturb from a menu above the modes button.",
    "aiTitle": "MIRI. Close to your ideas.",
    "aiDesc": "Your assistant at the top center of the screen. Hover over its icon to open the conversation, or launch it from ZGPT.",
    "miraTitle": "Meet MIRI, at the top of your screen.",
    "miraDesc": "A glass interface that follows your system theme, with a scrollable conversation history. Type, speak, attach documents and continue working in one place.",
    "aiTag1": "Arabic and English",
    "aiTag2": "Voice and conversations",
    "aiTag3": "Local AI",
    "aiNote": "Choose and test your microphone in voice settings. Name detection diagnostics are available; wake response depends on microphone setup and recognition of your pronunciation.",
    "ecosystemKicker": "Three worlds",
    "ecosystemTitle": "Linux, Android and Windows apps",
    "ecosystemDesc": "ZG OS is based on Linux. Software from other platforms depends on compatible runtimes, application requirements and your hardware.",
    "linuxDesc": "Run sandboxed Flatpak apps from Flathub and the ZG OS store, with clear updates.",
    "windowsDesc": "Run compatible programs in an isolated environment with Bottles and Wine. Compatibility varies by program.",
    "androidDesc": "Waydroid includes local Android 13 images for setup without downloading them. Google services are not included by default.",
    "compatNote": "Compatibility varies by application. Windows and Android support is not a guarantee that every app or game will run.",
    "remoteDesc": "A dedicated place for remote-connection settings. A working connection requires compatible devices, networking and the remote service to be configured.",
    "collectionKicker": "THE ZG COLLECTION",
    "collectionTitle": "19 apps. Room for every idea.",
    "collectionDesc": "Write. Design. Develop. Create. Choose an app to explore its interface, or find your next tool by name.",
    "scrollHint": "Scroll to explore each application",
    "closingTitle": "Your space. Your ideas. Your world.",
    "closingDesc": "Discover ZG OS and explore the ZG collection. A desktop experience with its own visual identity.",
    "visit": "Visit the ZG website ↗",
    "footer": "All Right Reserved Copyright ©",
    "backTop": "Back to top ↑",
    "viewImage": "View full image",
    "uiCaption": "Application interface",
    "archiveCaption": "Archived interface · ZG Code",
    "close": "Close",
    "theme": "Change appearance",
    "filmTitle": "ZG OS film",
    "navDownload": "Downloads",
    "downloadKicker": "MAKE IT YOURS",
    "downloadTitle": "Choose your starting point.",
    "downloadIntro": "Two download options: ZG OS and the VMware edition. Choose the version that fits how you want to get started.",
    "systemTitle": "ZG OS edition",
    "systemBody": "Open the system download on MEGA and review the file details before installing.",
    "vmTitle": "VMware edition",
    "vmBody": "Download the VMware edition. The system login password inside the virtual machine is 1234. A reminder appears before you open the download page.",
    "externalDownload": "Opens MEGA in a new tab",
    "faqTitle": "Before you begin.",
    "faq1": "Will every Windows and Android app run?",
    "faq1Body": "Compatibility depends on the application, runtime, configuration and hardware. Check the requirements of the tools you rely on before switching.",
    "faq2": "Can MIRI work offline?",
    "faq2Body": "Yes. The updated release includes a local model for Arabic and English. Select it or enable automatic fallback. Online services require an internet connection and provider setup.",
    "faq3": "Where are the downloads?",
    "faq3Body": "Download ZG OS opens the system link. The VMware button first shows the password 1234, then lets you continue to the edition on MEGA.",
    "releaseMetaNote": "Installer v2 is available locally, but a complete installation test is still in progress. The current MEGA link has not been matched to this build.",
    "checksumNote": "This checksum belongs to the November 29 Installer v2 ISO only. Do not use it for another file or the VMware package.",
    "searchLabel": "Find your next tool",
    "searchPlaceholder": "Search by name, e.g. ZG Film",
    "noResults": "No matching apps. Try another name.",
    "searchCount": "matching apps",
    "allApps": "All apps",
    "videoFallback": "Your browser does not support video playback.",
    "person": "System personality",
    "appearance": "Light and dark themes",
    "appearanceDesc": "Wallpaper, windows, icons and the lock screen change together in one click.",
    "light": "Light",
    "darkmode": "Dark",
    "arabTitle": "Arabic from the root",
    "arabDesc": "Use Arabic throughout the launcher, search, app names, dates and weather, with a right-to-left interface. Switch to English in one click.",
    "rtlDesign": "An interface designed from right to left",
    "arabFonts": "Clear Arabic text in IBM Plex Sans Arabic and Noto Sans Arabic",
    "layouts": "Switch Arabic, German and English keyboard layouts with Alt+Shift",
    "instant": "Instant Arabic search across apps, files and commands",
    "chatT": "Conversations you can return to",
    "chatB": "Keep conversations after restarting, rename them and search messages. Scroll through your history and attach PDF or Word documents to work with.",
    "voiceT": "Speak and hear the reply",
    "voiceB": "Voice input and spoken replies in Arabic and English, with a microphone test and wake diagnostics. Stop speech instantly and adjust its speed and volume.",
    "systemT": "Your files and tools, within reach",
    "systemB": "Browse files and open applications from MIRI. Follow supported actions and their results inside the conversation.",
    "homeT": "Local AI, even offline",
    "homeB": "An included local Qwen model supports Arabic and English. Choose local or online AI, or enable automatic local fallback when disconnected. An indicator shows the active mode.",
    "researchT": "Time set aside for study",
    "researchB": "Study and break timers, quick notes and PDF summaries. Study mode brings Notes, ZG PDF, ZG Slide, ZG Word and the browser into the dock.",
    "approvalT": "Review before applying",
    "approvalB": "Preview proposed document changes before saving, with an original backup and undo to reverse an edit.",
    "sourceThemes": "Original theme previews from",
    "themeNamegraphite": "Graphite",
    "themeNametide": "Tide",
    "themeNamemidnight": "Midnight",
    "themeNamenova": "Nova",
    "themeNameaurora": "Aurora",
    "themeNameamethyst": "Amethyst",
    "themeNamearena": "Arena",
    "themeNameforge": "Forge",
    "themeNamescholar": "Scholar",
    "themeNamedaylight": "Daylight",
    "themeNamenovalight": "Nova Light",
    "themeNameforgelight": "Forge Light",
    "releaseKicker": "NEW IN ZG OS",
    "releaseTitle": "Calmer details. A more personal desktop.",
    "releaseIntro": "Interface, MIRI and mode updates in the November 28, 2026 release.",
    "glassTitle": "Liquid Glass, throughout the system",
    "glassBody": "Glass icons for apps, modes and widgets follow your system theme. Choose full or lighter effects and higher text clarity.",
    "dockTitle": "A dock that moves with you",
    "dockBody": "App icons gently grow on hover and return to size when the pointer leaves. The modes menu opens above its button, keeping choices close.",
    "modesTitle": "A mode for your moment",
    "modesBody": "Study, Work, Focus and Do Not Disturb. Bring study tools together, reduce notifications, or keep the dock focused on currently used applications.",
    "vmNoticeTitle": "Before downloading for VMware",
    "vmNoticeBody": "The ZG OS login password inside the virtual machine is:",
    "vmContinue": "Continue to download",
    "vmCancel": "Go back",
    "vmNoticeHint": "Keep this password for signing in after starting the virtual machine."
  },
  "ar": {
    "appDownload": "تحميل",
    "downloadOS": "تحميل ZG OS",
    "downloadVMware": "تحميل على VMware",
    "downloadAndroid": "تحميل ZG REMOTO لأندرويد",
    "skip": "انتقل إلى المحتوى",
    "language": "اللغة",
    "navOS": "اكتشف النظام",
    "navApps": "التطبيقات",
    "heroKicker": "من ZG TECHNOLOGY إلى عالمك",
    "hero1": "مساحتك.",
    "hero2": "بأسلوبك.",
    "heroDesc": "اكتشف ZG OS بواجهة Liquid Glass، ومساعد MIRI بالصوت والذكاء المحلي، و19 تطبيقًا للعمل والإبداع.",
    "explore": "اكتشف التجربة",
    "watch": "شاهد الفيديو",
    "appsLabel": "تطبيقًا للإبداع",
    "heroFoot": "مصمّم ليواكب يومك",
    "osKicker": "تجربة ZG OS",
    "osTitle": "كل شيء يبدأ من سطح مكتبك.",
    "osDesc": "مساحة تجمع تطبيقاتك ومعلوماتك وإعداداتك. استكشف الواجهة الحقيقية، تفصيلًا بعد تفصيل.",
    "desktopTitle": "يومك، في لمحة.",
    "desktopDesc": "سطح مكتب بتأثيرات زجاجية ووحدات للساعة والطقس وحالة النظام. المعلومات التي تحتاجها بجوار عملك.",
    "widgetClock": "الساعة والتقويم على سطح المكتب",
    "widgetWeather": "الطقس مع إعداد الموقع",
    "widgetSystem": "حالة المعالج والذاكرة والتخزين",
    "displayTitle": "مساحة لكل شاشاتك.",
    "displayDesc": "رتّب الشاشات المتصلة واضبط مساحة عمل ممتدة، وفق الخيارات المتاحة لجهازك.",
    "launcherTitle": "خطوتك التالية في متناولك.",
    "launcherDesc": "شريط سفلي بأيقونات زجاجية تتكبّر بسلاسة عند مرور الماوس. افتح أدواتك واختر وضع الدراسة أو العمل أو التركيز أو عدم الإزعاج من قائمة تظهر فوق زر الأوضاع.",
    "aiTitle": "MIRI. قريبة من أفكارك.",
    "aiDesc": "مساعدك في أعلى منتصف الشاشة: مرّر الماوس على أيقونتها لفتح مساحة المحادثة، أو افتحها من ZGPT.",
    "miraTitle": "MIRI، في مكانها أعلى الشاشة.",
    "miraDesc": "واجهة زجاجية تتبع ألوان النظام، وسجل محادثات قابل للتمرير. اكتب أو تحدّث، وأرفق ملفاتك وتابع عملك من نفس المساحة.",
    "aiTag1": "عربي وإنجليزي",
    "aiTag2": "صوت ومحادثات",
    "aiTag3": "ذكاء محلي",
    "aiNote": "اختر الميكروفون واختبره من إعدادات الصوت. تتوفر أدوات لتشخيص النداء بالاسم؛ الاستجابة تعتمد على إعداد الميكروفون والتعرّف على نطقك.",
    "ecosystemKicker": "ثلاثة عوالم",
    "ecosystemTitle": "تطبيقات لينكس وأندرويد وويندوز",
    "ecosystemDesc": "يعتمد ZG OS على Linux. تشغيل برامج المنصات الأخرى يعتمد على بيئات تشغيل متوافقة ومتطلبات التطبيق وجهازك.",
    "linuxDesc": "شغّل تطبيقات Flatpak في بيئة معزولة من Flathub ومتجر ZG OS، وتابع تحديثاتها بسهولة.",
    "windowsDesc": "شغّل البرامج المتوافقة في بيئة معزولة عبر Bottles وWine. يختلف التوافق من برنامج لآخر.",
    "androidDesc": "Waydroid مرفق بصور Android 13 المحلية لتجهيز النظام دون تنزيلها من الإنترنت. النسخة بدون خدمات Google افتراضيًا.",
    "compatNote": "يختلف التوافق حسب التطبيق. دعم Windows وAndroid لا يعني تشغيل كل البرامج والألعاب.",
    "remoteDesc": "واجهة مخصصة لإعدادات الاتصال عن بُعد. يتطلب الاتصال أجهزة متوافقة وشبكة وإعداد خدمة الاتصال.",
    "collectionKicker": "مجموعة ZG",
    "collectionTitle": "19 تطبيقًا. مساحة لكل فكرة.",
    "collectionDesc": "اكتب، صمّم، طوّر وابتكر. اختر تطبيقًا لاستكشاف واجهته، أو ابحث عن أداتك التالية بالاسم.",
    "scrollHint": "اختر تطبيقًا أو تابع لاستكشاف المجموعة",
    "closingTitle": "مساحتك. أفكارك. عالمك.",
    "closingDesc": "ابدأ رحلتك مع ZG OS واكتشف مجموعة ZG. تجربة سطح مكتب بهوية خاصة بها.",
    "visit": "زيارة موقع ZG ↗",
    "footer": "All Right Reserved Copyright ©",
    "backTop": "العودة للأعلى ↑",
    "viewImage": "عرض الصورة كاملة",
    "uiCaption": "واجهة التطبيق",
    "archiveCaption": "واجهة من الأرشيف · ZG Code",
    "close": "إغلاق",
    "theme": "تغيير المظهر",
    "filmTitle": "فيديو ZG OS",
    "navDownload": "التحميل",
    "downloadKicker": "ابدأ تجربتك",
    "downloadTitle": "اختر طريقة البداية.",
    "downloadIntro": "رابطان واضحان: نسخة النظام ونسخة VMware. اختر النسخة المناسبة لطريقة استخدامك.",
    "systemTitle": "نسخة ZG OS",
    "systemBody": "انتقل إلى صفحة تنزيل النظام على MEGA، وراجع تفاصيل الملف قبل التثبيت.",
    "vmTitle": "نسخة VMware",
    "vmBody": "نزّل النسخة المخصصة لـVMware. كلمة مرور النظام داخل المحاكي هي 1234. تظهر لك رسالة تذكير قبل فتح صفحة التحميل.",
    "externalDownload": "يفتح رابط MEGA في علامة تبويب جديدة",
    "faqTitle": "قبل أن تبدأ.",
    "faq1": "هل تعمل كل برامج Windows وAndroid؟",
    "faq1Body": "يعتمد ذلك على التطبيق وبيئة التشغيل المتوافقة والإعدادات ومواصفات جهازك. راجع متطلبات البرامج التي تعتمد عليها قبل الانتقال.",
    "faq2": "هل تعمل MIRI بدون إنترنت؟",
    "faq2Body": "نعم، الإصدار المحدّث يتضمن نموذجًا محليًا للعربية والإنجليزية. يمكنك اختياره أو تفعيل التحويل التلقائي إليه. الخدمات المتصلة تحتاج الإنترنت وإعداد مزوّد الخدمة.",
    "faq3": "أين أجد ملفات التحميل؟",
    "faq3Body": "زر تحميل ZG OS يفتح رابط النظام. زر VMware يعرض كلمة المرور 1234 أولًا، ثم يمكنك المتابعة إلى رابط النسخة على MEGA.",
    "releaseMetaNote": "نسخة Installer v2 جاهزة محليًا، لكن اختبار التثبيت الكامل ما زال جاريًا. لم تتم مطابقة رابط MEGA الحالي مع هذه النسخة.",
    "checksumNote": "هذه البصمة تخص ISO Installer v2 بتاريخ 29 نوفمبر فقط. لا تستخدمها مع ملف آخر أو حزمة VMware.",
    "searchLabel": "ابحث عن تطبيق",
    "searchPlaceholder": "ابحث بالاسم، مثل ZG Film",
    "noResults": "لا يوجد تطبيق بهذا الاسم. جرّب اسمًا آخر.",
    "searchCount": "تطبيقات مطابقة",
    "allApps": "كل التطبيقات",
    "videoFallback": "متصفحك لا يدعم تشغيل الفيديو.",
    "person": "شخصية النظام",
    "appearance": "سمات فاتحة وداكنة",
    "appearanceDesc": "بنقرة واحدة تتغيّر الخلفية والنوافذ والأيقونات وشاشة القفل معًا.",
    "light": "فاتح",
    "darkmode": "داكن",
    "arabTitle": "العربية من الأساس",
    "arabDesc": "استخدم العربية في مشغّل التطبيقات والبحث وأسماء البرامج والتواريخ والطقس، ضمن واجهة تبدأ من اليمين. وانتقل إلى الإنجليزية بنقرة واحدة.",
    "rtlDesign": "واجهة مصمّمة من اليمين إلى اليسار",
    "arabFonts": "نص عربي واضح بخطّي IBM Plex Sans Arabic وNoto Sans Arabic",
    "layouts": "بدّل بين لوحات المفاتيح العربية والألمانية والإنجليزية عبر Alt+Shift",
    "instant": "بحث فوري بالعربية في التطبيقات والملفات والأوامر",
    "chatT": "محادثات ترجع لها",
    "chatB": "احفظ محادثاتك بعد إعادة التشغيل، وأعد تسميتها وابحث داخل الرسائل. مرّر سجل المحادثة وأرفق مستندات PDF وWord للعمل عليها.",
    "voiceT": "تكلّم، واسمع الرد",
    "voiceB": "إدخال صوتي وردود مسموعة بالعربية والإنجليزية، مع اختبار للميكروفون وتشخيص النداء. أوقف الكلام فورًا واضبط سرعة الصوت ومستواه من الإعدادات.",
    "systemT": "ملفاتك وأدواتك، أقرب",
    "systemB": "استعرض الملفات وافتح التطبيقات من MIRI، وتابع الإجراءات المدعومة ونتائجها داخل المحادثة.",
    "homeT": "ذكاء محلي، حتى بدون إنترنت",
    "homeB": "نموذج Qwen محلي مرفق يدعم العربية والإنجليزية. اختر المحلي أو المتصل، أو فعّل التحويل التلقائي للمحلي عند انقطاع الإنترنت. يوضح المؤشر الوضع المستخدم.",
    "researchT": "وقت مخصص للدراسة",
    "researchB": "مؤقّت مذاكرة وراحة، وملاحظات سريعة، وتلخيص PDF. يجمع وضع الدراسة الملاحظات وZG PDF وZG Slide وZG Word والمتصفح في الشريط السفلي.",
    "approvalT": "راجع التعديل قبل تطبيقه",
    "approvalB": "اعرض التغييرات المقترحة على المستند قبل حفظها، مع نسخة أصلية وزر تراجع للعودة عن التعديل.",
    "sourceThemes": "معاينات السمات الأصلية من",
    "themeNamegraphite": "Graphite",
    "themeNametide": "Tide",
    "themeNamemidnight": "Midnight",
    "themeNamenova": "Nova",
    "themeNameaurora": "Aurora",
    "themeNameamethyst": "Amethyst",
    "themeNamearena": "Arena",
    "themeNameforge": "Forge",
    "themeNamescholar": "Scholar",
    "themeNamedaylight": "Daylight",
    "themeNamenovalight": "Nova Light",
    "themeNameforgelight": "Forge Light",
    "releaseKicker": "الجديد في ZG OS",
    "releaseTitle": "تفاصيل أهدأ. تجربة أقرب لك.",
    "releaseIntro": "تحديثات الواجهة وMIRI والأوضاع في إصدار 28 نوفمبر 2026.",
    "glassTitle": "Liquid Glass في تفاصيل النظام",
    "glassBody": "أيقونات زجاجية للتطبيقات والأوضاع والـWidgets، بألوان تتبع سمة النظام. اختر تأثيرات كاملة أو خفيفة ووضوحًا أعلى للنصوص.",
    "dockTitle": "شريط يتحرك معك",
    "dockBody": "تكبير بسيط وناعم لأيقونة التطبيق عند مرور الماوس، ثم عودة لحجمها عند ابتعاده. قائمة الأوضاع تفتح فوق زرها لتظل في متناولك.",
    "modesTitle": "وضع يناسب وقتك",
    "modesBody": "دراسة، عمل، تركيز، وعدم إزعاج. اجمع أدوات المذاكرة، قلّل التنبيهات، أو اجعل الشريط يركّز على التطبيقات المستخدمة حاليًا.",
    "vmNoticeTitle": "قبل تحميل نسخة VMware",
    "vmNoticeBody": "كلمة مرور تسجيل الدخول إلى نظام ZG OS داخل المحاكي هي:",
    "vmContinue": "متابعة التحميل",
    "vmCancel": "رجوع",
    "vmNoticeHint": "احتفظ بها لتسجيل الدخول بعد تشغيل النسخة على المحاكي."
  },
  "zh": {
    "appDownload": "下载",
    "downloadOS": "下载 ZG OS",
    "downloadVMware": "下载 VMware 版本",
    "downloadAndroid": "下载 Android 版 ZG REMOTO",
    "skip": "跳转到内容",
    "language": "语言",
    "navOS": "系统体验",
    "navApps": "应用合集",
    "heroKicker": "ZG TECHNOLOGY 为你打造",
    "hero1": "你的空间。",
    "hero2": "你的方式。",
    "heroDesc": "探索 ZG OS：Liquid Glass 桌面、支持语音与本地 AI 的 MIRI，以及 19 款工作和创意应用。",
    "explore": "探索体验",
    "watch": "观看视频",
    "appsLabel": "款创意应用",
    "heroFoot": "围绕你的日常而设计",
    "osKicker": "ZG OS 体验",
    "osTitle": "一切，从桌面开始。",
    "osDesc": "应用、信息与设置汇聚一处。通过真实界面，逐一探索每个细节。",
    "desktopTitle": "你的日常，一目了然。",
    "desktopDesc": "玻璃质感桌面，配有时钟、天气和系统状态小组件。让常用信息伴随你的工作。",
    "widgetClock": "桌面时钟与日历",
    "widgetWeather": "天气信息与位置设置",
    "widgetSystem": "处理器、内存和存储状态",
    "displayTitle": "为每块屏幕留出空间。",
    "displayDesc": "排列连接的显示器，打造扩展工作空间，并调整硬件支持的显示选项。",
    "launcherTitle": "下一步，触手可及。",
    "launcherDesc": "玻璃质感程序坞，图标在悬停时平滑放大。从模式按钮上方的菜单选择学习、工作、专注或勿扰模式。",
    "aiTitle": "MIRI，贴近你的想法。",
    "aiDesc": "助手位于屏幕顶部中央。将鼠标移到图标上即可展开对话，也可从 ZGPT 打开。",
    "miraTitle": "认识屏幕顶部的 MIRI。",
    "miraDesc": "随系统主题变化的玻璃界面与可滚动的对话记录。在同一空间输入、说话、添加文档并继续工作。",
    "aiTag1": "阿拉伯语和英语",
    "aiTag2": "语音和对话",
    "aiTag3": "本地 AI",
    "aiNote": "在语音设置中选择并测试麦克风。提供名称识别诊断；唤醒效果取决于麦克风设置和发音识别。",
    "ecosystemKicker": "三种应用生态",
    "ecosystemTitle": "Linux、Android 与 Windows 应用",
    "ecosystemDesc": "ZG OS 基于 Linux。其他平台的软件取决于兼容运行环境、应用要求和硬件。",
    "linuxDesc": "从 Flathub 和 ZG OS 商店运行沙盒化的 Flatpak 应用，清楚掌握更新情况。",
    "windowsDesc": "通过 Bottles 和 Wine 在隔离环境中运行兼容软件。兼容性因程序而异。",
    "androidDesc": "Waydroid 内置 Android 13 本地镜像，初始化无需下载镜像。默认不含 Google 服务。",
    "compatNote": "兼容性因应用而异。支持 Windows 和 Android 不代表所有软件或游戏均可运行。",
    "remoteDesc": "专门的远程连接设置界面。连接需要兼容设备、网络以及远程服务配置。",
    "collectionKicker": "ZG 应用合集",
    "collectionTitle": "19 款应用，为每个想法留出空间。",
    "collectionDesc": "写作、设计、开发、创作。选择应用探索界面，或按名称寻找下一款工具。",
    "scrollHint": "选择应用，或继续探索整个合集",
    "closingTitle": "你的空间。你的创意。你的世界。",
    "closingDesc": "开启 ZG OS 之旅，探索 ZG 应用合集与独具风格的桌面体验。",
    "visit": "访问 ZG 网站 ↗",
    "footer": "All Right Reserved Copyright ©",
    "backTop": "返回顶部 ↑",
    "viewImage": "查看完整图片",
    "uiCaption": "应用界面",
    "archiveCaption": "存档界面 · ZG Code",
    "close": "关闭",
    "theme": "切换外观",
    "filmTitle": "ZG OS 视频",
    "navDownload": "下载",
    "downloadKicker": "开始体验",
    "downloadTitle": "选择你的开始方式。",
    "downloadIntro": "两个下载选项：系统版本与 VMware 版本。选择适合你使用方式的版本。",
    "systemTitle": "ZG OS 系统版本",
    "systemBody": "前往 MEGA 系统下载页面，在安装前查看文件详情。",
    "vmTitle": "VMware 版本",
    "vmBody": "下载 VMware 版本。虚拟机内的系统登录密码为 1234。打开下载页面前会显示提醒。",
    "externalDownload": "MEGA 链接将在新标签页打开",
    "faqTitle": "开始之前。",
    "faq1": "所有 Windows 和 Android 应用都能运行吗？",
    "faq1Body": "这取决于应用、兼容运行环境、配置及硬件。迁移前请检查常用软件的要求。",
    "faq2": "MIRI 可以离线使用吗？",
    "faq2Body": "可以。更新版本内置支持阿拉伯语和英语的本地模型，可手动选择或启用自动切换。在线服务需要网络及服务商配置。",
    "faq3": "在哪里下载文件？",
    "faq3Body": "ZG OS 下载按钮打开系统链接。VMware 按钮先显示密码 1234，随后可继续前往 MEGA 下载。",
    "releaseMetaNote": "Installer v2 已在本地准备好，完整安装测试仍在进行。当前 MEGA 链接尚未与此版本核对。",
    "checksumNote": "此校验值仅对应 11 月 29 日的 Installer v2 ISO，请勿用于其他文件或 VMware 软件包。",
    "searchLabel": "搜索应用",
    "searchPlaceholder": "按名称搜索，例如 ZG Film",
    "noResults": "未找到匹配应用，请尝试其他名称。",
    "searchCount": "个匹配应用",
    "allApps": "全部应用",
    "videoFallback": "你的浏览器不支持视频播放。",
    "person": "系统风格",
    "appearance": "浅色与深色主题",
    "appearanceDesc": "一键同步更换壁纸、窗口、图标和锁屏外观。",
    "light": "浅色",
    "darkmode": "深色",
    "arabTitle": "原生阿拉伯语体验",
    "arabDesc": "启动器、搜索、应用名称、日期和天气均支持阿拉伯语，界面从右向左排列。只需单击即可切换到英语。",
    "rtlDesign": "专为从右向左阅读设计的界面",
    "arabFonts": "采用 IBM Plex Sans Arabic 和 Noto Sans Arabic 字体",
    "layouts": "按 Alt+Shift 切换阿拉伯语、德语和英语键盘布局",
    "instant": "即时用阿拉伯语搜索应用、文件和命令",
    "chatT": "随时返回你的对话",
    "chatB": "重启后保留对话，可重命名并搜索消息。滚动浏览记录，添加 PDF 或 Word 文档进行处理。",
    "voiceT": "说出问题，听取回答",
    "voiceB": "支持阿拉伯语和英语语音输入及朗读，提供麦克风测试与唤醒诊断。随时停止朗读，并调整语速和音量。",
    "systemT": "文件与工具，触手可及",
    "systemB": "从 MIRI 浏览文件并打开应用，在对话中查看支持的操作及其结果。",
    "homeT": "离线也能使用本地 AI",
    "homeB": "内置 Qwen 本地模型支持阿拉伯语和英语。选择本地或在线 AI，或启用断网时自动切换到本地。指示器显示当前模式。",
    "researchT": "为学习留出时间",
    "researchB": "学习与休息计时、快速笔记和 PDF 摘要。学习模式将笔记、ZG PDF、ZG Slide、ZG Word 和浏览器加入程序坞。",
    "approvalT": "应用前先预览",
    "approvalB": "保存前预览文档修改，保留原始备份，并可撤销编辑。",
    "sourceThemes": "原始主题预览来自",
    "themeNamegraphite": "Graphite",
    "themeNametide": "Tide",
    "themeNamemidnight": "Midnight",
    "themeNamenova": "Nova",
    "themeNameaurora": "Aurora",
    "themeNameamethyst": "Amethyst",
    "themeNamearena": "Arena",
    "themeNameforge": "Forge",
    "themeNamescholar": "Scholar",
    "themeNamedaylight": "Daylight",
    "themeNamenovalight": "Nova Light",
    "themeNameforgelight": "Forge Light",
    "releaseKicker": "ZG OS 新功能",
    "releaseTitle": "更舒适的细节，更贴心的桌面。",
    "releaseIntro": "2026 年 11 月 28 日版本的界面、MIRI 与模式更新。",
    "glassTitle": "遍布系统的 Liquid Glass",
    "glassBody": "应用、模式和小组件的玻璃图标随系统主题变化。可选择完整或轻量效果，并提高文字清晰度。",
    "dockTitle": "随你而动的程序坞",
    "dockBody": "鼠标悬停时应用图标平滑放大，移开后恢复。模式菜单在按钮上方展开，方便选择。",
    "modesTitle": "适合此刻的模式",
    "modesBody": "学习、工作、专注和勿扰模式。集中学习工具、减少通知，或仅在程序坞显示当前使用的应用。",
    "vmNoticeTitle": "下载 VMware 版本前",
    "vmNoticeBody": "虚拟机内 ZG OS 的登录密码是：",
    "vmContinue": "继续下载",
    "vmCancel": "返回",
    "vmNoticeHint": "请记住此密码，以便启动虚拟机后登录。"
  }
};

for (const lang of Object.keys(translations)) Object.assign(translations[lang], window.ZG_UPGRADE_COPY?.[lang] || {}, window.ZG_SUPPORT_COPY?.[lang] || {}, window.ZG_FILM_COPY?.[lang] || {});
let language=/^ar/i.test(navigator.language)?'ar':/^zh/i.test(navigator.language)?'zh':'en';
try{const saved=localStorage.getItem('zg-language');if(translations[saved])language=saved;const theme=localStorage.getItem('zg-theme');if(theme==='dark')document.body.dataset.theme=theme;}catch{}
const {apps}=window.ZG_DATA;
const grid=document.querySelector('#app-grid'),stories=document.querySelector('#app-stories');
function setLanguage(lang){
 language=translations[lang]?lang:'en';const t=translations[language];document.documentElement.lang=language==='zh'?'zh-Hans':language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
 document.querySelector('#language').value=language;
 document.querySelectorAll('[data-t]').forEach(el=>{if(t[el.dataset.t])el.textContent=t[el.dataset.t]});
 document.querySelectorAll('[data-app-title]').forEach(el=>el.textContent=apps[+el.dataset.appTitle][language][0]);
 document.querySelectorAll('[data-app-body]').forEach(el=>el.textContent=apps[+el.dataset.appBody][language][1]);
 document.querySelectorAll('.dialog-close').forEach(el=>el.setAttribute('aria-label',t.close));document.querySelector('#theme').setAttribute('aria-label',t.theme);document.querySelector('#film-video').setAttribute('aria-label',t.filmTitle);
 document.querySelectorAll('.image-button').forEach(el=>el.setAttribute('aria-label',t.viewImage+' — '+(el.dataset.app!==undefined?apps[+el.dataset.app].name:t[el.dataset.captionKey]||'ZG OS')));
 document.querySelectorAll('img.zoomable-image[role="button"]').forEach(image => image.setAttribute('aria-label',t.viewImage+' — '+imageName(image,null)));
 document.title='ZG OS — '+t.hero1+' '+t.hero2;document.querySelector('meta[name="description"]').content=t.heroDesc;
 try{localStorage.setItem('zg-language',language)}catch{}
}
document.querySelector('#language').addEventListener('change',e=>setLanguage(e.target.value));
document.querySelector('#theme').addEventListener('click',()=>{const theme=document.body.dataset.theme==='dark'?'light':'dark';document.body.dataset.theme=theme;try{localStorage.setItem('zg-theme',theme)}catch{}});
const imageDialog=document.querySelector('#image-dialog');
function imageName(image, trigger) {
 const app = trigger?.dataset.app;
 return app !== undefined && apps[+app] ? apps[+app].name
  : translations[language][trigger && trigger.dataset.captionKey]
    || image.alt || image.closest('.app-link')?.querySelector('span')?.textContent
    || image.closest('.app-story')?.querySelector('h2')?.textContent || 'ZG OS';
}
function openImage(image, trigger) {
 const name = imageName(image, trigger);
 const large = document.querySelector('#large-image');
 large.src = trigger?.dataset.image || image.currentSrc || image.src;
 large.alt = name;
 document.querySelector('#image-caption').textContent = name;
 imageDialog.showModal();
 document.body.classList.add('image-preview-open');
}
document.querySelectorAll('img').forEach(image => {
 if (image.closest('dialog, [data-no-preview]')) return;
 image.classList.add('zoomable-image');
 if (!image.closest('[data-image]')) {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
 }
});
document.addEventListener('click', e => {
 const trigger = e.target.closest('[data-image]');
 const image = e.target.closest('img') || trigger?.querySelector('img');
 if (image && !image.closest('dialog, [data-no-preview]')) {
  e.preventDefault();
  openImage(image, trigger);
  return;
 }

 if(e.target.closest('[data-close]'))e.target.closest('dialog').close();
});
document.addEventListener('keydown', e => {
 if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('img.zoomable-image[role="button"]')) {
  e.preventDefault();
  openImage(e.target, e.target.closest('[data-image]'));
 }
});
imageDialog.addEventListener('close', () => document.body.classList.remove('image-preview-open'));
for(const dialog of [imageDialog]){dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window){
 document.body.classList.add('motion-ready');const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));
}
let scheduled=false;
function updateScroll(){
 const sections=[...document.querySelectorAll('.app-story')];let active=-1;const mid=innerHeight*.5;
 for(const section of sections){if(section.hidden)continue;const r=section.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid){active=+section.dataset.index;}if(!reduced.matches&&r.bottom>0&&r.top<innerHeight){const progress=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.65)));section.style.setProperty('--story-progress',progress.toFixed(4));}}
 const progress=document.querySelector('.story-progress');progress.classList.toggle('visible',active>=0);
 if(active>=0){document.querySelector('#progress-name').textContent=apps[active].name;document.querySelector('#progress-count').textContent=String(active+1).padStart(2,'0')+' / 19';document.querySelector('#progress-fill').style.width=((active+1)/19*100)+'%';}
 scheduled=false;
}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);
setLanguage(language);updateScroll();
if ('IntersectionObserver' in window) {
  const cards = document.querySelectorAll('.assistant-features article');
  const entrances = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const card = entry.target;
      entrances.unobserve(card);
      card.style.setProperty('--entrance-delay', (order++ * 70) + 'ms');
      card.classList.add('card-in-view');
    }
  }, {threshold: 0.12});
  cards.forEach(card => entrances.observe(card));
}

document.addEventListener('contextmenu', event => {
  if (event.button === 2) event.preventDefault();
}, {capture: true});

const vmwareDialog = document.querySelector('#vmware-dialog');
document.querySelectorAll('.vmware-download').forEach(link => {
 link.setAttribute('aria-haspopup', 'dialog');
 link.setAttribute('aria-controls', 'vmware-dialog');
 link.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#vmware-continue').href = link.href;
  if (!vmwareDialog.open) vmwareDialog.showModal();
 });
});
document.querySelector('#vmware-continue').addEventListener('click', () => vmwareDialog.close());
vmwareDialog.addEventListener('click', event => {
 if (event.target !== vmwareDialog) return;
 const rect = vmwareDialog.getBoundingClientRect();
 if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) vmwareDialog.close();
});
