import type { L } from "../content";

export type Kind = "blog" | "news";
export type Post = { slug: string; kind: Kind; date: string; title: L; excerpt: L; body: L[] };

const L = (id: string, en: string, ar: string): L => ({ id, en, ar });

// Tambah tulisan baru di paling atas. Slug harus unik.
export const POSTS: Post[] = [
  {
    slug: "menara-70-agent",
    kind: "news",
    date: "2026-12-21",
    title: L("Virtual office kini menara 6 lantai dengan 70 AI agent", "The virtual office is now a 6-storey tower with 70 AI agents", "المكتب الافتراضي أصبح برجًا من 6 طوابق يضم 70 وكيلًا ذكيًا"),
    excerpt: L("Lima divisi, satu aula shalat, dan pencahayaan baru di halaman Office.", "Five departments, one prayer hall, and new lighting on the Office page.", "خمسة أقسام وقاعة صلاة وإضاءة جديدة في صفحة المكتب."),
    body: [
      L("Halaman Office sekarang menampilkan menara enam lantai. Lantai dasar berisi lobi dan aula shalat. Lima lantai di atasnya diisi Operations & Support, Product & Design, Engineering, Marketing & Growth, serta Executive & Research.", "The Office page now shows a six-storey tower. The ground floor holds the lobby and prayer hall. The five floors above belong to Operations & Support, Product & Design, Engineering, Marketing & Growth, and Executive & Research.", "تعرض صفحة المكتب الآن برجًا من ستة طوابق. في الطابق الأرضي الردهة وقاعة الصلاة، وفي الطوابق الخمسة أعلاه أقسام العمليات والمنتج والهندسة والتسويق والبحث."),
      L("Setiap lantai bisa difokuskan lewat tombol di panel. Saat waktu shalat tiba, semua agent turun lewat lift dan berbaris menghadap kiblat.", "Each floor can be focused from the panel. At prayer time every agent takes the lift down and lines up facing the qibla.", "يمكن التركيز على أي طابق من اللوحة. وعند وقت الصلاة ينزل جميع الوكلاء بالمصعد ويصطفون نحو القبلة."),
    ],
  },
  {
    slug: "hemat-token-ai-agent",
    kind: "blog",
    date: "2026-12-21",
    title: L("Hemat token: AI agent tidak perlu berpikir setiap detik", "Saving tokens: AI agents don't need to think every second", "توفير الرموز: لا يحتاج الوكيل الذكي إلى التفكير كل ثانية"),
    excerpt: L("Pola sederhana di balik virtual office: panggil AI hanya saat ada keputusan.", "The simple pattern behind the virtual office: call the AI only when there is a decision.", "النمط البسيط وراء المكتب الافتراضي: استدعِ الذكاء الاصطناعي عند وجود قرار فقط."),
    body: [
      L("Kalau 70 agent memanggil model bahasa terus-menerus, biaya dan latensinya cepat membengkak. Sebagian besar waktu, agent hanya berjalan, mengetik, atau duduk rapat. Itu animasi, bukan keputusan.", "If 70 agents called a language model constantly, cost and latency would balloon. Most of the time an agent is just walking, typing or sitting in a meeting. That is animation, not a decision.", "لو استدعى 70 وكيلًا نموذجًا لغويًا باستمرار لتضخمت التكلفة والتأخير. في معظم الوقت يمشي الوكيل أو يكتب أو يجتمع، وهذه حركة وليست قرارًا."),
      L("Di virtual office ini keputusan hanya diminta pada tiga momen: saat tugas selesai dan antreannya kosong, saat pengguna mengirim chat, dan saat shalat berakhir.", "In this virtual office a decision is requested at only three moments: a task finishes with an empty queue, a user sends a chat, or prayer ends.", "في هذا المكتب لا يُطلب القرار إلا في ثلاث لحظات: انتهاء مهمة مع قائمة فارغة، أو وصول رسالة من المستخدم، أو انتهاء الصلاة."),
      L("Versi demo di situs ini memakai aturan lokal sebagai pengganti model. Pola pemanggilannya sama, sehingga model sungguhan bisa dipasang belakangan.", "The demo on this site uses local rules in place of a model. The calling pattern is the same, so a real model can be plugged in later.", "تستخدم النسخة التجريبية قواعد محلية بدل النموذج، بنمط الاستدعاء نفسه، ليمكن ربط نموذج حقيقي لاحقًا."),
    ],
  },
  {
    slug: "tiga-bahasa-dan-tema-gelap",
    kind: "news",
    date: "2026-12-21",
    title: L("Portofolio hadir dalam tiga bahasa dan tema gelap", "The portfolio now speaks three languages and has a dark theme", "الموقع متاح الآن بثلاث لغات وبمظهر داكن"),
    excerpt: L("Indonesia, Inggris, dan Arab dengan tata letak kanan ke kiri.", "Indonesian, English, and Arabic with a right-to-left layout.", "الإندونيسية والإنجليزية والعربية بتخطيط من اليمين إلى اليسار."),
    body: [
      L("Pilih bahasa lewat ikon globe di navbar. Untuk bahasa Arab, tata letak otomatis berubah menjadi kanan ke kiri.", "Choose a language from the globe icon in the navbar. For Arabic the layout switches to right-to-left.", "اختر اللغة من أيقونة الكرة الأرضية في الشريط العلوي، ويتحول التخطيط للعربية تلقائيًا."),
      L("Tema terang dan gelap bisa diganti kapan saja, dan pilihannya tersimpan di browser.", "Light and dark themes can be switched at any time, and your choice is saved in the browser.", "يمكن التبديل بين المظهر الفاتح والداكن في أي وقت ويُحفظ اختيارك في المتصفح."),
    ],
  },
];
