// Core Logic for SDG Hub Website Redesign

// Translation Dictionary (Vietnamese & English)
const translations = {
    vi: {
        nav_about_hub: 'Về HUB',
        nav_strategy: 'Chiến Lược',
        nav_stats: 'Chỉ Số',
        nav_goals: '17 SDGs',
        nav_news: 'Tin Tức Xanh',
        nav_vision: 'Khuôn Viên Xanh',
        hero_tag: 'ĐẠI HỌC NGÂN HÀNG TP.HCM - HUB',
        hero_title: 'Nâng Tầm Tài Năng <span class="text-gradient-red">Tỏa Sáng</span>',
        hero_sub: 'HUB kiến tạo hệ sinh thái giáo dục toàn diện giúp người học khám phá nâng tầm tài năng riêng có của mình. Hướng tới Đại học đa lĩnh vực, liên ngành thông minh nằm trong nhóm 500 thế giới THE Impact Ranking.',
        hero_btn_explore: 'Khám phá 17 SDGs',
        hero_btn_report: 'Báo Cáo Bền Vững',
        search_placeholder: 'Tìm tài chính xanh, SDGs, năng lượng sạch...',
        search_btn: 'Tìm Kiếm',
        greeting_morning: 'Chào buổi sáng!',
        greeting_afternoon: 'Chào buổi chiều!',
        greeting_evening: 'Chào buổi tối!',
        greeting_sub: 'Chào mừng bạn đến với Cổng thông tin Xanh & Bền vững HUB.',
        weather_info: 'Thủ Đức: 28°C | Trời dịu mát',
        pillar_tag: '5 TRỤ CỘT CHIẾN LƯỢC',
        pillar_title: 'Mô Hình Chiến Lược HUB Bền Vững',
        pillar_desc: 'Định hướng tích hợp tài chính xanh, quản trị số minh bạch và vận hành học đường xanh thân thiện với môi trường.',
        pillar_1_title: 'Quản Trị Thông Minh',
        pillar_1_desc: 'Số hóa 100% quy trình hành chính (E-Office), tinh gọn bộ máy vận hành đại học minh bạch.',
        pillar_1_metric: 'Hài lòng dịch vụ số',
        pillar_1_val: '98%',
        pillar_2_title: 'Đào Tạo Tài Chính Xanh',
        pillar_2_desc: 'Tiên phong thiết kế và giảng dạy các chương trình đào tạo chuẩn SDGs, Tài chính - Ngân hàng xanh.',
        pillar_2_metric: 'Tích hợp SDGs',
        pillar_2_val: '100%',
        pillar_3_title: 'Nghiên Cứu Tác Động',
        pillar_3_desc: 'Tập trung nghiên cứu liên ngành giải quyết các thách thức xã hội, kinh tế tuần hoàn và công nghệ tài chính.',
        pillar_3_metric: 'ISI/SCOPUS/năm',
        pillar_3_val: '250+',
        pillar_4_title: 'Eco-Smart Campus',
        pillar_4_desc: 'Khuôn viên xanh, thông minh rộng 11ha. Áp dụng năng lượng mặt trời và giảm thiểu rác thải nhựa.',
        pillar_4_metric: 'Mảng xanh bao phủ',
        pillar_4_val: '11ha',
        pillar_5_title: 'Phụng Sự Cộng Đồng',
        pillar_5_desc: 'Phổ cập kỹ năng tài chính cơ bản, hỗ trợ sinh viên yếu thế và phát động các chiến dịch xanh.',
        pillar_5_metric: 'Dự án xã hội',
        pillar_5_val: '50+',
        pillar_special_title: 'Hành Động Ngay!',
        pillar_special_desc: 'Đồng hành cùng HUB trong hành trình kiến tạo thế giới xanh và nâng cao ý thức xã hội.',
        pillar_special_action: 'Xem hành động của HUB',
        stats_tag: 'CHỈ SỐ TÁC ĐỘNG',
        stats_title: 'Minh Chứng Số Cho Sự Phát Triển Bền Vững',
        stats_desc: 'Các dữ liệu thời gian thực chứng minh sự bứt phá của HUB trong xếp hạng quốc tế và các hoạt động bảo vệ môi trường.',
        stats_card_1: 'Xếp hạng (THE Impact)',
        stats_card_2: 'Công Dân Toàn Cầu',
        stats_card_3: 'Eco-Smart Campus',
        stats_card_4: 'Dự Án Cộng Đồng',
        chart_radar_title: 'Mức Độ Tích Hợp SDGs Trong Đào Tạo',
        chart_radar_desc: 'Tỷ lệ lồng ghép các mục tiêu phát triển bền vững (SDGs) theo các chương trình đào tạo.',
        chart_bar_title: 'Sản Lượng Điện Sạch & Cắt Giảm CO2',
        chart_bar_desc: 'Thống kê lượng điện năng lượng mặt trời áp mái tự sản xuất qua các năm (MWh/năm).',
        goals_tag: 'UN AGENDA 2030',
        goals_title: 'Chương Trình Hành Động 17 SDGs Tại HUB',
        goals_desc: 'Chọn một mục tiêu phát triển bền vững dưới đây để xem trực quan các báo cáo khoa học, chương trình học và dự án thực tế của chúng tôi.',
        cabinet_tab_res: 'Nghiên cứu',
        cabinet_tab_teach: 'Giảng dạy',
        cabinet_tab_gov: 'Quản trị',
        cabinet_tab_com: 'Cộng đồng',
        cabinet_view_details: 'Xem chi tiết mục tiêu',
        cabinet_view_evidence: 'Xem tài liệu minh chứng',
        timeline_tag: 'TIN TỨC HOẠT ĐỘNG',
        timeline_title: 'Sáng Kiến Xanh Đang Diễn Ra',
        timeline_all: 'TẤT CẢ',
        read_time: 'phút đọc',
        views: 'lượt xem',
        hubi_greeting: 'HUBI Xin Chào!',
        hubi_sub: 'Trợ lý xanh HUB sẵn sàng hỗ trợ bạn.',
        hubi_welcome_msg: 'Xin chào! Tôi là HUBI, trợ lý ảo về Phát triển Bền vững tại HUB. Bạn muốn tìm hiểu thông tin nào dưới đây?',
        opt_strategy: 'Chiến lược xanh là gì?',
        opt_join: 'Làm thế nào để sinh viên tham gia?',
        opt_canteen: 'Canteen xanh hoạt động ra sao?',
        opt_solar: 'Dự án Điện Mặt Trời Thủ Đức?',
        chatbot_placeholder: 'Nhập câu hỏi của bạn...',
        footer_brand: 'TRƯỜNG ĐẠI HỌC NGÂN HÀNG<br>THÀNH PHỐ HỒ CHÍ MINH',
        footer_hq: 'Trụ sở chính: 36 Tôn Thất Đạm, Q.1, TP.HCM',
        footer_campus1: 'Hàm Nghi: 39 Hàm Nghi, Q.1, TP.HCM',
        footer_campus2: 'Thủ Đức: 56 Hoàng Diệu 2, TP. Thủ Đức',
        footer_learners: 'NGƯỜI HỌC',
        footer_portal: 'Cổng thông tin đào tạo',
        footer_estudent: 'E-Student',
        footer_library: 'Thư viện số HUB',
        footer_staff: 'CBNV & CỰU SV',
        footer_eoffice: 'Hệ thống E-Office',
        footer_hrm: 'Hệ thống HRM',
        footer_alumni: 'HUB Alumni',
        footer_connect: 'KẾT NỐI',
        reports_tag: 'TÀI LIỆU & PHÁT HÀNH',
        reports_title: 'Báo Cáo Phát Triển Bền Vững (SDGs)',
        reports_desc: 'Tải xuống các báo cáo thường niên chính thức của HUB về tích hợp SDGs, cam kết Net Zero và tài chính học đường xanh.',
        rep_annual: 'THƯỜNG NIÊN',
        rep_2025_title: 'Báo Cáo Bền Vững 2025',
        rep_2025_theme: 'Chủ đề: Đại học Số & Xanh hóa',
        rep_2025_pages: '124 Trang',
        rep_2025_desc: 'Báo cáo toàn diện về hành trình chuyển đổi kép Smart & Green Campus tại HUB, lắp đặt 150kWp điện sạch áp mái Thủ Đức và số hóa 100% E-Office.',
        rep_2024_title: 'Báo Cáo Bền Vững 2024',
        rep_2024_theme: 'Chủ đề: Tích Hợp Giáo Dục SDGs',
        rep_2024_pages: '98 Trang',
        rep_2024_desc: 'Chi tiết lộ trình lồng ghép tinh thần tài chính xanh và các mục tiêu phát triển bền vững SDGs vào 100% giáo trình khối ngành Kinh tế và Tài chính.',
        rep_2023_title: 'Báo Cáo Bền Vững 2023',
        rep_2023_theme: 'Chủ đề: Sáng Kiến Xanh Học Đường',
        rep_2023_pages: '86 Trang',
        rep_2023_desc: 'Tài liệu nền tảng đánh giá hiện trạng rác thải rắn học đường, khởi động canteen không nhựa dùng một lần và thành lập trạm tư vấn tâm lý học đường.',
        btn_download: 'Tải Báo Cáo',
        frame_tag: 'CHUẨN MỰC QUỐC TẾ',
        frame_title: 'Khung Nguyên Tắc & Chuẩn Mực Áp Dụng',
        frame_desc: 'HUB cam kết chuẩn hóa và áp dụng các thông lệ quản trị đại học, đo lường tác động xã hội và môi trường theo các bộ tiêu chuẩn uy tín nhất toàn cầu.',
        frame_1_title: 'Bộ Tiêu Chuẩn GRI',
        frame_1_sub: 'Global Reporting Initiative',
        frame_1_desc: 'Khung báo cáo thông dụng nhất toàn cầu để công bố thông tin minh bạch về hiệu suất kinh tế, môi trường và phát triển cộng đồng học đường của HUB.',
        frame_2_title: '17 Mục Tiêu UN SDGs',
        frame_2_sub: 'United Nations Sustainable Goals',
        frame_2_desc: 'Chương trình hành động toàn cầu hướng tới năm 2030, được HUB tích hợp hoàn chỉnh vào 4 trụ cột: Nghiên cứu, Giảng dạy, Quản trị và Phục vụ cộng đồng.',
        frame_3_title: 'Khung TCFD',
        frame_3_sub: 'Climate-Related Disclosures',
        frame_3_desc: 'Tổ chức quản lý các rủi ro và cơ hội liên quan đến biến đổi khí hậu học đường, thúc đẩy hành động thực chất cắt giảm Carbon và chuyển đổi số xanh.'
    },
    en: {
        nav_about_hub: 'About HUB',
        nav_strategy: 'Strategy',
        nav_stats: 'Metrics',
        nav_goals: '17 SDGs',
        nav_news: 'Green News',
        nav_vision: 'Green Campus',
        hero_tag: 'BANKING UNIVERSITY OF HO CHI MINH CITY - HUB',
        hero_title: 'Heightening Unique <span class="text-gradient-red">Brilliance</span>',
        hero_sub: 'HUB creates a holistic education ecosystem helping learners discover and elevate their unique brilliance, striving to be a multidisciplinary smart university in top 500 THE Impact Rankings.',
        hero_btn_explore: 'Explore 17 SDGs',
        hero_btn_report: 'Sustainability Report',
        search_placeholder: 'Search green finance, SDGs, clean energy...',
        search_btn: 'Search',
        greeting_morning: 'Good morning!',
        greeting_afternoon: 'Good afternoon!',
        greeting_evening: 'Good evening!',
        greeting_sub: 'Welcome to HUB Green & Sustainable Portal.',
        weather_info: 'Thu Duc: 28°C | Breezy & Cool',
        pillar_tag: '5 STRATEGIC PILLARS',
        pillar_title: 'HUB Sustainable Strategy Model',
        pillar_desc: 'Steering green finance integration, transparent digital governance, and eco-friendly smart campus operations.',
        pillar_1_title: 'Smart Governance',
        pillar_1_desc: '100% digitization of administrative procedures (E-Office), streamlining transparent operations.',
        pillar_1_metric: 'Digital satisfaction',
        pillar_1_val: '98%',
        pillar_2_title: 'Green Finance Education',
        pillar_2_desc: 'Pioneering in designing and teaching SDGs-aligned and green banking academic curricula.',
        pillar_2_metric: 'SDGs Integration',
        pillar_2_val: '100%',
        pillar_3_title: 'Impact Research',
        pillar_3_desc: 'Focusing on interdisciplinary research addressing social challenges, circular economy, and fintech.',
        pillar_3_metric: 'ISI/SCOPUS / yr',
        pillar_3_val: '250+',
        pillar_4_title: 'Eco-Smart Campus',
        pillar_4_desc: 'A green and smart 11-hectare campus utilizing solar power grid and zero single-use plastic waste.',
        pillar_4_metric: 'Green coverage',
        pillar_4_val: '11ha',
        pillar_5_title: 'Community Service',
        pillar_5_desc: 'Promoting basic financial literacy, supporting disadvantaged students, and initiating green campaigns.',
        pillar_5_metric: 'Social projects',
        pillar_5_val: '50+',
        pillar_special_title: 'Take Action Now!',
        pillar_special_desc: 'Join hands with HUB in the journey of building a green world and raising social awareness.',
        pillar_special_action: 'View HUB Actions',
        stats_tag: 'IMPACT METRICS',
        stats_title: 'Digital Evidence of Sustainability',
        stats_desc: 'Real-time metrics demonstrating HUB\'s breakthrough in international rankings and environmental actions.',
        stats_card_1: 'THE Impact Ranking',
        stats_card_2: 'Global Citizens',
        stats_card_3: 'Eco-Smart Campus',
        stats_card_4: 'Community Projects',
        chart_radar_title: 'SDGs Integration Level in Curriculum',
        chart_radar_desc: 'Percentage of Sustainable Development Goals (SDGs) integration across academic programs.',
        chart_bar_title: 'Clean Energy & CO2 Cut Statistics',
        chart_bar_desc: 'Statistics of rooftop solar electricity self-produced over the years (MWh/year).',
        goals_tag: 'UN AGENDA 2030',
        goals_title: '17 SDGs Action Program at HUB',
        goals_desc: 'Select a sustainable development goal below to view scientific reports, courses, and actual social projects.',
        cabinet_tab_res: 'Research',
        cabinet_tab_teach: 'Teaching',
        cabinet_tab_gov: 'Stewardship',
        cabinet_tab_com: 'Outreach',
        cabinet_view_details: 'View goal details',
        cabinet_view_evidence: 'View Evidence Documents',
        timeline_tag: 'GREEN INITIATIVES',
        timeline_title: 'Active Green Initiatives',
        timeline_all: 'ALL',
        read_time: 'min read',
        views: 'views',
        hubi_greeting: 'Hi from HUBI!',
        hubi_sub: 'HUB Green Assistant is online.',
        hubi_welcome_msg: 'Hello! I am HUBI, your virtual assistant on Sustainable Development at HUB. What would you like to explore today?',
        opt_strategy: 'What is the Green Strategy?',
        opt_join: 'How can students participate?',
        opt_canteen: 'How does Green Canteen work?',
        opt_solar: 'Thu Duc Rooftop Solar Project?',
        chatbot_placeholder: 'Type your question...',
        footer_brand: 'BANKING UNIVERSITY OF<br>HO CHI MINH CITY - HUB',
        footer_hq: 'Headquarters: 36 Ton That Dam, Dist.1, HCMC',
        footer_campus1: 'Ham Nghi Office: 39 Ham Nghi, Dist.1, HCMC',
        footer_campus2: 'Thu Duc Campus: 56 Hoang Dieu 2, Thu Duc, HCMC',
        footer_learners: 'LEARNERS',
        footer_portal: 'Academic Portal',
        footer_estudent: 'E-Student Services',
        footer_library: 'HUB Digital Library',
        footer_staff: 'STAFF & ALUMNI',
        footer_eoffice: 'E-Office System',
        footer_hrm: 'HRM Directory',
        footer_alumni: 'HUB Alumni Network',
        footer_connect: 'CONNECT',
        reports_tag: 'REPORTS & PUBLICATIONS',
        reports_title: 'Sustainable Development Reports (SDGs)',
        reports_desc: 'Download HUB\'s official annual reports on SDGs integration, Net Zero commitments, and green school finance.',
        rep_annual: 'ANNUAL',
        rep_2025_title: 'Sustainability Report 2025',
        rep_2025_theme: 'Theme: Smart & Green University',
        rep_2025_pages: '124 Pages',
        rep_2025_desc: 'Comprehensive report on HUB\'s twin Smart & Green Campus transition, launching 150kWp rooftop solar power and digitizing 100% E-Office.',
        rep_2024_title: 'Sustainability Report 2024',
        rep_2024_theme: 'Theme: SDGs Education Integration',
        rep_2024_pages: '98 Pages',
        rep_2024_desc: 'Detailed blueprint of integrating green finance and SDGs principles into 100% of Economics and Finance curricula.',
        rep_2023_title: 'Sustainability Report 2023',
        rep_2023_theme: 'Theme: Campus Green Initiatives',
        rep_2023_pages: '86 Pages',
        rep_2023_desc: 'Foundational document assessing campus solid waste, establishing single-use plastic free canteens, and launching counseling stations.',
        btn_download: 'Download PDF',
        frame_tag: 'GLOBAL STANDARDS',
        frame_title: 'Applied Frameworks & Compliance standards',
        frame_desc: 'HUB commits to standardizing and adopting smart university stewardship, measuring environmental and societal impacts using the world\'s most trusted standards.',
        frame_1_title: 'GRI Standards',
        frame_1_sub: 'Global Reporting Initiative',
        frame_1_desc: 'The most widely adopted reporting framework globally to disclose transparent metrics on HUB\'s economic, environmental, and outreach performances.',
        frame_2_title: '17 UN SDGs',
        frame_2_sub: 'United Nations Sustainable Goals',
        frame_2_desc: 'The 2030 global agenda integrated fully into HUB\'s four academic domains: Research, Teaching, Stewardship, and Community Service.',
        frame_3_title: 'TCFD Framework',
        frame_3_sub: 'Climate-Related Disclosures',
        frame_3_desc: 'Managing climate risks and resource opportunities across campus operations, driving practical actions for carbon abatement and green digitization.'
    }
};

