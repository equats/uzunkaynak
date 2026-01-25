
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
        nav_home: "Ana Sayfa",
        nav_about: "Hakkımızda",
        nav_services: "Hizmetler",
        nav_projects: "Projeler",
        nav_contact: "İletişim",
        btn_quote: "Teklif Al",
        hero_tag: "2003'ten Beri Sektörün Güvenilir İsmi",
        hero_title: '<span class="outline-text">İstanbul</span> Kaynak İşleri,<br>Demir İmalat ve <span class="highlight">Çelik</span><br><span class="bold-text">Konstrüksiyon</span>',
        hero_desc: "Uzunlar Kaynak olarak, 2003’ten bu yana İstanbul ve çevresinde kaynak işleri, demir imalat ve çelik konstrüksiyon alanlarında sanayi tesisleri ve şantiyeler için güvenilir çözümler sunuyoruz.",
        hero_btn_projects: "Projelerimizi İnceleyin",
        hero_btn_contact: "Hemen Teklif Alın",
        hero_scroll: "AŞAĞI KAYDIR",
        stats_founded: "Kuruluş Yılı",
        stats_exp: "Yıllık Tecrübe",
        stats_satisfaction: "Müşteri Memnuniyeti",
        about_subtitle: "KÖKLÜ GEÇMİŞ, GELECEĞE GÜVEN",
        about_title: 'Hakkımızda – <span class="highlight-alt">Uzunlar Kaynak</span>',
        about_text_1: "2003 yılında İstanbul'da temelleri atılan Uzunlar Kaynak, kuruluşundan bugüne demir doğrama, kaynak teknolojileri ve çelik yapı sektöründe kaliteyi standart haline getirmeyi hedeflemiştir. Tuzla, Gebze ve Pendik başta olmak üzere İstanbul ve Kocaeli genelinde sanayi tesislerinin, inşaat projelerinin ve bireysel kullanıcıların en karmaşık metal ihtiyaçlarını profesyonel mühendislik yaklaşımlarıyla çözüme kavuşturuyoruz.",
        about_text_2: "Firmamız; demir imalat, ağır çelik konstrüksiyon, endüstriyel kaynak işleri, modern çatı sistemleri ve yüksek güvenlikli kapı çözümlerinde uzmanlaşmıştır. Her projemizde 'sıfır hata' prensibiyle hareket ederek, kullanılan malzemenin kalitesinden işçiliğin hassasiyetine kadar her aşamayı sıkı denetim altında tutuyoruz. Sanayi bölgelerindeki tecrübemiz, bizi zorlu ve teknik bilgi gerektiren işlerde aranan bir marka haline getirmiştir.",
        about_text_3: "Uzunlar Kaynak olarak amacımız, sadece metal parçaları birleştirmek değil, müşterilerimiz için güvenli ve uzun ömürlü yaşam/çalışma alanları inşa etmektir. Yenilikçi vizyonumuzla, geleneksel demir işçiliğini modern tasarım trendleriyle harmanlayarak hem estetik hem de fonksiyonel sonuçlar elde ediyoruz.",
        about_feat_exp: "20+ Yıllık Sektörel Birikim",
        about_feat_pro: "Sertifikalı Kaynak Ustaları",
        about_feat_warranty: "Yapısal Dayanıklılık Garantisi",
        about_card_exp_years: "2003'ten Günümüze",
        about_card_title: "Profesyonel<br>Hizmet",
        about_card_desc: "Tuzla ve Gebze Hattında Sanayi Odaklı Çözümler",
        about_bottom_1: "Sanayi sitelerinden müteahhitlere, kamu kurumlarından bireysel konut sahiplerine kadar binlerce memnun referansımızla yolumuza devam ediyoruz. Projenizin büyüklüğü ne olursa olsun, aynı profesyonellik ve özenle çalışıyoruz.",
        about_bottom_2: "İstanbul kaynak işleri ve demir imalat projelerinizde çözüm ortağınız Uzunlar Kaynak; sağlam işçiliği, şeffaf fiyat politikası ve zamanında teslimat sözüyle yanınızdayız.",
        service_section_subtitle: "UZMANLIK VE TECRÜBE",
        service_group_core: "Ana Uzmanlık Alanlarımız",
        service_group_aux: "Tamamlayıcı Teknik Çözümler",
        service_section_title: 'Hizmet <br><span style="color: var(--primary);">Kategorilerimiz</span>',
        service_section_desc: "Uzunlar Kaynak olarak, sanayi tesisleri ve büyük ölçekli şantiyelerin teknik ihtiyaçlarına 2003’ten bu yana yüksek nitelikli çözümler sunuyoruz. Metal imalatı ve ağır sanayi kaynak işlerinde mühendislik disipliniyle hareket eden tecrübeyle yanınızdayız.",
        service_btn_inspect: "Detayları Gör",
        modal_quote: "WhatsApp'tan Teklif Al",
        modal_call: "Müşteri Temsilcisini Ara",
        projects_subtitle: "BAŞARI HİKAYELERİ",
        projects_title: "Tamamlanan Büyük Projelerimiz",
        projects_desc: "Sanayi tesislerinden modern konutlara, 20 yılı aşkın tecrübemizle attığımız imzalardan bazıları.",
        testimonials_subtitle: "MÜŞTERİ REFERANSLARI",
        testimonials_title: "Bize Güvenenlerin Görüşleri",
        cta_title: "Projeniz İçin Hızlı Teklif Alın",
        cta_desc: "İstanbul, Tuzla ve Gebze şantiyelerinden sanayi tesislerine kadar her projede yanınızdayız. İş akışınızı aksatmadan, profesyonel teknik ekibimizle projenizi ister dijital projeler üzerinden ister yerinde ücretsiz keşif ile titizlikle inceleyip fiyatlandırıyoruz. Sektördeki en hızlı geri dönüş sürelerinden birine sahip olan WhatsApp destek hattımız ile 15 dakika içinde tüm sorularınıza yanıt bulabilir, kurumsal teklifinizi hemen alabilirsiniz. Güvenilir işçilik ve şeffaf maliyetler için bizimle hemen iletişime geçin.",
        cta_btn: "WhatsApp ile Hemen Bağlanın",
        footer_desc: "2003'ten beri İstanbul ve Kocaeli bölgesinde demiri güvene, metali sanata dönüştürüyoruz.",
        footer_quick_menu: "Hızlı Erişim",
        footer_contact_title: "İletişim Bilgileri",
        footer_rights: "&copy; 2024 Uzunlar Kaynak. Tüm Hakları Saklıdır. | SEO ve Yazılım",
        whatsapp_btn: "WhatsApp Destek"
    },
    en: {
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_contact: "Contact",
        btn_quote: "Get Quote",
        hero_tag: "The Strong Hand of the Industry",
        hero_title: '<span class="outline-text">Forging</span> Metal into Art<br>Transforming Structures into <span class="highlight">Trust</span>',
        hero_desc: "Since 2003, we have been crafting iron stitch by stitch, melting modern architecture and robustness in one pot.",
        hero_btn_projects: "Explore Projects",
        hero_btn_contact: "Contact Us",
        hero_scroll: "EXPLORE",
        stats_founded: "Year Founded",
        stats_exp: "Years Experience",
        stats_satisfaction: "Customer Satisfaction",
        about_subtitle: "WHO ARE WE?",
        about_title: 'About Us – <span class="highlight-alt">Uzunlar Welding</span>',
        about_text_1: "Uzunlar Welding has been providing professional services in welding works, iron welding, steel construction, natural gas installation, roof construction, and door systems since 2003.",
        about_text_2: "Our company provides services such as iron welding, steel construction, garden doors, steel doors, automatic door systems, and plumbing solutions. High-quality materials and workmanship are our priorities.",
        about_text_3: "Thanks to our service approach centered on customer satisfaction, we deliver projects on time and in full.",
        about_feat_exp: "20+ Years Experience",
        about_feat_pro: "Professional Workmanship",
        about_feat_warranty: "Guaranteed Solutions",
        about_card_exp_years: "21 Years",
        about_card_title: "Sectoral<br>Leadership",
        about_card_desc: "Years Built with Trust and Quality",
        about_bottom_1: "With the experience we have gained since 2003, we have managed to become a reliable brand.",
        about_bottom_2: "Uzunlar Welding is the right address for those looking for solid workmanship and affordable prices.",
        service_section_subtitle: "OUR EXPERTISE",
        service_group_core: "Primary Expertise Areas",
        service_group_aux: "Complementary Technical Solutions",
        service_section_title: 'Service <br><span style="color: var(--primary);">Categories</span>',
        service_section_desc: "Precision metal solutions for industrial facilities and modern structures.",
        service_btn_inspect: "Examine",
        modal_quote: "Get Quote",
        modal_call: "Call Now",
        projects_subtitle: "SUCCESS STORIES",
        projects_title: "Our Featured Large-Scale Projects",
        projects_desc: "From industrial complexes to modern residences, a glimpse of our legacy built over 20 years. ",
        testimonials_subtitle: "TESTIMONIALS",
        testimonials_title: "What Do Our Clients Say?",
        cta_title: "Have a Project?",
        cta_desc: "Contact us now, we will produce the most suitable solution for you with our professional team.",
        cta_btn: "Contact Us Now",
        footer_desc: "We create projects that combine the power of metal with aesthetics.",
        footer_quick_menu: "Quick Menu",
        footer_contact_title: "Contact",
        footer_rights: "&copy; 2024 Uzunlar Welding. All Rights Reserved.",
        whatsapp_btn: "Quick Support"
    }
};

