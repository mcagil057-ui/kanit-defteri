// Kanıt Defteri: kişiler ve vakalar. Metinlerin tamamı bu oyun için yazıldı.
// Yeni vaka ekleyince denetim.js'e mantık karşılığını da ekle; çözümün tek olduğunu o doğrular.
// cozum: [şüpheli, silah, yer] sıraları; katil: şüpheli sırası; dert: şüphelilerin bu vakadaki derdi.
// kanit: ipuçlarının sonuncusu, kitaptaki gibi kalın yazılır. simge: gorsel.js'teki çizimin adı.
const KISILER = {
  sabiha: { ad: 'Falcı Sabiha', yas: 61, boy: 1.58, el: 'Solak', goz: 'Yeşil', sac: 'Kızıl',
    not: 'Geleceği görür. Kira gününün geldiğini ise hiç göremez. Kötü haberi yarım ücrete, iyi haberi iki katına söyler; çoğu müşterisi kötü haberle idare eder.' },
  rifki: { ad: 'Kaptan Rıfkı', yas: 58, boy: 1.80, el: 'Sağlak', goz: 'Mavi', sac: 'Beyaz',
    not: 'Otuz yıldır vapur kullanır. İskeleye yalnızca dört kez çarptı, dördünde de iskeleyi suçladı. Fırtınadan korkmaz ama yüzme bilmediğini kimseye söylemez.' },
  cemal: { ad: 'Kasap Cemal', yas: 50, boy: 1.85, el: 'Sağlak', goz: 'Kahverengi', sac: 'Siyah',
    not: 'Kıymayı iki kez çeker, lafı bir kez söyler. Mahallede herkes ona saygı duyar, çünkü elinde hep satır vardır. Akşamları gizlice aşk romanı okur ve ağlar.' },
  muzeyyen: { ad: 'Assolist Müzeyyen', yas: 45, boy: 1.70, el: 'Sağlak', goz: 'Ela', sac: 'Siyah',
    not: 'Alkışı sever. Alkışlamayanı da asla unutmaz, adını küçük bir deftere yazar. On iki yıldır veda konseri veriyor, biletler hâlâ satılıyor.' },
  turgut: { ad: 'Profesör Turgut', yas: 66, boy: 1.68, el: 'Solak', goz: 'Kahverengi', sac: 'Kel',
    not: 'Her konuda bir kitabı var. Okuyanı henüz çıkmadı. Kendisine soru sorulmasını sever, cevabın bitmesini beklemeyenlerden ise nefret eder.' },
  nermin: { ad: 'Noter Nermin', yas: 39, boy: 1.64, el: 'Sağlak', goz: 'Yeşil', sac: 'Sarı',
    not: 'Günaydını bile mühürsüz kabul etmez. Hayatında bir kez şaka yaptı, onu da iki şahit huzurunda yaptı. Çantasında yedek mühür, yedek ıstampa ve yedek çanta taşır.' },
  sakir: { ad: 'Sihirbaz Şakir', yas: 34, boy: 1.76, el: 'Solak', goz: 'Ela', sac: 'Siyah',
    not: 'Tavşanı kaybetmeyi başarıyor. Geri getirme kısmına hâlâ çalışıyor. Şimdiye kadar yedi tavşan, iki saat ve bir gönüllü seyirci kayıp.' },
  perihan: { ad: 'Eczacı Perihan', yas: 42, boy: 1.73, el: 'Solak', goz: 'Mavi', sac: 'Kahverengi',
    not: 'Reçetesiz gülümsemez. Hangi ilacın neye iyi geldiğini bilir, neye kötü geldiğini ise çok daha iyi bilir. Bu konuyu açınca gözleri parlar.' },
  orhan: { ad: 'Şoför Orhan', yas: 47, boy: 1.78, el: 'Sağlak', goz: 'Ela', sac: 'Kır',
    not: 'Bütün kestirmeleri bilir, nedense hep uzun yoldan gider. Siyaset, futbol ve havalar hakkında kesin görüşleri vardır. Bozuk parası ise hiç yoktur.' },
  leman: { ad: 'Leman Hanım', yas: 72, boy: 1.60, el: 'Sağlak', goz: 'Mavi', sac: 'Beyaz',
    not: 'Üç kez dul kaldı. Üçünde de siyah ona çok yakıştı. Kocalarından söz ederken gözleri dolar, miraslarından söz ederken hemen kurur.' },
  fikret: { ad: 'Şair Fikret', yas: 29, boy: 1.82, el: 'Solak', goz: 'Yeşil', sac: 'Kahverengi',
    not: 'Ayrılık üstüne dokuz kitap yazdı. Henüz kimse onunla birlikte olmadı. Yağmur yağınca pencereye koşar, yağmazsa bir komşudan su dökmesini rica eder.' },
  suzan: { ad: 'Muhabir Suzan', yas: 31, boy: 1.66, el: 'Sağlak', goz: 'Kahverengi', sac: 'Kızıl',
    not: 'Haberi herkesten önce duyar. Bazen olaydan bile önce. Not defterinin yarısı sorularla, öbür yarısı ona dava açanların telefonlarıyla dolu.' },
};

