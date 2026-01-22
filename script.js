// --- 1. Custom Cursor Logic ---
const initCustomCursor = () => {
    const dot = document.querySelector('.custom-cursor-dot');
    const aura = document.querySelector('.custom-cursor-aura');
    if (!dot || !aura) return;

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let auraX = 0, auraY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const animate = () => {
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        auraX += (mouseX - auraX) * 0.15;
        auraY += (mouseY - auraY) * 0.15;

        dot.style.left = `${dotX}px`;
        dot.style.top = `${dotY}px`;
        aura.style.left = `${auraX}px`;
        aura.style.top = `${auraY}px`;

        requestAnimationFrame(animate);
    };
    animate();

    const interactiveElements = document.querySelectorAll('a, button, .service-card, .close-modal, .whatsapp-float, .lang-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-active'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
    });
};

// --- 2. Smooth Scroll (Lenis) ---
let lenis;
if (typeof Lenis !== 'undefined') {
    lenis = new Lenis();
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

// --- 3. Mobile Menu Logic ---
const initMobileMenu = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    if (!burger || !nav) return;

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
        document.body.style.overflow = nav.classList.contains('nav-active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links li').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
            document.body.style.overflow = '';
        });
    });
};

// --- 4. Navbar Scroll Logic ---
const handleNavbarScroll = () => {
    const nav = document.querySelector('.navbar');
    if (nav) {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }
};