// Global State
let currentLang = 'vi';
let activeSdgId = 1;
let activeCabinetTab = 'Nghiên cứu';

// Simulated Weather and greeting depending on local time
function initWeatherGreeting() {
    const today = new Date();
    const hour = today.getHours();
    let greetingKey = 'greeting_evening';
    let iconClass = 'bi-moon-stars-fill';

    if (hour >= 5 && hour < 12) {
        greetingKey = 'greeting_morning';
        iconClass = 'bi-sun-fill';
    } else if (hour >= 12 && hour < 18) {
        greetingKey = 'greeting_afternoon';
        iconClass = 'bi-cloud-sun-fill';
    }

    const greetingTitleEl = document.getElementById('greeting-title');
    const weatherIconEl = document.getElementById('weather-icon');
    
    if (greetingTitleEl) {
        greetingTitleEl.textContent = translations[currentLang][greetingKey];
    }
    if (weatherIconEl) {
        weatherIconEl.innerHTML = `<i class="bi ${iconClass} weather-icon"></i>`;
    }
}

// Language Switch Management
function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('hub_sdg_lang', lang);
    document.documentElement.lang = lang;

    // Redraw all i18n text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key];
        }
    });

    // Translate elements with placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.setAttribute('placeholder', translations[currentLang][key]);
        }
    });

    // Update language button visual indicators
    const langSwitchBtn = document.getElementById('lang-switch-btn');
    if (langSwitchBtn) {
        langSwitchBtn.textContent = currentLang === 'vi' ? 'EN' : 'VI';
    }

    // Refresh dynamically rendered widgets
    initWeatherGreeting();
    renderSdgCabinet();
    translateNewsSection();
    
    // Update charts if labels need translating
    updateChartsLanguage();
}

