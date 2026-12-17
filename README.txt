GARDEN QR MENU - DEMO

BAŞLATMA
1. ZIP dosyasını bir klasöre çıkar.
2. VS Code ile GARDEN-QR-DEMO klasörünü aç.
3. index.html dosyasına sağ tıkla > Open with Live Server.
4. Müşteri menüsü tarayıcıda açılır.
5. Yönetim paneline müşteri menüsünün sağ alt köşesindeki çok silik üç nokta simgesinden veya doğrudan admin.html dosyasından ulaş. Simge normal görünümde özellikle dikkat çekmeyecek şekilde tasarlanmıştır.

DEMO GİRİŞİ
Kullanıcı adı: admin
Şifre: garden123

Neler yapılabilir?
- Ürün ekleme, düzenleme ve silme
- Kategori oluşturma (yeni kategori adını yazman yeterli)
- Fiyat değiştirme
- Ürünü menüde gösterme/gizleme
- Ürün görseli için doğrudan görsel URL'si ekleme
- Müşteri menüsünde kategori filtresi ve arama

ÖNEMLİ SINIRLAMA
Bu sürüm prototiptir. Veriler localStorage ile yalnızca aynı tarayıcıda saklanır.
Bu nedenle başka telefon veya bilgisayarlara senkronize olmaz; gerçek müşteri kullanımına
açılmadan önce Supabase gibi çevrim içi veritabanı, güvenli kimlik doğrulama ve hosting
entegrasyonu yapılmalıdır. Demo kullanıcı adı/şifresi gerçek güvenlik sağlamaz.
