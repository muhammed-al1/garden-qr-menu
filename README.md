# Monet Garden QR Menü

## Çalıştırma
1. Bilgisayarınıza Node.js (LTS) kurun.
2. Bu klasörü VS Code ile açın.
3. VS Code terminalinde `npm install` komutunu çalıştırın.
4. `.env.example` dosyasını `.env` olarak kopyalayın. Yayına almadan önce SESSION_SECRET ve yönetici şifresini değiştirin.
5. `npm start` komutunu çalıştırın.
6. Tarayıcıda `http://localhost:3000` adresini açın.

## Sayfalar
- Karşılama: `http://localhost:3000/`
- Menü: `http://localhost:3000/menu`
- Yönetim paneli: `http://localhost:3000/monetgarden123`

Başlangıç giriş bilgileri:
- Kullanıcı adı: `MonetGarden`
- Şifre: `Monet321`

## İçerik
Gönderdiğiniz menü görselinden 61 ürün ve görünen fiyatları aktarıldı. Hot Drinks bölümünde görselde iki fiyatın boy karşılıkları belirtilmediği için "Fiyat 1" ve "Fiyat 2" olarak bırakıldı. Yönetim panelinden bu etiketler gerçek boy adlarıyla düzenlenebilir.

## Fotoğraflar
İlk kurulumda kategoriye uygun örnek fotoğraflar kullanılır. Her ürünün gerçek fotoğrafını panelden URL girerek veya görsel yükleyerek değiştirebilirsiniz. Yayına çıkmadan önce işletmeye ait/onaylı ürün fotoğraflarıyla değiştirilmesi önerilir.

## Yayın öncesi
Bu proje yerel geliştirme başlangıç sürümüdür. İnternete açmadan önce HTTPS, güçlü ve benzersiz yönetici parolası, kalıcı session store, yedekleme ve güvenlik testleri yapılmalıdır. QR kod, siteniz yayına alındıktan sonra ana alan adınıza yönlendirilmelidir.