// Forced Default Light Theme (Dark mode toggle disabled)
function initTheme() {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('hub_sdg_theme', 'light');
}

function updateThemeIcon(theme) {
    // No-op since theme toggle is removed
}

// SDG Interactive Grid Setup
function initSdgInteractive() {
    const gridLayout = document.getElementById('sdg-grid');
    if (!gridLayout) return;

    // Render SDG grid buttons dynamically
    gridLayout.innerHTML = '';
    for (let id = 1; id <= 17; id++) {
        const sdg = sdgData[id];
        const btn = document.createElement('button');
        btn.className = `sdg-card-btn ${id === activeSdgId ? 'active' : ''}`;
        btn.setAttribute('data-sdg-id', id);
        
        // Convert shadow color based on SDG branding hex
        btn.style.setProperty('--sdg-border-color', sdg.color);
        btn.style.setProperty('--sdg-shadow-color', sdg.color + '40'); // 25% alpha opacity
        
        // We use beautiful local images for SDGs icon. If not found, fall back to placeholders
        btn.innerHTML = `<img src="assets/sdg-${id}.png" alt="SDG ${id}" onerror="this.src='https://raw.githubusercontent.com/UNStats/SDGs-Images/master/sdg-${id}.png'">`;
        
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sdg-card-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeSdgId = id;
            renderSdgCabinet();
        });
        
        gridLayout.appendChild(btn);
    }

    // Render initial cabinet
    renderSdgCabinet();

    // Setup Cabinet Tabs Event listeners
    document.querySelectorAll('.sdg-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sdg-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Map tab attribute or text
            const tabName = btn.getAttribute('data-tab');
            activeCabinetTab = tabName;
            renderCabinetEvidenceList();
        });
    });
}

