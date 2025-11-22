import { MenuCategory } from '../types';

export const menuData: MenuCategory[] = [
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
