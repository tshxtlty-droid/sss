# Lumi Coffee Menu - React + TypeScript + Vite

Modern, mobil uyumlu QR menü tasarımı. Orijinal HTML/CSS/JS versiyonundan React + TypeScript + Vite kullanılarak yeniden yazılmıştır.

## Özellikler

- **Premium Tasarım:** Kahve tonları ve modern tipografi
- **Mobil Öncelikli:** Telefonlarda mükemmel görünüm
- **Kategoriler:** Yapışkan (sticky) navigasyon ile kolay geçiş
- **Görseller:** Yüksek kaliteli Pexels görselleri
- **Çoklu Dil:** Türkçe, İngilizce ve Rusça dil desteği
- **TypeScript:** Tip güvenliği ile geliştirilmiş
- **React:** Modern component-based mimari
- **Vite:** Hızlı geliştirme ve build

## Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcınızda açın:
```
http://localhost:5173
```

## Build

Production için build almak için:

```bash
npm run build
```

Build dosyaları `dist` klasöründe oluşturulacaktır.

## Proje Yapısı

```
src/
├── components/          # React bileşenleri
│   ├── CategoryNav.tsx  # Kategori navigasyonu
│   ├── Footer.tsx       # Footer bileşeni
│   ├── Header.tsx       # Header ve dil seçici
│   ├── Lightbox.tsx     # Ürün detay modal
│   ├── MenuSection.tsx  # Menü kategorisi
│   └── ProductCard.tsx  # Ürün kartı
├── data/               # Veri dosyaları
│   ├── menuData.ts     # Menü verileri
│   └── translations.ts # Çeviri verileri
├── types.ts            # TypeScript tipleri
├── App.tsx             # Ana uygulama
├── main.tsx            # Giriş noktası
└── index.css           # Global stiller
```

## Teknolojiler

- **React 18** - UI kütüphanesi
- **TypeScript** - Tip güvenliği
- **Vite** - Build tool ve dev server
- **CSS3** - Styling (CSS Variables, Flexbox, Grid)
- **Font Awesome** - İkonlar
- **Google Fonts** - Lato & Playfair Display

## Özelleştirme

### Menü Verilerini Değiştirme
`src/data/menuData.ts` dosyasını düzenleyin.

### Renk Paletini Değiştirme
`src/index.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
    --primary-color: #D4A574;
    --secondary-color: #f3e2d4;
    --accent-color: #B8956A;
    /* ... */
}
```

### Logo Değiştirme
`public/logo.svg` dosyasını değiştirin.

## Lisans

Bu proje kişisel kullanım içindir.

## Orijinal Versiyon

Bu proje, orijinal HTML/CSS/JS versiyonundan React + TypeScript + Vite kullanılarak yeniden yazılmıştır. Tasarım ve yapı tamamen korunmuştur.