// Render SDG Cabinet Details
function renderSdgCabinet() {
    const sdg = sdgData[activeSdgId];
    if (!sdg) return;

    const cabinet = document.getElementById('sdg-cabinet');
    const cabinetIcon = document.getElementById('cabinet-icon');
    const cabinetTitle = document.getElementById('cabinet-title');
    const cabinetDesc = document.getElementById('cabinet-desc');
    const cabinetDetailLink = document.getElementById('cabinet-detail-link');
    const cabinetEvidenceLink = document.getElementById('cabinet-evidence-link');

    if (!cabinet) return;

    // Apply color styling variables to cabinet card
    cabinet.style.setProperty('--primary-sdg-color', sdg.color);
    
    // Set headers
    if (cabinetIcon) {
        cabinetIcon.src = `assets/sdg-${activeSdgId}.png`;
        cabinetIcon.onerror = function() {
            this.src = `https://raw.githubusercontent.com/UNStats/SDGs-Images/master/sdg-${activeSdgId}.png`;
        };
    }
    if (cabinetTitle) cabinetTitle.textContent = currentLang === 'vi' ? sdg.titleVi.toUpperCase() : sdg.titleEn.toUpperCase();
    if (cabinetDesc) cabinetDesc.textContent = currentLang === 'vi' ? sdg.descVi : sdg.descEn;
    
    if (cabinetDetailLink) {
        cabinetDetailLink.style.setProperty('--primary-sdg-color', sdg.color);
        cabinetDetailLink.href = `goal.html?id=${activeSdgId}`;
        
        // Translate view detail label inside button
        const linkText = cabinetDetailLink.querySelector('.link-text-btn');
        if (linkText) {
            linkText.textContent = translations[currentLang]['cabinet_view_details'];
        }
    }

    if (cabinetEvidenceLink) {
        cabinetEvidenceLink.style.borderColor = sdg.color;
        cabinetEvidenceLink.style.color = sdg.color;
        // Point to the local subpage with query param to open the simulated offline document modal automatically
        cabinetEvidenceLink.href = `goal.html?id=${activeSdgId}&openEvidence=true`;
        
        // Translate label
        const evidenceText = cabinetEvidenceLink.querySelector('span');
        if (evidenceText) {
            evidenceText.textContent = translations[currentLang]['cabinet_view_evidence'];
        }
    }

    // Update SDG specific tabs names
    const tabs = document.querySelectorAll('.sdg-tab-btn');
    if (tabs.length === 4) {
        tabs[0].innerHTML = `<i class="bi bi-journal-text"></i> ` + translations[currentLang]['cabinet_tab_res'];
        tabs[0].setAttribute('data-tab', 'Nghiên cứu');
        
        tabs[1].innerHTML = `<i class="bi bi-book"></i> ` + translations[currentLang]['cabinet_tab_teach'];
        tabs[1].setAttribute('data-tab', 'Giảng dạy');
        
        tabs[2].innerHTML = `<i class="bi bi-sliders"></i> ` + translations[currentLang]['cabinet_tab_gov'];
        tabs[2].setAttribute('data-tab', 'Quản trị');
        
        tabs[3].innerHTML = `<i class="bi bi-globe"></i> ` + translations[currentLang]['cabinet_tab_com'];
        tabs[3].setAttribute('data-tab', 'Cộng đồng');
    }

    renderCabinetEvidenceList();
}

function renderCabinetEvidenceList() {
    const sdg = sdgData[activeSdgId];
    const container = document.getElementById('cabinet-evidence-container');
    if (!sdg || !container) return;

    // Fetch evidence for active tab
    const items = sdg.evidence[activeCabinetTab] || [];
    
    // Add smooth fade out/in effect
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = '';
        if (items.length === 0) {
            container.innerHTML = `<div class="text-center py-4 text-muted">No evidence submitted yet.</div>`;
        } else {
            items.forEach(item => {
                const text = currentLang === 'vi' ? item.vi : item.en;
                const div = document.createElement('div');
                div.className = 'evidence-item animate-in';
                div.innerHTML = `
                    <i class="bi bi-check-circle-fill evidence-item-icon"></i>
                    <p>${text}</p>
                `;
                container.appendChild(div);
            });
        }
        container.style.opacity = '1';
    }, 150);
}

// Search Filter functionality for 17 SDGs grid
function initSdgSearch() {
    const searchInput = document.getElementById('hero-search-input');
    const searchBtn = document.getElementById('hero-search-btn');

    function executeSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (query === '') {
            // Restore all
            document.querySelectorAll('.sdg-card-btn').forEach(btn => {
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'all';
            });
            return;
        }

        document.querySelectorAll('.sdg-card-btn').forEach(btn => {
            const id = btn.getAttribute('data-sdg-id');
            const sdg = sdgData[id];
            
            const matchesVi = sdg.titleVi.toLowerCase().includes(query) || sdg.descVi.toLowerCase().includes(query);
            const matchesEn = sdg.titleEn.toLowerCase().includes(query) || sdg.descEn.toLowerCase().includes(query);

            if (matchesVi || matchesEn) {
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'all';
            } else {
                btn.style.opacity = '0.15';
                btn.style.pointerEvents = 'none';
            }
        });

        // Auto jump/scroll to SDGs grid section
        const targetSection = document.getElementById('sdg-goals');
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') executeSearch();
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', executeSearch);
    }
}

// Number Count Up Animation for Stats when in viewport
function initCountUp() {
    if (typeof IntersectionObserver === 'undefined') {
        document.querySelectorAll('.counter-number').forEach(num => {
            const target = num.getAttribute('data-target');
            if (target) num.textContent = parseInt(target).toLocaleString();
        });
        return;
    }
    const options = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const duration = 1800; // ms
                const start = 0;
                const stepTime = Math.abs(Math.floor(duration / target));
                
                let current = start;
                const timer = setInterval(() => {
                    current += Math.ceil(target / 45); // increment factor
                    if (current >= target) {
                        el.textContent = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        el.textContent = current.toLocaleString();
                    }
                }, 20);

                // Progress indicators animation
                const progressFill = el.closest('.counter-card')?.querySelector('.progress-bar-fill');
                if (progressFill) {
                    const width = progressFill.getAttribute('data-width');
                    progressFill.style.width = width;
                }

                observer.unobserve(el);
            }
        });
    }, options);

    document.querySelectorAll('.counter-number').forEach(num => {
        observer.observe(num);
    });
}

