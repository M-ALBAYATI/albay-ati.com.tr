# albay-ati.com.tr

[albay-ati.com.tr](https://albay-ati.com.tr/) kişisel portfolyo sitesinin kaynak kodu.
C# / .NET Full Stack Developer olarak deneyimim, Acıbadem'deki iş projelerim,
öne çıkan projem **Atlas** ve React projelerim burada.

**Teknoloji:** React 18, Vite 6, düz CSS (açık/koyu tema), react-icons. Türkçe / İngilizce.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # yayın dosyaları dist/ klasörüne çıkar
```

## İçerik güncelleme

Tüm metinler ve projeler tek dosyada: [`src/content.js`](src/content.js).

- Yeni React projesi: `reactProjects` listesine bir satır ekleyin, ekran görüntüsünü `public/projects/` içine koyun.
  Canlı adresi yoksa `url: null` bırakın; kartta sadece "Kod" bağlantısı görünür.
- Küçük alıştırma projeleri: `miniProjects` listesi.
- Metinler: `ui.tr` ve `ui.en` altında, iki dilde aynı yapıda.

## Yayınlama

`npm run build` sonrası `dist/` klasörünün **içeriğini** hosting'deki `public_html/` klasörüne yükleyin
(FileZilla veya cPanel Dosya Yöneticisi). Eski `assets/` klasörünü silmek güvenlidir; dosya adları her derlemede değişir.
