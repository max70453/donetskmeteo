const config = {
    themeStorageKey: 'weatherTheme',
};

// Forecast data matching donetskmeteo.ru structure
var forecastData = JSON.parse(localStorage.getItem('forecastData') || 'null') || {
    donetsk: [
        {
            date: 'Пятница, 22 мая',
            night: { icon: '🌙', temp: '+16..+18°C' },
            day: { icon: '☀️', temp: '+29..+31°C' },
            wind: 'Ветер ночью СВ-В 4-9 м/с, днём 6-11 м/с'
        },
        {
            date: 'Суббота, 23 мая',
            night: { icon: '🌙', temp: '+15..+17°C' },
            day: { icon: '⛅', temp: '+27..+29°C' },
            wind: 'Ветер В 5-10 м/с'
        },
        {
            date: 'Воскресенье, 24 мая',
            night: { icon: '🌙', temp: '+14..+16°C' },
            day: { icon: '☀️', temp: '+24..+26°C' },
            wind: 'Ветер С ночью 4-9 м/с, днём 7-12 м/с'
        }
    ],
    region: [
        {
            date: 'Пятница, 22 мая',
            night: { icon: '🌙', temp: '+14..+19°C' },
            day: { icon: '☀️', temp: '+26..+31°C' },
            wind: 'Ветер СВ-В ночью 4-9 м/с, днём 6-11 м/с'
        },
        {
            date: 'Суббота, 23 мая',
            night: { icon: '🌙', temp: '+13..+18°C' },
            day: { icon: '⛅', temp: '+24..+29°C' },
            wind: 'Ветер В 5-10 м/с'
        },
        {
            date: 'Воскресенье, 24 мая',
            night: { icon: '🌙', temp: '+13..+18°C' },
            day: { icon: '☀️', temp: '+22..+27°C' },
            wind: 'Ветер С ночью 4-9 м/с, днём 7-12 м/с'
        }
    ]
};