// News and Initiatives Section Mockup Data
const newsData = [
    {
        tagVi: '#SDG 13: Hành động khí hậu',
        tagEn: '#SDG 13: Climate Action',
        titleVi: 'HUB Xanh hóa: Gửi 1.000 sinh viên trồng rừng phòng hộ ngập mặn',
        titleEn: 'HUB Greening: 1,000 students join mangrove forest protection',
        descVi: 'Hành động thực tế hướng ứng tuần lễ đa dạng sinh học và biến đổi khí hậu tại mặt trận Cần Giờ của tuổi trẻ HUB.',
        descEn: 'Practical activities response to biodiversity and climate action week at Can Gio front by HUB youth.',
        contentVi: 'Nhằm hưởng ứng Tuần lễ Đa dạng sinh học và các sáng kiến hành động vì khí hậu toàn cầu, hơn 1.000 bạn đoàn viên, thanh niên của Trường Đại học Ngân hàng TP.HCM (HUB) đã ra quân tại mặt trận rừng phòng hộ ngập mặn Cần Giờ. Hoạt động thực tế này đã đóng góp trồng mới và chăm sóc hơn 2.000 cây đước, bần tại khu sinh quyển ngập mặn lớn nhất TP.HCM. Thông qua chuyến đi trải nghiệm xanh này, sinh viên HUB không chỉ được cống hiến sức trẻ bảo vệ lá phổi xanh của thành phố mà còn được nâng cao ý thức về tầm quan trọng của hệ sinh thái đất ngập nước đối với việc giảm thiểu tác động của thiên tai và biến đổi khí hậu.',
        contentEn: 'In response to Biodiversity Week and global climate action initiatives, more than 1,000 youth union members and students of the Banking University of HCMC (HUB) set off at the Can Gio mangrove forest protection front. This practical action contributed to planting and caring for more than 2,000 mangrove trees in the largest wetland biosphere reserve in HCMC. Through this green experience trip, HUB students not only contributed their youth to protect the city\'s green lung but also raised awareness of the importance of wetland ecosystems in mitigating the impact of natural disasters and climate change.',
        img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600',
        date: '25/05/2026',
        read: 5,
        views: 1205,
        year: 2026
    },
    {
        tagVi: '#SDG 7: Năng lượng sạch',
        tagEn: '#SDG 7: Clean Energy',
        titleVi: 'Khánh thành trạm điện mặt trời áp mái 150kWp tại Thủ Đức',
        titleEn: 'Inauguration of 150kWp Rooftop Solar Station in Thu Duc',
        descVi: 'HUB chính thức vận hành hệ thống năng lượng tái tạo thông minh, cắt giảm trực tiếp 45 tấn khí thải CO2 mỗi năm.',
        descEn: 'HUB officially operates the smart renewable energy system, directly cutting 45 tons of CO2 emissions annually.',
        contentVi: 'Trường Đại học Ngân hàng TP.HCM đã chính thức khánh thành và đưa vào vận hành hệ thống trạm điện mặt trời áp mái thông minh công suất 150kWp tại cơ sở 2 Thủ Đức và Quận 1. Đây là một bước tiến quan trọng trong lộ trình xây dựng mô hình trường học xanh Eco-Smart Campus của nhà trường. Hệ thống pin năng lượng mặt trời áp mái chất lượng cao này dự kiến sản sinh sản lượng điện tự cung cấp hơn 30% tổng lượng điện năng sử dụng tại các giảng đường lớn, trực tiếp cắt giảm đến 45 tấn khí thải Carbon nhà kính (CO2) phát thải vào khí quyển mỗi năm, góp phần tích cực hiện thực hóa cam kết Net-Zero học đường.',
        contentEn: 'Banking University of HCMC has officially inaugurated and operated a smart rooftop solar power system with a capacity of 150kWp at Campus 2 Thu Duc and District 1. This is an important step in the school\'s roadmap to build a green Eco-Smart Campus model. This high-quality rooftop solar panel system is expected to generate self-supplied power of over 30% of total electricity consumed at major lecture halls, directly cutting up to 45 tons of carbon greenhouse emissions (CO2) annually, contributing to the campus Net-Zero commitments.',
        img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600',
        date: '12/04/2026',
        read: 4,
        views: 894,
        year: 2026
    },
    {
        tagVi: '#SDG 4: Giáo dục chất lượng',
        tagEn: '#SDG 4: Quality Education',
        titleVi: 'Hội thảo Fintech & Tài chính xanh Quốc tế HUB 2026',
        titleEn: 'HUB International Fintech & Green Finance Forum 2026',
        descVi: 'Quy tụ hơn 150 học giả hàng đầu khu vực chia sẻ các giải pháp tích hợp tiêu chuẩn SDGs vào dịch vụ tài chính số.',
        descEn: 'Gathering over 150 regional scholars to share integration strategies of SDGs in digital finance.',
        contentVi: 'Diễn đàn Khoa học Quốc tế về Fintech và Tài chính Xanh HUB 2026 đã quy tụ thành công hơn 150 học giả, chuyên gia tài chính và đại diện các tổ chức quốc tế hàng đầu khu vực. Các phiên thảo luận tập trung chia sẻ các giải pháp tích hợp tiêu chuẩn SDGs vào các dịch vụ tài chính số, quản trị rủi ro định lượng tích hợp, và định hướng đào tạo nguồn nhân lực công nghệ tài chính xanh chất lượng cao. Diễn đàn là cầu nối tri thức quan trọng giúp HUB khẳng định vị thế nghiên cứu khoa học có tác động xã hội lớn, đóng góp vào chiến lược phát triển kinh tế tuần hoàn và tài chính bền vững của đất nước.',
        contentEn: 'The HUB International Fintech & Green Finance Forum 2026 successfully gathered over 150 scholars, financial experts, and representatives of leading international organizations. The discussion sessions focused on sharing solutions to integrate SDGs standards into digital financial services, integrated quantitative risk management, and training high-quality green financial technology human resources. The forum is an important knowledge bridge helping HUB confirm its position in high-impact scientific research, contributing to the country\'s circular economy and sustainable finance strategy.',
        img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=600',
        date: '02/03/2026',
        read: 6,
        views: 1450,
        year: 2026
    },
    {
        tagVi: '#SDG 12: Tiêu dùng bền vững',
        tagEn: '#SDG 12: Consumption',
        titleVi: 'Ra mắt Canteen không rác nhựa dùng 1 lần (Zero single-use plastic)',
        titleEn: 'Launching Canteen with zero single-use plastic waste',
        descVi: 'HUB cam kết thay thế toàn bộ ly nhựa, hộp xốp bằng sản phẩm bã mía sinh học phân hủy tại tất cả canteen.',
        descEn: 'HUB commits to replace all plastic cups and containers with sugarcane bagasse compostable items in canteens.',
        contentVi: 'Nằm trong chuỗi các hoạt động hành động vì mục tiêu tiêu dùng và sản xuất bền vững (SDG 12), hệ thống canteen của HUB chính thức phát động chiến dịch Canteen không rác thải nhựa dùng một lần. Nhà trường cam kết loại bỏ hoàn toàn các loại ly nhựa, hộp xốp dùng một lần và thay thế bằng 100% sản phẩm từ bã mía tự hủy sinh học. Đồng thời, chương trình áp dụng chính sách ưu đãi giảm ngay 2.000đ trên hóa đơn nước uống đối với các bạn sinh viên và giảng viên tự mang theo bình giữ nhiệt, ly cốc cá nhân khi mua hàng tại canteen.',
        contentEn: 'Part of the series of actions for sustainable consumption and production goals (SDG 12), the HUB canteen system officially launched the Zero Single-Use Plastic Canteen campaign. The university commits to completely eliminating single-use plastic cups and styrofoam boxes, replacing them with 100% biodegradable sugarcane bagasse products. Additionally, the program applies a discount policy of 2,000 VND on drink bills for students and staff who bring their own personal reusable tumblers or cups.',
        img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600',
        date: '15/10/2025',
        read: 4,
        views: 955,
        year: 2025
    },
    {
        tagVi: '#SDG 12: Tiêu dùng bền vững',
        tagEn: '#SDG 12: Consumption',
        titleVi: 'Ngày hội Sách cũ & Đổi Pin lấy sen đá tại cơ sở Thủ Đức',
        titleEn: 'Old Books Fair & Swap Batteries for Succulents at Thu Duc',
        descVi: 'Chiến dịch thu gom pin cũ độc hại và trao đổi hàng ngàn đầu sách giáo trình, tạo vòng đời tuần hoàn bền vững.',
        descEn: 'A campaign collecting hazardous batteries and swapping thousands of textbook copies for sustainability.',
        contentVi: 'Nhằm giảm thiểu việc xả thải pin cũ độc hại ra môi trường đất, nước và khuyến khích văn hóa đọc chia sẻ tài liệu bền vững, Đoàn Thanh niên HUB đã tổ chức Ngày hội Sách cũ & Đổi Pin lấy sen đá tại khuôn viên giảng đường cơ sở Thủ Đức. Sự kiện thu hút hơn 2.500 lượt sinh viên tham gia, thu gom thành công hơn 6.000 viên pin đã qua sử dụng bàn giao cho đơn vị xử lý rác thải nguy hại. Đồng thời, hơn 1.500 đầu sách giáo trình cũ đã tìm thấy chủ nhân mới, thúc đẩy mô hình kinh tế tuần hoàn trong môi trường học đường.',
        contentEn: 'To minimize hazardous battery waste in soil and water and promote a sustainable sharing library culture, the HUB Youth Union hosted the Old Books Fair & Swap Batteries for Succulents at the Thu Duc campus. The event drew over 2,500 students, successfully collecting over 6,000 used batteries for hazard treatment partners. Meanwhile, over 1,500 textbook copies found new owners, enhancing circular economy principles on campus.',
        img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600',
        date: '18/11/2024',
        read: 3,
        views: 1120,
        year: 2024
    },
    {
        tagVi: '#SDG 4: Giáo dục chất lượng',
        tagEn: '#SDG 4: Quality Education',
        titleVi: 'Khởi động chương trình HUB Green Mentoring học tập xanh',
        titleEn: 'Launching HUB Green Mentoring program',
        descVi: 'Dự án học thuật kết nối sinh viên giỏi trợ giúp học tập cho bạn học, hướng tới nâng tầm chất lượng giáo dục đa ngành.',
        descEn: 'An academic project connecting high-achieving mentors to support peers for quality education goals.',
        contentVi: 'Chương trình HUB Green Mentoring chính thức được ra mắt với mục tiêu xây dựng một cộng đồng học tập tương trợ, số hóa và bền vững. Hơn 200 sinh viên xuất sắc từ các khoa Tài chính - Ngân hàng, Luật, và Công nghệ thông tin đã đăng ký làm Mentor trợ giảng offline và online cho các bạn sinh viên khóa dưới. Dự án giúp giải đáp các khó khăn học thuật, chia sẻ phương pháp nghiên cứu khoa học bền vững và góp phần nâng cao chất lượng học tập thực chất trong toàn trường.',
        contentEn: 'The HUB Green Mentoring program was officially launched to construct a smart and sustainable academic support community. Over 200 outstanding student mentors from Banking, Law, and IT departments volunteered to assist junior peers offline and online. The program addresses academic struggles, shares sustainable scientific research methods, and improves actual education quality across the campus.',
        img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600',
        date: '05/09/2024',
        read: 4,
        views: 890,
        year: 2024
    },
    {
        tagVi: '#SDG 7: Năng lượng sạch',
        tagEn: '#SDG 7: Clean Energy',
        titleVi: 'Chiến dịch giảng đường xanh Net-Zero: Lắp đặt 100% bóng đèn LED tiết kiệm điện',
        titleEn: 'Net-Zero Lecture Halls: 100% LED energy-saving upgrade',
        descVi: 'HUB thay thế toàn bộ hệ thống chiếu sáng giảng đường bằng đèn LED tiết kiệm điện năng tiêu thụ.',
        descEn: 'HUB completes a campus-wide lighting upgrade to smart, energy-saving LED systems.',
        contentVi: 'Thực hiện cam kết Net-Zero học đường và bảo vệ môi trường, Ban Quản trị Cơ sở vật chất HUB đã hoàn thành chiến dịch thay thế toàn bộ hệ thống chiếu sáng giảng đường cũ sang đèn LED tiết kiệm điện thế hệ mới tại 3 cơ sở. Dự án giúp tối ưu hóa hiệu quả chiếu sáng, cải thiện môi trường học tập thị giác cho sinh viên, đồng thời giảm lượng điện năng tiêu thụ cho hoạt động chiếu sáng lên đến 40% mỗi năm, trực tiếp đóng góp vào mục tiêu phát thải rác thấp của nhà trường.',
        contentEn: 'Fulfilling the green campus Net-Zero commitment, the HUB Facilities Management completed a major upgrade replacing all traditional light fixtures with energy-saving smart LED lights across 3 campuses. This project optimizes illumination efficiency, improves visual study environments for students, and cuts annual lighting energy costs by up to 40%, directly serving campus low-carbon initiatives.',
        img: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=600',
        date: '22/10/2023',
        read: 3,
        views: 742,
        year: 2023
    },
    {
        tagVi: '#SDG 3: Sức khỏe & Hạnh phúc',
        tagEn: '#SDG 3: Good Health',
        titleVi: 'Giải chạy sinh viên HUB Green Run vì sức khỏe cộng đồng',
        titleEn: 'HUB Green Run student marathon for public health',
        descVi: 'Sự kiện thể thao thường niên thu hút hơn 3.000 sinh viên và cán bộ tham gia rèn luyện thể chất.',
        descEn: 'Annual athletic run attracting over 3,000 students and staff to promote fitness and well-being.',
        contentVi: 'Giải chạy việt dã HUB Green Run 2023 đã diễn ra vô cùng sôi nổi tại khuôn viên giảng đường cơ sở Thủ Đức xanh mát. Với thông điệp "Khỏe thể chất - Xanh tương lai", sự kiện thu hút hơn 3.000 vận động viên tham gia chạy cự ly 5km và 10km. Mỗi cự ly hoàn thành của vận động viên đã đóng góp trực tiếp vào quỹ trồng cây xanh đô thị và an sinh xã hội học đường của HUB, giúp nâng cao phong trào thể dục thể thao lành mạnh và ý thức vì cộng đồng của tuổi trẻ HUB.',
        contentEn: 'The HUB Green Run 2023 marathon took place vibrantly around the verdant spaces of the Thu Duc campus. Carrying the message "Fit Body - Green Future", the athletic event gathered over 3,000 runners completing 5km and 10km challenges. Every finished run contributed funds to HUB urban tree planting campaigns and student welfare funds, boosting fitness movements and public service spirit.',
        img: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600',
        date: '15/04/2023',
        read: 4,
        views: 1320,
        year: 2023
    }
];