// --- 5. Preloader & Intro Animations ---
function removePreloader() {
    const tl = gsap.timeline();
    tl.to('.progress', { width: '100%', duration: 0.8, ease: 'power4.inOut' })
        .to('.preloader', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' })
        .from('.navbar', { y: -100, opacity: 0, duration: 0.8 }, '-=0.4')
        .from('.reveal-text', { y: 100, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power4.out' }, '-=0.5');
}

// --- 6. Multi-Language Engine (TR/EN) ---
const translations = {
    tr: {
        nav_home: "Ana Sayfa", nav_about: "Hakkımızda", nav_services: "Hizmetler", nav_projects: "Projeler", nav_contact: "İletişim",
        btn_quote: "Teklif Al", hero_tag: "Sektörün Güçlü Eli",
        hero_title: '<span class="outline-text">Metali</span> Sanata<br>Yapıları <span class="highlight">Güvene</span><br><span class="bold-text">Dönüştürüyoruz.</span>',
        hero_desc: "2003'ten beri demiri ilmek ilmek işliyor, modern mimariyle sağlamlığı tek bir potada eritiyoruz.",
        hero_btn_projects: "Projeleri Keşfet", hero_btn_contact: "İletişime Geç", hero_scroll: "KEŞFET",
        stats_founded: "Kuruluş Yılı", stats_exp: "Yıllık Tecrübe", stats_satisfaction: "Müşteri Memnuniyeti",
        about_subtitle: "BİZ KİMİZ?", about_title: 'Hakkımızda – <span class="highlight-alt">Uzunlar Kaynak</span>',
        about_text_1: "Uzunlar Kaynak, 2003 yılından bu yana kaynak işleri, demir kaynak, çelik konstrüksiyon, doğalgaz tesisatı, çatı yapımı ve kapı sistemleri alanlarında profesyonel hizmet sunmaktadır.",
        about_text_2: "Firmamız; demir kaynak işleri, çelik konstrüksiyon, bahçe kapısı, çelik kapı, otomatik kapı sistemleri ve tesisat çözümleri sunar. Kaliteli malzeme ve işçilik önceliğimizdir.",
        about_text_3: "Müşteri memnuniyetini merkeze alan hizmet anlayışımız sayesinde, projeleri zamanında ve eksiksiz teslim ediyoruz.",
        about_feat_exp: "20+ Yıllık Tecrübe", about_feat_pro: "Profesyonel İşçilik", about_feat_warranty: "Garantili Çözümler",
        about_card_exp_years: "21 Yıllık", about_card_title: "Sektörel<br>Liderlik", about_card_desc: "Güven ve Kaliteyle İnşa Edilen Yıllar",
        about_bottom_1: "2003 yılından bugüne edindiğimiz tecrübeyle güvenilir bir marka olmayı başardık.",
        about_bottom_2: "Uzunlar Kaynak, sağlam işçilik ve uygun fiyat arayanlar için doğru adrestir.",
        service_section_subtitle: "HİZMETLERİMİZ", service_section_title: 'Uzmanlık <br><span style="color: var(--primary);">Alanlarımız</span>',
        service_section_desc: "Endüstriyel tesisler ve modern yapılar için hassas işçilikli metal çözümleri.",
        service_btn_inspect: "İncele", modal_quote: "Teklif Al", modal_call: "Hemen Ara",
        projects_title: "Öne Çıkan Projelerimiz", projects_desc: "Türkiye genelinde tamamladığımız nitelikli projeler.",
        testimonials_subtitle: "REFERANSLARIMIZ", testimonials_title: "Müşterilerimiz Ne Diyor?",
        cta_title: "Projeniz mi var?", cta_desc: "Hemen bizimle iletişime geçin, profesyonel ekibimizle size en uygun çözümü üretelim.",
        cta_btn: "Bizimle İletişime Geçin", footer_desc: "Metalin gücünü estetikle birleştiren projeler üretiyoruz.",
        footer_quick_menu: "Hızlı Menü", footer_contact_title: "İletişim", footer_rights: "&copy; 2024 Uzunlar Kaynak. Tüm Hakları Saklıdır.",
        whatsapp_btn: "Hızlı Destek"
    },
    en: {
        nav_home: "Home", nav_about: "About Us", nav_services: "Services", nav_projects: "Projects", nav_contact: "Contact",
        btn_quote: "Get Quote", hero_tag: "The Strong Hand of the Industry",
        hero_title: '<span class="outline-text">Forging</span> Metal into Art<br>Transforming Structures into <span class="highlight">Trust</span>',
        hero_desc: "Since 2003, we have been crafting iron stitch by stitch, melting modern architecture and robustness in one pot.",
        hero_btn_projects: "Explore Projects", hero_btn_contact: "Contact Us", hero_scroll: "EXPLORE",
        stats_founded: "Year Founded", stats_exp: "Years Experience", stats_satisfaction: "Customer Satisfaction",
        about_subtitle: "WHO ARE WE?", about_title: 'About Us – <span class="highlight-alt">Uzunlar Welding</span>',
        about_text_1: "Uzunlar Welding has been providing professional services in welding works, iron welding, steel construction, natural gas installation, roof construction, and door systems since 2003.",
        about_text_2: "Our company provides services such as iron welding, steel construction, garden doors, steel doors, automatic door systems, and plumbing solutions. High-quality materials and workmanship are our priorities.",
        about_text_3: "Thanks to our service approach centered on customer satisfaction, we deliver projects on time and in full.",
        about_feat_exp: "20+ Years Experience", about_feat_pro: "Professional Workmanship", about_feat_warranty: "Guaranteed Solutions",
        about_card_exp_years: "21 Years", about_card_title: "Sectoral<br>Leadership", about_card_desc: "Years Built with Trust and Quality",
        about_bottom_1: "With the experience we have gained since 2003, we have managed to become a reliable brand.",
        about_bottom_2: "Uzunlar Welding is the right address for those looking for solid workmanship and affordable prices.",
        service_section_subtitle: "OUR SERVICES", service_section_title: 'Our <br><span style="color: var(--primary);">Expertise</span> Areas',
        service_section_desc: "Precision metal solutions for industrial facilities and modern structures.",
        service_btn_inspect: "Examine", modal_quote: "Get Quote", modal_call: "Call Now",
        projects_title: "Our Featured Projects", projects_desc: "Qualified projects we have completed across Turkey.",
        testimonials_subtitle: "TESTIMONIALS", testimonials_title: "What Do Our Clients Say?",
        cta_title: "Have a Project?", cta_desc: "Contact us now, we will produce the most suitable solution for you with our professional team.",
        cta_btn: "Contact Us Now", footer_desc: "We create projects that combine the power of metal with aesthetics.",
        footer_quick_menu: "Quick Menu", footer_contact_title: "Contact", footer_rights: "&copy; 2024 Uzunlar Welding. All Rights Reserved.",
        whatsapp_btn: "Quick Support"
    }
};

const serviceData = {
    'demir-kaynak': { title: 'Demir Kaynak İşleri', desc: 'Endüstriyel standartlarda, yüksek dayanımlı profesyonel kaynak çözümleri sunuyoruz.', features: ['Argon & Gazaltı Kaynağı', 'Yerinde Kaynak Hizmeti', 'Ağır Hizmet Kaynakları', 'Sertifikalı Personel'], img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80' },
    'celik-konstruksiyon': { title: 'Çelik Konstrüksiyon', desc: 'Modern mimari ve ağır sanayi için esnek, güvenli çelik yapı sistemleri tasarlıyoruz.', features: ['Fabrika Binaları', 'Çelik Karkas Yapılar', 'Asma Kat Çözümleri', 'Statik Onaylı Projeler'], img: 'https://images.unsplash.com/photo-1549443165-175ecbcc271e?auto=format&fit=crop&w=1200&q=80' },
    'dogalgaz-tesisat': { title: 'Doğalgaz Tesisatı', desc: 'Sertifikalı ekibimizle güvenli ve sızdırmaz doğalgaz tesisatı çözümleri sunuyoruz.', features: ['Endüstriyel Tesisat', 'Daire İçi Tesisat', 'Proje Çizimi & Onay', 'Mühür Hizmetleri'], img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80' },
    'kombi-montaj': { title: 'Kombi Montajı', desc: 'Her marka ve model kombi için standartlara uygun montaj hizmeti.', features: ['Projeli Montaj', 'Cihaz Devreye Alma', 'Montaj Seti Dahil', 'Garanti Başlatma Hizmeti'], img: 'https://images.unsplash.com/photo-1585338048601-52a129339e08?auto=format&fit=crop&w=1200&q=80' },
    'kalorifer-tesisat': { title: 'Kalorifer Tesisatı', desc: 'Maksimum ısı verimi sağlayan modern kalorifer borulama sistemleri.', features: ['PPRC Tesisat', 'Mobil Sistem (Kollektör)', 'Boru Yenileme', 'Sistem Temizliği'], img: 'https://images.unsplash.com/photo-1517646331032-9e8563c520a1?auto=format&fit=crop&w=1200&q=80' },
    'cati-yapimi': { title: 'Çatı Yapımı', desc: 'Her türlü bina için sıfırdan, garantili ve dayanıklı çatı kurulumu.', features: ['Ahşap Çatı', 'Çelik Çatı', 'Yalıtımlı Kaplama', 'Proje Uygulama'], img: 'https://images.unsplash.com/photo-1635424710928-0544e8512eae?auto=format&fit=crop&w=1200&q=80' },
    'sandvic-panel': { title: 'Sandviç Panel Çatı', desc: 'Endüstriyel tesisler için yüksek ısı, ses izolasyonu ve ekonomik çözümler.', features: ['Poliüretan Dolgulu', 'Taşyünü Dolgulu', 'Isı Yalıtımı Hızlandırılmış', 'Ekonomik Bakım'], img: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&w=1200&q=80' },
    'oluk-sistemleri': { title: 'Oluk & Yağmur İnişi', desc: 'Binalarınızın temellerini sudan koruyan sağlam tahliye sistemleri.', features: ['Eksiz Galvaniz Oluk', 'PVC Oluk Sistemleri', 'İniş Boruları', 'Isıtıcılı Oluk (Karsız)'], img: 'https://images.unsplash.com/photo-1518709414701-d0caf323f669?auto=format&fit=crop&w=1200&q=80' },
    'celik-kapi': { title: 'Çelik Kapı', desc: 'Yüksek güvenlikli kilit sistemleri ve modern tasarımlar ile sarsılmaz koruma.', features: ['14 Nokta Kilit Sistemi', 'Darbelere Dayanıklı Sac', 'Ahşap Görünümlü Kaplama', 'Zırhlı Göbek Sistemi'], img: 'https://images.unsplash.com/photo-1558211583-d28f610b05ed?auto=format&fit=crop&w=1200&q=80' },
    'demir-kapi': { title: 'Demir Kapı', desc: 'Bina girişleri için ağır hizmet tipi, el işçiliği sağlam demir kapılar.', features: ['Anti-Pas Boya', 'Özel Motifler', 'Darbelere Tam Direnç', 'Elektrikli Kilit Uyumu'], img: 'https://images.unsplash.com/photo-1520626330411-cf063853835c?auto=format&fit=crop&w=1200&q=80' },
    'bahce-kapisi': { title: 'Bahçe Kapısı', desc: 'Bahçenize prestij ve güvenlik katan modern giriş kapısı tasarımları.', features: ['Kayar Kapı Sistemleri', 'Kanatlı Bahçe Kapıları', 'Modern Lazer Kesim', 'Hızlı Montaj'], img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&q=80' },
    'otomatik-kapi': { title: 'Otomatik Kapı', desc: 'Konforunuzu artıran lüks ve akıllı otomatik kapı motor sistemleri.', features: ['Uzaktan Kumandalı', 'Emniyet Fotoselli', 'Sessiz Çalışma', 'Yedek Pil Desteği'], img: 'https://images.unsplash.com/photo-1623126908029-58cb08a2b272?auto=format&fit=crop&w=1200&q=80' },
    'pencere-korkuluk': { title: 'Pencere Korkulukları', desc: 'Hem güvenlik ve estetik görünüm sağlayan sağlam koruma sistemleri.', features: ['Dekoratif Demir Çubuklar', 'Kolay Temizlenebilir', 'Güvenli Montaj', 'Aşınma Direnci'], img: 'https://images.unsplash.com/photo-1523413363574-c3c44b91967e?auto=format&fit=crop&w=1200&q=80' },
    'merdiven-korkuluk': { title: 'Merdiven Korkuluğu', desc: 'Yaşam alanlarınızdaki merdivenler için güvenli ve stil sahibi tutunma çözümleri.', features: ['Paslanmaz & Demir', 'Modern Cam Kombinasyonları', 'Ergonomik Tasarım', 'Yerinde Montaj'], img: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80' },
    'balkon-korkuluk': { title: 'Balkon Korkuluğu', desc: 'Güvenliği ön planda tutan, binalarınıza estetik katan balkon bariyerleri.', features: ['Lazer Kesim Paneller', 'Yatay & Dikey Tasarımlar', 'Zemin Delmeden Montaj', 'Hava Koşullarına Dayanıklı'], img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80' },
    'garaj-kapisi': { title: 'Garaj Kapısı', desc: 'Araçlarınızı koruyan, hızlı ve güvenli otomatik garaj giriş sistemleri.', features: ['Seksiyonel Kapılar', 'Kepenk Sistemleri', 'Isı Yalıtımlı Paneller', 'Engel Tanıma Sensörü'], img: 'https://images.unsplash.com/photo-1554446422-d05db23719d2?auto=format&fit=crop&w=1200&q=80' }
};

const serviceData_EN = {
    'demir-kaynak': { title: 'Iron Welding Works', desc: 'Industrial standard, high endurance welding solutions.', features: ['Argon & Gas Welding', 'On-site Service', 'Heavy Duty Welding', 'Certified Staff'] },
    'celik-konstruksiyon': { title: 'Steel Construction', desc: 'Reliable architectural steel carcass systems.', features: ['Factory Buildings', 'Steel Frames', 'Mezzanine Floors', 'Approved Projects'] },
    'dogalgaz-tesisat': { title: 'Natural Gas Installation', desc: 'Certified safe gas plumbing and piping.', features: ['Industrial Lines', 'Domestic Piping', 'Project & Approval', 'Certified Staff'] },
    'kombi-montaj': { title: 'Combi Installation', desc: 'Professional boiler setup for all brands.', features: ['Project Setup', 'Commissioning', 'Installation Set', 'Warranty Start'] },
    'kalorifer-tesisat': { title: 'Central Heating', desc: 'Modern heating and piping solutions.', features: ['PPRC Systems', 'Collector Systems', 'Pipe Renewal', 'System Flush'] },
    'cati-yapimi': { title: 'Roof Construction', desc: 'Durable roof solutions from scratch.', features: ['Wooden Roofs', 'Steel Roofs', 'Insulation', 'Full Projects'] },
    'sandvic-panel': { title: 'Sandwich Panel', desc: 'High insulation industrial roof panels.', features: ['Polyurethane', 'Rockwool', 'Fast Setup', 'Low Maintenance'] },
    'oluk-sistemleri': { title: 'Gutter Systems', desc: 'Reliable rain drainage solutions.', features: ['Seamless Gutters', 'PVC Solutions', 'Downpipes', 'Heated Pipes'] },
    'celik-kapi': { title: 'Steel Door', desc: 'High security reinforced steel doors.', features: ['11-Point Lock', 'Steel Shell', 'Modern Look', 'Armor Core'] },
    'demir-kapi': { title: 'Iron Door', desc: 'Solid hand-crafted iron entry doors.', features: ['Anti-Rust', 'Custom Motifs', 'Impact Resistant', 'Electric Lock'] },
    'bahce-kapisi': { title: 'Garden Gate', desc: 'Prestigious and secure garden entryways.', features: ['Sliding Systems', 'Swing Gates', 'Laser Cut', 'Fast Install'] },
    'otomatik-kapi': { title: 'Automatic Door', desc: 'Smart and lux convenient entry systems.', features: ['Remote Control', 'Safety Sensors', 'Silent Motor', 'Battery Back'] },
    'pencere-korkuluk': { title: 'Window Railings', desc: 'Security railings with aesthetic designs.', features: ['Decorative Iron', 'Easy Clean', 'Secure Install', 'Wear Resistant'] },
    'merdiven-korkuluk': { title: 'Stair Railings', desc: 'Safe grip solutions for any staircase.', features: ['Stainless & Iron', 'Glass Combos', 'Ergonomic', 'Pro Install'] },
    'balkon-korkuluk': { title: 'Balcony Railing', desc: 'Safety barriers for building facades.', features: ['Laser Panels', 'Modern Design', 'Fast Mounting', 'All Weather'] },
    'garaj-kapisi': { title: 'Garage Door', desc: 'Automated entry for car security.', features: ['Sectional Doors', 'Rolling Shutters', 'Insulated', 'Safety Sensors'] }
};

const setLanguage = (lang) => {
    localStorage.setItem('preferred_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));

    // Translate UI Elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });

    // Translate Service Grid Specifically
    document.querySelectorAll('.service-card').forEach(card => {
        const key = card.dataset.service;
        const localized = getServiceLocalData(key);
        if (localized) {
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            if (h3) h3.innerText = localized.title;
            if (p) p.innerText = localized.desc;
        }
    });
};

const initLanguageSwitcher = () => {
    const savedLang = localStorage.getItem('preferred_lang') || 'tr';
    setLanguage(savedLang);
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            if (lang !== localStorage.getItem('preferred_lang')) {
                setLanguage(lang);
                gsap.fromTo('body', { opacity: 0.8 }, { opacity: 1, duration: 0.3 });
            }
        });
    });
};

// --- 7. Modal & Service Logic ---
const getServiceLocalData = (key) => {
    const lang = localStorage.getItem('preferred_lang') || 'tr';
    const baseData = serviceData[key];
    if (lang === 'en' && serviceData_EN[key]) return { ...baseData, ...serviceData_EN[key] };
    return baseData;
};

const initModalLogic = () => {
    const modal = document.getElementById('serviceModal');
    const closeModal = document.querySelector('.close-modal');
    if (!modal) return;

    document.querySelectorAll('.service-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceKey = link.closest('.service-card').dataset.service;
            const data = getServiceLocalData(serviceKey);
            if (!data) return;

            document.getElementById('modalTitle').innerText = data.title;
            document.getElementById('modalDesc').innerText = data.desc;
            const imgEl = document.getElementById('modalImgTag');
            if (imgEl) imgEl.src = data.img;

            const featuresContainer = document.getElementById('modalFeatures');
            if (featuresContainer) {
                featuresContainer.innerHTML = data.features.map(f => `
                    <div class="feature-item"><i class="fas fa-check"></i><span>${f}</span></div>
                `).join('');
            }

            modal.style.display = 'flex';
            const tl = gsap.timeline();
            tl.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.4 })
                .fromTo('.modal-content', { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'expo.out' }, '-=0.2')
                .fromTo('.modal-image', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8 }, '-=0.6')
                .fromTo('#modalTitle, #modalDesc, .feature-item, .modal-cta', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, '-=0.5');
        });
    });

    const closeHandler = () => {
        gsap.to('.modal-content', {
            y: 30, opacity: 0, duration: 0.4, onComplete: () => {
                gsap.to(modal, { opacity: 0, duration: 0.3, onComplete: () => modal.style.display = 'none' });
            }
        });
    };

    if (closeModal) closeModal.addEventListener('click', closeHandler);
    window.addEventListener('click', (e) => { if (e.target === modal) closeHandler(); });
};