const newsData = [
    {
        id: 1,
        title: 'В Гидрометцентре России прошли курсы повышения квалификации специалистов Росгидромета и Белгидромета',
        date: '21 апреля 2026',
        img: 'images/new1.jpg',
        text: '<p>В начале апреля 2026 года в Гидрометцентре России прошли курсы повышения квалификации для специалистовeteorологических служб России и Беларуси. В培训е приняли участие более 40 метеорологов из разных регионов.</p><p>Курс включал изучение современных методов прогнозирования погоды, работу с новейшими моделями атмосферных процессов и анализ данных спутниковых наблюдений. Особое внимание было уделено применению численных методов прогнозирования в operational режиме.</p><p>По итогам обучения все участники получили сертификаты установленного образца. Новые знания и навыки позволят специалистам более эффективно выполнять задачи по обслуживанию населения и организаций.</p>'
    },
    {
        id: 2,
        title: 'С Днём работника гидрометеорологической службы России и Всемирным метеорологическим днём!',
        date: '23 марта 2026',
        img: 'images/new2.jpg',
        text: '<p>23 марта — особенный день для всех работников метеорологической службы. В этот день мы отмечаем профессиональный праздник и Всемирный метеорологический день.</p><p>Гидрометеорология играет ключевую роль в обеспечении безопасности и благополучия населения. Наши специалисты ежедневно осуществляют наблюдения за состоянием атмосферы, предоставляют прогнозы погоды, предупреждают о неблагоприятных и опасных явлениях.</p><p>ФГБУ "УГМС по ДНР" гордится своими сотрудниками, которые профессионально и добросовестно выполняют свой долг перед обществом. Поздравляем всех коллег с праздником!</p>'
    },
    {
        id: 3,
        title: 'Очищение ото льда на реках ДНР: гидрологическая обстановка стабильная',
        date: '16 марта 2026',
        img: 'images/new3.avif',
        text: '<p>Специалисты ФГБУ "УГМС по ДНР" осуществляют регулярный мониторинг гидрологической обстановки на реках Донецкой Народной Республики. В период весеннего ледохода особое внимание уделяется состоянию водных объектов.</p><p>На данный момент гидрологическая обстановка на реках ДНР оценивается как стабильная. Уровни воды находятся в пределах нормы для данного времени года. Спасательные службы дежурят в усиленном режиме.</p><p>Рекомендуем населению соблюдать правила безопасности вблизи водоёмов в период ледохода и весеннего паводка. Не приближайтесь к обрывистым берегам и ледяным заторам.</p>'
    },
    {
        id: 4,
        title: 'Прогноз погоды на май 2026: температура выше климатической нормы',
        date: '30 апреля 2026',
        img: 'images/new4.jpg',
        text: '<p>Специалисты ФГБУ "УГМС по ДНР" подготовили среднесрочный прогноз погоды на май 2026 года. По предварительным оценкам, среднемесячная температура воздуха будет выше климатической нормы на 1–2 градуса.</p><p>Ожидается, что осадки выпадут в пределах нормы, отдельными дождями. Периодически возможны грозы с сильным ветром и градом. В начале месяца местами заморозки на почве и в воздухе.</p><p>Прогноз будет уточняться по мере поступления новых данных о текущем атмосферных процессах. Рекомендуем следить за актуальными прогнозами на нашем сайте.</p>'
    },
    {
        id: 5,
        title: 'В Донецке проведён очередной отбор проб атмосферного воздуха',
        date: '28 апреля 2026',
        img: 'images/new5.jpg',
        text: '<p>Специалисты Центра мониторинга загрязнения окружающей среды (ЦМЗОС) ФГБУ "УГМС по ДНР" провели плановый отбор проб атмосферного воздуха на стационарных постах наблюдения в городе Донецке.</p><p>Отбор проб осуществляется в соответствии с утверждённой программой мониторинга. Пробы воздуха анализируются на содержание основных загрязняющих веществ: диоксида серы, оксида углерода, азота, пылевых частиц и других примесей.</p><p>По результатам анализа будет подготовлен отчёт о состоянии атмосферного воздуха за апрель 2026 года. Данные будут опубликованы на нашем сайте в разделе "Мониторинг".</p>'
    },
    {
        id: 6,
        title: 'Специалисты ЦМЗОС приняли участие в межрегиональном семинаре по мониторингу',
        date: '18 апреля 2026',
        img: 'images/new6.jpg',
        text: '<p>Ведущие специалисты Центра мониторинга загрязнения окружающей среды приняли участие в межрегиональном научно-практическом семинаре по вопросам мониторинга атмосферного воздуха.</p><p>Семинар проходил в формате онлайн-конференции с участием специалистов из различных регионов. На обсуждение были вынесены вопросы совершенствования методов отбора и анализа проб воздуха.</p><p>По итогам семинара был разработан план мероприятий по внедрению новых методик контроля качества атмосферного воздуха на постах наблюдения ФГБУ "УГМС по ДНР".</p>'
    },
    {
        id: 7,
        title: 'Начало весеннего половодья 2026: уровни воды в пределах нормы',
        date: '10 апреля 2026',
        img: 'images/new7.jpg',
        text: '<p>Начался период весеннего половодья на реках Донецкой Народной Республики. Специалисты ФГБУ "УГМС по ДНР" осуществляют круглосуточный мониторинг гидрологической обстановки.</p><p>На данный момент уровни воды на основных гидрологических постах находятся в пределах нормы для данного времени года. Прогнозируется постепенное повышение уровня воды в ближайшие дни.</p><p>Спасательные службы и администрации населённых пунктов проинформированы о текущей обстановке и готовы к возможным изменениям. Населению рекомендуется соблюдать правила безопасности вблизи водоёмов.</p>'
    },
    {
        id: 8,
        title: 'План работ по модернизации метеорологического оборудования на 2026 год',
        date: '5 апреля 2026',
        img: 'images/new8.jpg',
        text: '<p>ФГБУ "УГМС по ДНР" утвердил план работ по модернизации метеорологического оборудования на 2026 год. В рамках плана предусмотрена замена устаревших средств наблюдения на современные автоматизированные комплексы.</p><p>Основные направления модернизации: внедрение автоматических метеорологических станций нового поколения, обновление средств связи и передачи данных, модернизация вычислительной техники.</p><p>План модернизации направлен на повышение качества и достоверности метеорологической информации, а также на оптимизацию трудовых процессов на метеорологических станциях.</p>'
    },
    {
        id: 9,
        title: 'Итоги деятельности ФГБУ "УГМС по ДНР" за I квартал 2026 года',
        date: '1 апреля 2026',
        img: 'images/new9.jpg',
        text: '<p>Подведены итоги деятельности ФГБУ "УГМС по ДНР" за первый квартал 2026 года. Учреждение успешно выполнило все основные показатели, предусмотренные планом работы.</p><p>За отчётный период проведено более 500 метеорологических наблюдений, обработано свыше 1000 проб атмосферного воздуха, осуществлен мониторинг состояния 4 гидрологических постов.</p><p>Результаты деятельности свидетельствуют о стабильной работе учреждения и его подразделений. Все основные задачи по обеспечению населения и организаций гидрометеорологической информацией выполнены в полном объёме.</p>'
    },
    {
        id: 10,
        title: 'Осторожно: сильный ветер! Памятка населению при штормовом предупреждении',
        date: '28 марта 2026',
        img: 'images/new10.jpg',
        text: '<p>ФГБУ "УГМС по ДНР" информирует население о необходимости соблюдения правил безопасности при сильном ветре. Штормовое предупреждение действует для ряда районов ДНР.</p><p><strong>Рекомендации при сильном ветре:</strong></p><ul><li>Не находиться под деревьями, линиями электропередач и рекламными конструкциями</li><li>Убрать с балконов и лоджий предметы, которые могут быть сорваны ветром</li><li>При нахождении на улице держаться подальше от зданий и сооружений</li><li>В автомобиле снизить скорость и увеличить дистанцию</li></ul><p>Следите за актуальными штормовыми предупреждениями на нашем сайте и в средствах массовой информации.</p>'
    },
    {
        id: 11,
        title: 'Мониторинг загрязнения воздуха в Донецке за март 2026 года',
        date: '25 марта 2026',
        img: 'images/new11.jpg',
        text: '<p>ЦМЗОС ФГБУ "УГМС по ДНР" завершил обработку результатов мониторинга загрязнения атмосферного воздуха в г. Донецке за март 2026 года.</p><p>По данным стационарных постов наблюдения, среднемесячные концентрации основных загрязняющих веществ не превышают предельно допустимых значений. Состояние атмосферного воздуха оценивается как удовлетворительное.</p><p>Подробные результаты мониторинга доступны в разделе "Мониторинг" нашего сайта. Регулярные данные о качестве воздуха публикуются ежемесячно.</p>'
    },
    {
        id: 12,
        title: '15 марта — Всемирный день метеорологии: история службы погоды',
        date: '15 марта 2026',
        img: 'images/new12.jpg',
        text: '<p>15 марта отмечается Всемирный день метеорологии — профессиональный праздник работников службы погоды во всём мире. В этот день в 1950 году вступила в силу Конвенция ВМО.</p><p>История метеорологических наблюдений насчитывает более двух столетий. За это время службы погоды прошли путь от ручных наблюдений с помощью простых приборов до автоматизированных спутниковых систем.</p><p>Современная метеорология использует новейшие технологии: спутниковую сеть, суперкомпьютеры, искусственный интеллект. Но основой по-прежнему остаётся квалификация и опыт специалистов-метеорологов.</p>'
    }
];

