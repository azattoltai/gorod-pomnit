// Общие данные, переводы и переключатели темы/языка для всех страниц сайта.
(function () {
  const SITE_URL = "https://azattoltai.github.io/gorod-pomnit/";
  const LANGS = ["ru", "en", "kk"];
  const LANG_LABEL = { ru: "RU", en: "EN", kk: "KZ" };

  const UI = {
    ru: {
      kicker: "Картотека зданий Алматы", title: "Город помнит",
      lead: "Девять зданий — девять историй. Отсканируйте QR-код на карточке, чтобы открыть полную историю здания.",
      architect: "Архитектор", address: "Адрес", scan: "Отсканируйте",
      scanText: (a) => `и прочитайте полную ${a("историю здания")}`,
      footer: "Фото на карточках взяты из обложек историй, авторы указаны в самих файлах.",
      map: "Открыть в 2ГИС",
      walk: "Карта-прогулка",
      walkLead: "Пеший маршрут по всем девяти зданиям: от Зелёного базара через парк панфиловцев до площади Абая.",
      walkStats: (km, h) => `${km} км · около ${h} пешком`,
      hours: (h, m) => (h ? `${h} ч ` : "") + `${m} мин`,
      story: "Читать историю",
      gmaps: "Маршрут в Google Картах",
      next: (m) => `до следующей остановки — ${m} м`,
      finish: "Финиш маршрута",
      all: "Все здания", pdf: "Скачать PDF", note: "",
      page: (p, n) => `страница ${p} из ${n}`,
      theme: { light: "Светлая тема", dark: "Тёмная тема" }, lang: "Язык",
    },
    en: {
      kicker: "Almaty buildings catalogue", title: "The City Remembers",
      lead: "Nine buildings, nine stories. Scan the QR code on a card to read the full story of the building.",
      architect: "Architect", address: "Address", scan: "Scan me",
      scanText: (a) => `to read the full ${a("story of the building")}`,
      footer: "Card photos are taken from the story covers; credits are given in the files themselves.",
      map: "Open in 2GIS",
      walk: "Walking map",
      walkLead: "A walking route through all nine buildings: from the Green Bazaar through Panfilov Park to Abai Square.",
      walkStats: (km, h) => `${km} km · about ${h} on foot`,
      hours: (h, m) => (h ? `${h} h ` : "") + `${m} min`,
      story: "Read the story",
      gmaps: "Route in Google Maps",
      next: (m) => `${m} m to the next stop`,
      finish: "End of the route",
      all: "All buildings", pdf: "Original PDF (Russian)", note: "",
      page: (p, n) => `page ${p} of ${n}`,
      theme: { light: "Light theme", dark: "Dark theme" }, lang: "Language",
    },
    kk: {
      kicker: "Алматы ғимараттарының картотекасы", title: "Қала есінде",
      lead: "Тоғыз ғимарат — тоғыз тарих. Ғимараттың толық тарихын ашу үшін карточкадағы QR-кодты сканерлеңіз.",
      architect: "Сәулетші", address: "Мекенжайы", scan: "Сканерлеңіз",
      scanText: (a) => `және ғимараттың толық ${a("тарихын оқыңыз")}`,
      footer: "Карточкалардағы фотосуреттер тарих мұқабаларынан алынған, авторлары файлдардың өзінде көрсетілген.",
      map: "2ГИС-те ашу",
      walk: "Серуен картасы",
      walkLead: "Тоғыз ғимараттың бәрін аралайтын жаяу бағыт: Көк базардан панфиловшылар саябағы арқылы Абай алаңына дейін.",
      walkStats: (km, h) => `${km} км · жаяу шамамен ${h}`,
      hours: (h, m) => (h ? `${h} сағ ` : "") + `${m} мин`,
      story: "Тарихын оқу",
      gmaps: "Google Maps-тегі бағыт",
      next: (m) => `келесі аялдамаға дейін — ${m} м`,
      finish: "Бағыттың соңы",
      all: "Барлық ғимараттар", pdf: "Түпнұсқа PDF (орыс тілінде)", note: "",
      page: (p, n) => `${n} беттің ${p}-беті`,
      theme: { light: "Ашық тақырып", dark: "Қараңғы тақырып" }, lang: "Тіл",
    },
  };

  const B = [
    { f: "01-voznesenskiy-sobor", g: "Вознесенский кафедральный собор", y: "1904–1907", c: "#1f6f5c",
      ru: { t: "Вознесенский собор", type: "Собор", a: "К. Борисоглебский, А. Зенков", addr: "парк 28 панфиловцев",
        d: "Одна из самых высоких деревянных церквей мира — около 54 м, из тянь-шаньской ели. Выстоял в землетрясение 1911 года." },
      en: { t: "Ascension Cathedral", type: "Cathedral", a: "K. Borisoglebsky, A. Zenkov", addr: "Park of 28 Panfilov Guardsmen",
        d: "One of the tallest wooden churches in the world — about 54 m, built of Tian Shan spruce. It survived the 1911 earthquake." },
      kk: { t: "Вознесение соборы", type: "Собор", a: "К. Борисоглебский, А. Зенков", addr: "28 панфиловшылар саябағы",
        d: "Әлемдегі ең биік ағаш шіркеулердің бірі — шамамен 54 м, Тянь-Шань шыршасынан салынған. 1911 жылғы жер сілкінісіне төтеп берді." } },
    { f: "02-dom-oficerskogo-sobraniya", g: "Музей народных музыкальных инструментов имени Ыхласа", y: "1908", c: "#8a5a2b",
      ru: { t: "Дом офицерского собрания", type: "Музей", a: "Андрей Зенков", addr: "ул. Зенкова, 24а",
        d: "Деревянный терем с шатровой башней — ровесник собора. Сегодня здесь Музей народных музыкальных инструментов им. Ыхласа." },
      en: { t: "Officers' Assembly House", type: "Museum", a: "Andrey Zenkov", addr: "24a Zenkov St.",
        d: "A wooden tower-house with a tented turret, the same age as the cathedral. Today it houses the Ykylas Museum of Folk Musical Instruments." },
      kk: { t: "Офицерлер жиналысының үйі", type: "Мұражай", a: "Андрей Зенков", addr: "Зенков к-сі, 24а",
        d: "Шатырлы мұнарасы бар ағаш терем — собормен құрдас. Бүгінде мұнда Ықылас атындағы халық музыкалық аспаптары мұражайы орналасқан." } },
    { f: "03-teatr-abaya", g: "Театр оперы и балета имени Абая", y: "1941", c: "#9c2a3a",
      ru: { t: "Театр оперы и балета им. Абая", type: "Театр", a: "Круглов, Простаков, Басенов", addr: "ул. Кабанбай батыра, 110",
        d: "Ампир с казахским орнаментом. Первый спектакль в новом здании сыграли 7 ноября 1941 года — в первую военную осень." },
      en: { t: "Abai Opera and Ballet Theatre", type: "Theatre", a: "Kruglov, Prostakov, Basenov", addr: "110 Kabanbay Batyr St.",
        d: "Empire style with Kazakh ornament. The first performance in the new building was staged on 7 November 1941 — the first autumn of the war." },
      kk: { t: "Абай атындағы опера және балет театры", type: "Театр", a: "Круглов, Простаков, Басенов", addr: "Қабанбай батыр к-сі, 110",
        d: "Қазақ ою-өрнегі бар ампир стилі. Жаңа ғимараттағы алғашқы қойылым 1941 жылғы 7 қарашада — соғыстың алғашқы күзінде өтті." } },
    { f: "04-gostinica-kazakhstan", g: "Гостиница Казахстан, Достык 52", y: "1977", c: "#b8861b",
      ru: { t: "Гостиница «Казахстан»", type: "Гостиница", a: "Ю. Ратушный и коллеги", addr: "пр. Достык, 52",
        d: "26 этажей и 102 метра с золотой короной. До 2008 года — самое высокое здание Алматы, построенное в зоне 9 баллов." },
      en: { t: "Hotel Kazakhstan", type: "Hotel", a: "Yu. Ratushny and colleagues", addr: "52 Dostyk Ave.",
        d: "26 floors and 102 metres topped with a golden crown. Until 2008 it was the tallest building in Almaty — built in a 9-point seismic zone." },
      kk: { t: "«Қазақстан» қонақүйі", type: "Қонақүй", a: "Ю. Ратушный және әріптестері", addr: "Достық даңғылы, 52",
        d: "26 қабат, 102 метр және алтын тәж. 2008 жылға дейін Алматыдағы ең биік ғимарат болды — 9 балдық сейсмикалық аймақта салынған." } },
    { f: "05-dom-pravitelstva-kbtu", g: "Толе би 59", y: "1957", c: "#2d4f7c",
      ru: { t: "Дом правительства (КБТУ)", type: "Университет", a: "Борис Рубаненко", addr: "ул. Толе би, 59",
        d: "Бывший Верховный Совет КазССР с восьмиколонным портиком. С 2001 года здесь учатся студенты КБТУ." },
      en: { t: "Government House (KBTU)", type: "University", a: "Boris Rubanenko", addr: "59 Tole Bi St.",
        d: "The former Supreme Soviet of the Kazakh SSR with an eight-column portico. Since 2001 it has been home to KBTU students." },
      kk: { t: "Үкімет үйі (ҚБТУ)", type: "Университет", a: "Борис Рубаненко", addr: "Төле би к-сі, 59",
        d: "Сегіз бағаналы портигі бар бұрынғы Қазақ КСР Жоғарғы Кеңесінің ғимараты. 2001 жылдан бері мұнда ҚБТУ студенттері оқиды." } },
    { f: "06-dvorec-respubliki", g: "Дворец Республики, Достык 56", y: "1970", c: "#3d6b8f",
      ru: { t: "Дворец Республики", type: "Концертный зал", a: "Алле, Ким, Ратушный, Рипинский", addr: "пр. Достык, 56",
        d: "Дворец с «парящей» крышей построили всего за три года к юбилею Ленина. Авторы получили Госпремию СССР." },
      en: { t: "Palace of the Republic", type: "Concert hall", a: "Alle, Kim, Ratushny, Ripinsky", addr: "56 Dostyk Ave.",
        d: "The palace with a “floating” roof was built in just three years for Lenin's centenary. Its authors received the USSR State Prize." },
      kk: { t: "Республика сарайы", type: "Концерт залы", a: "Алле, Ким, Ратушный, Рипинский", addr: "Достық даңғылы, 56",
        d: "«Қалқыған» шатырлы сарай Лениннің мерейтойына небәрі үш жылда салынды. Авторлары КСРО Мемлекеттік сыйлығын алды." } },
    { f: "07-dom-auezova", g: "Тулебаева 185", y: "1951", c: "#5b6b2f",
      ru: { t: "Дом Мухтара Ауэзова", type: "Дом-музей", a: "Георгий Герасимов", addr: "ул. Тулебаева, 185",
        d: "Здесь писатель прожил последние десять лет и завершил эпопею «Путь Абая». С 1963 года — дом-музей." },
      en: { t: "Mukhtar Auezov House", type: "House museum", a: "Georgy Gerasimov", addr: "185 Tulebayev St.",
        d: "The writer spent his last ten years here and completed the epic “The Path of Abai”. A house museum since 1963." },
      kk: { t: "Мұхтар Әуезов үйі", type: "Үй-мұражай", a: "Георгий Герасимов", addr: "Төлебаев к-сі, 185",
        d: "Жазушы өмірінің соңғы он жылын осында өткізіп, «Абай жолы» эпопеясын аяқтады. 1963 жылдан бері — үй-мұражай." } },
    { f: "08-zdanie-akimata", g: "Акимат города Алматы, площадь Республики 4", y: "1980", c: "#6b4a7a",
      ru: { t: "Здание акимата Алматы", type: "Администрация", a: "К. Монтахаев, М. Павлов, В. Ким", addr: "пл. Республики, 4",
        d: "Здание в форме буквы «Ш» из мангышлакского известняка. Строили для ЦК Компартии, с 1994 года — городской акимат." },
      en: { t: "Almaty Akimat Building", type: "City hall", a: "K. Montakhayev, M. Pavlov, V. Kim", addr: "4 Republic Square",
        d: "A building shaped like the letter “Ш”, faced with Mangyshlak limestone. Built for the Communist Party Central Committee; the city akimat since 1994." },
      kk: { t: "Алматы әкімдігінің ғимараты", type: "Әкімдік", a: "Қ. Монтахаев, М. Павлов, В. Ким", addr: "Республика алаңы, 4",
        d: "Маңғышлақ әктасынан салынған «Ш» әрпі пішінді ғимарат. Компартия Орталық комитеті үшін салынған, 1994 жылдан бері — қала әкімдігі." } },
    { f: "09-kyzyl-tan", g: "Жибек жолы 63", y: "1912", c: "#8b1e2d",
      ru: { t: "Дом тканей «Кызыл-Тан»", type: "Магазин", a: "А. Зенков (также упоминается П. Гурдэ)", addr: "ул. Жибек жолы, 63",
        d: "Купеческий терем с резными узорами и чешуйчатым куполом. Почти всё время со дня постройки здесь торгуют тканями." },
      en: { t: "Kyzyl-Tan Fabric House", type: "Shop", a: "A. Zenkov (P. Gurde is also mentioned)", addr: "63 Zhibek Zholy St.",
        d: "A merchant's tower-house with carved patterns and a scaled dome. Fabrics have been sold here almost ever since it was built." },
      kk: { t: "«Қызыл-Таң» мата үйі", type: "Дүкен", a: "А. Зенков (П. Гурдэ де аталады)", addr: "Жібек жолы к-сі, 63",
        d: "Ою-өрнекті және қабыршақ күмбезді көпес теремі. Салынғаннан бері мұнда әрдайым дерлік мата сатылып келеді." } },
  ];

  // --- хранение настроек (может быть недоступно в приватном режиме) ---
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const s = get("gp-lang");
    if (LANGS.includes(s)) return s;
    const nav = (navigator.language || "ru").toLowerCase();
    if (nav.startsWith("kk")) return "kk";
    if (nav.startsWith("en")) return "en";
    return "ru";
  }
  function currentTheme() {
    const t = document.documentElement.dataset.theme;
    if (t === "light" || t === "dark") return t;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  // Ссылка на поиск в 2ГИС (на телефоне откроется приложение, если оно установлено)
  const mapUrl = (b) => "https://2gis.kz/almaty/search/" + encodeURIComponent(b.g);
  const PIN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  const SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';

  const app = { SITE_URL, LANGS, UI, B, esc, mapUrl, PIN, lang: initialLang(), listeners: [] };

  app.onChange = (fn) => { app.listeners.push(fn); fn(app.lang); };
  app.setLang = (l) => {
    if (!LANGS.includes(l)) return;
    app.lang = l; set("gp-lang", l);
    try { const u = new URL(location.href); if (u.searchParams.has("lang")) { u.searchParams.set("lang", l); history.replaceState(null, "", u); } } catch (e) {}
    document.documentElement.lang = l;
    app.listeners.forEach((fn) => fn(l));
  };

  // Панель: RU / EN / KZ + кнопка темы
  app.mountControls = (el) => {
    el.innerHTML =
      `<div class="seg" role="group">${LANGS.map((l) => `<button type="button" data-l="${l}">${LANG_LABEL[l]}</button>`).join("")}</div>` +
      `<button type="button" class="theme-btn"></button>`;
    const btn = el.querySelector(".theme-btn");
    const paintTheme = () => {
      const t = currentTheme();
      btn.innerHTML = t === "dark" ? SUN : MOON;
      const label = UI[app.lang].theme[t === "dark" ? "light" : "dark"];
      btn.title = label; btn.setAttribute("aria-label", label);
    };
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next; set("gp-theme", next); paintTheme();
    });
    el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => app.setLang(b.dataset.l)));
    app.onChange((l) => {
      el.querySelector(".seg").setAttribute("aria-label", UI[l].lang);
      el.querySelectorAll("[data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l));
      paintTheme();
    });
  };

  document.documentElement.lang = app.lang;
  window.GP = app;
  // Файлы assets/stories/*.js вызывают GP_STORY({en: [...], kk: [...]})
  window.GP_STORY = (d) => { app.story = d; };
})();