// --- 8. GSAP Scroll Animations ---
const initScrollAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll('.counter').forEach(counter => {
        gsap.from(counter, { innerText: 0, duration: 2, snap: { innerText: 1 }, scrollTrigger: { trigger: counter, start: 'top 90%' } });
    });

    document.querySelectorAll('section:not(#services)').forEach(section => {
        gsap.from(section, { opacity: 0, y: 50, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
    });

    gsap.from('.about-content > *', { x: -50, opacity: 0, duration: 1, stagger: 0.2, scrollTrigger: { trigger: '.about', start: 'top 70%' } });
    gsap.from('.about-image', { scale: 0.9, opacity: 0, duration: 1.5, scrollTrigger: { trigger: '.about', start: 'top 70%' } });
    gsap.to('.hero-bg', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    document.querySelectorAll('.section-header').forEach(header => {
        gsap.from(header, { y: 50, opacity: 0, duration: 1, scrollTrigger: { trigger: header, start: 'top 85%' } });
    });

    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => { if (pageYOffset >= (s.offsetTop - 200)) current = s.getAttribute('id'); });
        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.toggle('active', a.getAttribute('href').includes(current));
        });
    });
};

// --- Initialization ---
window.addEventListener('load', () => {
    initCustomCursor();
    initMobileMenu();
    initLanguageSwitcher();
    initModalLogic();
    removePreloader();
    initScrollAnimations();
});

window.addEventListener('scroll', handleNavbarScroll);
