import { Language, MenuCategory } from '../types';
import { menuData } from '../data/menuData';

// Tüm çeviriler burada - Türkçe anahtar olarak kullanılıyor
const translations: Record<string, Record<Language, any>> = {
  // Kategoriler
  "Kampanya": { tr: "Kampanya", en: "Campaign", ru: "Акция" },
  "Frozen": { tr: "Frozen", en: "Frozen", ru: "Фрозен" },
  "Soğuk İçecekler": { tr: "Soğuk İçecekler", en: "Cold Drinks", ru: "Холодные напитки" },
  "Lumi Özel": { tr: "Lumi Özel", en: "Lumi Special", ru: "Специальное Lumi" },
  "Kokteyller": { tr: "Kokteyller", en: "Cocktails", ru: "Коктейли" },
  "Atıştırmalıklar": { tr: "Atıştırmalıklar", en: "Snacks", ru: "Закуски" },
  "Tatlılar": { tr: "Tatlılar", en: "Desserts", ru: "Десерты" },
  "Sıcak Kahveler": { tr: "Sıcak Kahveler", en: "Hot Coffees", ru: "Горячий кофе" },
  "Soğuk Kahveler": { tr: "Soğuk Kahveler", en: "Cold Coffees", ru: "Холодный кофе" },
  "Geleneksel Kahveler": { tr: "Geleneksel Kahveler", en: "Traditional Coffees", ru: "Традиционный кофе" },
  "Sıcak İçecekler": { tr: "Sıcak İçecekler", en: "Hot Drinks", ru: "Горячие напитки" },
  "Bitki Çayları": { tr: "Bitki Çayları", en: "Herbal Teas", ru: "Травяные чаи" },
  "Milkshake": { tr: "Milkshake", en: "Milkshake", ru: "Милкшейк" },
  
  // Ürünler - Sadece isim çevirisi (açıklamalar Türkçe kalacak şimdilik)
  "Tatlı Alana Kahve Bedava": { tr: "Tatlı Alana Kahve Bedava", en: "Free Coffee with Dessert", ru: "Бесплатный кофе с десертом" },
  "Karpuz Çilek Frozen": { tr: "Karpuz Çilek Frozen", en: "Watermelon Strawberry Frozen", ru: "Арбузно-клубничный фрозен" },
  "Çilek Frozen": { tr: "Çilek Frozen", en: "Strawberry Frozen", ru: "Клубничный фрозен" },
  "Çarkıfelek Frozen": { tr: "Çarkıfelek Frozen", en: "Passion Fruit Frozen", ru: "Фрозен из маракуйи" },
  "Orman Meyveli Frozen": { tr: "Orman Meyveli Frozen", en: "Forest Fruit Frozen", ru: "Фрозен из лесных ягод" },
  "Mango Frozen": { tr: "Mango Frozen", en: "Mango Frozen", ru: "Манго фрозен" },
  "Limonata": { tr: "Limonata", en: "Lemonade", ru: "Лимонад" },
  "Karpuz Çilek Limonata": { tr: "Karpuz Çilek Limonata", en: "Watermelon Strawberry Lemonade", ru: "Арбузно-клубничный лимонад" },
  "Çilek Limonata": { tr: "Çilek Limonata", en: "Strawberry Lemonade", ru: "Клубничный лимонад" },
  "Naneli Limonata": { tr: "Naneli Limonata", en: "Mint Lemonade", ru: "Мятный лимонад" },
  "Mango Limonata": { tr: "Mango Limonata", en: "Mango Lemonade", ru: "Манго лимонад" },
  "Ice Tea": { tr: "Ice Tea", en: "Ice Tea", ru: "Холодный чай" },
  "Pepsi": { tr: "Pepsi", en: "Pepsi", ru: "Пепси" },
  "Meyve Suyu": { tr: "Meyve Suyu", en: "Fruit Juice", ru: "Фруктовый сок" },
  "Yedigün": { tr: "Yedigün", en: "Yedigun", ru: "Едигюн" },
  "Sade Soda": { tr: "Sade Soda", en: "Plain Soda", ru: "Простая содовая" },
  "Meyveli Soda": { tr: "Meyveli Soda", en: "Fruit Soda", ru: "Фруктовая содовая" },
  "Churchill": { tr: "Churchill", en: "Churchill", ru: "Черчилль" },
  "Redbull": { tr: "Redbull", en: "Redbull", ru: "Редбулл" },
  "Ayran": { tr: "Ayran", en: "Ayran", ru: "Айран" },
  "Su": { tr: "Su", en: "Water", ru: "Вода" },
  "Lumi Special Latte": { tr: "Lumi Special Latte", en: "Lumi Special Latte", ru: "Специальный латте Lumi" },
  "White Chocolate Mocha": { tr: "White Chocolate Mocha", en: "White Chocolate Mocha", ru: "Мокко с белым шоколадом" },
  "Caramel Macchiato": { tr: "Caramel Macchiato", en: "Caramel Macchiato", ru: "Карамельный макиато" },
  "Mojito (Alkolsüz)": { tr: "Mojito (Alkolsüz)", en: "Mojito (Non-Alcoholic)", ru: "Мохито (безалкогольный)" },
  "Blue Lagoon": { tr: "Blue Lagoon", en: "Blue Lagoon", ru: "Голубая лагуна" },
  "Pina Colada (Alkolsüz)": { tr: "Pina Colada (Alkolsüz)", en: "Pina Colada (Non-Alcoholic)", ru: "Пина колада (безалкогольная)" },
  "Kaşarlı Tost": { tr: "Kaşarlı Tost", en: "Cheese Toast", ru: "Тост с сыром" },
  "Karışık Tost": { tr: "Karışık Tost", en: "Mixed Toast", ru: "Смешанный тост" },
  "Sandviç": { tr: "Sandviç", en: "Sandwich", ru: "Сэндвич" },
  "San Sebastian Cheesecake": { tr: "San Sebastian Cheesecake", en: "San Sebastian Cheesecake", ru: "Чизкейк Сан-Себастьян" },
  "Magnolia": { tr: "Magnolia", en: "Magnolia", ru: "Магнолия" },
  "Brownie": { tr: "Brownie", en: "Brownie", ru: "Брауни" },
  "Tiramisu": { tr: "Tiramisu", en: "Tiramisu", ru: "Тирамису" },
  "Espresso": { tr: "Espresso", en: "Espresso", ru: "Эспрессо" },
  "Americano": { tr: "Americano", en: "Americano", ru: "Американо" },
  "Cappuccino": { tr: "Cappuccino", en: "Cappuccino", ru: "Капучино" },
  "Latte": { tr: "Latte", en: "Latte", ru: "Латте" },
  "Mocha": { tr: "Mocha", en: "Mocha", ru: "Мокко" },
  "Filtre Kahve": { tr: "Filtre Kahve", en: "Filter Coffee", ru: "Фильтр-кофе" },
  "Flat White": { tr: "Flat White", en: "Flat White", ru: "Флэт уайт" },
  "Iced Latte": { tr: "Iced Latte", en: "Iced Latte", ru: "Холодный латте" },
  "Iced Americano": { tr: "Iced Americano", en: "Iced Americano", ru: "Холодный американо" },
  "Iced Mocha": { tr: "Iced Mocha", en: "Iced Mocha", ru: "Холодный мокко" },
  "Cold Brew": { tr: "Cold Brew", en: "Cold Brew", ru: "Колд брю" },
  "Türk Kahvesi": { tr: "Türk Kahvesi", en: "Turkish Coffee", ru: "Турецкий кофе" },
  "Damla Sakızlı Türk Kahvesi": { tr: "Damla Sakızlı Türk Kahvesi", en: "Mastic Turkish Coffee", ru: "Турецкий кофе с мастикой" },
  "Dibek Kahvesi": { tr: "Dibek Kahvesi", en: "Dibek Coffee", ru: "Кофе дибек" },
  "Çay": { tr: "Çay", en: "Tea", ru: "Чай" },
  "Fincan Çay": { tr: "Fincan Çay", en: "Cup Tea", ru: "Чай в чашке" },
  "Sıcak Çikolata": { tr: "Sıcak Çikolata", en: "Hot Chocolate", ru: "Горячий шоколад" },
  "Sahlep": { tr: "Sahlep", en: "Sahlep", ru: "Салеп" },
  "Yeşil Çay": { tr: "Yeşil Çay", en: "Green Tea", ru: "Зеленый чай" },
  "Ihlamur": { tr: "Ihlamur", en: "Linden Tea", ru: "Липовый чай" },
  "Adaçayı": { tr: "Adaçayı", en: "Sage Tea", ru: "Шалфейный чай" },
  "Kış Çayı": { tr: "Kış Çayı", en: "Winter Tea", ru: "Зимний чай" },
  "Çilekli Milkshake": { tr: "Çilekli Milkshake", en: "Strawberry Milkshake", ru: "Клубничный милкшейк" },
  "Çikolatalı Milkshake": { tr: "Çikolatalı Milkshake", en: "Chocolate Milkshake", ru: "Шоколадный милкшейк" },
  "Vanilyalı Milkshake": { tr: "Vanilyalı Milkshake", en: "Vanilla Milkshake", ru: "Ванильный милкшейк" },
  "Oreo Milkshake": { tr: "Oreo Milkshake", en: "Oreo Milkshake", ru: "Милкшейк Oreo" }
};

export function translateMenu(lang: Language): MenuCategory[] {
  if (lang === 'tr') return menuData;
  
  return menuData.map(category => ({
    ...category,
    category: translations[category.category]?.[lang] || category.category,
    items: category.items.map(item => ({
      ...item,
      name: translations[item.name]?.[lang] || item.name
    }))
  }));
}