const serviceData = {
    // A) ANA UZMANLIK HİZMETLERİ
    'demir-kaynak': {
        title: 'İstanbul Endüstriyel Demir Kaynak İşleri',
        shortDesc: 'Sanayi tesisleri için yüksek dayanımlı teknik kaynak çözümleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Uzunlar Kaynak olarak, 2003’ten bu yana İstanbul ve çevresinde sanayi tesislerinin ve şantiyelerin en kritik demir imalat projelerinde güvenli liman olmaya devam ediyoruz. Sertifikalı uzman kadromuzla, ağır sanayi standartlarına uygun teknik kaynak uygulamalarını zamanında teslim prensibiyle gerçekleştiriyoruz.</p>
                
                <h4 style="color:var(--primary); margin-top:25px; display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-microchip"></i> Teknik Uzmanlık Alanlarımız
                </h4>
                <ul style="list-style:none; padding:0; margin:15px 0;">
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Argon (TIG) ve Gazaltı:</b> Hassas teknik birleştirme.</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Endüstriyel Şasiler:</b> Ağır yük taşıyacak platformlar.</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Sızdırmazlık:</b> Basınçlı tank ve teknik hat kaynakları.</li>
                </ul>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Tuzla OSB’deki tesisimizin acil platform ihtiyacı için ulaştık. Aynı gün keşif ve ertesi gün teslimat… İşçilik kalitesi çok yüksek."</p>
                    <small>— Levent K., Tesis Müdürü</small>
                </div>
            </div>
        `,
        features: ['Sertifikalı Kaynakçılar', 'Sahada Montaj Hizmeti', 'Ağır Sanayi Standartları', '20+ Yıllık Tecrübe'],
        img: './industrial_welding_pro.png'
    },
    'celik-konstruksiyon': {
        title: 'Çelik Konstrüksiyon Sistemleri',
        shortDesc: 'Modern fabrikalar için güvenli çelik yapı iskeletleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Depo, fabrika ve hangar gibi büyük ölçekli yapılar için statik hesaplamaları yapılmış, sarsılmaz çelik iskelet sistemleri inşa ediyoruz. Gebze ve Kocaeli bölgesinde sağlamlığın simgesiyiz.</p>
                
                <h4 style="color:var(--primary); margin-top:25px; display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-building"></i> Yapısal Çözümlerimiz
                </h4>
                <ul style="list-style:none; padding:0; margin:15px 0;">
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Fabrika İmalatı:</b> Geniş açıklıklı yapı iskeletleri.</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Asma Kat:</b> Mevcut alanda kapasite artırımı.</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Hafif Çelik:</b> Hızlı ve güvenli kurulum sistemleri.</li>
                </ul>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Gebze'deki yeni depomuzun çelik karkas montajını beklediğimizden 1 hafta önce bitirdiler. Yardımları için teşekkürler."</p>
                    <small>— Murat Y., İşletme Sahibi</small>
                </div>
            </div>
        `,
        features: ['Statik Onaylı Projeler', 'Hızlı ve Güvenli Montaj', 'Ekonomik Yapı Çözümleri', 'Mühendislik Denetimi'],
        img: './steel_construction_modern.png'
    },
    'demir-kapi': {
        title: 'Demir Kapı & Korkuluk Sistemleri',
        shortDesc: 'Güvenliği estetikle harmanlayan sağlam metal uygulamaları.',
        desc: `
            <div class="rich-modal-content">
                <p>Güvenliği estetikle birleştiren ferforje ve modern demir doğrama sistemlerinde 20 yılı aşkın tecrübemizi konut ve iş yerlerinize taşıyoruz.</p>
                
                <h4 style="color:var(--primary); margin-top:25px; display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-shield-halved"></i> Güvenlik & Estetik
                </h4>
                <ul style="list-style:none; padding:0; margin:15px 0;">
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Bahçe Kapıları:</b> Estetik ve dayanıklı girişler.</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Bina Girişleri:</b> Yüksek emniyetli demir işleri.</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> <b>Korkuluklar:</b> Balkon ve merdiven bariyerleri.</li>
                </ul>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Sitemizin bahçe duvarı üstü korkuluklarını ve kapısını yenilettik. Hem modern hem de oldukça sağlam oldu."</p>
                    <small>— Ayşen S., Site Yöneticisi</small>
                </div>
            </div>
        `,
        features: ['Kişiye Özel Tasarım', 'Güçlendirilmiş Güvenlik', 'Korozyon Direnci', 'Ücretsiz Keşif'],
        img: './iron_gates_railings.png'
    },

    // B) TAMAMLAYICI TEKNİK HİZMETLER
    'dogalgaz-tesisat': {
        title: 'Doğalgaz Tesisatı',
        shortDesc: 'Sertifikalı doğalgaz borulama hatları.',
        desc: `
            <div class="rich-modal-content">
                <p>İGDAŞ standartlarına uygun, sızdırmazlık garantili profesyonel doğalgaz borulama hizmetleri sunuyoruz.</p>
                
                <h4 style="color:var(--primary); margin-top:25px; display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-fire"></i> Teknik Detaylar
                </h4>
                <ul style="list-style:none; padding:0; margin:15px 0;">
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> Sızdırmazlık Garantisi</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> Sertifikalı Kaynak İşçiliği</li>
                    <li class="feature-item"><i class="fas fa-circle-check" style="color:var(--primary); font-size:0.85rem; margin-right:8px;"></i> Proje ve Onay Desteği</li>
                </ul>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Restoranımızın mutfak hattını revize ettiler. Gaz açma sürecinde hiçbir sorun yaşamadık."</p>
                    <small>— Cem T., Restoran Sahibi</small>
                </div>
            </div>
        `,
        features: [],
        img: './natural_gas_install.png'
    },
    'kombi-montaj': {
        title: 'Kombi & Kazan Kurulumu',
        shortDesc: 'Verimli cihaz kurulum ve montaj hizmeti.',
        desc: `
            <div class="rich-modal-content">
                <p>Isınma sistemlerinizin kalbi olan ünitelerde, enerji verimliliğini maksimize eden kurulum çözümleri sunuyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Yoğuşmalı kombi montajımızı yapıp tüm tesisatın bakımını tamamladılar. Verimlilik arttı."</p>
                    <small>— Mehmet A., Ev Sahibi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1621905252507-b352220ad7b4?auto=format&fit=crop&w=1200&q=80'
    },
    'kalorifer-tesisat': {
        title: 'Isıtma & Tesisat',
        shortDesc: 'Modern kalorifer ve borulama sistemleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Merkezi ve bireysel ısıtma sistemlerinde, dengeli ısı dağılımı sağlayan modern tesisat projeleri geliştiriyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Yerden ısıtma borulama sistemini yenilettik. Teknik ekip çok bilgiliydi."</p>
                    <small>— Selim Ü., Mimar</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'
    },
    'cati-yapimi': {
        title: 'Profesyonel Çatı Yapımı',
        shortDesc: 'Dayanıklı çatı kurulum ve kaplamaları.',
        desc: `
            <div class="rich-modal-content">
                <p>Sert iklim koşullarına karşı tam koruma sağlayan, izolasyon odaklı modern çatı kurulum hizmetleri sunuyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Komple çatı tadilatını Uzunlar Kaynak'a yaptırdık. Yağışlarda sızıntı olmadı."</p>
                    <small>— Hüseyin B., Apartman Yön.</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80'
    },
    'sandvic-panel': {
        title: 'Sandviç Panel Kaplama',
        shortDesc: 'Yüksek izolasyonlu çatı ve duvar çözümleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Endüstriyel tesisler için yüksek ısı ve ses izolasyonu sağlayan panel kaplama çözümleri sunuyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"İmalathanemizin çatısını sandviç panellerle kaplattık. Sıcaklık dengesi çok düzeldi."</p>
                    <small>— Kenan Ç., Fabrika Müdürü</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=1200&q=80'
    },
    'oluk-sistemleri': {
        title: 'Oluk & Tahliye Sistemleri',
        shortDesc: 'Sızdırmaz yağmur tahliye hatları.',
        desc: `
            <div class="rich-modal-content">
                <p>Binalarınızın altyapısını koruyan, sızdırmaz ve estetik yağmur suyu tahliye hatları inşa ediyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐</span>
                    <p>"Konutumuzun oluk sistemini yenilediler. Fırtınalarda bile tahliye boruları sorun çıkarmıyor."</p>
                    <small>— Erhan G., Ev Sahibi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1621905252507-b352220ad7b4?auto=format%26fit%3Dcrop%26w%3D1200%26q%3D80'
    },
    'celik-kapi': {
        title: 'Yüksek Güvenlikli Çelik Kapı',
        shortDesc: 'Üst düzey güvenlikli dış kapılar.',
        desc: `
            <div class="rich-modal-content">
                <p>Yaşam alanlarınızı koruma altına alan, zırhlı gövde yapısı ve 14 nokta kilit mekanizmalarına sahip kapılar üretiyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Zırhlı kapı siparişi verdik. Kilit sistemi ve yalıtımı gerçekten iyi; çok güven veriyor."</p>
                    <small>— Berna Y., Ev Sahibi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1517036660144-8d4e9f78310d?auto=format&fit=crop&w=1200&q=80'
    },
    'bahce-kapisi': {
        title: 'Otomatik Bahçe Kapısı',
        shortDesc: 'Dayanıklı ve motorlu bahçe girişleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Prestij ve konforu bir arada sunan, motorlu bahçe giriş sistemleri tasarlıyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Fabrika girişine taktırdığımız hızlı açılır kapı çok stabil çalışıyor."</p>
                    <small>— Turgut K., Lojistik Şefi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1520626330411-cf063853835c?auto=format&fit=crop&w=1200&q=80'
    },
    'otomatik-kapi': {
        title: 'Otomatik Giriş Sistemleri',
        shortDesc: 'Emniyet sensörlü otomatik geçişler.',
        desc: `
            <div class="rich-modal-content">
                <p>Mağaza, ofis ve trafiği yoğun mekanlar için akıllı sensörlü otomatik geçiş çözümleri üretiyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"İş yerimizin otomatik cam kapısını yenilediler. Sessizliği bizi memnun etti."</p>
                    <small>— Sinan D., Mağaza Sahibi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1623126908029-58cb08a2b272?auto=format&fit=crop&w=1200&q=80'
    },
    'pencere-korkuluk': {
        title: 'Pencere & Güvenlik Demiri',
        shortDesc: 'Dekoratif ve sağlam pencere korumaları.',
        desc: `
            <div class="rich-modal-content">
                <p>Hırsızlığa karşı maksimum direnç sunan ancak yapı estetiğini bozmayan sağlam pencere demirleri üretiyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Zemin kat pencerelerimiz için korkuluk yaptırdık, çok sağlam ve şık oldular."</p>
                    <small>— Pınar L., Ev Sahibi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1523413363574-c3c44b91967e?auto=format&fit=crop&w=1200&q=80'
    },
    'merdiven-korkuluk': {
        title: 'Merdiven Korkulukları',
        shortDesc: 'Güvenli ve şık tutunma bariyerleri.',
        desc: `
            <div class="rich-modal-content">
                <p>İç ve dış mekan merdivenlerinde güvenli tutunma sağlayan paslanmaz metal bariyer uygulamaları sunuyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Merdivenlerimiz için korkuluk yaptırdık. Kaynak izi görünmüyor, harika iş."</p>
                    <small>— Fatih R., İç Mimar</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80'
    },
    'balkon-korkuluk': {
        title: 'Balkon Korkulukları',
        shortDesc: 'Minimalist ve sağlam balkon çözümleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Bina dış cephelerine değer katan ve düşme riskini minimize eden sarsılmaz korkuluk sistemleri üretiyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐</span>
                    <p>"Balkon korkuluklarını yeniledik. Verdikleri garanti ve hız bizi memnun etti."</p>
                    <small>— Ahmet Z., Site Yöneticisi</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    },
    'garaj-kapisi': {
        title: 'Seksiyonel Garaj Kapıları',
        shortDesc: 'Hızlı ve güvenli garaj giriş sistemleri.',
        desc: `
            <div class="rich-modal-content">
                <p>Araç güvenliği ve ısı yalıtımı sağlayan akıllı seksiyonel kapılarla garajınızı dış etkenlerden koruyoruz.</p>

                <div class="modern-testimonial">
                    <span class="stars">⭐⭐⭐⭐⭐</span>
                    <p>"Garaj kapısı uygulaması yapıldı. Kar ve yağmur sızdırmıyor, çok memnunuz."</p>
                    <small>— Kerem H., Site Sakini</small>
                </div>
            </div>
        `,
        features: [],
        img: 'https://images.unsplash.com/photo-1554446422-d05db23719d2?auto=format&fit=crop&w=1200&q=80'
    }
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
            if (p) p.innerText = localized.shortDesc || localized.desc;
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
            const modalDesc = document.getElementById('modalDesc');
            if (modalDesc) {
                modalDesc.innerHTML = data.desc;
            }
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
                .fromTo('#modalTitle', { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 }, '-=0.5')
                .fromTo('#modalDesc p', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }, '-=0.4')
                .fromTo('.feature-item', { x: 15, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.05 }, '-=0.3')
                .fromTo('.modern-testimonial', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.2')
                .fromTo('.modern-cta-whatsapp, .modern-cta-call', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' }, '-=0.1');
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

// --- 10. Testimonial Carousel Logic ---
const initTestimonialCarousel = () => {
    const cards = document.querySelectorAll('.testimonial-card-new');
    const nextBtn = document.getElementById('nextTestimonial');
    const prevBtn = document.getElementById('prevTestimonial');
    if (!cards.length || !nextBtn || !prevBtn) return;

    let currentIndex = 0;

    const updateSlider = () => {
        cards.forEach((card, index) => {
            card.classList.remove('active', 'prev', 'next');

            if (index === currentIndex) {
                card.classList.add('active');
            } else if (index === (currentIndex - 1 + cards.length) % cards.length) {
                card.classList.add('prev');
            } else if (index === (currentIndex + 1) % cards.length) {
                card.classList.add('next');
            }
        });
    };

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % cards.length;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateSlider();
    });

    // Auto rotate every 8 seconds
    let autoPlay = setInterval(() => {
        currentIndex = (currentIndex + 1) % cards.length;
        updateSlider();
    }, 8000);

    // Stop auto play on user interaction
    const stopAutoPlay = () => clearInterval(autoPlay);
    nextBtn.addEventListener('click', stopAutoPlay);
    prevBtn.addEventListener('click', stopAutoPlay);

    // Allow clicking side cards to navigate
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if (currentIndex !== index) {
                currentIndex = index;
                updateSlider();
                stopAutoPlay();
            }
        });
    });
};

// --- Initialization ---
window.addEventListener('load', () => {
    initCustomCursor();
    initMobileMenu();
    initLanguageSwitcher();
    initModalLogic();
    initTestimonialCarousel();
    removePreloader();
    initScrollAnimations();
});

window.addEventListener('scroll', handleNavbarScroll);