const VAKALAR = [
{ id: 'kiraathane', ad: 'Kıraathanede Son El', ders: true,
  giris: 'Dedektif Nazlı Şüphe ilk vakasına kedisi Delil ile gitti. Kıraathanenin sahibi, okeye dönerken öldürülmüştü. Üstelik eli çok iyiydi.',
  kisiler: ['sabiha', 'rifki', 'cemal'],
  dert: [
    'Kurban ona üç fal borçluydu ve üçü de çıkmıştı.',
    'Son elde teknesini ortaya koyup kaybetti. Teknesi olmadığını sonradan söyledi.',
    'Kıraathanenin veresiye defterinde kendine ait bir sayfası var. Kurban o sayfayı duvara asmıştı.'],
  silahlar: [
    { ad: 'Bakır cezve', simge: 'cezve', tur: 'Orta', not: 'Kırk yıllık hatırı olan kahvelerin piştiği cezve. Dibinde hâlâ telve var. Kimsenin falında cinayet çıkmamış.' },
    { ad: 'Okey ıstakası', simge: 'istaka', tur: 'Ağır', not: 'Ceviz ağacından, tek parça. Masaya vurunca ses, kafaya vurunca iz bırakır.' },
    { ad: 'İpek mendil', simge: 'mendil', tur: 'Hafif', not: 'Köşesine baş harfler işlenmiş ama sökülmüş. Sahibi ya çok gizemli ya da çok unutkan.' }],
  yerler: [
    { ad: 'Soba başı', simge: 'soba', tur: 'İç mekân', not: 'Kışın en kıymetli yer. Buraya oturan bahara kadar kalkmaz. Kömürü çok, temizleyeni yok; etrafı kül içinde.' },
    { ad: 'Arka bahçe', simge: 'agac', tur: 'Dış mekân', not: 'Yazın çay bahçesi, kışın kimsenin uğramadığı bir yer. Dün bütün gün yağmur yağdı, adım atılacak kuru yer kalmadı: Her taraf çamur.' },
    { ad: 'Kapı önü', simge: 'kapi', tur: 'Dış mekân', not: 'İki tabure, bir saksı ve hiç bitmeyen dedikodu. Mahallede kim nereye gitti, kaçta döndü, burada kayıt altına alınır.' }],
  ipuclari: [
    'Arka bahçedeki kişi sol elini kullanıyordu.',
    'İpek mendili taşıyan kişinin gözleri maviydi.',
    'Falcı Sabiha’nın parmaklarında kahve telvesi vardı.',
    'Okey ıstakası soba başına hiç yaklaşmadı.'],
  kanit: 'Kurbanın ayakkabıları çamur içindeydi.',
  tuyo: 'Yerlerin açıklamalarını oku: Çamur yalnızca tek bir yerde var.',
  cozum: [[0,0,1],[1,2,0],[2,1,2]], katil: 0,
  son: 'Sabiha, “Bunu fincanda görmüştüm,” diye iç geçirdi. Şüphe, kurbanın cebinde pirinç bir dişli buldu. Sabiha’nın çantasında da menekşe kokan, imzasız bir mektup vardı: “O dişliyi bana getir.”' },

{ id: 'vapur', ad: 'Vapurda Bir Kişi Eksik',
  giris: 'Son vapur iskeleye yanaştığında yolcu sayısı tamdı ama çaycı sayısı bir eksikti. Şüphe’nin çayı da böylece hiç gelmedi.',
  kisiler: ['rifki', 'muzeyyen', 'turgut'],
  dert: [
    'Çaycının, “Bu kaptanla yüzerek gitsek daha çabuk varırız,” dediğini duymuştu.',
    'Çaycı dün akşam, şarkısının en acıklı yerinde “Taze çay!” diye bağırmıştı.',
    'Yarım saatlik yolda üç saatlik konferans vermeye niyetliydi. Çaycı onu ikinci cümlede susturdu.'],
  silahlar: [
    { ad: 'Çay tepsisi', simge: 'tepsi', tur: 'Orta', not: 'Çaycının yirmi yıllık yol arkadaşı. Üstünde hâlâ birkaç kesme şeker duruyor.' },
    { ad: 'Paslı çapa', simge: 'capa', tur: 'Ağır', not: 'Gemiyi yerinde tutar. İnsanı da. Kaldırması ayrı, saklaması ayrı dert.' },
    { ad: 'Düdük ipi', simge: 'ip', tur: 'Hafif', not: 'Çekince vapur öter, dolayınca kimse ötemez.' }],
  yerler: [
    { ad: 'Güverte', simge: 'dalga', tur: 'Dış mekân', not: 'Rüzgâr, martı ve yarım simitler. Yolcuların yarısı manzaraya, öbür yarısı simidini martıdan korumaya bakar. Gece olunca yalnız dalga sesi kalır.' },
    { ad: 'Makine dairesi', simge: 'disli', tur: 'İç mekân', not: 'Vapurun kalbi burada atar, bazen de tekler. Sıcak, gürültülü ve baştan aşağı makine yağı. Beyaz gömlekle giren gri gömlekle çıkar.' },
    { ad: 'Kaptan köşkü', simge: 'dumen', tur: 'İç mekân', not: 'Kapısında “Girilmez” yazar, herkes girer. İçeride koca bir dümen, eski bir pusula ve hiç kullanılmamış bir harita durur.' }],
  ipuclari: [
    'Kaptan Rıfkı’nın üstü başı makine yağı olmuştu.',
    'Kaptan köşkündeki kişinin taranacak tek tel saçı yoktu.',
    'Ağır silah açık havada görüldü.',
    'Profesör Turgut tepsiye elini sürmedi: “Çay bana getirilir, ben çaya gitmem.”'],
  kanit: 'Çaycının saçlarının arasından iki kesme şeker çıktı.',
  tuyo: 'Silahların açıklamasında şekerden söz eden bir tane var. Önce kimin nerede olduğunu çöz, silahlar arkasından gelir.',
  cozum: [[0,0,1],[1,1,0],[2,2,2]], katil: 0,
  son: 'Kaptan Rıfkı suçunu kabul etti ama iskeleye çarpma suçlamalarını reddetti. Çaycının önlüğünden bir pirinç dişli daha çıktı. Kaptanın cebindeki mektup yine menekşe kokuyordu.' },

{ id: 'gazino', ad: 'Gazinoda Son Şarkı',
  giris: 'Saksafoncu en yüksek notaya çıktı ve bir daha inmedi. Seyirci bunu gösterinin parçası sanıp on dakika alkışladı.',
  kisiler: ['muzeyyen', 'orhan', 'sakir'],
  dert: [
    'Saksafoncu her gece onun en uzun notasından bir saniye daha uzun üflüyordu.',
    'Saksafoncuyu iki yıldır eve bırakıyordu. Taksimetre hâlâ açık.',
    'Saksafoncu parçayı uzattığı için sihirbazlık gösterisi dört gecedir iptal ediliyordu.'],
  silahlar: [
    { ad: 'Mikrofon kablosu', simge: 'kablo', tur: 'Hafif', not: 'Dört metre. Fazlasıyla yeterli. Bir ucu mikrofona bağlıydı, öbür ucu boşta.' },
    { ad: 'Saksafon', simge: 'saksafon', tur: 'Orta', not: 'Kurbanın kendi çalgısı. Akordu artık bozuk. En içli notalar hâlâ içinde duruyor.' },
    { ad: 'Sahne ışığı', simge: 'isik', tur: 'Ağır', not: 'Yıldızları aydınlatır, bazen de üstlerine düşer. Taşımak için iki kişi ya da büyük bir öfke gerekir.' }],
  yerler: [
    { ad: 'Sahne', simge: 'perde', tur: 'İç mekân', not: 'Tahtaları gıcırdar, perdesi takılır. Yine de ışıklar yanınca herkes nefesini tutar. Orta yerinde, assolistlerin topuklarından açılmış küçük bir çukur vardır.' },
    { ad: 'Kulis', simge: 'makyaj', tur: 'İç mekân', not: 'Aynaların önünde herkes yıldızdır. Tozluklar, tüyler, unutulmuş peruklar ve havada asılı duran bir pudra bulutu. İçeri giren hapşırarak çıkar.' },
    { ad: 'Otopark', simge: 'araba', tur: 'Dış mekân', not: 'Şoför Orhan taksisini buraya, iki kişilik yere park etmiş. Lambası yanıp söner, bekçisi hep uyur. Kaçmak isteyenin önce arabasını bulması gerekir.' }],
  ipuclari: [
    'Sahnedeki kişi otuz beş yaşına daha girmemişti.',
    'Siyah saçlı şüphelilerin hiçbiri ağır silahı taşımıyordu.',
    'Şoför Orhan bütün gece taksisinin yanına uğramadı.',
    'Mikrofon kablosu açık havada bulundu.'],
  kanit: 'Saksafoncunun yakası pudra içindeydi.',
  tuyo: 'Şüphelilerden yalnızca birinin saçı siyah değil. Oradan başla.',
  cozum: [[0,0,2],[1,2,1],[2,1,0]], katil: 1,
  son: 'Şoför Orhan karakola da uzun yoldan gitti; taksimetre açıktı. Saksafonun içinden üçüncü dişli çıktı. Şüphe dişlileri yan yana koydu: Birbirlerine geçiyorlardı.' },

{ id: 'eczane', ad: 'Eczanede Yanlış Doz',
  giris: 'Eczane kalfası sabah raflara kaldırılmış hâlde bulundu. Alfabetik sıraya göre doğru yerdeydi.',
  kisiler: ['perihan', 'nermin', 'fikret'],
  dert: [
    'Kalfa herkese bedavaya gülümseyip onun müşterilerini kendine bağlıyordu.',
    'Kalfanın ortaklık belgesini üç kez geri çevirdi. Üçüncüsünde kalfa itiraz edecek oldu.',
    'Kırık kalbi için ilaç istedi. Kalfa ona C vitamini satıp fişini kesti.'],
  silahlar: [
    { ad: 'Pirinç havan', simge: 'havan', tur: 'Ağır', not: 'Üç kuşaktır baş ağrısını giderir. Bu kez sebep oldu. Tek elle kaldırabilen azdır.' },
    { ad: 'Şırınga', simge: 'siringa', tur: 'Hafif', not: '“Hiç acımayacak,” diyen herkes yalan söyler. İğnesi ince, niyeti kalın.' },
    { ad: 'Zehirli şurup', simge: 'sise', tur: 'Hafif', not: 'Çilek aromalı. En azından bu düşünülmüş. Etiketinde “Çalkalayıp uzaklaşınız” yazıyor.' }],
  yerler: [
    { ad: 'İlaç deposu', simge: 'koli', tur: 'İç mekân', not: 'Tavana kadar koli, kolilerin arkasında başka koliler. En son ne zaman sayım yapıldığını kimse hatırlamıyor. Güveler girmesin diye her yer naftalin kokuyor.' },
    { ad: 'Tezgâh arkası', simge: 'recete', tur: 'İç mekân', not: 'Okunmayan reçetelerin son durağı. Çekmecelerde yara bandı, lastik bant ve tek gözlükler birikir. Müşteri bakınca düzenli, eğilince dağınıktır.' },
    { ad: 'Eczanenin önü', simge: 'tabela', tur: 'Dış mekân', not: 'Nöbetçi tabelası yanıp sönüyor, çoğunlukla sönüyor. Yanındaki tartıya herkes çıkar, kimse sonuca inanmaz.' }],
  ipuclari: [
    'Yeşil gözlü şüphelilerin ikisi de binanın içindeydi.',
    'Şırıngayı taşıyan, şüphelilerin ne en uzunu ne de en kısasıydı.',
    'Şair Fikret pirinç havana dokunmadı. Ona göre hayat zaten yeterince ağırdı.',
    'Zehirli şurup depoda değildi.'],
  kanit: 'Kalfanın gömleği buram buram naftalin kokuyordu.',
  tuyo: 'Boyları sırala: Ortada kalan kişi şırıngayı taşıyor.',
  cozum: [[0,1,2],[1,0,0],[2,2,1]], katil: 1,
  son: 'Noter Nermin itirafını üç nüsha hazırlayıp hepsini mühürledi. Havanın dibinden dördüncü dişli çıktı. Ekler bölümünde menekşe kokulu bir mektup vardı: “Dişliyi getirirsen mührün altın olur.”' },

{ id: 'carsi', ad: 'Kapalıçarşı’da Kesişen Yollar',
  giris: 'Halıcı, müşteriye “Bu halı ölümsüzdür,” dedikten beş dakika sonra öldürüldü. Halı gerçekten de sapasağlamdı.',
  kisiler: ['cemal', 'sabiha', 'suzan'],
  dert: [
    'Halıcıdan aldığı salon halısı ilk yıkamada seccade kadar kaldı.',
    'Uçan halı sipariş etmişti. Gelen halı yalnızca kaydı.',
    'Sahte antika haberinin peşindeydi. Halıcı önce her şeyi anlattı, sonra hepsini inkâr etti.'],
  silahlar: [
    { ad: 'Bakır ibrik', simge: 'ibrik', tur: 'Ağır', not: 'Turiste antika, komşuya geçen haftanın malı. Boşken bile kol yorar.' },
    { ad: 'Gümüş hançer', simge: 'hancer', tur: 'Orta', not: 'Süs eşyası diye satılıyor. Pek süs gibi durmuyor. Kını var, sabrı yok.' },
    { ad: 'Halı püskülü', simge: 'puskul', tur: 'Hafif', not: 'El dokuması, düğümü sağlam. Halının en masum yeri sanılırdı.' }],
  yerler: [
    { ad: 'Kuyumcu', simge: 'yuzuk', tur: 'İç mekân', not: 'Vitrini parlak, sahibi dalgın. Yüzüklerin çoğu gerçek, evlilik sözlerinin çoğu değil. Terazisi o kadar hassas ki iç çekince bile oynar.' },
    { ad: 'Çarşının damı', simge: 'kedi', tur: 'Dış mekân', not: 'Kedilerin toplantı salonu. Delil burada herkesi tanıyor. Kiremitler gevşek, manzara güzel; aşağıdaki kalabalığın kaybolduğunu buradan izleyebilirsin.' },
    { ad: 'Sahaf', simge: 'kitaplar', tur: 'İç mekân', not: 'Raflar eğri, sahibi raflardan da eğri. Aradığın kitap burada vardır ama bulunamaz. Sararmış sayfalar kitaplardan çoktan ayrılmış, yerlerde.' }],
  ipuclari: [
    'Damda kızıl saçlı biri vardı. Ama Falcı Sabiha değildi, o merdiven çıkmaz.',
    { t: 'Şüphe’nin cebine şifreli bir not bırakılmıştı:', sifre: 'HZYRSZ RYIRP GZHRWR' },
    'Sahaftaki kişi sağ elini kullanıyordu.',
    'Gümüş hançer damda bulunmadı.'],
  kanit: 'Halıcının üstüne sararmış sayfalar saçılmıştı.',
  tuyo: 'Şifre halkasında üstteki harf ile alttaki harf yer değiştirir: H yerine S, Z yerine A oku.',
  cozum: [[0,1,2],[1,0,0],[2,2,1]], katil: 0,
  son: 'Kasap Cemal lafı bir kez söyledi: “Ben yaptım.” Halının altından dişli, Cemal’in önlüğünden mektup çıktı. Şifreli notu kimin bıraktığı ise anlaşılamadı.' },

{ id: 'kosk', ad: 'Köşkte Akşam Yemeği',
  giris: 'Leman Hanım, Şüphe’yi yemeğe davet etti. Çorba geldi, ana yemek geldi, tatlı gelmedi. Aşçı mutfaktan bir daha çıkmadı.',
  kisiler: ['leman', 'turgut', 'perihan'],
  dert: [
    'Evin sahibi. Aşçının maaşını üç aydır “yarın” ödüyordu.',
    'Davetli değildi ama nerede sofra kurulsa oradadır. Aşçı bu kez ona tabak koymamıştı.',
    'Leman Hanım’ın vitaminlerini getirmişti. Aşçı, “Asıl ilaç benim çorbam,” deyince yemeğe kaldı.'],
  silahlar: [
    { ad: 'Gümüş şamdan', simge: 'samdan', tur: 'Ağır', not: 'Baştan aşağı gümüş. Aile yadigârı, hangi ailenin olduğu belirsiz.' },
    { ad: 'Bayat ekmek', simge: 'ekmek', tur: 'Orta', not: 'Geçen aydan kalma. Ekmekten çok sopa. Aşçı bunu köfteye katacaktı.' },
    { ad: 'Zehirli lokum', simge: 'lokum', tur: 'Hafif', not: 'Bol pudra şekerli. Tadı gerçekten ölümcül. Kutusunda bir tane eksik.' }],
  yerler: [
    { ad: 'Kiler', simge: 'peynir', tur: 'İç mekân', not: 'Merdiveni dik, ışığı kısık. Peynirler dinleniyor, fareler çalışıyor. Leman Hanım’ın kocaları buraya inmeyi pek severdi, çıkmayı da severlerdi.' },
    { ad: 'Kütüphane', simge: 'kitap', tur: 'İç mekân', not: 'Tavana kadar kitap. Yarısı aslında gizli bölme, öbür yarısı da hiç açılmamış. Koltukta hâlâ ikinci kocanın gözlüğü durur.' },
    { ad: 'Gül bahçesi', simge: 'gul', tur: 'Dış mekân', not: 'Üç gül fidanı. Her biri bir kocanın hatırasına dikilmiş. Yanlarında dördüncüsü için kazılmış boş bir çukur var.' }],
  ipuclari: [
    'Mavi gözlü şüphelilerin hiçbiri kilere inmedi.',
    'Zehirli lokum dışarıda, açık havada ikram ediliyordu.',
    'Gümüş şamdanı taşıyan kişi altmış yaşını geçmişti.',
    'Kilerde gümüşten yapılmış hiçbir şey yoktu.'],
  kanit: 'Aşçının parmakları pudra şekeriyle kaplıydı.',
  tuyo: 'Gözleri mavi olmayan tek kişi kilerde. Orada gümüş olmadığına göre şamdan kimde?',
  cozum: [[0,0,1],[1,1,0],[2,2,2]], katil: 2,
  son: 'Eczacı Perihan, “Günde bir taneden fazla almaması gerekirdi,” dedi. Aşçının tarif defterinden bir dişli düştü. Leman Hanım dişliye biraz fazla uzun baktı.' },

{ id: 'tren', ad: 'Gece Treninde Rötar',
  giris: 'Tren yirmi dakika gecikti, kondüktör ise sonsuza dek. Yolcular daha çok yirmi dakikaya kızdı.',
  kisiler: ['fikret', 'muzeyyen', 'orhan'],
  dert: [
    'Kondüktör onu sessiz vagondan attı. Şiirini içinden okuyordu ama yeterince içinden değildi.',
    'Turneye çıkıyordu. Kondüktör, bileti yüksek sesle okurken adını “Müzehher” dedi.',
    'Taksisi bozulunca trene binmek zorunda kaldı. Kondüktör buna bir güldü, pir güldü.'],
  silahlar: [
    { ad: 'Kömür küreği', simge: 'kurek', tur: 'Ağır', not: 'Sapı aşınmış, ucu hâlâ iş görüyor. Ocağı yıllarca bu besledi.' },
    { ad: 'Şiir kitabı', simge: 'siir', tur: 'Orta', not: 'Sekiz yüz sayfa, tamamı ayrılık. Yastık olarak da kullanılabilir.' },
    { ad: 'Zehirli ayran', simge: 'ayran', tur: 'Hafif', not: 'Köpüğü bol, sonu kötü. Son içeni bir daha susamadı.' }],
  yerler: [
    { ad: 'Lokomotif', simge: 'tren', tur: 'İç mekân', not: 'Trenin en gürültülü, en sıcak yeri. Kazan homurdanır, düdük çığlık atar, konuşmak için bağırmak gerekir. Giren herkes yüzü gözü kurum içinde çıkar.' },
    { ad: 'Yemekli vagon', simge: 'catal', tur: 'İç mekân', not: 'Menüde tek yemek var, o da bitmiş. Masa örtüleri tertemiz, çünkü üstlerinde yemek yiyen olmadı. Garson yine de bahşiş bekliyor.' },
    { ad: 'Vagonun damı', simge: 'ay', tur: 'Dış mekân', not: 'Manzarası güzel, tünelleri alçak. Filmlerde herkes burada rahatça koşar. Gerçekte insan şapkasını, sonra da dengesini kaybeder.' }],
  ipuclari: [
    'Vagonun damındaki kişi şüphelilerin en uzunuydu.',
    'Ela gözlü şüphelilerin hiçbiri küreğe el sürmedi.',
    'Şoför Orhan lokomotife yaklaşmadı. Raydan giden araçlara güvenmez.',
    'Zehirli ayran yemekli vagonda değildi.'],
  kanit: 'Kondüktörün yüzü gözü kurum içindeydi.',
  tuyo: 'Önce kişileri yerlere yerleştir. Boylara ve Orhan’ın korkusuna bakman yeterli.',
  cozum: [[0,0,2],[1,2,0],[2,1,1]], katil: 1,
  son: 'Assolist Müzeyyen kelepçeyi bilezik gibi taşıdı. Kondüktörün saatinin içinde bir dişli saklıydı. Şüphe artık emindi: Birisi bir makineyi, hem de çok büyük bir makineyi durdurmak istiyordu.' },

{ id: 'sirk', ad: 'Sirkte Kayıp Numara',
  giris: 'Palyaço gösterinin ortasında yere düştü. Çocuklar güldü, büyükler güldü, sonra kimse gülmedi.',
  kisiler: ['sakir', 'suzan', 'rifki'],
  dert: [
    'Palyaço, kayıp tavşanı her gösteride seyircinin gözü önünde kendi şapkasından çıkarıyordu.',
    'Palyaçonun gerçek kimliğini yazacaktı. Cevap olarak yüzüne pasta yedi.',
    'Palyaço, vapurun iskeleye çarpışını gösteriye eklemişti. En çok da bu numara alkışlanıyordu.'],
  silahlar: [
    { ad: 'Labut', simge: 'labut', tur: 'Orta', not: 'Altı taneydiler, biri kayıp. Havada dönerken güzel, inerken pek değil.' },
    { ad: 'Top güllesi', simge: 'gulle', tur: 'Ağır', not: 'İnsan fırlatma numarasından kalma. İnsan da kalmadı.' },
    { ad: 'Trapez ipi', simge: 'ip', tur: 'Hafif', not: 'Bir ucu kesik. Hangi ucun kesildiğini herkes merak ediyor, kimse sormuyor.' }],
  yerler: [
    { ad: 'Aslan kafesi', simge: 'aslan', tur: 'Dış mekân', not: 'Aslan vejetaryen olduğunu iddia ediyor. Bakıcısı buna inanmıştı; yeni bakıcı aranıyor. Kapının kilidi paslı, tabelada “Lütfen beslemeyiniz, zaten yiyor” yazıyor.' },
    { ad: 'Büyük çadır', simge: 'cadir', tur: 'İç mekân', not: 'Talaş, alkış ve patlamış mısır kokusu. Direkleri yüksek, sigortası yok. Işıklar sönünce herkes çocuk olur, sonra yanındakinin cüzdanını arar.' },
    { ad: 'Gişe', simge: 'bilet', tur: 'İç mekân', not: 'Camında “Son iki yer” yazar, on yıldır yazar. Görevli para üstünü yavaş sayar. Yerler yırtık bilet dolu.' }],
  ipuclari: [
    'Solak olan şüpheli çadıra adımını atmadı.',
    'Kaptan Rıfkı aslanın yanına hiç gitmedi.',
    'Ya Kaptan Rıfkı çadırdaydı ya da Muhabir Suzan aslan kafesindeydi. İkisi birden doğru değildi.',
    'Trapez ipini taşıyan kişi aslanla göz göze gelmişti.',
    'Labut çadırdan hiç çıkmadı.'],
  kanit: 'Palyaçonun cebinden yırtık biletler taştı.',
  tuyo: 'Suzan’ı aslan kafesine koymayı dene. O zaman Rıfkı’ya hangi yer kalıyor?',
  cozum: [[0,2,0],[1,1,2],[2,0,1]], katil: 1,
  son: 'Muhabir Suzan ertesi günün manşetini çoktan yazmıştı: “KATİL BENİM.” Palyaçonun burnunun içinden bir dişli çıktı. Suzan’ın notlarında ise tek bir adres vardı: Saat Kulesi.' },

{ id: 'hamam', ad: 'Hamamda Buhar Perdesi',
  giris: 'Buhar dağıldığında tellak yerde yatıyordu. Herkes peştamalına sarılıp bir şey görmediğini söyledi. Bu kısmen doğruydu.',
  kisiler: ['nermin', 'cemal', 'turgut'],
  dert: [
    'Kese sırasını noter onaylı yaptırmıştı. Tellak kâğıdı ıslatıp sırayı kaydırdı.',
    'Tellak onu ovarken, “Bu eti iyi dövmemişler,” demişti.',
    'Hamamların tarihini anlatıyordu. Tellak, Roma dönemine gelmeden başından su döktü.'],
  silahlar: [
    { ad: 'Takunya', simge: 'takunya', tur: 'Orta', not: 'Tıkır tıkır gelir, sessizce gitmez. Sedef kakmalı, tek bir teki var.' },
    { ad: 'Sabun kalıbı', simge: 'sabun', tur: 'Hafif', not: 'Zeytinyağlı, el yapımı. Yere düşmesi yeterli. Gerisini yer çekimi halleder.' },
    { ad: 'Mermer kurna', simge: 'kurna', tur: 'Ağır', not: 'Yerinden sökülmüş. Nasıl söküldüğü ayrı bir vaka. Musluğu hâlâ damlıyor.' }],
  yerler: [
    { ad: 'Göbek taşı', simge: 'buhar', tur: 'İç mekân', not: 'Sıcacık, geniş ve hamamın tam ortasında. Uyuyakalanlar burada uyanır, uyanamayanlar da olur. Tavandaki camlardan üstüne yıldız yıldız ışık düşer.' },
    { ad: 'Soğukluk', simge: 'buz', tur: 'İç mekân', not: 'Adı üstünde: İnsan burada buz keser. Sıcaktan çıkanlar bir havluya sarılıp titreyerek gazoz içer. Dişlerin takırtısından sohbet edilmez.' },
    { ad: 'Avlu', simge: 'sadirvan', tur: 'Dış mekân', not: 'Ortada bir şadırvan, çevresinde kuruyan havlular. Çamaşır ipleri labirent gibidir, giren yönünü şaşırır. Mahallenin serçeleri burada yıkanır.' }],
  ipuclari: [
    { t: 'Aynanın buğusuna parmakla şifreli bir yazı yazılmıştı:', sifre: 'MVINRM ZEOFWZ' },
    'Göbek taşındaki kişi sağ elini kullanıyordu.',
    'Sabun kalıbı göbek taşının üstünde kayıp duruyordu.',
    'Mermer kurna açık havaya çıkarılmadı.'],
  kanit: 'Tellağın bedeni buz gibiydi. Oysa öleli beş dakika bile olmamıştı.',
  tuyo: 'Önce buğudaki yazıyı çöz: Bir kişinin nerede olduğunu söylüyor.',
  cozum: [[0,0,2],[1,1,0],[2,2,1]], katil: 2,
  son: 'Profesör Turgut bunun da kitabını yazacağını söyledi. Tellağın kesesinde dokuzuncu dişli vardı. Turgut’un mektubunda ilk kez bir tarih yazılıydı: “Yılın son gecesinden önce.”' },

{ id: 'lunapark', ad: 'Lunaparkta Son Tur',
  giris: 'Biletçi, “Son tur!” diye bağırdı ve haklı çıktı. Üç şüpheli de solaktı. Şüphe bunun hiçbir işe yaramayacağını hemen anladı.',
  kisiler: ['fikret', 'sakir', 'sabiha'],
  dert: [
    'Biletçi ona yarım bilet kesti: “Yetişkinler böyle bakmaz.” Bunu şiire döktü, içi yine de soğumadı.',
    'Sihirbaz olarak iş istemişti. Biletçi ona pamuk helva arabasını gösterdi.',
    'Falcı çadırı kaldırılıp yerine patlamış mısır makinesi konmuştu. Bunu da önceden görememişti.'],
  silahlar: [
    { ad: 'Elma şekeri', simge: 'elma', tur: 'Hafif', not: 'Diş kırar. Daha fazlasını da kırabilir. Çubuğu ayrıca sivri.' },
    { ad: 'Güç çekici', simge: 'cekic', tur: 'Ağır', not: 'Zili çaldırana oyuncak ayı veriliyor. Bugün zil hiç çalmadı.' },
    { ad: 'Balon pompası', simge: 'pompa', tur: 'Orta', not: 'Şişirir, şişirir, durmasını bilmez. Tıslaması uzaktan duyulur.' }],
  yerler: [
    { ad: 'Dönme dolap', simge: 'dolap', tur: 'Dış mekân', not: 'Tepede durunca bütün şehir görünür, durmasa daha iyi olur. Üç numaralı kabinin kapısı kapanmaz. Âşıklar yine de hep onu seçer.' },
    { ad: 'Korku tüneli', simge: 'hayalet', tur: 'İç mekân', not: 'Raylar gıcırdar, hayaletler çarşaftan, çığlıklar kasetten. Plastik iskeletlerin kemikleri dökülüyor. En çok korkutan şey, çıkıştaki fotoğrafın fiyatı.' },
    { ad: 'Atlıkarınca', simge: 'atli', tur: 'Dış mekân', not: 'On bir at, bir de sebebi bilinmeyen deve. Müziği aynı üç notayı çalar, eve gidince de devam eder. Boyası döküldükçe altından eski boyası çıkar.' }],
  ipuclari: [
    'Yeşil gözlü şüphelilerin hiçbiri dönme dolaba binmedi.',
    'Atlıkarıncadaki kişi kırk yaşını geçmişti.',
    'Güç çekici kapalı mekâna sokulmadı.',
    'Balon pompası dönme dolapta değildi.',
    'Elma şekerini taşıyan kişi, balon pompasını taşıyandan uzundu.'],
  kanit: 'Biletçinin avucunda plastik bir kemik vardı.',
  tuyo: 'Yerleri ilk iki ipucu veriyor. Sonra elma şekerini tek tek herkese verip boyları karşılaştır.',
  cozum: [[0,0,1],[1,1,0],[2,2,2]], katil: 0,
  son: 'Şair Fikret itirafını kafiyeli yaptı, tutanağı tutan memur ağladı. Biletçinin kasasından onuncu dişli çıktı. Geriye tek bir dişli kalmıştı ve Şüphe onun nerede olduğunu biliyordu.' },

{ id: 'kule', ad: 'On İkiye Beş Kala',
  giris: 'Saat Kulesi yıllardır on ikiye beş kalayı gösteriyordu. Yılın son gecesi, kuleyi onarmaya gelen saatçi öldürüldü. Şüphe’nin cebinde on dişli vardı, on birincisi içerideydi.',
  kisiler: ['leman', 'rifki', 'suzan'],
  dert: [
    'Kulenin bakım parasını yıllardır o ödüyor. Neden bir türlü onarılmadığını kimse sormadı.',
    'Otuz yıllık gecikmelerinin tamamını bu saate bağlıyor. Saat onarılırsa bahanesi kalmayacak.',
    'Kulenin neden durduğunu araştırıyor. Saatçi ona gece yarısı büyük bir haber söz vermişti.'],
  silahlar: [
    { ad: 'Saatin akrebi', simge: 'akrep', tur: 'Ağır', not: 'İki metre dökme demir. Vakti geleni bulur. Yelkovan ondan daha uzun ama daha uysaldır.' },
    { ad: 'Pirinç anahtar', simge: 'anahtar', tur: 'Hafif', not: 'Kulenin kapısını açar. Kopyası olmaması gerekirdi. Üstünde taze balmumu izi var.' },
    { ad: 'Gümüş saplı baston', simge: 'baston', tur: 'Orta', not: 'Sapının içi oyuk. İçinde ne taşındığı bilinmiyor. Yere her vuruşunda biri susar.' }],
  yerler: [
    { ad: 'Çan katı', simge: 'can', tur: 'Dış mekân', not: 'Dört yanı açık, rüzgâr içinden geçiyor. Koca çan yıllardır susuyor, güvercinler onun yerine konuşuyor. Aşağıda bütün şehir yeni yılı bekliyor.' },
    { ad: 'Mekanizma odası', simge: 'disli', tur: 'İç mekân', not: 'Tavana kadar dişli. Biri hariç hepsi yerinde. Her yer toz içinde, yalnızca bir kolun üstünde taze parmak izleri var.' },
    { ad: 'Merdiven altı', simge: 'ag', tur: 'İç mekân', not: 'Örümcekler burayı kiralamış. Kırık bir fener, bir çift eski eldiven ve yıllar önce unutulmuş bir şapka duruyor. Yukarıda atılan her adım burada iki kez duyulur.' }],
  ipuclari: [
    'Beyaz saçlı şüphelilerin hiçbiri ağır silahı kaldıramazdı.',
    'Saatin akrebi kapalı bir mekânda değildi.',
    'Ya Leman Hanım bastonu taşıyordu ya da baston merdiven altındaydı. İkisi birden doğru değildi.',
    { t: 'Kulenin duvarına tebeşirle şifreli bir yazı yazılmıştı:', sifre: 'ZMZSGZI OVNZMWZ' }],
  kanit: 'Saatçinin kol düğmesi dişlilerin arasına sıkışmıştı.',
  tuyo: 'Duvardaki yazıyı çöz: Bir silahın kimde olduğunu söylüyor. Bastonun yeri de ondan sonra belli olur.',
  cozum: [[0,1,1],[1,2,2],[2,0,0]], katil: 0,
  son: 'Kule, Leman Hanım’ın üçüncü kocasının öldüğü dakikada, onun elleriyle durdurulmuştu. Saat yeniden çalışırsa içinde saklı kalan delil ortaya çıkacaktı. Dişlileri paylaşan on bir kişi bunu biliyordu, menekşe kokulu mektuplar da bu yüzden yazılmıştı. Şüphe son dişliyi yerine taktı. Kule yıllar sonra ilk kez on ikiyi vurdu, Delil esnedi ve şehir yeni yıla girdi.' },

];
if (typeof module !== 'undefined') module.exports = { KISILER, VAKALAR };
