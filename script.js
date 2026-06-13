// 1. Tillar Lug'ati
const translations = {
    uz: {
        home: "Bosh sahifa", login: "Kirish", title: "10,000+ dan ortiq ish o'rinlari",
        subtitle: "Sizning keyingi katta qadamingiz shu yerdan boshlanadi!",
        search: "Qidirish...", location: "Joylashuv...", searchBtn: "Qidirish",
        catTitle: "Kategoriyalar", latestJobs: "Barcha bo'sh ish o'rinlari (30+)",
        back: "Orqaga", jobDesc: "Ish haqida batafsil", requirements: "Talablar",
        formTitle: "Ushbu ishga topshirish", formSubtitle: "Quyidagi anketani diqqat bilan to'ldiring",
        lblName: "Ism va Familiyangiz", lblAge: "Yosh", lblPhone: "Telefon raqam",
        lblSpec: "Mutaxassisligingiz (Yo'nalish)", lblExp: "Tajriba darajangiz",
        lblAbout: "O'zingiz haqingizda qo'shimcha ma'lumot", btnSubmitApp: "Anketani yuborish",
        alertSuccess: "Ajoyib! Arizangiz muvaffaqiyatli qabul qilindi. Tez orada siz bilan bog'lanamiz!",
        authSuccess: "Tizimga kirdingiz!"
    },
    ru: {
        home: "Главная", login: "Войти", title: "Более 10,000+ вакансий",
        subtitle: "Ваш следующий большой шаг начинается здесь!",
        search: "Поиск...", location: "Местоположение...", searchBtn: "Поиск",
        catTitle: "Категории", latestJobs: "Все вакансии (30+)",
        back: "Назад", jobDesc: "Описание вакансии", requirements: "Требования",
        formTitle: "Откликнуться на вакансию", formSubtitle: "Пожалуйста, заполните анкету ниже",
        lblName: "Имя и Фамилия", lblAge: "Возраст", lblPhone: "Номер телефона",
        lblSpec: "Ваша специальность / профессия", lblExp: "Уровень опыта",
        lblAbout: "Дополнительная информация о себе", btnSubmitApp: "Отправить анкету",
        alertSuccess: "Отлично! Ваша заявка успешно принята. Мы скоро свяжемся с вами!",
        authSuccess: "Вы вошли в систему!"
    },
    en: {
        home: "Home", login: "Login", title: "Over 10,000+ jobs to apply",
        subtitle: "Your Next Big Career Move Starts Right Here!",
        search: "Search...", location: "Location...", searchBtn: "Search",
        catTitle: "Categories", latestJobs: "All Available Jobs (30+)",
        back: "Back", jobDesc: "Job Description", requirements: "Requirements",
        formTitle: "Apply for this Job", formSubtitle: "Please fill in your information below",
        lblName: "Firstname and Surname", lblAge: "Age", lblPhone: "Phone Number",
        lblSpec: "Specialty / Profession", lblExp: "Experience Level",
        lblAbout: "About Yourself (Cover Letter)", btnSubmitApp: "Submit Application",
        alertSuccess: "Great! Your application has been successfully submitted. We will contact you soon!",
        authSuccess: "Successfully logged in!"
    }
};

