# Erdem Aksoy – kişisel site

Vite + Three.js. Framework yok, indirilen 3D model yok (kod yağmuru ve robot kodla üretiliyor).

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:5173 (İngilizce: /en/)
npm run build    # yayınlanacak dosyalar: dist/
```

`dist/index.html` dosyasına çift tıklamak çalışmaz, tarayıcı modülleri diskten yüklemez. `npm run dev` ya da `npm run preview` kullan.

## Neyi nereden değiştiririm?

| Ne | Dosya |
| --- | --- |
| Bütün metinler (TR ve EN), robotun sözleri, linkler, alan adı | `src/content.js` |
| Renkler, yazı tipleri, yerleşim | `src/styles.css` |
| Kod yağmuru (konulara göre akan kod satırları `CODE` listesinde, imlece tepki burada) | `src/scene/rain.js` |
| Robotun modeli | `src/scene/robot.js` |
| Robotu tutma, fırlatma, kırbaç | `src/toy.js` |
| Kaydırma, bölümlere göre yağmurun parlaklığı | `src/main.js` (`MOOD`) |

## Yayınlama

Site GitHub Pages'te: https://erdemaksoy.github.io

`main` dalına her gönderimde `.github/workflows/deploy.yml` siteyi derleyip yayınlar, elle derlemen gerekmez.

**CV eklemek için:** güncel PDF'i `public/` klasörüne koy, adını `src/content.js` içindeki `site.cv` alanına yaz. Bu depo herkese açık, PDF'te görünmesini istemediğin bilgi (telefon gibi) kalmasın.

**Kendi alan adın için:** depo ayarlarında Settings > Pages > Custom domain alanına yaz, DNS kaydını ekle, `site.url` değerini değiştir.

## Eski Firebase sitesini kapatma

Yeni site yayında olduktan sonra:

```bash
npm install -g firebase-tools
firebase login
firebase projects:list
firebase hosting:disable --project PROJE_KIMLIGI
```

Listede `erdemaksoy-2435f` benzeri olan proje kimliğini kullan. Bu komut yalnızca Hosting'i kapatır.
Projede başka bir şey kullanmıyorsan tamamen silmek için:
Firebase Console > Project settings > General > Delete project.

## Performans

- Metin HTML'de hazır gelir, 3D sonradan yüklenir. WebGL yoksa site metinle çalışır.
- Kod yağmurunun tamamı tek çizim çağrısı.
- Kare hızı düşerse önce çözünürlük, sonra sütun sayısı iner.
- Okuma bölümlerinde hareket yokken sahne yarı kare hızında çizilir.
- `prefers-reduced-motion` açıksa hareketler kapanır.
