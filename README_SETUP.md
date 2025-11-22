# Kurulum Talimatları

## Node.js Kurulumu

Projeyi çalıştırmak için Node.js yüklü olmalıdır.

### Windows için Node.js Kurulumu:

1. **Node.js İndir:**
   - https://nodejs.org/en adresine gidin
   - "LTS" (Long Term Support) versiyonunu indirin
   - İndirilen `.msi` dosyasını çalıştırın

2. **Kurulumu Doğrula:**
   ```cmd
   node --version
   npm --version
   ```

### Alternatif: Chocolatey ile Kurulum

Eğer Chocolatey yüklüyse:
```powershell
choco install nodejs-lts
```

## Proje Kurulumu

Node.js kurduktan sonra:

1. **Bağımlılıkları Yükle:**
   ```bash
   npm install
   ```

2. **Geliştirme Sunucusunu Başlat:**
   ```bash
   npm run dev
   ```

3. **Tarayıcıda Aç:**
   ```
   http://localhost:5173
   ```

## Build

Production için:
```bash
npm run build
```

Build dosyaları `dist/` klasöründe oluşur.

## Sorun Giderme

### "npm is not recognized" hatası:
- Node.js'i yükleyin
- Bilgisayarı yeniden başlatın
- PowerShell/CMD'yi yeniden açın

### TypeScript hataları:
- `npm install` komutunu çalıştırın
- VSCode'u yeniden başlatın

### Port zaten kullanımda:
```bash
npm run dev -- --port 3000
```

## Gereksinimler

- Node.js v16 veya üzeri
- npm v7 veya üzeri