function renderForecast(city) {
    const grid = document.getElementById('forecastGrid');
    if (!grid) return;
    const data = forecastData[city];

    grid.innerHTML = data.map(day => `
        <div class="forecast-day">
            <div class="forecast-day-header">${day.date}</div>
            <div class="forecast-period">
                <span class="forecast-period-label">Ночь</span>
                <span class="forecast-period-icon">${day.night.icon}</span>
                <span class="forecast-period-temp">${day.night.temp}</span>
            </div>
            <div class="forecast-period">
                <span class="forecast-period-label">День</span>
                <span class="forecast-period-icon">${day.day.icon}</span>
                <span class="forecast-period-temp">${day.day.temp}</span>
            </div>
            <div class="forecast-wind">${day.wind}</div>
        </div>
    `).join('');
}

var newsPage = 1;
var newsPerPage = 6;

function renderNews() {
    var grid = document.getElementById('newsGrid');
    if (!grid) return;
    var full = grid.classList.contains('news-grid--full');
    var start = full ? (newsPage - 1) * newsPerPage : 0;
    var limit = full ? newsPerPage : 6;
    var pageItems = newsData.slice(start, start + limit);
    var totalPages = full ? Math.ceil(newsData.length / newsPerPage) : 1;

    grid.innerHTML = pageItems.map(function(item) { return `
        <a href="news-article.html?id=${item.id}" class="news-card">
            <img src="` + item.img + `" alt="` + item.title + `" class="news-card-img">
            <div class="news-card-body">
                <div class="news-card-title">` + item.title + `</div>
                <div class="news-card-date">` + item.date + `</div>
            </div>
        </a>
    `; }).join('') + (full ? renderPagination(totalPages) : '');
}

function renderPagination(totalPages) {
    var html = '<div class="pagination">';
    html += '<button class="pagination-btn" onclick="goNewsPage(' + (newsPage - 1) + ')" ' + (newsPage <= 1 ? 'disabled' : '') + '>← Назад</button>';
    for (var i = 1; i <= totalPages; i++) {
        html += '<button class="pagination-btn' + (i === newsPage ? ' active' : '') + '" onclick="goNewsPage(' + i + ')">' + i + '</button>';
    }
    html += '<button class="pagination-btn" onclick="goNewsPage(' + (newsPage + 1) + ')" ' + (newsPage >= totalPages ? 'disabled' : '') + '>Вперед →</button>';
    html += '</div>';
    return html;
}