// 2. 32 ta Real Vakansiyalar Ma'lumotlar Bazasi
const jobsData = [
    { id: 1, title: "Senior Frontend Developer", company: "EPAM Systems", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Murakkab veb-ilovalarni yaratish uchun kuchli React/Next.js dasturchi kerak.", ru: "Ищем сильного разработчика React/Next.js.", en: "Looking for a strong React/Next.js developer." }, reqs: ["4+ years experience", "Next.js & TypeScript", "Zustand / Redux"] },
    { id: 2, title: "Backend Node.js Developer", company: "Payme", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "To'lov tizimlari uchun yuqori yuklamali API'lar yozish.", ru: "Разработка высоконагруженных API.", en: "Developing high-load APIs." }, reqs: ["Node.js / Express / NestJS", "MongoDB & PostgreSQL", "Microservices"] },
    { id: 3, title: "Python Django Engineer", company: "Click", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Moliyaviy xizmatlar backendi va ma'lumotlar bilan ishlash.", ru: "Разработка бэкенда для финансовых сервисов.", en: "Backend for financial services." }, reqs: ["Python / Django / FastAPI", "REST API", "Docker"] },
    { id: 4, title: "DevOps Engineer", company: "Ucell", category: "Programming", loc: { uz: "Samarqand", ru: "Самарканд", en: "Samarkand" }, desc: { uz: "Serverlar xavfsizligi va CI/CD jarayonlarini avtomatlashtirish.", ru: "Безопасность серверов и автоматизация CI/CD.", en: "Server security and CI/CD automation." }, reqs: ["Linux / Docker / Kubernetes", "CI/CD", "AWS/GCP"] },
    { id: 5, title: "Android (Kotlin) Developer", company: "Beeline", category: "Programming", loc: { uz: "Buxoro", ru: "Бухара", en: "Bukhara" }, desc: { uz: "Katta auditoriyaga ega mobil ilovani rivojlantirish.", ru: "Развитие мобильного приложения.", en: "Developing a mobile app." }, reqs: ["Kotlin & Android SDK", "Coroutines", "MVVM"] },
    { id: 6, title: "iOS (Swift) Developer", company: "Anorbank", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Bank mobil ilovasining iOS versiyasini yangilash.", ru: "Разработка iOS версии банковского приложения.", en: "Developing iOS app." }, reqs: ["Swift & SwiftUI", "REST API", "App Store"] },
    { id: 7, title: "QA Automation Engineer", company: "Exadel", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Veb va mobil ilovalar uchun avtomatlashtirilgan testlar yozish.", ru: "Написание автотестов.", en: "Writing automated tests." }, reqs: ["Java or Python", "Selenium", "Testing methodologies"] },
    { id: 8, title: "Fullstack Web Developer", company: "Najot Ta'lim", category: "Programming", loc: { uz: "Farg'ona", ru: "Фергана", en: "Fergana" }, desc: { uz: "Ichki ta'lim platformasini to'liq qo'llab-quvvatlash.", ru: "Полная поддержка платформы.", en: "Full support of platform." }, reqs: ["JavaScript / Node.js / React", "PostgreSQL", "Tailwind CSS"] },
    { id: 9, title: "PHP Laravel Developer", company: "Billz", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "CRM va chakana savdo tizimlari ustida ishlash.", ru: "Работа над CRM.", en: "Working on CRM." }, reqs: ["PHP 8+ & Laravel", "MySQL Optimization", "Git"] },
    { id: 10, title: "Flutter Mobile Developer", company: "Humans", category: "Programming", loc: { uz: "Namangan", ru: "Наманган", en: "Namangan" }, desc: { uz: "Kross-platformali chiroyli mobil ilovalar yaratish.", ru: "Создание кроссплатформенных приложений.", en: "Creating cross-platform apps." }, reqs: ["Dart & Flutter", "Bloc / Provider", "Git"] },
    { id: 11, title: "Golang Backend Developer", company: "Yandex", category: "Programming", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Yuqori tezlikda ishlovchi mikroservislar qurish.", ru: "Построение микросервисной архитектуры.", en: "Building microservices architecture." }, reqs: ["Go (Golang)", "gRPC", "Redis & Kafka"] },
    { id: 12, title: "Cybersecurity Specialist", company: "Cyber Guard", category: "Programming", loc: { uz: "Xorazm", ru: "Хорезм", en: "Khorezm" }, desc: { uz: "Tizimlarni pen-test qilish va xavfsizlik kamchiliklarini topish.", ru: "Пен-тестирование систем.", en: "Pen-testing systems." }, reqs: ["Linux / Networking", "OWASP Top 10", "Ethical Hacking"] },
    { id: 13, title: "Lead UI/UX Designer", company: "Figma Studio", category: "Designing", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Katta hajmdagi platformalar dizaynini yaratish.", ru: "Создание концепции дизайна.", en: "Creating design concepts." }, reqs: ["Advanced Figma", "Prototyping", "UX Research"] },
    { id: 14, title: "Graphic Designer", company: "Aymol Dairy", category: "Designing", loc: { uz: "Andijon", ru: "Андижан", en: "Andijan" }, desc: { uz: "Sut mahsulotlari brendi va Instagram vizuallari ustida ishlash.", ru: "Работа над брендом молочных продуктов.", en: "Working on dairy brand." }, reqs: ["Adobe Photoshop / Illustrator", "Branding", "Creativity"] },
    { id: 15, title: "Motion Graphics Artist", company: "Astor Media", category: "Designing", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Reklama roliklari uchun animatsiyalar tayyorlash.", ru: "Подготовка анимации.", en: "Preparing animations." }, reqs: ["After Effects / Premiere Pro", "Blender", "Good showreel"] },
    { id: 16, title: "3D Modeler", company: "GameSoft", category: "Designing", loc: { uz: "Samarqand", ru: "Самарканд", en: "Samarkand" }, desc: { uz: "O'yinlar uchun 3D modellar chizish.", ru: "Рисование 3D моделей для игр.", en: "Drawing 3D models for games." }, reqs: ["Blender / Maya", "Texturing", "High/Low poly"] },
    { id: 17, title: "Brand Identity Specialist", company: "Logos Agency", category: "Designing", loc: { uz: "Buxoro", ru: "Бухара", en: "Bukhara" }, desc: { uz: "Kompaniyalar uchun logotiplar yaratish.", ru: "Создание логотипов.", en: "Creating logos." }, reqs: ["Vector illustration", "Typography", "Brandbook"] },
    { id: 18, title: "Mobile UI Designer", company: "Maroqand", category: "Designing", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "iOS va Android ilovalar uchun interfeyslar chizish.", ru: "Проектирование интерфейсов приложений.", en: "Designing mobile interfaces." }, reqs: ["Figma / HIG guidelines", "Design Systems", "Components"] },
    { id: 19, title: "Web Layout Designer", company: "Web-O'yin", category: "Designing", loc: { uz: "Qarshi", ru: "Карши", en: "Karshi" }, desc: { uz: "Landing va promo-saytlar uchun dizaynlar.", ru: "Дизайн для лендингов.", en: "Design for landing pages." }, reqs: ["Figma", "Responsive grid", "HTML/CSS basics"] },
    { id: 20, title: "Illustrator Artist", company: "Kitobxon", category: "Designing", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Kitoblar uchun illyustratsiyalar chizish.", ru: "Рисование иллюстраций.", en: "Drawing illustrations." }, reqs: ["Procreate or Photoshop", "Drawing tablet", "Unique style"] },
    { id: 21, title: "Product Designer", company: "Asaxiy.uz", category: "Designing", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "E-commerce platformasi tajribasini (UX) yaxshilash.", ru: "Улучшение пользовательского опыта.", en: "Improving user experience." }, reqs: ["Data-driven design", "A/B testing", "User flows"] },
    { id: 22, title: "Interior Designer", company: "Dream House", category: "Designing", loc: { uz: "Jizzax", ru: "Джизак", en: "Jizzakh" }, desc: { uz: "Zamonaviy uylar uchun interyer loyihalar tuzish.", ru: "Создание дизайн-проектов интерьера.", en: "Creating interior design projects." }, reqs: ["AutoCAD / 3ds Max", "Material selection", "Communication"] },
    { id: 23, title: "Data Analyst", company: "Anorbank", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Kompaniya ko'rsatkichlarini tahlil qilish va dashboardlar qurish.", ru: "Анализ показателей и построение дашбордов.", en: "Analyzing metrics and building dashboards." }, reqs: ["SQL Intermediate", "PowerBI / Tableau", "Excel"] },
    { id: 24, title: "Machine Learning Engineer", company: "Mohirdev AI", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Nutqni aniqlash va NLP neyron tarmoqlarini o'qitish.", ru: "Обучение нейросетей.", en: "Training neural networks." }, reqs: ["Python / PyTorch / TensorFlow", "Scikit-Learn", "Data preprocessing"] },
    { id: 25, title: "Big Data Architect", company: "Uztelecom", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Katta hajmdagi ma'lumotlarni saqlash tizimini qurish.", ru: "Построение систем хранения данных.", en: "Building data storage systems." }, reqs: ["Hadoop / Apache Spark", "SQL / NoSQL", "Cloud infra"] },
    { id: 26, title: "Data Engineer", company: "Tenge Bank", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "ETL jarayonlarini sozlash va ma'lumotlar omborini boshqarish.", ru: "Настройка процессов ETL.", en: "Setting up ETL processes." }, reqs: ["Python & SQL", "Airflow", "Data Lake"] },
    { id: 27, title: "AI Prompt Engineer", company: "Future AI", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "LLM modellar uchun samarali prompitlar yozish va sozlash.", ru: "Написание промптов для моделей LLM.", en: "Writing prompts for LLM models." }, reqs: ["Understanding LLMs", "Logic", "Basic Python"] },
    { id: 28, title: "Computer Vision Specialist", company: "Smart City", category: "Data Science", loc: { uz: "Farg'ona", ru: "Фергана", en: "Fergana" }, desc: { uz: "Kameralar orqali obyektlarni aniqlash algoritmlari.", ru: "Алгоритмы распознавания объектов.", en: "Object recognition algorithms." }, reqs: ["OpenCV / YOLO", "Python", "Image processing"] },
    { id: 29, title: "Statistical Researcher", company: "Stat-Markaz", category: "Data Science", loc: { uz: "Guliston", ru: "Гулистан", en: "Gulistan" }, desc: { uz: "Iqtisodiy ko'rsatkichlarni statistik modellashtirish.", ru: "Статистическое моделирование.", en: "Statistical modeling." }, reqs: ["R / Python", "Mathematical Statistics", "Data collection"] },
    { id: 30, title: "NLP Developer", company: "UzText AI", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "O'zbek tili uchun matn tahlili tizimlarini yaratish.", ru: "Создание систем анализа текста.", en: "Creating text analysis systems." }, reqs: ["Transformers / HuggingFace", "Python", "Tokenization"] },
    { id: 31, title: "Business Intelligence Dev", company: "Korzinka.uz", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Savdo ma'lumotlarini biznes tahlil qilish tizimi.", ru: "Система бизнес-анализа данных.", en: "Business intelligence systems." }, reqs: ["Data warehousing", "ETL tools", "PowerBI"] },
    { id: 32, title: "Database Administrator", company: "Aloqabank", category: "Data Science", loc: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" }, desc: { uz: "Ma'lumotlar bazasi xavfsizligi va optimal ishlashi.", ru: "Обеспечение оптимальной работы БД.", en: "Ensuring database performance." }, reqs: ["PostgreSQL / Oracle", "Linux scripting", "High Availability"] }
];

let currentLang = "en";
let currentJobId = null;

// 3. Sahifalararo yo'naltirish (SPA Navigation)
function navigateTo(pageId) {
    document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active-page'));
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) targetPage.classList.add('active-page');
    window.scrollTo(0, 0);
}

// 4. Detallarni ko'rish sahifasi
function openJobDetails(id) {
    const job = jobsData.find(j => j.id === id);
    if (!job) return;
    
    currentJobId = id;
    if(document.getElementById("detail-title")) document.getElementById("detail-title").innerText = job.title;
    if(document.getElementById("detail-company")) document.getElementById("detail-company").innerText = job.company;
    if(document.getElementById("detail-location")) document.getElementById("detail-location").innerText = "📍 " + job.loc[currentLang];
    if(document.getElementById("detail-desc")) document.getElementById("detail-desc").innerText = job.desc[currentLang];

    const reqsContainer = document.getElementById("detail-reqs");
    if(reqsContainer) {
        reqsContainer.innerHTML = "";
        job.reqs.forEach(req => {
            reqsContainer.innerHTML += `<li>${req}</li>`;
        });
    }

    navigateTo('details');
}

// Xavfsiz tarjima yordamchi funksiyasi
function setTxt(id, text, isPlaceholder = false) {
    const el = document.getElementById(id);
    if (el) {
        if (isPlaceholder) el.placeholder = text;
        else el.innerText = text;
    }
}

// 5. Tillarni va kontentni yangilash funksiyasi
function updateLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];

    setTxt("txt-nav-home", t.home);
    setTxt("txt-login-btn", t.login);
    setTxt("txt-title", t.title);
    setTxt("txt-subtitle", t.subtitle);
    setTxt("input-search", t.search, true);
    setTxt("input-location", t.location, true);
    setTxt("txt-search-btn", t.searchBtn);
    setTxt("txt-cat-title", t.catTitle);
    setTxt("txt-latest-jobs", t.latestJobs);
    setTxt("txt-back", t.back);
    setTxt("txt-job-desc", t.jobDesc);
    setTxt("txt-requirements", t.requirements);

    setTxt("txt-form-title", t.formTitle);
    setTxt("txt-form-subtitle", t.formSubtitle);
    setTxt("lbl-app-name", t.lblName);
    setTxt("lbl-app-age", t.lblAge);
    setTxt("lbl-app-phone", t.lblPhone);
    setTxt("lbl-app-spec", t.lblSpec);
    setTxt("lbl-app-exp", t.lblExp);
    setTxt("lbl-app-about", t.lblAbout);
    setTxt("txt-submit-app-btn", t.btnSubmitApp);

    // Kategoriyalarni interfaol qilish
    const catContainer = document.getElementById("category-container");
    if(catContainer) {
        catContainer.innerHTML = "";
        const categories = ["Programming", "Data Science", "Designing"];
        categories.forEach(cat => {
            catContainer.innerHTML += `
                <label class="category-item">
                    <input type="checkbox" value="${cat}" class="category-checkbox" onchange="handleSearch()"> 
                    <span>${cat}</span>
                </label>`;
        });
    }

    // Barcha ishlarni birinchi marta chizish
    renderJobs(jobsData);

    if (currentJobId) openJobDetails(currentJobId);
}

// Ishlarni render qilish funksiyasi
function renderJobs(data) {
    const jobsContainer = document.getElementById("jobs-container");
    if(!jobsContainer) return;
    
    jobsContainer.innerHTML = "";
    data.forEach(job => {
        jobsContainer.innerHTML += `
            <div class="job-card" onclick="openJobDetails(${job.id})">
                <div>
                    <div class="job-company">${job.company}</div>
                    <div class="job-title">${job.title}</div>
                    <div class="job-loc">📍 ${job.loc[currentLang]}</div>
                </div>
                <span class="job-badge">${job.category}</span>
            </div>
        `;
    });
}

// 6. Qidiruv va Kategoriyalar bo'yicha Jonli Filtrlash
function handleSearch() {
    const searchInput = document.getElementById("input-search");
    const locationInput = document.getElementById("input-location");
    
    const searchQueries = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const locationQuery = locationInput ? locationInput.value.toLowerCase().trim() : "";
    
    const jobsContainer = document.getElementById("jobs-container");
    if (!jobsContainer) return;

    // Faollashtirilgan (belgilangan) kategoriyalarni aniqlash
    const checkedCheckboxes = document.querySelectorAll(".category-checkbox:checked");
    const selectedCategories = Array.from(checkedCheckboxes).map(cb => cb.value);

    const filteredJobs = jobsData.filter(job => {
        // Unvon yoki kompaniya nomi tekshiruvi
        const matchesTitle = job.title.toLowerCase().includes(searchQueries) || 
                             job.company.toLowerCase().includes(searchQueries);
        
        // Joylashuv tekshiruvi
        const jobLocation = job.loc[currentLang].toLowerCase();
        const matchesLocation = jobLocation.includes(locationQuery);

        // Kategoriya tekshiruvi (Hech narsa tanlanmasa barchasini ko'rsatadi)
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(job.category);

        return matchesTitle && matchesLocation && matchesCategory;
    });

    if (filteredJobs.length === 0) {
        jobsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">No jobs found / Ish topilmadi.</p>`;
        return;
    }

    renderJobs(filteredJobs);
}

// 7. Hodisalarni bog'lash (Tizim yuklanishi)
document.addEventListener("DOMContentLoaded", () => {
    const langSelect = document.getElementById("lang-select");
    if(langSelect) {
        langSelect.addEventListener("change", (e) => updateLanguage(e.target.value));
    }

    const themeToggle = document.getElementById("theme-toggle");
    if(themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            if (isDark) {
                document.documentElement.removeAttribute("data-theme");
                themeToggle.innerText = "🌙 Dark";
            } else {
                document.documentElement.setAttribute("data-theme", "dark");
                themeToggle.innerText = "☀️ Light";
            }
        });
    }

    // Tepadagi Search tugmasini ulash
    const searchBtn = document.getElementById("txt-search-btn");
    if (searchBtn) searchBtn.addEventListener("click", handleSearch);

    // Qidiruv maydonlarida Enter tugmasi bosilganda ishlash
    const srcInput = document.getElementById("input-search");
    const locInput = document.getElementById("input-location");
    if (srcInput) srcInput.addEventListener("keypress", (e) => { if(e.key === 'Enter') handleSearch(); });
    if (locInput) locInput.addEventListener("keypress", (e) => { if(e.key === 'Enter') handleSearch(); });

    // Dasturni dastlabki yuklash
    updateLanguage("en");
});

// 8. Anketani Yuborish
function submitApplication(event) {
    event.preventDefault();
    alert(translations[currentLang].alertSuccess);
    const form = document.getElementById("job-application-form");
    if(form) form.reset();
    navigateTo('home');
}

function handleAuth(e) { 
    e.preventDefault(); 
    alert(translations[currentLang].authSuccess); 
    navigateTo('home'); 
}
function handleAuth(e) { 
    e.preventDefault(); 
    alert(translations[currentLang].authSuccess); 
    
    // Tizimga kirgach, Login tugmasini Account (Profil) matniga o'zgartirish
    const loginBtn = document.getElementById("txt-login-btn");
    if (loginBtn) {
        loginBtn.innerText = currentLang === "uz" ? "Profil" : (currentLang === "ru" ? "Аккаунт" : "Account");
    }
    
    navigateTo('home'); 
}