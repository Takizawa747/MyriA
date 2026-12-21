# Myric Authenticator Gizlilik Politikası

**Taslak.** Yürürlük tarihi: (sürümde yazılacak). Politika sürümü: 1.

Myric Authenticator ("uygulama"), Myric tarafından geliştirilen bir iki adımlı doğrulama (2FA) uygulamasıdır. Bu politika uygulamanın bilgilerle ne yaptığını açıklar. Kısacası: **uygulama senin hakkında hiçbir şey toplamaz.**

## Telefonunda kalanlar
- Eklediğin hesaplar (hizmet adı, hesap adı, gizli anahtar, ayarlar) **yalnızca telefonunda** saklanır ve Android Keystore'daki bir anahtarla şifrelenir.
- PIN'in asla düz metin olarak saklanmaz. Yalnızca tuzlanmış, yavaş bir özet saklanır; PIN geri okunamaz.
- Yedek dosyası yalnızca Dışa aktar'a dokunduğunda oluşturulur. Seçtiğin parolayla şifrelenir ve seçtiğin yere kaydedilir. Biz onu asla görmeyiz.
- Uygulama için Android bulut yedeklemesi kapalıdır; hesapların Google sunucularına kopyalanmaz.

## Uygulamanın gönderdikleri
- **Güncelleme denetimi:** "Güncellemeleri otomatik denetle" açıksa (Ayarlar'dan kapatabilirsin), uygulama günde en fazla bir kez `https://myricbot.com/myria/version.json` dosyasını indirir; "Güncellemeleri denetle"ye dokunduğunda da. Bu istek senin veya hesapların hakkında hiçbir şey taşımaz. Her web isteğinde olduğu gibi sunucu IP adresini ve temel bağlantı bilgilerini görebilir; Myric bunları seni tanımak veya izlemek için kullanmaz.
- **Başka hiçbir şey.** Analitik, reklam, hata raporu, hesap veya senkronizasyon yoktur.

## Kamera
Kamera yalnızca tarama ekranı açıkken QR kodları okumak için kullanılır. Görüntüler kaydedilmez ve hiçbir yere gönderilmez.

## Açtığın bağlantılar
"İndir", "Kullanım Koşulları" ve "Gizlilik Politikası" gibi düğmeler tarayıcında myricbot.com veya github.com sayfalarını açar. Bu sitelerin kendi politikaları vardır.

## Çocuklar
Uygulama çocuklar dahil hiç kimseden veri toplamaz.

## Verilerin silinmesi
Uygulamayı kaldırmak veya depolamasını temizlemek, sakladığı her şeyi siler. Hesaplarını korumak istiyorsan önce yedek al.

## Değişiklikler
Bu politika değişirse uygulama yeni sürümü kabul etmeni isteyecektir.

## İletişim
Sorular için: https://github.com/Takizawa747/MyriA/issues adresinde bir issue aç.
