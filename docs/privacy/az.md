# Myric Authenticator Məxfilik siyasəti

**Qaralama.** Qüvvəyə minmə tarixi: (buraxılışda yazılacaq). Siyasət versiyası: 1.

Myric Authenticator ("tətbiq") Myric tərəfindən hazırlanmış iki mərhələli doğrulama (2FA) tətbiqidir. Bu siyasət tətbiqin məlumatla nə etdiyini izah edir. Qısaca: **tətbiq sən haqqında heç nə toplamır.**

## Telefonunda qalanlar
- Əlavə etdiyin hesablar (xidmət adı, hesab adı, gizli açar, ayarlar) **yalnız telefonunda** saxlanır və Android Keystore-dakı açarla şifrələnir.
- PIN kodun heç vaxt mətn kimi saxlanmır. Yalnız duzlu, yavaş hesh saxlanır, ona görə PIN geri oxuna bilməz.
- Ehtiyat nüsxə faylı yalnız Export düyməsinə basanda yaranır. Sənin seçdiyin parolla şifrələnir və sənin seçdiyin yerə yazılır. Biz onu heç vaxt görmürük.
- Tətbiq üçün Android bulud ehtiyat nüsxəsi söndürülüb, hesabların Google serverlərinə kopyalanmır.

## Tətbiqin göndərdikləri
- **Yeniləmə yoxlaması:** "Yeniləmələri avtomatik yoxla" açıqdırsa (Ayarlarda söndürə bilərsən), tətbiq gündə ən çox bir dəfə `https://myricbot.com/myria/version.json` faylını yükləyir, həm də "Yeniləməni yoxla"ya basanda. Bu sorğu sən və hesabların haqqında heç nə daşımır. Hər veb sorğuda olduğu kimi, server IP ünvanını və bağlantının əsas məlumatlarını görə bilər; Myric bunlardan səni tanımaq və ya izləmək üçün istifadə etmir.
- **Başqa heç nə.** Analitika, reklam, xəta hesabatı, hesab, sinxronizasiya yoxdur.

## Kamera
Kamera yalnız skan ekranı açıq olanda QR kodu oxumaq üçün istifadə olunur. Şəkillər saxlanmır və heç yerə göndərilmir.

## Açdığın linklər
"Yüklə", "İstifadə şərtləri" və "Məxfilik siyasəti" kimi düymələr brauzerdə myricbot.com və ya github.com səhifələrini açır. O saytların öz siyasətləri var.

## Uşaqlar
Tətbiq heç kimdən, o cümlədən uşaqlardan, məlumat toplamır.

## Məlumatlarının silinməsi
Tətbiqi silmək və ya yaddaşını təmizləmək onun saxladığı hər şeyi silir. Hesablarını saxlamaq istəyirsənsə, əvvəlcə ehtiyat nüsxə çıxar.

## Dəyişikliklər
Bu siyasət dəyişsə, tətbiq yeni versiyanı qəbul etməyini istəyəcək.

## Əlaqə
Suallar üçün: https://github.com/Takizawa747/MyriA/issues ünvanında issue aç.