let activeTimelineYear = 2026;

function initTimeline() {
    const stepsContainer = document.querySelector('.timeline-steps');
    if (!stepsContainer) return;

    // Bind event clicks on timeline step elements
    document.querySelectorAll('.timeline-step').forEach(step => {
        step.addEventListener('click', () => {
            document.querySelectorAll('.timeline-step').forEach(s => s.classList.remove('active'));
            step.classList.add('active');
            activeTimelineYear = parseInt(step.getAttribute('data-year'));
            renderNewsTimeline();
        });
    });

    renderNewsTimeline();
}

function renderNewsTimeline() {
    const newsGrid = document.getElementById('news-grid');
    if (!newsGrid) return;

    // Filter news by year
    const filteredNews = newsData.filter(news => news.year === activeTimelineYear);

    newsGrid.style.opacity = '0';
    setTimeout(() => {
        newsGrid.innerHTML = '';
        if (filteredNews.length === 0) {
            newsGrid.innerHTML = `<div class="col-12 text-center text-muted py-5">Không có tin tức nào trong năm này.</div>`;
        } else {
            filteredNews.forEach(news => {
                const col = document.createElement('div');
                col.className = 'col-lg-4 col-md-6 mb-4 animate-in';
                
                const tag = currentLang === 'vi' ? news.tagVi : news.tagEn;
                const title = currentLang === 'vi' ? news.titleVi : news.titleEn;
                const desc = currentLang === 'vi' ? news.descVi : news.descEn;

                col.innerHTML = `
                    <div class="glass-card news-item-card" style="cursor: pointer;">
                        <div class="news-img-box">
                            <img src="${news.img}" alt="${title}" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600'">
                            <span class="news-tag-badge">${tag}</span>
                        </div>
                        <div class="news-content-box">
                            <div>
                                <div class="news-meta">
                                    <span><i class="bi bi-calendar-event me-1"></i> ${news.date}</span>
                                    <span><i class="bi bi-clock me-1"></i> ${news.read} ${translations[currentLang]['read_time']}</span>
                                </div>
                                <h4 class="news-title">${title}</h4>
                                <p class="news-excerpt">${desc}</p>
                            </div>
                            <div class="news-footer">
                                <span>${translations[currentLang]['views']}: ${news.views}</span>
                                <i class="bi bi-arrow-right fs-5"></i>
                            </div>
                        </div>
                    </div>
                `;
                
                // Bind click event to open details modal
                col.querySelector('.news-item-card').addEventListener('click', () => {
                    openNewsDetails(news);
                });

                newsGrid.appendChild(col);
            });
        }
        newsGrid.style.opacity = '1';
    }, 150);
}

