# Ajandam

Ajandam, notları, tarihli planları ve yapılacak işleri kişisel ve anlaşılır bir alanda bir araya getirmeyi amaçlayan bir mobil ajanda projesidir. Projenin adı şimdilik geçicidir.

## Amaç ve hedef kitle

Proje, günlük düzenini farklı uygulamalar arasında bölmeden takip etmek isteyen herkese hitap etmeyi hedefler. Fiziksel bir ajandanın sıcaklığını, kullanımı kolay bir mobil deneyimle birleştirmek istiyoruz. Uzun vadede gerçek kullanıcıların kullanabileceği ve portföyde sunulabilecek bir ürün geliştirmek amaçlanıyor.

## Planlanan ilk sürüm

- Kişiselleştirilebilen bir ajanda kapağı ve içindekiler ekranı.
- Başlık ve metin içeren not sayfaları ve hızlı not alma.
- Görev ekleme ve tamamlanma durumlarını takip etme.
- Görevlerle bağlantılı aylık takvim.

Bu özellikler henüz geliştirilmedi. Hesap sistemi ve veri saklama yaklaşımı geliştirme sırasında ayrıca netleştirilecek.

## Teknolojiler

Proje Expo, React Native ve TypeScript ile geliştiriliyor. Expo Router, ekranlar arasında gezinme için kullanılan başlangıç şablonunda yer alıyor.

## 4 Aralık 2026

- Mevcut Expo projesinin yapısı ve kurulu temel sürümleri incelendi.
- Expo Go ile bağlantı kuruldu ve başlangıç ekranı iPhone'da görüntülendi.
- HTML tasarım prototipi ve paylaşılan ekran görüntüleri incelendi. Fiziksel ajanda hissi veren kapak, tasarım için referans olarak belirlendi.
- Tasarımın mobil ekranlara adım adım uyarlanması planlandı.

## 9 Aralık 2026

### Yapılanlar

- Karşılama ekranı ve ana ekran için pastel tonlar ve fiziksel ajanda hissi taşıyan tasarım örnekleri incelendi.
- React Native ile karşılama ekranının ilk taslağı oluşturuldu ve iPhone'da açıldığı doğrulandı.
- İlk karakter tasarımı yerine krem tonlarında, ince çerçeveli bir ajanda kapağı hazırlandı.
- Kapaktaki yazılar düzenlendi; üç renkli dikey geçiş ve pastel çiçek simgeleri eklendi. Çiçeklere hafif hareket verildi ve hareketi azaltma tercihine uyum eklendi.
- Kullanılmayan web sekmesi dosyası kaldırıldı; TypeScript kontrolü hatasız tamamlandı.

### Kararlar ve sonraki adımlar

- Karşılama ekranında şimdilik hesap veya şifre bilgisi istenmeyecek. Hesap sistemiyle ilgili uzun vadeli karar ayrıca verilecek.
- Ana ekran, ajanda hissini koruyan sade bir kontrol paneli olarak tasarlanacak. Ana ekran hazır olana kadar “Ajandamı aç” düğmesi pasif kalacak.
- Ekran stillerinin ayrı `.styles.ts` dosyalarında, ortak renk ve boşluk değerlerinin ise ortak bir dosyada tutulması planlandı.
- Pomodoro, ileride değerlendirilecek bir fikir olarak not edildi; ilk sürüme eklenmesine karar verilmedi.
- Son çiçekli tasarımın iPhone'daki görünümü ve hareketi henüz doğrulanmadı.
- Simge paketi kurulumu sırasında npm sekiz güvenlik uyarısı bildirdi; nedenleri henüz incelenmedi.

## 12 Aralık 2026

- Karşılama ekranındaki “Dijital Planlama Ajandam” başlığına Oooh Baby yazı tipi eklendi; diğer iki yazı için yuvarlak sistem yazı tipi seçildi.
- Paylaşılan HTML prototipi incelenerek avatarsız, pastel renkli bir ana ekran taslağı hazırlandı. Ajandam, Takvim, Yapılacaklar ve hızlı not alanları henüz geliştirilmedikleri için pasif gösteriliyor.
- Kapaktaki “Ajandamı aç” düğmesi ana ekrana bağlandı; ana ekranın stilleri ayrı bir dosyada tutuldu.
- TypeScript kontrolü hatasız tamamlandı. Yeni ana ekranın iPhone'da görünümü henüz doğrulanmadı.
- Expo Go bağlantısı uzun süre beklemede kaldı; tarayıcıda da bir hydration hatası görüldü. İki sorunun nedeni henüz doğrulanmadı ve inceleme sonraya bırakıldı.

## Projeyi çalıştırma

Proje klasöründe bağımlılıklar kuruluysa geliştirme sunucusunu başlatmak için:

```bash
npm start
```

iPhone'da Expo Go kullanırken bilgisayardaki Expo CLI ve telefondaki Expo Go aynı Expo hesabıyla açılmalıdır. Terminaldeki QR kod, telefonun kamerasıyla okutulabilir.
