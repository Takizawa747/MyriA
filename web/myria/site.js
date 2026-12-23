// Myric Authenticator website: language switch, live version, demo codes. No tracking.
(function () {
  "use strict";

  var T = {
    az: {
      nav_features: "İmkanlar", nav_privacy: "Məxfilik", nav_security: "Təhlükəsizlik", nav_faq: "Suallar", nav_download: "Yüklə",
      pill: "Pulsuz", h1_a: "Kodların səndədir.", h1_b: "Telefonunda. Başqa heç kimdə.",
      lead: "Bütün gizli açarları cihazında şifrəli saxlayan sadə və sürətli 2FA tətbiqi. Hesab, bulud, reklam və izləmə yoxdur.",
      cta_download: "Android üçün yüklə", cta_more: "Nə edir, bax",
      t1: "Hesab lazım deyil", t2: "İnternetsiz işləyir", t3: "Reklam və izləmə yoxdur", t4: "İmzalı buraxılışlar",
      search: "Axtar", copy: "Kopyala",
      f_eyebrow: "İmkanlar", f_title: "Lazım olan hər şey. Artıq heç nə.",
      f_sub: "2FA kodlarını sürətli, təhlükəsiz və öz nəzarətində saxlamaq istəyənlər üçün.",
      f1_t: "Skan et və hazır", f1_p: "Hesabları QR kod, link və ya açarla əlavə et. Google Authenticator-dan hamısını bir skanla köçür.",
      f2_t: "Telefonunda şifrəli", f2_p: "Açarlar Android Keystore açarı ilə AES-256 şifrələnir. Heç vaxt cihazından çıxmır.",
      f3_t: "PIN və barmaq izi", f3_p: "Tətbiqi PIN, barmaq izi və ya üzlə kilidlə. İstəyə bağlıdır, arxa planda bir dəqiqədən sonra özü kilidlənir.",
      f4_t: "Şifrəli ehtiyat nüsxə", f4_p: "Bütün hesabları öz parolunla qorunan bir fayla çıxar və istənilən telefonda geri qaytar.",
      f5_t: "Ekran görüntüsündən qoruma", f5_p: "Kodlar ayrı pəncərədə açılır, orada ekran görüntüsü və ekran yazısı həmişə bloklanır.",
      f6_t: "Öz dilin, öz temanı", f6_p: "Azərbaycanca, English, Türkçe və Русский. Açıq və qaranlıq rejim telefonuna uyğun dəyişir.",
      p_eyebrow: "Məxfilik", p_title: "bayt məlumatın toplanır.",
      p_sub: "Qeydiyyat, analitika, xəta hesabatı və bulud sinxronizasiyası yoxdur. Tətbiq tam internetsiz işləyir.",
      p1: "Hesab, qeydiyyat və ya email", p2: "Reklam, analitika və izləyicilər", p3: "Açarlarının buludda nüsxəsi", p4: "Saxlanan kamera şəkilləri",
      p5: "Gündə bir dəfə myricbot.com-da versiya yoxlaması (söndürmək olur)", p_link: "Məxfilik siyasətini oxu →",
      s_eyebrow: "Başla", s_title: "Bir dəqiqəyə hazırdır",
      s1_t: "Yüklə", s1_p: "APK-nı bu səhifədən endir və aç. Android bir dəfə brauzerdən quraşdırmağa icazə istəyə bilər.",
      s2_t: "Hesab əlavə et", s2_p: "Saytda 2FA-nı aç və QR kodu skan et. Və ya hamısını Google Authenticator-dan köçür.",
      s3_t: "Kodlardan istifadə et", s3_p: "Kodu görmək və kopyalamaq üçün hesaba toxun. Hər 30 saniyədə yeni kod çıxır, internet olmasa da.",
      sec_eyebrow: "Təhlükəsizlik", sec_title: "Nüsxənin əsl olduğunu yoxla",
      sec_sub: "Bütün rəsmi buraxılışlar eyni açarla imzalanır. Yalnız bu səhifədən və ya MyriA GitHub buraxılışlarından quraşdır və sertifikatın barmaq izini müqayisə et:",
      sec_link: "Məlumatını necə qoruyuruq və problemi necə bildirmək olar →",
      q_title: "Suallar və cavablar",
      q1: "Həqiqətən pulsuzdur?", a1: "Bəli. Abunə, reklam və pullu funksiya yoxdur.",
      q2: "Telefonumu itirsəm nə olar?", a2: "Açarların yalnız telefonunda saxlanır, ona görə şifrəli ehtiyat nüsxə və saytların verdiyi ehtiyat kodları saxla. Ehtiyat nüsxə ilə bütün hesabları yeni telefonda qaytara bilərsən.",
      q3: "Hesablarımı Google Authenticator-dan köçürə bilərəm?", a3: "Bəli. Google Authenticator-da Hesabları köçür, sonra İxrac et seç və QR kodları Myric Authenticator ilə skan et.",
      q4: "Niyə Google Play-də yoxdur?", a4: "Hələlik imzalı APK kimi birbaşa paylaşılır. Tətbiq yeni versiyaları özü yoxlayır və hazır olanda yükləməyi təklif edir.",
      q5: "Hansı saytlarla işləyir?", a5: "Standart zamana əsaslanan kodlardan (TOTP) istifadə edən hər saytla: GitHub, Google, Discord, Microsoft, Cloudflare, AWS və minlərlə başqası.",
      final_title: "2FA-nı geri al", final_sub: "Pulsuz, məxfi və Myric tərəfindən diqqətlə hazırlanıb.",
      ft_terms: "İstifadə şərtləri", ft_privacy: "Məxfilik siyasəti", ft_security: "Təhlükəsizlik"
    },
    tr: {
      nav_features: "Özellikler", nav_privacy: "Gizlilik", nav_security: "Güvenlik", nav_faq: "SSS", nav_download: "İndir",
      pill: "Ücretsiz", h1_a: "Kodların senin.", h1_b: "Telefonunda. Başka kimsede değil.",
      lead: "Tüm gizli anahtarları cihazında şifreli tutan sade ve hızlı bir 2FA uygulaması. Hesap, bulut, reklam ve izleme yok.",
      cta_download: "Android için indir", cta_more: "Neler yaptığına bak",
      t1: "Hesap gerekmez", t2: "Çevrimdışı çalışır", t3: "Reklam ve izleme yok", t4: "İmzalı sürümler",
      search: "Ara", copy: "Kopyala",
      f_eyebrow: "Özellikler", f_title: "İhtiyacın olan her şey. Fazlası değil.",
      f_sub: "2FA kodlarını hızlı, güvenli ve kendi kontrolünde tutmak isteyenler için.",
      f1_t: "Tara ve hazır", f1_p: "Hesapları QR kod, kurulum bağlantısı veya anahtarla ekle. Google Authenticator'dan hepsini tek taramayla taşı.",
      f2_t: "Telefonunda şifreli", f2_p: "Anahtarlar Android Keystore anahtarıyla AES-256 ile şifrelenir. Cihazından asla çıkmaz.",
      f3_t: "PIN ve parmak izi", f3_p: "Uygulamayı PIN, parmak izi veya yüzle kilitle. İsteğe bağlıdır ve arka planda bir dakika sonra kendini kilitler.",
      f4_t: "Şifreli yedekler", f4_p: "Tüm hesapları kendi parolanla korunan tek bir dosyaya aktar ve istediğin telefonda geri yükle.",
      f5_t: "Ekran görüntüsü koruması", f5_p: "Kodlar ayrı bir pencerede açılır, orada ekran görüntüsü ve ekran kaydı her zaman engellenir.",
      f6_t: "Senin dilin, senin temanın", f6_p: "Türkçe, English, Azərbaycanca ve Русский. Açık ve koyu mod telefonuna uyar.",
      p_eyebrow: "Gizlilik", p_title: "bayt verin toplanır.",
      p_sub: "Kayıt, analitik, hata raporu ve bulut senkronizasyonu yok. Uygulama tamamen çevrimdışı çalışır.",
      p1: "Hesap, kayıt veya e-posta", p2: "Reklam, analitik veya izleyici", p3: "Anahtarlarının bulut kopyası", p4: "Kaydedilen kamera görüntüleri",
      p5: "Günde bir kez myricbot.com'a sürüm kontrolü (kapatılabilir)", p_link: "Gizlilik Politikasını oku →",
      s_eyebrow: "Başla", s_title: "Bir dakikada hazır",
      s1_t: "İndir", s1_p: "APK'yı bu sayfadan indir ve aç. Android bir kez tarayıcından yüklemeye izin isteyebilir.",
      s2_t: "Hesap ekle", s2_p: "Bir sitede 2FA'yı aç ve QR kodunu tara. Ya da hepsini Google Authenticator'dan aktar.",
      s3_t: "Kodlarını kullan", s3_p: "Kodu görmek ve kopyalamak için hesaba dokun. İnternet olmasa bile her 30 saniyede yeni kod gelir.",
      sec_eyebrow: "Güvenlik", sec_title: "Kopyanın orijinal olduğunu doğrula",
      sec_sub: "Tüm resmi sürümler aynı anahtarla imzalanır. Yalnızca bu sayfadan veya MyriA GitHub sürümlerinden yükle ve sertifika parmak izini karşılaştır:",
      sec_link: "Verini nasıl koruyoruz ve sorun nasıl bildirilir →",
      q_title: "Sorular ve cevaplar",
      q1: "Gerçekten ücretsiz mi?", a1: "Evet. Abonelik, reklam veya ücretli özellik yok.",
      q2: "Telefonumu kaybedersem ne olur?", a2: "Anahtarların yalnızca telefonunda durur, bu yüzden şifreli bir yedek ve sitelerin verdiği yedek kodları sakla. Yedekle tüm hesapları yeni telefonda geri yükleyebilirsin.",
      q3: "Hesaplarımı Google Authenticator'dan taşıyabilir miyim?", a3: "Evet. Google Authenticator'da Hesapları aktar, ardından Dışa aktar'ı seç ve QR kodlarını Myric Authenticator ile tara.",
      q4: "Neden Google Play'de yok?", a4: "Şimdilik imzalı APK olarak doğrudan paylaşılıyor. Uygulama yeni sürümleri kendisi denetler ve hazır olunca indirmeyi önerir.",
      q5: "Hangi sitelerle çalışır?", a5: "Standart zamana dayalı kodları (TOTP) kullanan her siteyle: GitHub, Google, Discord, Microsoft, Cloudflare, AWS ve binlercesi.",
      final_title: "2FA'nı geri al", final_sub: "Ücretsiz, gizli ve Myric tarafından özenle yapıldı.",
      ft_terms: "Kullanım Koşulları", ft_privacy: "Gizlilik Politikası", ft_security: "Güvenlik"
    },
    ru: {
      nav_features: "Возможности", nav_privacy: "Приватность", nav_security: "Безопасность", nav_faq: "Вопросы", nav_download: "Скачать",
      pill: "Бесплатно", h1_a: "Ваши коды.", h1_b: "На вашем телефоне. Больше нигде.",
      lead: "Простое и быстрое приложение 2FA, которое хранит все секреты зашифрованными на устройстве. Без аккаунта, облака, рекламы и слежки.",
      cta_download: "Скачать для Android", cta_more: "Что оно умеет",
      t1: "Без аккаунта", t2: "Работает офлайн", t3: "Без рекламы и слежки", t4: "Подписанные релизы",
      search: "Поиск", copy: "Скопировать",
      f_eyebrow: "Возможности", f_title: "Всё нужное. Ничего лишнего.",
      f_sub: "Для тех, кто хочет получать коды 2FA быстро, безопасно и под своим контролем.",
      f1_t: "Сканируй и готово", f1_p: "Добавляйте аккаунты по QR-коду, ссылке или ключу. Перенесите всё из Google Authenticator одним сканированием.",
      f2_t: "Зашифровано на телефоне", f2_p: "Секреты шифруются AES-256 ключом из Android Keystore. Они никогда не покидают устройство.",
      f3_t: "PIN и отпечаток", f3_p: "Блокируйте приложение PIN-кодом, отпечатком или лицом. По желанию; через минуту в фоне оно блокируется само.",
      f4_t: "Зашифрованные копии", f4_p: "Экспортируйте все аккаунты в один файл под вашим паролем и восстановите их на любом телефоне.",
      f5_t: "Защита от скриншотов", f5_p: "Коды открываются в отдельном окне, где скриншоты и запись экрана всегда заблокированы.",
      f6_t: "Ваш язык, ваша тема", f6_p: "Русский, English, Türkçe и Azərbaycanca. Светлая и тёмная тема следуют настройкам телефона.",
      p_eyebrow: "Приватность", p_title: "байт ваших данных собирается.",
      p_sub: "Без регистрации, аналитики, отчётов о сбоях и облачной синхронизации. Приложение полностью работает офлайн.",
      p1: "Аккаунты, регистрация или email", p2: "Реклама, аналитика или трекеры", p3: "Облачные копии ваших секретов", p4: "Сохранённые снимки камеры",
      p5: "Одна ежедневная проверка версии на myricbot.com (можно отключить)", p_link: "Прочитать политику конфиденциальности →",
      s_eyebrow: "Начало", s_title: "Готово меньше чем за минуту",
      s1_t: "Скачайте", s1_p: "Загрузите APK с этой страницы и откройте его. Android может один раз попросить разрешить установку из браузера.",
      s2_t: "Добавьте аккаунт", s2_p: "Включите 2FA на сайте и отсканируйте QR-код. Или перенесите всё из Google Authenticator.",
      s3_t: "Пользуйтесь кодами", s3_p: "Нажмите на аккаунт, чтобы увидеть и скопировать код. Новый код каждые 30 секунд, даже без интернета.",
      sec_eyebrow: "Безопасность", sec_title: "Проверьте подлинность копии",
      sec_sub: "Все официальные релизы подписаны одним ключом. Устанавливайте только с этой страницы или из релизов MyriA на GitHub и сверьте отпечаток сертификата:",
      sec_link: "Как мы защищаем данные и как сообщить о проблеме →",
      q_title: "Вопросы и ответы",
      q1: "Это правда бесплатно?", a1: "Да. Без подписок, рекламы и платных функций.",
      q2: "Что будет, если я потеряю телефон?", a2: "Секреты хранятся только на телефоне, поэтому держите зашифрованную копию и резервные коды, которые выдают сайты. С копией можно восстановить все аккаунты на новом телефоне.",
      q3: "Можно перенести аккаунты из Google Authenticator?", a3: "Да. В Google Authenticator выберите «Перенести аккаунты», затем «Экспорт» и отсканируйте QR-коды в Myric Authenticator.",
      q4: "Почему его нет в Google Play?", a4: "Пока оно распространяется напрямую как подписанный APK. Приложение само проверяет новые версии и предлагает скачать их.",
      q5: "С какими сайтами работает?", a5: "С любыми, где используются стандартные коды по времени (TOTP): GitHub, Google, Discord, Microsoft, Cloudflare, AWS и тысячи других.",
      final_title: "Верните контроль над 2FA", final_sub: "Бесплатно, приватно и сделано с заботой в Myric.",
      ft_terms: "Условия использования", ft_privacy: "Политика конфиденциальности", ft_security: "Безопасность"
    }
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var english = {};
  nodes.forEach(function (n) { english[n.getAttribute("data-i18n")] = n.textContent; });

  function apply(lang) {
    var dict = T[lang] || {};
    nodes.forEach(function (n) {
      var key = n.getAttribute("data-i18n");
      n.textContent = dict[key] || english[key];
    });
    document.documentElement.lang = lang;
  }

  var select = document.getElementById("lang");
  var saved = null;
  try { saved = localStorage.getItem("myria-lang"); } catch (e) {}
  var guess = (navigator.language || "en").slice(0, 2).toLowerCase();
  var lang = saved || (T[guess] ? guess : "en");
  select.value = lang;
  apply(lang);
  select.addEventListener("change", function () {
    try { localStorage.setItem("myria-lang", select.value); } catch (e) {}
    apply(select.value);
  });

  // Newest version: update the download buttons straight to the APK file.
  function allowed(url) {
    return /^https:\/\/github\.com\/Takizawa747\/MyriA\/releases\/download\/[^?#]+\.apk$/.test(url) ||
           /^https:\/\/myricbot\.com\/myria\/[^?#]+\.apk$/.test(url);
  }
  fetch("version.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (v) {
      if (!v || typeof v.versionName !== "string" || !allowed(v.url)) return;
      document.getElementById("ver").textContent = "v" + v.versionName;
      document.querySelectorAll("a.dl").forEach(function (a) { a.href = v.url; });
    })
    .catch(function () {});

  // Demo codes on the phone picture. They are random and not real.
  var codes = document.querySelectorAll("[data-code]");
  var rings = document.querySelectorAll(".ring .fg");
  var C = 2 * Math.PI * 14;
  rings.forEach(function (r) { r.style.strokeDasharray = C; });
  function rnd() {
    var s = String(Math.floor(Math.random() * 1000000)).padStart(6, "0");
    return s.slice(0, 3) + " " + s.slice(3);
  }
  var last = -1;
  function tick() {
    var now = Date.now() / 1000;
    var step = Math.floor(now / 30);
    var left = 30 - (now % 30);
    if (step !== last) { if (last !== -1) codes.forEach(function (c) { c.textContent = rnd(); }); last = step; }
    rings.forEach(function (r) { r.style.strokeDashoffset = C * (1 - left / 30); r.style.stroke = left < 6 ? "#FFB255" : ""; });
  }
  tick();
  setInterval(tick, 1000);
})();