function translateNewsSection() {
    renderNewsTimeline();
}

// Open News Details Modal
function openNewsDetails(news) {
    const modal = document.getElementById('newsModal');
    const modalTitle = document.getElementById('news-modal-title');
    const modalBadge = document.getElementById('news-modal-badge');
    const modalImg = document.getElementById('news-modal-img');
    const modalDate = document.getElementById('news-modal-date');
    const modalRead = document.getElementById('news-modal-read');
    const modalViews = document.getElementById('news-modal-views');
    const modalContent = document.getElementById('news-modal-content');

    if (!modal) return;

    // Set content based on language
    const title = currentLang === 'vi' ? news.titleVi : news.titleEn;
    const tag = currentLang === 'vi' ? news.tagVi : news.tagEn;
    const desc = currentLang === 'vi' ? news.contentVi : news.contentEn;

    if (modalTitle) modalTitle.textContent = title;
    if (modalBadge) modalBadge.textContent = tag;
    if (modalImg) {
        modalImg.src = news.img;
        modalImg.onerror = function() {
            this.src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600';
        };
    }
    if (modalDate) modalDate.textContent = news.date;
    if (modalRead) modalRead.textContent = `${news.read} ${translations[currentLang]['read_time']}`;
    if (modalViews) modalViews.textContent = news.views.toLocaleString();
    if (modalContent) modalContent.innerHTML = `<p>${desc}</p>`;

    modal.classList.add('open');
}

function initNewsModal() {
    const modal = document.getElementById('newsModal');
    const closeBtn = document.getElementById('closeNewsModal');
    
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('open');
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
            }
        });
    }
}

// Chart.js High Fidelity Visualization Charts Setup
let radarChart, barChart;

function initCharts() {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js is not loaded. Skipping chart initialization.');
        return;
    }
    const radarCtx = document.getElementById('chart-radar');
    const barCtx = document.getElementById('chart-bar');

    if (radarCtx) {
        const data = {
            labels: currentLang === 'vi' 
                ? ['Chương trình Chuẩn', 'Chất lượng cao / Tiếng Anh', 'Cử nhân Quốc tế', 'Sau Đại học']
                : ['Standard Programs', 'High-Quality / English', 'International Bachelor', 'Postgraduate'],
            datasets: [
                {
                    label: currentLang === 'vi' ? 'Hiện tại (%)' : 'Current Level (%)',
                    data: [70, 80, 65, 60],
                    fill: true,
                    backgroundColor: 'rgba(23, 55, 110, 0.15)',
                    borderColor: '#17376e',
                    pointBackgroundColor: '#17376e',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#17376e'
                },
                {
                    label: currentLang === 'vi' ? 'Mục tiêu 2030 (%)' : '2030 Target (%)',
                    data: [95, 100, 90, 85],
                    fill: true,
                    backgroundColor: 'rgba(155, 27, 34, 0.15)',
                    borderColor: '#9b1b22',
                    pointBackgroundColor: '#9b1b22',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#9b1b22'
                }
            ]
        };

        radarChart = new Chart(radarCtx, {
            type: 'radar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            color: '#17376e',
                            font: { family: 'Inter', size: 11, weight: '700' },
                            boxWidth: 12,
                            padding: 10
                        }
                    }
                },
                scales: {
                    r: {
                        angleLines: { color: 'rgba(15, 23, 42, 0.08)' },
                        grid: { color: 'rgba(15, 23, 42, 0.08)' },
                        pointLabels: {
                            color: '#17376e',
                            font: { family: 'Inter', size: 11, weight: '700' }
                        },
                        ticks: {
                            color: '#475569',
                            backdropColor: 'transparent',
                            showLabelBackdrop: false
                        }
                    }
                }
            }
        });
    }

    if (barCtx) {
        barChart = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['2023', '2024', '2025', '2026 (Est)'],
                datasets: [
                    {
                        label: currentLang === 'vi' ? 'Điện mặt trời (MWh)' : 'Solar Power (MWh)',
                        data: [15, 30, 75, 120],
                        backgroundColor: '#22c55e',
                        borderRadius: 6,
                    },
                    {
                        label: currentLang === 'vi' ? 'Khí thải giảm thiểu (Tấn CO2)' : 'CO2 Reduced (Tons)',
                        data: [9, 18, 45, 72],
                        backgroundColor: '#17376e',
                        borderRadius: 6,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#17376e', font: { family: 'Inter', weight: '700' } }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(15, 23, 42, 0.06)' },
                        ticks: { color: '#475569', font: { family: 'Inter', weight: '600' } }
                    },
                    y: {
                        grid: { color: 'rgba(15, 23, 42, 0.06)' },
                        ticks: { color: '#475569', font: { family: 'Inter', weight: '600' } }
                    }
                }
            }
        });
    }
}

function updateChartsLanguage() {
    if (radarChart) {
        radarChart.data.labels = currentLang === 'vi' 
            ? ['Chương trình Chuẩn', 'Chất lượng cao / Tiếng Anh', 'Cử nhân Quốc tế', 'Sau Đại học']
            : ['Standard Programs', 'High-Quality / English', 'International Bachelor', 'Postgraduate'];
        radarChart.data.datasets[0].label = currentLang === 'vi' ? 'Hiện tại (%)' : 'Current Level (%)';
        radarChart.data.datasets[1].label = currentLang === 'vi' ? 'Mục tiêu 2030 (%)' : '2030 Target (%)';
        radarChart.update();
    }

    if (barChart) {
        barChart.data.datasets[0].label = currentLang === 'vi' ? 'Điện mặt trời (MWh)' : 'Solar Power (MWh)';
        barChart.data.datasets[1].label = currentLang === 'vi' ? 'Khí thải giảm thiểu (Tấn CO2)' : 'CO2 Reduced (Tons)';
        barChart.update();
    }
}

