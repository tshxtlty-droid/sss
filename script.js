// Çeviri verileri (Sadece başlıklar için)
const translations = {
    tr: {
        tagline: "Kahvenin en sıcak hali.",
        copyright: "© 2025 Lumi Coffee. Tüm hakları saklıdır."
    },
    en: {
        tagline: "The warmest side of coffee.",
        copyright: "© 2025 Lumi Coffee. All rights reserved."
    },
    ru: {
        tagline: "Самая теплая сторона кофе.",
        copyright: "© 2025 Lumi Coffee. Все права защищены."
    }
};

// Mevcut dil
let currentLanguage = localStorage.getItem('language') || 'tr';

// Dil değiştirme fonksiyonu (Sadece statik metinleri değiştirir, menü Türkçe kalır)
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);

    // Sayfa içeriğini güncelle
    updateContent();
    updateLanguageButton();
}

// İçeriği güncelle
function updateContent() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            el.textContent = translations[currentLanguage][key];
        }
    });
}

// Dil butonunu güncelle
function updateLanguageButton() {
    const currentLangSpan = document.getElementById('currentLang');
    const langOptions = document.querySelectorAll('.lang-option');

    const langMap = { tr: 'TR', en: 'EN', ru: 'RU' };
    if (currentLangSpan) {
        currentLangSpan.textContent = langMap[currentLanguage];
    }

    langOptions.forEach(option => {
        if (option.dataset.lang === currentLanguage) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

// MENÜ VERİSİ (TÜM KATEGORİLER)
const menuData = [
    {
        category: "Kampanya",
        items: [
            {
                name: "Tatlı Alana Kahve Bedava",
                price: 0,
                image: "https://images.pexels.com/photos/14630365/pexels-photo-14630365.jpeg?auto=compress&cs=tinysrgb&w=600",
                description: "",
                detailedDescription: "Herhangi bir tatlı siparişinizle kahveniz bizden!"
            }
        ]
    },
    {
        category: "Frozen",
        items: [
            { name: "Karpuz Çilek Frozen", price: 170, image: "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg?auto=compress&cs=tinysrgb&w=600", description: "Karpuz ve çilek püresi ile hazırlanan serinletici frozen.", detailedDescription: "Taptaze karpuz ve çilek püresinin doğal canlılığıyla hazırlanan bu frozen, sıcak günlerde ferah bir mola sunmak için sevgi ve profesyonellikle hazırlanır." },
            { name: "Çilek Frozen", price: 170, image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600", description: "Taze çilek püresi ve buz ile yapılmış ferah içecek.", detailedDescription: "Özenle seçilen çileklerin pürüzsüz püresiyle hazırlanan bu frozen, tatlı ve ferah lezzet arayanlar için hassasiyet ve sevgiyle hazırlanmış bir yaz klasiğidir." },
            { name: "Çarkıfelek Frozen", price: 170, image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600", description: "Passion fruit aromalı tropik frozen.", detailedDescription: "Çarkıfelek meyvesinin egzotik aromasını buzlu kıvamla buluşturan bu tat, ferahlığı profesyonellik ve sevgiyle harmanlayan özel bir içecektir." },
            { name: "Orman Meyveli Frozen", price: 170, image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600", description: "Böğürtlen, yaban mersini ve frambuaz karışımlı frozen.", detailedDescription: "Böğürtlen, frambuaz ve yaban mersinin derin aromalarını taşıyan bu frozen, doğal meyve lezzetlerini sevgiyle bir araya getirir ve özel bir ferahlık sunar." },
            { name: "Mango Frozen", price: 170, image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600", description: "Mango püresiyle hazırlanan tropik frozen.", detailedDescription: "Olgun mango püresinin tropik tatlılığıyla hazırlanan bu frozen, hem nefis aroması hem de özenli yapımıyla keyifli bir yaz serinliği sunar." }
        ]
    },
    {
        category: "Soğuk İçecekler",
        items: [
            { name: "Limonata", price: 120, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Taze limon suyu ile hazırlanan klasik limonata.", detailedDescription: "Taze sıkılmış limonlarla hazırlanan klasik limonatamız, doğal ferahlığı sevgimiz ve profesyonelliğimizle buluşturan eşsiz bir lezzettir." },
            { name: "Karpuz Çilek Limonata", price: 135, image: "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg", description: "Limonata, karpuz ve çilek karışımı.", detailedDescription: "Karpuz ve çileğin doğal tatlılığı, limonatanın canlı asiditesiyle sevgiyle harmanlanarak özenle hazırlanmış benzersiz bir yaz içeceği sunar." },
            { name: "Çilek Limonata", price: 135, image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg", description: "Taze çilek püresi ile zenginleştirilmiş limonata.", detailedDescription: "Doğal çilek tadının limonata ile birleştiği bu içecek, ferahlığı ve tatlılığı mükemmel dengede sunmak için özenle hazırlanır." },
            { name: "Naneli Limonata", price: 135, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Nane yaprakları ile hazırlanmış ferah limonata.", detailedDescription: "Taze nane yapraklarının canlı aromasıyla hazırlanmış bu limonata, her anınıza ferahlık katmak için sevgiyle üretilir." },
            { name: "Mango Limonata", price: 135, image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg", description: "Mango aromalı limonata.", detailedDescription: "Tropik mango aroması ile limonatanın ferahlığını birleştiren bu içecek, profesyonel bir denge ile hazırlanmış özel bir karışımdır." },
            { name: "Ice Tea", price: 110, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Siyah çay bazlı soğuk çay.", detailedDescription: "Demlenmiş çayın taze tadını koruyarak hazırlanan bu Ice Tea, hafif aromasıyla sevgi ve ustalıkla sunulan bir ferahlık kaynağıdır." },
            { name: "Pepsi", price: 110, image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg", description: "Gazlı içecek.", detailedDescription: "Klasik ve enerjik tadıyla serinletici bir içecek deneyimi." },
            { name: "Meyve Suyu", price: 100, image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg", description: "Karışık meyve aromalı içecek.", detailedDescription: "Doğal meyve aromalarını taşıyan hafif ve ferahlatıcı içim." },
            { name: "Yedigün", price: 110, image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg", description: "Portakal aromalı gazlı içecek.", detailedDescription: "Portakal tadının enerjik ve canlı bir yorumunu sunar." },
            { name: "Sade Soda", price: 65, image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg", description: "Doğal maden sodası.", detailedDescription: "Doğal mineralli yapısıyla hafif ve ferah bir içim sunar." },
            { name: "Meyveli Soda", price: 75, image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg", description: "Meyve aromalı gazlı içecek.", detailedDescription: "Hafif tatlı meyve aromalarıyla canlandırıcı bir soda deneyimi." },
            { name: "Churchill", price: 90, image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg", description: "Soda, limon ve tuz karışımı.", detailedDescription: "Soda, limon ve tuzun dengeli bir birleşimiyle hazırlanan ferahlatıcı karışım." },
            { name: "Redbull", price: 120, image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg", description: "Enerji içeceği.", detailedDescription: "Enerjiye ihtiyaç duyanlar için güçlü ve dinamik bir içim." },
            { name: "Ayran", price: 55, image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg", description: "Yoğurt, su ve tuz.", detailedDescription: "Doğal yoğurt ile hazırlanan ayran, tazelik ve hafiflik arayanlara geleneksel bir dokunuş sunar." },
            { name: "Su", price: 35, image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg", description: "Doğal içme suyu.", detailedDescription: "Saf ve doğal içme suyu." }
        ]
    },
    {
        category: "Lumi Özel",
        items: [
            { name: "Lumi Special Latte", price: 155, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Özel şuruplar ve baharatlarla hazırlanan imza latte.", detailedDescription: "Lumi'nin özel reçetesiyle hazırlanan, gizli baharat karışımı ve yumuşak içimiyle fark yaratan imza kahvemiz." },
            { name: "White Chocolate Mocha", price: 145, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Beyaz çikolata ve espresso uyumu.", detailedDescription: "Beyaz çikolatanın kremamsı tadıyla espressonun buluştuğu, tatlı severlerin favorisi." },
            { name: "Caramel Macchiato", price: 145, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Vanilya, espresso ve karamel.", detailedDescription: "Vanilya şurubu, buharda ısıtılmış süt, espresso ve üzerine gezdirilen karamel sosun muhteşem uyumu." }
        ]
    },
    {
        category: "Kokteyller",
        items: [
            { name: "Mojito (Alkolsüz)", price: 160, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Nane, limon ve soda ferahlığı.", detailedDescription: "Taze nane yaprakları, misket limonu ve sodanın buzla buluştuğu Küba klasiğinin alkolsüz yorumu." },
            { name: "Blue Lagoon", price: 160, image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg", description: "Mavi portakal aromalı kokteyl.", detailedDescription: "Egzotik mavi rengi ve turunçgil aromasıyla hem göze hem damağa hitap eden ferahlatıcı kokteyl." },
            { name: "Pina Colada (Alkolsüz)", price: 160, image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg", description: "Ananas ve hindistan cevizi.", detailedDescription: "Ananas suyu ve hindistan cevizi aromasının kremamsı karışımıyla tropik bir kaçamak." }
        ]
    },
    {
        category: "Atıştırmalıklar",
        items: [
            { name: "Kaşarlı Tost", price: 110, image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg", description: "Çıtır ekmek arası erimiş kaşar.", detailedDescription: "Özel tost ekmeği arasında bol kaşar peyniri ile hazırlanan, yanında domates ve salatalık ile servis edilen klasik lezzet." },
            { name: "Karışık Tost", price: 130, image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg", description: "Sucuk ve kaşar peynirli.", detailedDescription: "Kaliteli sucuk ve kaşar peynirinin mükemmel uyumuyla hazırlanan doyurucu tost." },
            { name: "Sandviç", price: 120, image: "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg", description: "Beyaz peynir, domates, yeşillik.", detailedDescription: "Taze baget ekmeği içerisinde beyaz peynir, domates, salatalık ve yeşilliklerle hazırlanan hafif öğün." }
        ]
    },
    {
        category: "Tatlılar",
        items: [
            { name: "San Sebastian Cheesecake", price: 165, image: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg", description: "Akışkan kıvamlı yanık cheesecake.", detailedDescription: "Dışı karamelize, içi kremsi ve akışkan San Sebastian Cheesecake, çikolata sosu eşliğinde servis edilir." },
            { name: "Magnolia", price: 140, image: "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg", description: "Çilekli veya muzlu puding.", detailedDescription: "Özel krema, bisküvi kırıntıları ve taze meyvelerle (çilek veya muz) hazırlanan hafif sütlü tatlı." },
            { name: "Brownie", price: 150, image: "https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg", description: "Yoğun çikolatalı ıslak kek.", detailedDescription: "Bol çikolatalı, içi nemli ve yumuşak brownie, dondurma ile servis edilebilir." },
            { name: "Tiramisu", price: 155, image: "https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg", description: "Kahveli İtalyan tatlısı.", detailedDescription: "Espresso ile ıslatılmış kedi dili bisküvileri ve mascarpone peynirli krema ile hazırlanan klasik lezzet." }
        ]
    },
    {
        category: "Sıcak Kahveler",
        items: [
            { name: "Espresso", price: 105, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Yoğun kahve shot.", detailedDescription: "Yoğun aromalı espresso, sevgi ve profesyonellikle hazırlanmış saf kahve deneyimi sunar." },
            { name: "Americano", price: 125, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Espresso ve sıcak su.", detailedDescription: "Espresso ve sıcak suyun birleştiği hafif içimli kahve, özenle hazırlanır." },
            { name: "Cappuccino", price: 125, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Espresso ve süt köpüğü.", detailedDescription: "Süt köpüğü ve espresso dengesinin sevgiyle kurulduğu zengin kahve." },
            { name: "Latte", price: 135, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Espresso ve bol süt.", detailedDescription: "Bol süt ve espresso ile hazırlanan yumuşak içimli latte." },
            { name: "Mocha", price: 135, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Espresso, süt ve kakao.", detailedDescription: "Kakao ve kahvenin birleşiminden oluşan tatlı aromalı sıcak içecek." },
            { name: "Filtre Kahve", price: 125, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Demleme kahve.", detailedDescription: "Demleme yöntemiyle hazırlanan hafif ve doğal kahve." },
            { name: "Flat White", price: 135, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "İnce süt köpüğü ve double espresso.", detailedDescription: "İpeksi süt köpüğü ve yoğun espresso tadının mükemmel dengesi." }
        ]
    },
    {
        category: "Soğuk Kahveler",
        items: [
            { name: "Iced Latte", price: 140, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Buzlu sütlü kahve.", detailedDescription: "Espresso, soğuk süt ve buzun ferahlatıcı buluşması." },
            { name: "Iced Americano", price: 130, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Buzlu sade kahve.", detailedDescription: "Espresso, soğuk su ve buz ile hazırlanan, kahve tadını net hissettiren soğuk içecek." },
            { name: "Iced Mocha", price: 145, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Buzlu çikolatalı kahve.", detailedDescription: "Soğuk süt, espresso, çikolata sosu ve buzun tatlı serinliği." },
            { name: "Cold Brew", price: 150, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Soğuk demleme kahve.", detailedDescription: "12-18 saat boyunca soğuk suda demlenen, düşük asiditeli ve yumuşak içimli özel kahve." }
        ]
    },
    {
        category: "Geleneksel Kahveler",
        items: [
            { name: "Türk Kahvesi", price: 95, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Geleneksel lezzet.", detailedDescription: "İnce çekilmiş kahve çekirdeklerinin cezvede pişirilmesiyle hazırlanan, köpüklü ve telveli geleneksel tat." },
            { name: "Damla Sakızlı Türk Kahvesi", price: 105, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Damla sakızı aromalı.", detailedDescription: "Ege'nin damla sakızı aromasıyla zenginleştirilmiş Türk kahvesi keyfi." },
            { name: "Dibek Kahvesi", price: 105, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Yumuşak içimli karışım.", detailedDescription: "Çeşitli bitkiler ve kahvenin dövülerek karıştırılmasıyla elde edilen, sütlü ve yumuşak içimli kahve." }
        ]
    },
    {
        category: "Sıcak İçecekler",
        items: [
            { name: "Çay", price: 35, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Taze demlenmiş siyah çay.", detailedDescription: "Karadeniz çay yapraklarından taze demlenmiş, ince belli bardakta servis edilen klasik lezzet." },
            { name: "Fincan Çay", price: 50, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Büyük fincanda siyah çay.", detailedDescription: "Çay keyfini uzun süreli yaşamak isteyenler için büyük fincanda servis." },
            { name: "Sıcak Çikolata", price: 135, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Yoğun çikolatalı sütlü içecek.", detailedDescription: "Kaliteli kakao ve sıcak sütün buluştuğu, içi ısıtan tatlı içecek." },
            { name: "Sahlep", price: 135, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Tarçınlı kış lezzeti.", detailedDescription: "Sütle hazırlanan, üzeri bol tarçınlı geleneksel kış içeceği." }
        ]
    },
    {
        category: "Bitki Çayları",
        items: [
            { name: "Yeşil Çay", price: 95, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Antioksidan deposu.", detailedDescription: "Doğal yeşil çay yapraklarından demlenen, sağlıklı ve hafif içim." },
            { name: "Ihlamur", price: 95, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Yumuşatıcı ve rahatlatıcı.", detailedDescription: "Kış aylarının vazgeçilmezi, limon eşliğinde servis edilen doğal ıhlamur." },
            { name: "Adaçayı", price: 95, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Doğal bitki çayı.", detailedDescription: "Ege'den toplanan adaçayı yapraklarıyla hazırlanan şifalı çay." },
            { name: "Kış Çayı", price: 105, image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg", description: "Karışık bitki ve meyve çayı.", detailedDescription: "Çeşitli bitkiler, baharatlar ve kurutulmuş meyvelerin karışımıyla hazırlanan vitamin deposu." }
        ]
    },
    {
        category: "Milkshake",
        items: [
            { name: "Çilekli Milkshake", price: 150, image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg", description: "Çilek, süt ve dondurma.", detailedDescription: "Taze çilekler, süt ve vanilyalı dondurmanın blenderda karıştırılmasıyla hazırlanan yoğun kıvamlı içecek." },
            { name: "Çikolatalı Milkshake", price: 150, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Çikolata, süt ve dondurma.", detailedDescription: "Çikolatalı dondurma ve sütün enfes uyumu, çikolata sosu ile süslenmiş." },
            { name: "Vanilyalı Milkshake", price: 150, image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", description: "Vanilya, süt ve dondurma.", detailedDescription: "Sade ve klasik lezzet sevenler için vanilyalı dondurma ile hazırlanan milkshake." },
            { name: "Oreo Milkshake", price: 160, image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg", description: "Oreo bisküvili milkshake.", detailedDescription: "Oreo parçacıkları, süt ve dondurmanın efsanevi karışımı." }
        ]
    }
];

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    // Dil butonları
    const langButton = document.getElementById('langButton');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');

    // Dropdown toggle
    if (langButton) {
        langButton.addEventListener('click', (e) => {
            e.stopPropagation();
            langButton.classList.toggle('active');
            langDropdown.classList.toggle('active');
        });
    }

    // Dil seçimi
    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const selectedLang = option.dataset.lang;
            changeLanguage(selectedLang);
            langDropdown.classList.remove('active');
            langButton.classList.remove('active');
        });
    });

    // Dışarı tıklandığında dropdown kapat
    document.addEventListener('click', () => {
        langDropdown.classList.remove('active');
        langButton.classList.remove('active');
    });

    // İlk yükleme
    updateLanguageButton();
    updateContent();
    renderMenu();
});

// Menü render fonksiyonu
function renderMenu() {
    const categoryList = document.getElementById('categoryList');
    const menuContent = document.getElementById('menuContent');

    // Temizle
    categoryList.innerHTML = '';
    menuContent.innerHTML = '';

    // Indicator elementini oluştur
    const indicator = document.createElement('div');
    indicator.classList.add('nav-indicator');
    categoryList.appendChild(indicator);

    // Dil ne olursa olsun standart menü verisini kullan
    const currentMenu = menuData;

    currentMenu.forEach((section, index) => {
        // Kategori navigasyonu
        const li = document.createElement('li');
        const a = document.createElement('a');
        const sectionId = `section-${index}`;
        a.href = `#${sectionId}`;
        a.textContent = section.category;
        // İlk elemana active class ver (başlangıç için)
        if (index === 0) a.classList.add('active');

        li.appendChild(a);
        categoryList.appendChild(li);

        // Menü bölümü
        const sectionEl = document.createElement('section');
        sectionEl.id = sectionId;
        sectionEl.classList.add('menu-section');

        const title = document.createElement('h2');
        title.classList.add('section-title');
        title.textContent = section.category;
        sectionEl.appendChild(title);

        const grid = document.createElement('div');
        grid.classList.add('product-grid');

        section.items.forEach(item => {
            const article = document.createElement('article');
            article.classList.add('product-card');

            const imgDiv = document.createElement('div');
            imgDiv.classList.add('product-image');
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            img.loading = "lazy";
            img.onload = function () {
                this.classList.add('loaded');
            };
            imgDiv.appendChild(img);

            const detailsDiv = document.createElement('div');
            detailsDiv.classList.add('product-details');

            const headerDiv = document.createElement('div');
            headerDiv.classList.add('product-header');

            const name = document.createElement('h3');
            name.classList.add('product-title');
            name.textContent = item.name;
            headerDiv.appendChild(name);

            if (item.price > 0) {
                const price = document.createElement('span');
                price.classList.add('product-price');
                price.textContent = `${item.price}₺`;
                headerDiv.appendChild(price);
            }

            const desc = document.createElement('p');
            desc.classList.add('product-desc');
            desc.textContent = item.description || "";

            detailsDiv.appendChild(headerDiv);
            detailsDiv.appendChild(desc);

            article.appendChild(imgDiv);
            article.appendChild(detailsDiv);

            // Click event
            article.addEventListener('click', () => {
                openLightbox(item);
            });

            grid.appendChild(article);
        });

        sectionEl.appendChild(grid);
        menuContent.appendChild(sectionEl);
    });

    // Navigasyon event listeners
    setupNavigation();
}

// Navigasyon kurulumu
function setupNavigation() {
    const navLinks = document.querySelectorAll('.category-list li a');
    const sections = document.querySelectorAll('.menu-section');
    const navContainer = document.querySelector('.category-list');
    const indicator = document.querySelector('.nav-indicator');

    // Indicator pozisyonunu güncelleme fonksiyonu
    const updateIndicator = (element) => {
        if (!element || !indicator) return;

        const parentLi = element.parentElement;
        const left = parentLi.offsetLeft;
        const width = parentLi.offsetWidth;

        indicator.style.width = `${width}px`;
        indicator.style.transform = `translateX(${left}px)`;

        // Kampanya kategorisi için renk değişimi (ilk kategori)
        if (element.getAttribute('href') === '#section-0') {
            indicator.classList.add('kampanya-mode');
        } else {
            indicator.classList.remove('kampanya-mode');
        }
    };

    // İlk yüklemede indicator'ı ayarla
    setTimeout(() => {
        const activeLink = document.querySelector('.category-list li a.active');
        if (activeLink) updateIndicator(activeLink);
    }, 100);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Aktif class güncelle
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Indicator güncelle
            updateIndicator(link);

            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            const headerOffset = 120; // Header + Nav yüksekliği
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });

            // Scroll container'ı ortala
            const linkLeft = link.parentElement.offsetLeft;
            const linkWidth = link.parentElement.offsetWidth;
            const containerWidth = navContainer.offsetWidth;
            const scrollPosition = linkLeft - (containerWidth / 2) + (linkWidth / 2);

            navContainer.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
        });
    });

    const highlightNav = () => {
        let current = '';
        const scrollY = window.scrollY;
        const offset = window.innerHeight * 0.3; // Tetikleme noktası

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - offset)) {
                current = section.getAttribute('id');
            }
        });

        // Eğer sayfa en üstteyse ilkini seç
        if (scrollY < 100) {
            current = 'section-0';
        }

        navLinks.forEach(link => {
            if (current && link.getAttribute('href') === '#' + current) {
                if (!link.classList.contains('active')) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    updateIndicator(link);

                    // Aktif elemanı görünür yap
                    const linkLeft = link.parentElement.offsetLeft;
                    const linkWidth = link.parentElement.offsetWidth;
                    const containerWidth = navContainer.offsetWidth;
                    const scrollPosition = linkLeft - (containerWidth / 2) + (linkWidth / 2);

                    navContainer.scrollTo({
                        left: scrollPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    };

    window.addEventListener('scroll', highlightNav);
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.category-list li a.active');
        if (activeLink) updateIndicator(activeLink);
    });

    // Başlangıçta çalıştır
    highlightNav();
}

// Lightbox
const createLightbox = () => {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'productLightbox';

    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Close">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <img class="lightbox-image" src="" alt="">
            <div class="lightbox-details">
                <div class="lightbox-header">
                    <h3 class="lightbox-title"></h3>
                    <span class="lightbox-price"></span>
                </div>
                <div class="lightbox-descriptions">
                    <p class="lightbox-short-desc"></p>
                    <p class="lightbox-description"></p>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(lightbox);
    return lightbox;
};

const lightbox = createLightbox();
const closeBtn = lightbox.querySelector('.lightbox-close');

const openLightbox = (item) => {
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxPrice = lightbox.querySelector('.lightbox-price');
    const lightboxShortDesc = lightbox.querySelector('.lightbox-short-desc');
    const lightboxDesc = lightbox.querySelector('.lightbox-description');

    lightboxImage.src = item.image;
    lightboxImage.alt = item.name;
    lightboxTitle.textContent = item.name;

    lightboxShortDesc.textContent = item.description || '';
    lightboxShortDesc.style.fontWeight = 'bold';
    lightboxShortDesc.style.marginBottom = '10px';
    lightboxShortDesc.style.color = 'var(--primary-color)';

    lightboxDesc.textContent = item.detailedDescription || item.description || 'Lumi Coffee & More özel lezzeti.';

    if (item.price > 0) {
        lightboxPrice.textContent = `${item.price}₺`;
    } else {
        lightboxPrice.textContent = 'Kampanya';
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
};

closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});
