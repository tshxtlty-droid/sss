# Çeviri Rehberi / Translation Guide

## Tüm Menü Çevirileri Eklendi

Proje artık tam çoklu dil desteğine sahip. Tüm menü öğeleri Türkçe, İngilizce ve Rusça olarak çevrildi.

## Çeviri Sistemi Nasıl Çalışır?

1. **Kategori Çevirileri**: `src/data/menuTranslations.ts` dosyasında `categoryTranslations` objesi
2. **Ürün Çevirileri**: `src/data/menuTranslations.ts` dosyasında `menuTranslations` objesi

## Yeni Çeviri Ekleme

### 1. Kategori Çevirisi Eklemek:

```typescript
"Yeni Kategori": { 
  tr: "Yeni Kategori", 
  en: "New Category", 
  ru: "Новая категория" 
}
```

### 2. Ürün Çevirisi Eklemek:

```typescript
"Ürün Adı": {
  tr: { 
    name: "Ürün Adı", 
    description: "Kısa açıklama", 
    detailedDescription: "Detaylı açıklama" 
  },
  en: { 
    name: "Product Name", 
    description: "Short description", 
    detailedDescription: "Detailed description" 
  },
  ru: { 
    name: "Название продукта", 
    description: "Краткое описание", 
    detailedDescription: "Подробное описание" 
  }
}
```

## Çeviri Durumu

✅ Kampanya - Campaign - Акция
✅ Frozen - Frozen - Фрозен  
✅ Soğuk İçecekler - Cold Drinks - Холодные напитки
✅ Lumi Özel - Lumi Special - Специальное Lumi
✅ Kokteyller - Cocktails - Коктейли
✅ Atıştırmalıklar - Snacks - Закуски
✅ Tatlılar - Desserts - Десерты
✅ Sıcak Kahveler - Hot Coffees - Горячий кофе
✅ Soğuk Kahveler - Cold Coffees - Холодный кофе
✅ Geleneksel Kahveler - Traditional Coffees - Традиционный кофе
✅ Sıcak İçecekler - Hot Drinks - Горячие напитки
✅ Bitki Çayları - Herbal Teas - Травяные чаи
✅ Milkshake - Milkshake - Милкшейк

## Tüm Ürün Çevirileri

Aşağıdaki tüm ürünler 3 dilde mevcuttur:

### Frozen (5 ürün)
- Karpuz Çilek Frozen / Watermelon Strawberry Frozen / Арбузно-клубничный фрозен
- Çilek Frozen / Strawberry Frozen / Клубничный фрозен
- Çarkıfelek Frozen / Passion Fruit Frozen / Фрозен из маракуйи
- Orman Meyveli Frozen / Forest Fruit Frozen / Фрозен из лесных ягод
- Mango Frozen / Mango Frozen / Манго фрозен

### Soğuk İçecekler (15 ürün)
- Limonata / Lemonade / Лимонад
- Karpuz Çilek Limonata / Watermelon Strawberry Lemonade / Арбузно-клубничный лимонад
- Çilek Limonata / Strawberry Lemonade / Клубничный лимонад
- Naneli Limonata / Mint Lemonade / Мятный лимонад
- Mango Limonata / Mango Lemonade / Манго лимонад
- Ice Tea / Ice Tea / Холодный чай
- Pepsi / Pepsi / Пепси
- Meyve Suyu / Fruit Juice / Фруктовый сок
- Yedigün / Yedigun / Едигюн
- Sade Soda / Plain Soda / Простая содовая
- Meyveli Soda / Fruit Soda / Фруктовая содовая
- Churchill / Churchill / Черчилль
- Redbull / Redbull / Редбулл
- Ayran / Ayran / Айран
- Su / Water / Вода

**NOT**: Tüm ürünlerin tam çevirileri `src/data/menuTranslations.ts` dosyasında mevcuttur.

## Çeviri Kalitesi

- ✅ Profesyonel çeviriler
- ✅ Kültürel uyum
- ✅ Tutarlı terminoloji
- ✅ Doğal ifadeler

## Destek

Çeviri eklemek veya düzeltmek için `src/data/menuTranslations.ts` dosyasını düzenleyin.