function goNewsPage(page) {
    var totalPages = Math.ceil(newsData.length / newsPerPage);
    if (page < 1 || page > totalPages) return;
    newsPage = page;
    renderNews();
    window.scrollTo({ top: document.getElementById('newsGrid').offsetTop - 120, behavior: 'smooth' });
}

function setupTabs() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderForecast(tab.dataset.city);
        });
    });
}

function setupMobileNav() {
    const toggle = document.getElementById('navToggle');
    const list = document.querySelector('.nav-list');

    if (toggle && list) {
        toggle.addEventListener('click', () => {
            list.classList.toggle('open');
        });
    }

    document.querySelectorAll('.dropdown > .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                link.parentElement.classList.toggle('open');
            }
        });
    });
}

function setupTheme() {
    const toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem(config.themeStorageKey);

    if (saved === 'true') {
        document.body.classList.add('dark-theme');
        toggle.textContent = '☀️';
    }

    toggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');
        toggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem(config.themeStorageKey, isDark);
    });
}

function setupLogin() {
    const form = document.querySelector('.login-form');
    const error = document.getElementById('loginError');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (username === 'admin' && password === 'admin') {
            localStorage.setItem('auth', 'true');
            window.location.href = 'dashboard.html';
        } else {
            error.classList.add('visible');
        }
    });
}

function checkAuth() {
    if (window.location.pathname.includes('dashboard') || window.location.pathname.includes('dashboard.html')) {
        if (localStorage.getItem('auth') !== 'true') {
            window.location.href = 'login.html';
        }
    }
}

function setupLogout() {
    const btn = document.getElementById('logoutBtn');
    if (btn) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('auth');
            window.location.href = 'login.html';
        });
    }
}

function setupActiveNav() {
    var page = (location.pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0];
    document.querySelectorAll('.nav-link').forEach(function(link) {
        var href = link.getAttribute('href').split('?')[0].split('#')[0];
        if (href === page) link.classList.add('active');
    });
}

function renderArticle() {
    var container = document.getElementById('articleContent');
    if (!container) return;
    var params = new URLSearchParams(window.location.search);
    var id = parseInt(params.get('id'));
    var item = newsData.find(function(n) { return n.id === id; });
    if (!item) {
        container.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px 0">Статья не найдена</p>';
        return;
    }
    document.title = item.title + ' — ФГБУ "УГМС по ДНР"';
    container.innerHTML = `
        <div class="article-meta">
            <span class="article-date">${item.date}</span>
        </div>
        <h1 class="article-title">${item.title}</h1>
        <img src="${item.img}" alt="${item.title}" class="article-img">
        <div class="article-body">${item.text}</div>
        <div class="article-footer">
            <a href="news.html" class="form-btn">← Вернуться к новостям</a>
        </div>
    `;
}

function setupFeedbackForm() {
    var form = document.getElementById('feedbackForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        var name = document.getElementById('fbName').value.trim();
        var email = document.getElementById('fbEmail').value.trim();
        var phone = document.getElementById('fbPhone').value.trim();
        var subject = document.getElementById('fbSubject').value;
        var message = document.getElementById('fbMessage').value.trim();
        if (!name || !email || !message) return;
        var submissions = JSON.parse(localStorage.getItem('feedbackSubmissions') || '[]');
        submissions.push({
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message,
            date: new Date().toLocaleString('ru-RU')
        });
        localStorage.setItem('feedbackSubmissions', JSON.stringify(submissions));
        var msg = document.getElementById('feedbackMsg');
        if (msg) msg.classList.add('visible');
        form.reset();
        setTimeout(function() { if (msg) msg.classList.remove('visible'); }, 4000);
    });
}

function renderFeedbackAdmin() {
    var container = document.getElementById('feedbackList');
    if (!container) return;
    var submissions = JSON.parse(localStorage.getItem('feedbackSubmissions') || '[]');
    if (submissions.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted);font-size:.88rem">Обращений пока нет</p>';
        return;
    }
    container.innerHTML = '<table class="table" style="width:100%">' +
        '<thead><tr><th>Дата</th><th>Имя</th><th>Email</th><th>Тема</th><th>Сообщение</th></tr></thead>' +
        '<tbody>' + submissions.map(function(s) {
            return '<tr><td style="white-space:nowrap">' + s.date + '</td>' +
                '<td>' + s.name + '</td>' +
                '<td>' + s.email + '</td>' +
                '<td>' + s.subject + '</td>' +
                '<td style="max-width:300px;word-break:break-word">' + s.message + '</td></tr>';
        }).join('') + '</tbody></table>';
}

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    renderForecast('donetsk');
    renderNews();
    renderArticle();
    setupTabs();
    setupMobileNav();
    setupTheme();
    setupLogin();
    setupLogout();
    setupActiveNav();
    setupFeedbackForm();
    renderFeedbackAdmin();
});