// Interactive Mascot Helper (Hubi Chatbot Widget)
const hubiFAQs = {
    'opt_strategy': {
        vi: 'Chiến lược HUB Bền vững định hình 5 trụ cột phát triển: Smart Governance (Quản trị đại học số hóa), Green Finance Education (Tiên phong giảng dạy SDGs), Impact Research (Nghiên cứu vị xã hội), Eco-Smart Campus (Môi trường 11ha xanh rác thải bằng không) và Community Service (Trách nhiệm và phổ cập tài chính toàn diện).',
        en: 'HUB Sustainable Strategy builds on 5 core pillars: Smart Governance (digitized operations), Green Finance Education (fintech & SDGs courses), Impact Research (societal problem-solving), Eco-Smart Campus (11ha zero-waste area), and Community Service (financial inclusion).'
    },
    'opt_join': {
        vi: 'Sinh viên có rất nhiều cơ hội tham gia phát triển bền vững cùng HUB như: Gom chai nhựa tái chế tại máy Ve Chai AI đặt trước canteen để đổi điểm rèn luyện, đăng ký đề án startup xanh tại Vườn ươm, hoặc tham gia chiến dịch trồng rừng Cần Giờ, Mùa hè xanh và Hiến máu nhân đạo.',
        en: 'Students can participate in various green actions at HUB: Exchange plastic bottles for training points at AI recycling machines, pitch eco-startups at the Incubator, or join tree-planting campaigns, Green Summer, and humanitarian blood donations.'
    },
    'opt_canteen': {
        vi: 'Hệ thống canteen xanh tại HUB cam kết ngưng hoàn toàn việc sử dụng hộp xốp, ly nhựa dùng một lần. Thay vào đó, 100% ly dĩa được đổi sang chất liệu bã mía sinh học tự hủy. Ngoài ra, canteen có chính sách giảm giá 2.000đ khi sinh viên mang theo bình giữ nhiệt cá nhân.',
        en: 'HUB Green Canteens commit to zero single-use plastic waste. 100% of boxes and cups are replaced with sugarcane bagasse compostable products. Students also receive a 2,000 VND discount when bringing their own reusable tumblers.'
    },
    'opt_solar': {
        vi: 'HUB đã chính thức lắp đặt và đưa vào vận hành trạm điện mặt trời áp mái 150kWp tại cơ sở Thủ Đức và Quận 1. Dự án này tự sản xuất hơn 30% lượng điện sạch tiêu thụ tại giảng đường, giúp giảm thiểu đến 45 tấn khí thải Carbon nhà kính mỗi năm.',
        en: 'HUB has officially operating rooftop solar panel system with 150kWp capacity across Thu Duc and District 1 campuses. This project supplies over 30% of lecture halls electricity consumption, saving up to 45 tons of CO2 greenhouse emissions yearly.'
    }
};

function initChatbot() {
    const mascotBtn = document.getElementById('mascotBtn');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');

    if (!mascotBtn || !chatbotWindow) return;

    mascotBtn.addEventListener('click', () => {
        chatbotWindow.classList.toggle('open');
        // Render initial hello if empty
        if (chatBody && chatBody.children.length === 0) {
            appendChatMsg(translations[currentLang]['hubi_welcome_msg'], 'bot');
            renderChatOptions();
        }
    });

    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            chatbotWindow.classList.remove('open');
        });
    }

    function appendChatMsg(text, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender} animate-in`;
        bubble.textContent = text;
        chatBody.appendChild(bubble);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function renderChatOptions() {
        const optionsBox = document.createElement('div');
        optionsBox.className = 'chat-options-box animate-in';

        const keys = ['opt_strategy', 'opt_join', 'opt_canteen', 'opt_solar'];
        keys.forEach(key => {
            const btn = document.createElement('button');
            btn.className = 'chat-opt-btn';
            btn.textContent = translations[currentLang][key];
            btn.addEventListener('click', () => {
                // User message
                appendChatMsg(translations[currentLang][key], 'user');
                optionsBox.remove();
                
                // Bot typing simulation
                setTimeout(() => {
                    appendChatMsg(hubiFAQs[key][currentLang], 'bot');
                    setTimeout(renderChatOptions, 400);
                }, 400);
            });
            optionsBox.appendChild(btn);
        });

        chatBody.appendChild(optionsBox);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function handleUserInput() {
        const text = chatInput.value.trim();
        if (text === '') return;

        appendChatMsg(text, 'user');
        chatInput.value = '';

        // Match simple keywords
        setTimeout(() => {
            let response = currentLang === 'vi' 
                ? 'Cảm ơn bạn đã quan tâm. Hãy thử nhấn các phím tùy chọn nhanh để tìm hiểu nhanh các hoạt động phát triển bền vững tại HUB nhé!'
                : 'Thank you for your question. Please use the quick action buttons to explore HUB sustainable strategies!';
            
            const lowerText = text.toLowerCase();
            if (lowerText.includes('chiến lược') || lowerText.includes('strategy')) {
                response = hubiFAQs['opt_strategy'][currentLang];
            } else if (lowerText.includes('sinh viên') || lowerText.includes('tham gia') || lowerText.includes('student')) {
                response = hubiFAQs['opt_join'][currentLang];
            } else if (lowerText.includes('canteen') || lowerText.includes('ăn')) {
                response = hubiFAQs['opt_canteen'][currentLang];
            } else if (lowerText.includes('điện') || lowerText.includes('mặt trời') || lowerText.includes('solar')) {
                response = hubiFAQs['opt_solar'][currentLang];
            }

            appendChatMsg(response, 'bot');
            setTimeout(renderChatOptions, 400);
        }, 500);
    }

    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', handleUserInput);
    }

    if (chatInput) {
        chatInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') handleUserInput();
        });
    }
}

// Scroll Indicator scrolled class on Header
function initScrollHeader() {
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
    });
}

// Simulated premium offline download toast notification
function triggerOfflineDownload(year) {
    // Initiate browser file download
    const downloadLink = document.createElement('a');
    downloadLink.href = `assets/reports/bao-cao-sdg-${year}.pdf`;
    downloadLink.download = `HUB-Bao-Cao-SDG-${year}.pdf`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.right = '30px';
    toast.style.background = 'rgba(23, 55, 110, 0.9)';
    toast.style.backdropFilter = 'blur(12px)';
    toast.style.border = '1px solid rgba(155, 27, 34, 0.4)';
    toast.style.color = '#fff';
    toast.style.padding = '16px 24px';
    toast.style.borderRadius = '16px';
    toast.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
    toast.style.zIndex = '99999';
    toast.style.fontFamily = 'system-ui, -apple-system, sans-serif';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '12px';
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    toast.innerHTML = `
        <div style="width: 38px; height: 38px; border-radius: 50%; background: rgba(155, 27, 34, 0.2); border: 1.5px solid #9b1b22; display: flex; align-items: center; justify-content: center; color: #9b1b22; font-size: 1.2rem;">
            <i class="bi bi-file-earmark-pdf-fill text-gradient-red"></i>
        </div>
        <div>
            <div style="font-weight: 800; font-size: 0.82rem; letter-spacing: 0.05em; text-transform: uppercase;">
                ${currentLang === 'vi' ? 'ĐANG TẢI BÁO CÁO...' : 'DOWNLOADING REPORT...'}
            </div>
            <div style="font-size: 0.78rem; color: rgba(255,255,255,0.7); margin-top: 2px;">
                ${currentLang === 'vi' ? `Tải báo cáo thường niên ${year} (Bản sao lưu Offline)` : `Downloading annual report ${year} (Offline Backup)`}
            </div>
        </div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 50);

    setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// Initializer
document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Check
    const storedLang = localStorage.getItem('hub_sdg_lang') || 'vi';
    
    // 2. Initialize Core elements
    initTheme();
    initWeatherGreeting();
    initSdgInteractive();
    initSdgSearch();
    initCountUp();
    initTimeline();
    initCharts();
    initChatbot();
    initScrollHeader();
    initNewsModal();

    // 3. Apply Language state
    setLanguage(storedLang);

    // Lang toggle switch btn bind
    const langBtn = document.getElementById('lang-switch-btn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const nextLang = currentLang === 'vi' ? 'en' : 'vi';
            setLanguage(nextLang);
        });
    }
});
