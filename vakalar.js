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
  saffet: { ad: 'Emekli Komiser Saffet', yas: 68, boy: 1.77, el: 'Sağlak', goz: 'Ela', sac: 'Kır',
    not: 'Kırk yıl suçluların peşinden koştu, şimdi de emekli maaşının peşinden koşuyor. Her sohbeti “Bizim zamanımızda,” diye açar. Şüphe’ye mesleğin bütün inceliklerini o öğretti.' },
  gulizar: { ad: 'Terzi Gülizar', yas: 54, boy: 1.62, el: 'Solak', goz: 'Kahverengi', sac: 'Siyah',
    not: 'İnsanları adlarıyla değil, bel ölçüleriyle hatırlar. Dudaklarının arasında her zaman üç toplu iğne vardır. Bu yüzden az konuşur ama söylediği batar.' },
  baris: { ad: 'Dalgıç Barış', yas: 33, boy: 1.88, el: 'Sağlak', goz: 'Mavi', sac: 'Sarı',
    not: 'Nefesini dört dakika tutar, sırlarını ise dört saniye tutamaz. Balıklarla iyi anlaşır, çünkü onlar da cevap vermez. Karada biraz sıkılır.' },
  handan: { ad: 'Hâkim Handan', yas: 57, boy: 1.74, el: 'Sağlak', goz: 'Yeşil', sac: 'Kır',
    not: 'Aile kavgalarını bile gerekçeli kararla çözer. Sözünü kesen herkese süre verir. Restoranda hesabı inceler, garsonu dinler ve ancak ondan sonra öder.' },
  ilyas: { ad: 'Bahçıvan İlyas', yas: 63, boy: 1.71, el: 'Solak', goz: 'Ela', sac: 'Beyaz',
    not: 'Çiçeklerle konuşur, insanlarla konuşmaz. Çiçeklerin daha iyi dinlediğini söyler. Bahçesine izinsiz giren topun geri döndüğü henüz görülmedi.' },
  defne: { ad: 'Satranççı Defne', yas: 22, boy: 1.59, el: 'Solak', goz: 'Mavi', sac: 'Siyah',
    not: 'Her konuşmayı on hamle önceden görür, bu yüzden çoğuna hiç başlamaz. Dört yaşında dedesini mat etti. Dedesi hâlâ rövanş bekliyor.' },
  kadir: { ad: 'Bekçi Kadir', yas: 49, boy: 1.90, el: 'Solak', goz: 'Kahverengi', sac: 'Kel',
    not: 'Şehrin yarısını o bekler, öbür yarısını da rüyasında bekler. Düdüğü çok gür çalar. Hırsızlar bu sayede onun nerede olduğunu her zaman bilir.' },
  zumrut: { ad: 'Antikacı Zümrüt', yas: 48, boy: 1.69, el: 'Sağlak', goz: 'Yeşil', sac: 'Kahverengi',
    not: 'Dükkânındaki her eşya bir padişaha aittir. Bazı padişahların aynı marka çakmak kullanması onu hiç rahatsız etmez. Müşteriyi kapıdan ayakkabısına bakarak tanır.' },
};

const VAKALAR = [
{ id: 'kiraathane', ad: 'Kıraathanede Son El', ders: true,
  giris: [
    'Nazlı Şüphe, dedektiflik bürosunu açalı tam on bir gün olmuştu. Bu sürede kapıyı yalnızca bir kişi çalmış, o da yanlış kata gelmişti. On ikinci gün telefon çaldı. Şüphe paltosunu aldı, kedisi Delil’i omzuna oturttu ve ilk vakasına gitti.',
    'Mahalle kıraathanesinin sahibi, okeye dönerken öldürülmüştü. Üstelik eli çok iyiydi. Çaylar masada soğumuş, taşlar olduğu gibi kalmıştı. O saatte içeride üç kişi vardı ve üçünün de kurbanla görülecek bir hesabı bulunuyordu.'],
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
  son: [
    'Sabiha, “Bunu fincanda görmüştüm,” diye iç geçirdi. Kahveyi son bir kez karıştırdı ve direnmeden teslim oldu. Mahalleli o akşam okeye üç kişiyle devam etti ama kimse eski tadı bulamadı.',
    'Şüphe, kurbanın cebinde pirinç bir dişli buldu. Dişli hiçbir masaya, hiçbir makineye ait değildi. Sabiha’nın çantasında da menekşe kokan, imzasız bir mektup vardı: “O dişliyi bana getir.” Şüphe ilk vakasını çözmüştü ama daha büyüğünün başladığını hissetti.'] },

{ id: 'vapur', ad: 'Vapurda Bir Kişi Eksik',
  giris: [
    'Şüphe o gün eve son vapurla dönüyordu. Hava soğuktu, bir çay iyi gelecekti. Çaycıya el salladı, çaycı da başıyla selam verdi. Aradan yarım saat geçti ve çay bir türlü gelmedi.',
    'Vapur iskeleye yanaştığında yolcu sayısı tamdı ama çaycı sayısı bir eksikti. Tepsisi bir yerde, kendisi başka bir yerdeydi. Kaptan kapıların açılmasını geciktirdi. İçeride kalan üç kişi, birbirine şüpheyle bakmaya başladı.'],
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
  son: [
    'Kaptan Rıfkı suçunu kabul etti ama iskeleye çarpma suçlamalarını reddetti. “O iskeleler yerinden oynuyor,” diye ısrar etti. Şüphe’nin çayı da sonunda geldi, fakat çoktan soğumuştu.',
    'Çaycının önlüğünden bir pirinç dişli daha çıktı. İlk dişliyle aynı boydaydı ve aynı ustanın elinden çıkmış gibiydi. Kaptanın cebindeki mektup yine menekşe kokuyordu. Birisi bu dişlilerin peşindeydi ve kendi elini hiç kirletmiyordu.'] },

{ id: 'gazino', ad: 'Gazinoda Son Şarkı',
  giris: [
    'Gazinonun en ünlü saksafoncusu o gece en yüksek notaya çıktı ve bir daha inmedi. Seyirci bunu gösterinin parçası sanıp on dakika alkışladı. Perde kapandı, alkış sürdü, perde yeniden açıldı. Saksafoncu yerinden kalkmadı.',
    'Şüphe arka masalardan birinde limonatasını içiyordu. Garson hesabı getirirken durumu fısıldadı. Işıklar açıldı ve herkesin makyajı biraz akmış göründü. Salondan çıkmak için acele eden üç kişi ise hemen göze çarptı.'],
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
  son: [
    'Şoför Orhan karakola da uzun yoldan gitti. Taksimetre açıktı ve komiser parayı ödemek zorunda kaldı. Gazino ertesi gece yeniden açıldı ama kimse o yüksek notayı bir daha denemedi.',
    'Saksafonun içinden üçüncü dişli çıktı. Şüphe dişlileri masada yan yana koydu ve küçük bir tıkırtı duydu. Dişliler birbirine geçiyordu. Demek ki hepsi aynı makinenin parçalarıydı.'] },

{ id: 'eczane', ad: 'Eczanede Yanlış Doz',
  giris: [
    'Eczane kalfası sabah raflara kaldırılmış hâlde bulundu. Alfabetik sıraya göre doğru yerdeydi. İlk müşteri bunu bir düzenleme sandı, baş ağrısı ilacını aldı ve teşekkür ederek çıktı.',
    'İkinci müşteri Şüphe’ydi. Üç vakadır uyuyamıyordu ve hafif bir şey istemeye gelmişti. Rafa baktı, kalfayı gördü ve uykusu tamamen kaçtı. O sabah dükkâna girip çıkan üç kişinin adı nöbet defterinde yazılıydı.'],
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
  son: [
    'Noter Nermin itirafını üç nüsha hazırlayıp hepsini mühürledi. Birini savcıya, birini avukatına verdi, üçüncüsünü de çerçeveletmek için sakladı.',
    'Havanın dibinden dördüncü dişli çıktı. Nermin’in belgelerinin ekler bölümünde ise menekşe kokulu bir mektup vardı: “Dişliyi getirirsen mührün altın olur.” Şüphe mektubun yazısını öncekilerle karşılaştırdı. Hepsini aynı el yazmıştı.'] },

{ id: 'carsi', ad: 'Kapalıçarşı’da Kesişen Yollar',
  giris: [
    'Halıcı, müşterisine “Bu halı ölümsüzdür,” dedikten beş dakika sonra öldürüldü. Halı gerçekten de sapasağlamdı. Müşteri yine de indirim istedi, çünkü halıda artık bir hikâye vardı.',
    'Kapalıçarşı’nın altmış sokağı, dört bin dükkânı ve bir o kadar da tanığı vardı. Her tanık başka bir şey anlatıyor, sonunda da bir şey satmaya çalışıyordu. Şüphe iki lamba, bir tespih ve bir fincan takımı aldıktan sonra şüpheli sayısını üçe indirdi. Tam o sırada biri cebine küçük bir not bıraktı.'],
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
    { ad: 'Sahaf', simge: 'kitaplar', tur: 'İç mekân', not: 'Raflar eğri, sahibi raflardan da eğri. Aradığın kitap burada vardır ama bulunamaz. Kitaplardan kopan sararmış sayfalar yerlere saçılmıştır.' }],
  ipuclari: [
    'Damda kızıl saçlı biri vardı. Ama Falcı Sabiha değildi, o merdiven çıkmaz.',
    { t: 'Şüphe’nin cebine şifreli bir not bırakılmıştı:', sifre: 'HZYRSZ RYIRP GZHRWR' },
    'Sahaftaki kişi sağ elini kullanıyordu.',
    'Gümüş hançer damda bulunmadı.'],
  kanit: 'Halıcının üstüne sararmış sayfalar saçılmıştı.',
  tuyo: 'Şifre halkasında üstteki harf ile alttaki harf yer değiştirir: H yerine S, Z yerine A oku.',
  cozum: [[0,1,2],[1,0,0],[2,2,1]], katil: 0,
  son: [
    'Kasap Cemal lafı bir kez söyledi: “Ben yaptım.” İfade tutanağı tarihin en kısa tutanağı oldu. Memur boş kalan yere küçük bir çiçek çizdi.',
    'Halının altından beşinci dişli, Cemal’in önlüğünden de o tanıdık mektup çıktı. Şifreli notu kimin bıraktığı ise anlaşılamadı. Kalabalığın içinde birisi Şüphe’ye yardım ediyordu. Ya da birisi onu bir yere doğru götürüyordu.'] },

{ id: 'kosk', ad: 'Köşkte Akşam Yemeği',
  giris: [
    'Leman Hanım, ünlü dedektifi yakından tanımak istediğini söyleyip Şüphe’yi köşküne yemeğe davet etti. Sofra gümüşten, sohbet buzdandı. Duvarlardaki üç koca portresi, yemek boyunca Şüphe’yi süzdü.',
    'Çorba geldi, ana yemek geldi, tatlı gelmedi. Leman Hanım zili çaldı, zil uzun uzun yankılandı. Aşçı mutfaktan bir daha çıkmadı. Şüphe peçetesini katladı, tatlıdan umudunu kesti ve işe koyuldu.'],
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
  son: [
    'Eczacı Perihan, “Günde bir taneden fazla almaması gerekirdi,” dedi. Kutunun üstünde gerçekten de böyle bir uyarı yazılıydı. Uyarı, kutu boşaldıktan sonra yapıştırılmıştı.',
    'Aşçının tarif defterinden bir dişli düştü ve masanın altına yuvarlandı. Dişliyi Şüphe’den önce Leman Hanım gördü. Ona biraz fazla uzun baktı, sonra konuyu hemen havalara getirdi. Şüphe altıncı dişliyi cebine koydu ve bu bakışı unutmadı.'] },

{ id: 'tren', ad: 'Gece Treninde Rötar',
  giris: [
    'Tren yirmi dakika gecikti, kondüktör ise sonsuza dek. Yolcular daha çok yirmi dakikaya kızdı. Biri şikâyet formu istedi, bir başkası da formun kondüktörden alınması gerektiğini söyledi.',
    'Şüphe bu trene bir tüyo üzerine binmişti. Kondüktörün yanında değerli bir şey taşıdığı söyleniyordu. İki istasyon arasında tren durmadığına göre katil hâlâ içerideydi. Gece uzundu, yol karanlıktı ve şüpheliler yan yana oturmak istemiyordu.'],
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
  son: [
    'Assolist Müzeyyen kelepçeyi bilezik gibi taşıdı. İstasyonda inerken peronda toplanan kalabalığa el salladı ve üç imza verdi. Birini tutuklama belgesine atmıştı.',
    'Kondüktörün saatinin içinde yedinci dişli saklıydı. Şüphe artık emindi: Birisi bir makineyi, hem de çok büyük bir makineyi durdurmak istiyordu. Ya da o makine zaten durmuştu ve birisi yeniden çalışmasından korkuyordu.'] },

{ id: 'sirk', ad: 'Sirkte Kayıp Numara',
  giris: [
    'Sirk şehre her yıl aynı hafta gelirdi. Palyaço gösterinin tam ortasında yere düştü. Çocuklar güldü, büyükler güldü, sonra kimse gülmedi. Orkestra ne yapacağını bilemediği için marşı bir kez daha çaldı.',
    'Çadırın kapıları kapatıldı, filler sayıldı, seyirciler evlerine gönderildi. Şüphe, palyaçonun kocaman ayakkabılarının içinde küçük bir harita buldu. Haritada yalnızca bir kule çizilmişti. Kuleye giden yoldan önce üç şüpheliyi aşmak gerekiyordu.'],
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
  son: [
    'Muhabir Suzan ertesi günün manşetini çoktan yazmıştı: “KATİL BENİM.” Haberi yine herkesten önce vermişti. Rakip gazeteler onu tebrik etti, sonra da bu haberi ondan alıntıladı.',
    'Palyaçonun kırmızı burnunun içinden sekizinci dişli çıktı. Suzan’ın notlarında ise tek bir adres vardı: Saat Kulesi. Şüphe başını kaldırdı ve kuleye baktı. Kule yıllardır aynı dakikayı gösteriyordu.'] },

{ id: 'hamam', ad: 'Hamamda Buhar Perdesi',
  giris: [
    'Üst üste sekiz vaka Şüphe’nin omuzlarını tutmuştu. Doktoru sıcak su önerdi. Şüphe şehrin en eski hamamına gitti, havlusunu aldı ve ilk kez kimsenin ölmediği bir öğleden sonra geçireceğini düşündü.',
    'Buhar dağıldığında tellak yerde yatıyordu. Herkes peştamalına sarılıp bir şey görmediğini söyledi. Bu kısmen doğruydu, çünkü buhardan kimse kendi elini bile göremiyordu. Yalnızca aynadaki buğuda, parmakla yazılmış birkaç harf seçiliyordu.'],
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
  son: [
    'Profesör Turgut bunun da kitabını yazacağını söyledi. Kitabın adı şimdiden belliydi: “Temiz Bir Cinayet.” Yayınevi teklifi kibarca geri çevirdi.',
    'Tellağın kesesinde dokuzuncu dişli vardı. Turgut’un mektubunda ilk kez bir tarih yazılıydı: “Yılın son gecesinden önce.” Şüphe takvime baktı. Geriye çok az gün kalmıştı.'] },

{ id: 'lunapark', ad: 'Lunaparkta Son Tur',
  giris: [
    'Kış lunaparkı kapanmak üzereydi. Biletçi, “Son tur!” diye bağırdı ve haklı çıktı. Dönme dolap durdu, müzik yavaşladı, ışıklar birer birer söndü. Biletçinin düdüğü yerde, kendisi de düdüğün biraz ötesindeydi.',
    'Şüphe bir mektup almıştı ve mektup onu buraya çağırıyordu. Zarf menekşe kokmuyordu, yalnızca kâğıt helva kokuyordu. Üç şüpheli de solaktı. Şüphe bunun hiçbir işe yaramayacağını hemen anladı ve not defterinde yeni bir sayfa açtı.'],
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
  son: [
    'Şair Fikret itirafını kafiyeli yaptı, tutanağı tutan memur ağladı. Komiser de ağladı ama o daha çok itirafın uzunluğuna ağlıyordu.',
    'Biletçinin kasasından onuncu dişli çıktı. Şüphe on dişliyi masaya dizdi, ortada tek bir boşluk kaldı. Boşluğun biçimini kâğıda çizdi ve paltosunu giydi. Son dişlinin nerede olduğunu artık biliyordu. Yılın bitmesine de yalnızca birkaç saat vardı.'] },

{ id: 'kule', ad: 'On İkiye Beş Kala',
  giris: [
    'Saat Kulesi yıllardır on ikiye beş kalayı gösteriyordu. Şehirliler buna alışmıştı, buluşmalarını bile “kule çalışınca” diye ertelerlerdi. Belediye sonunda bir saatçi buldu ve onarım için yılın son gecesini seçti.',
    'Saatçi kuleye çıktı ve bir daha inmedi. Şüphe karlı meydanı koşarak geçti. Cebinde on dişli vardı, on birincisi içerideydi. Yukarıda üç kişi ve kocaman, sessiz bir makine onu bekliyordu. Meydandaki kalabalık ise geri sayıma hazırlanıyordu.'],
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
  son: [
    'Kule, Leman Hanım’ın üçüncü kocasının öldüğü dakikada, onun elleriyle durdurulmuştu. Saat yeniden çalışırsa içinde saklı kalan delil ortaya çıkacaktı. Dişlileri paylaşan on bir kişi bunu biliyordu. Menekşe kokulu mektuplar da bu yüzden yazılmıştı. Leman Hanım mektupları duyunca şaşırdı ama hiçbir şey söylemedi.',
    'Şüphe son dişliyi yerine taktı. Kule yıllar sonra ilk kez on ikiyi vurdu. Delil esnedi, meydan alkışladı ve şehir yeni yıla girdi. Tam o anda mekanizmanın arkasından küçük bir teneke kutu düştü. İçinde yırtık bir fotoğrafın tek bir parçası vardı. Hikâye bitmemişti.'] },

{ id: 'muze', ad: 'Müzede Gece Nöbeti',
  giris: [
    'Yeni yılın ilk haftasında Şüphe’nin kapısına eski bir deri çanta bırakıldı. Çantanın içinde bir büyüteç, bir şifre halkası, bir kaset, kalın bir kitap ve hâlâ sıcak bir fincan kahve vardı. Üstüne iliştirilen kartta yalnızca “İşine yarayacak,” yazıyordu.',
    'Şüphe kahveyi bitiremeden telefon çaldı. Şehir Müzesi’nin müdürü, gece nöbetinde ölü bulunmuştu. Alarm sabaha kadar çalmış, komşular bunu yeni bir sergi sanmıştı. Müdür o gün üç kişiyle ayrı ayrı kavga etmişti ve üçü de hâlâ binadaydı.'],
  kisiler: ['kadir', 'zumrut', 'turgut'],
  dert: [
    'Müdür, onun nöbette uyuduğunu söyleyip maaşından üç gece kesmişti. Kadir ise yalnızca gözlerini dinlendirdiğini savunuyor.',
    'Müzeye sattığı bin yıllık testinin altından geçen yılın etiketi çıkmıştı. Müdür bunu basına anlatmaya hazırlanıyordu.',
    'Yeni kitabını müze dükkânına koydurmak istemişti. Müdür kitabı mumyaların yanına, sergiye koymayı önerdi.'],
  silahlar: [
    { ad: 'Bronz heykelcik', simge: 'heykel', tur: 'Ağır', not: 'İki bin yıllık bir savaşçı. Kendi döneminde kimseyi yenememişti.' },
    { ad: 'Mumya sargısı', simge: 'mumya', tur: 'Hafif', not: 'Dört yüz metre keten. Sahibi eksikliğini henüz fark etmedi.' },
    { ad: 'Obsidyen bıçak', simge: 'obsidyen', tur: 'Orta', not: 'Volkanik camdan yapılmış, ucu hâlâ keskin. Etiketinde “Lütfen dokunmayınız” yazıyor.' }],
  yerler: [
    { ad: 'Mumya salonu', simge: 'lahit', tur: 'İç mekân', not: 'Işıkları hep kısıktır, çünkü sergilenenler aydınlığı sevmez. Yedi lahit yan yana durur. Bekçiler gece burada altı tane saydıklarına yemin eder.' },
    { ad: 'Mozaikli avlu', simge: 'mozaik', tur: 'Dış mekân', not: 'Yerde balık, üzüm ve biraz sinirli görünen bir imparator resmi vardır. Yağmur yağınca renkler canlanır, ziyaretçiler kayar. Ortadaki kuyunun dibi hiç görülmemiştir.' },
    { ad: 'Onarım atölyesi', simge: 'firca', tur: 'İç mekân', not: 'Kırık vazolar burada birleşir, bazen iki vazodan bir vazo çıkar. Fırçalar, yapıştırıcılar ve sahipsiz kulplar masaları doldurur. Her şeyin üstü taze alçı tozuyla kaplıdır.' }],
  ipuclari: [
    'Kel şüphelilerin hiçbiri onarım atölyesine girmedi.',
    'Ağır silah açık havada bulundu.',
    { t: 'Bir sergi etiketinin altına çok küçük harflerle bir not düşülmüştü:', kucuk: 'Mumya sargısını, altmış yaşını geçmiş bir ziyaretçi ödünç aldı.' }],
  kanit: 'Müdürün gözlüğü alçı tozundan bembeyaz olmuştu.',
  tuyo: 'Önce yaşlara bak. Şüphelilerden yalnızca biri altmış yaşını geçmiş.',
  cozum: [[0, 0, 1], [1, 2, 2], [2, 1, 0]], katil: 1,
  son: [
    'Antikacı Zümrüt, bıçağın da sahte olduğunu söyleyerek kendini savundu. Bıçak sahte değildi. Üstelik müdürün kasasından, Zümrüt’ün müzeye sattığı on yedi ayrı “tek nüsha” belge çıktı.',
    'Şüphe, saat kulesindeki teneke kutuyu hatırladı. Kutuda yırtık bir fotoğrafın tek bir parçası vardı. Müdürün cüzdanından ikinci parça çıktı ve iki parça birbirine tam oturdu. Birisi bu fotoğrafı yirmi bir parçaya ayırmış, parçaları da şehre dağıtmıştı.'] },

{ id: 'balikhane', ad: 'Balık Halinde Son Mezat',
  giris: [
    'Balık hali sabahın dördünde açılır. O sabah mezatçı, tarihin en büyük orkinosunu satışa çıkardı. Fiyat yükseldi, sesler yükseldi, sonra mezatçının sesi birden kesildi. Alıcılar bunu pazarlık taktiği sandı ve teklif vermeyi sürdürdü.',
    'Şüphe geldiğinde balık satılmış, mezatçı soğumuştu. Delil hayatının en mutlu gününü yaşıyordu ve soruşturmaya hiçbir katkısı olmadı. Şehrin mahkemeleri yavaş, avukatları hızlıydı. Bu yüzden Şüphe, tezgâhların arasındaki üç şüpheliden bazılarını eski vakalardan tanıyordu. Üçü de balığa bakıyor, birbirleriyle göz göze gelmiyordu.'],
  kisiler: ['cemal', 'baris', 'rifki'],
  dert: [
    'Mezatçı, balığın etten daha sağlıklı olduğunu megafonla ilan etmişti. Cemal’in dükkânında o gün tek bir kilo kıyma satılmadı.',
    'Orkinosu denizden kendisi çıkarmıştı. Mezatçı ona balığın değil, olta iğnesinin parasını ödedi.',
    'Mezatçı, vapurun gürültüsünün balıkları kaçırdığını söyleyip seferlerin iptalini istemişti.'],
  silahlar: [
    { ad: 'Donmuş orkinos', simge: 'balik', tur: 'Ağır', not: 'Yüz kiloluk bir balık. Hayattayken kimseye zararı dokunmamıştı.' },
    { ad: 'Paslı zıpkın', simge: 'zipkin', tur: 'Orta', not: 'Üç çatallı ve ağzı körelmiş. Yine de derdini anlatabiliyor.' },
    { ad: 'Misina', simge: 'olta', tur: 'Hafif', not: 'Gözle zor görülür, elle zor koparılır. Kırk kiloya kadar garantisi var.' }],
  yerler: [
    { ad: 'Mezat salonu', simge: 'etiket', tur: 'İç mekân', not: 'Burada herkes aynı anda bağırır ve kimse kimseyi duymaz. Çivili tahtalarda günün fiyatları asılıdır. Islak zemin, dökülmüş fiyat etiketleriyle doludur.' },
    { ad: 'Buzhane', simge: 'termometre', tur: 'İç mekân', not: 'Kapısı dışarıdan kapanır, bu da içeridekiler için kötü haberdir. Balıklar burada sıraya dizilir ve sessizce bekler. Nefesin havada bulut olur.' },
    { ad: 'Rıhtım', simge: 'iskele', tur: 'Dış mekân', not: 'Tekneler buraya yanaşır, hikâyeler burada büyür. Her balıkçının kaçırdığı balık, tuttuğundan üç kat uzundur. Martılar olan biteni yukarıdan izler.' }],
  ipuclari: [
    'Mavi gözlü şüphelilerin ikisi de kapalı bir mekândaydı.',
    'Şüphelilerin en uzunu hafif bir silah taşıyordu.',
    'Paslı zıpkın, şüphelilerin en yaşlısında değildi.',
    'Donmuş orkinos buzhaneden çoktan çıkarılmıştı.'],
  kanit: 'Mezatçının sırtına ıslak bir fiyat etiketi yapışmıştı.',
  tuyo: 'Mavi gözlü iki kişi içerideyse rıhtım tek bir kişiye kalır.',
  cozum: [[0, 1, 2], [1, 2, 1], [2, 0, 0]], katil: 2,
  son: [
    'Kaptan Rıfkı, orkinosun elinden kaydığını söyledi. Şüphe, yüz kiloluk bir balığın üç metre yukarıya nasıl kaydığını sordu. Kaptan bu soruya denizci diliyle, yani uzun bir sessizlikle cevap verdi.',
    'Mezatçının önlüğünden fotoğrafın üçüncü parçası çıktı. Parçada bir ayakkabı ve ıslak bir kaldırım görünüyordu. Kaptan parçayı görünce sarardı. “O gece ben orada değildim,” dedi. Oysa Şüphe henüz hiçbir geceden söz etmemişti.'] },

{ id: 'dagoteli', ad: 'Dağ Otelinde Beyaz Sessizlik',
  giris: [
    'Çığ, dağ otelinin tek yolunu kapattı. Telefon hatları koptu, elektrik gitti ve otelde yalnızca üç müşteri kaldı. Otel müdürü herkese sıcak çikolata sözü verdi. Kimse o çikolatayı içemedi.',
    'Şüphe tatilini yarıda kesmedi, çünkü zaten bu oteldeydi. Bavulunda büyüteci, kucağında da soğuktan hiç hoşlanmayan Delil vardı. Yol en erken sabah açılacaktı. Bu da katilin hâlâ otelde olduğu anlamına geliyordu.'],
  kisiler: ['defne', 'perihan', 'orhan'],
  dert: [
    'Müdür, lobideki satranç masasını kaldırıp yerine langırt koydurmuştu. Defne bunu bir savaş ilanı saydı.',
    'Müdür, soğuk algınlığı olan müşterilere onun ilaçlarını değil, kendi ıhlamurunu öneriyordu.',
    'Müşterileri dağa taksiyle çıkarmıştı. Müdür parayı vermedi, üstüne bir de zincir takma ücreti istedi.'],
  silahlar: [
    { ad: 'Kayak batonu', simge: 'kayak', tur: 'Orta', not: 'Çiftti, teki kaldı. Ucu buza saplanmak için yapılmış, buzla da yetinmemiş.' },
    { ad: 'Meşe kütüğü', simge: 'odun', tur: 'Ağır', not: 'Bütün gece yanacak kadar kalın. Tek kişinin taşıması için sağlam bir bel gerekir.' },
    { ad: 'Buz sarkıtı', simge: 'sarkit', tur: 'Hafif', not: 'Saçaktan koparılmış, cam gibi sivri. Sıcak bir odada yirmi dakikada suya dönüşür.' }],
  yerler: [
    { ad: 'Teleferik istasyonu', simge: 'teleferik', tur: 'Dış mekân', not: 'Kabinler rüzgârda kendi kendine sallanır. Aşağıya bakmak yasak değildir ama önerilmez. Bilet gişesinin camı buzdan görünmez olmuştur.' },
    { ad: 'Şömineli lobi', simge: 'somine', tur: 'İç mekân', not: 'Büyük bir şömine, geyik desenli koltuklar ve hiç bitmeyen bir yapboz vardır. Ateş bütün gece yanar. Herkes buraya ısınmaya gelir, dedikodu için kalır.' },
    { ad: 'Kayak odası', simge: 'eldiven', tur: 'İç mekân', not: 'Islak eldivenler, tek kalmış çoraplar ve kayak cilası kokusu. Dolapların yarısının anahtarı kayıptır. Burada aradığını bulan henüz çıkmadı.' }],
  ipuclari: [
    'Solak şüphelilerin hiçbiri ağır silahı taşımıyordu.',
    'Teleferik istasyonundaki kişi, Eczacı Perihan’dan daha uzundu.',
    'Buz sarkıtı, ateşin yandığı yere hiç götürülmedi.',
    'Kayak odasındaki kişi otuz yaşına henüz basmamıştı.'],
  kanit: 'Müdürün yanında yalnızca küçük bir su birikintisi vardı. Silah ortada yoktu.',
  tuyo: 'Üç silahtan biri kendi kendini yok edebilir. Son ipucunu bununla birlikte düşün.',
  cozum: [[0, 2, 2], [1, 0, 1], [2, 1, 0]], katil: 0,
  son: [
    'Satranççı Defne, silahın eriyeceğini on hamle önceden hesaplamıştı. Su birikintisini ise hesaba katmamıştı. “Mat olduğumu kabul ediyorum,” dedi ve şahını devirir gibi elini masaya bıraktı.',
    'Yol sabah açıldı. Müdürün rezervasyon defterinin arasında fotoğrafın dördüncü parçası duruyordu. Parçada bir el, elin ucunda da menekşe rengi bir mendil görünüyordu. Şüphe’nin aklına hemen o mektuplar geldi.'] },

{ id: 'radyo', ad: 'Radyoda Canlı Yayın',
  giris: [
    'Gece yarısı programının spikeri, “Şimdi size çok önemli bir şey açıklayacağım,” dedi. Ardından uzun bir sessizlik oldu. Dinleyiciler sessizliği çok beğendi, istasyona yüzlerce tebrik mesajı geldi.',
    'Şüphe yayını evinde dinliyordu. Sessizliğin on ikinci saniyesinde paltosunu giydi. Radyoevine vardığında yayın sürüyordu ama spiker artık konuşabilecek durumda değildi. O gece binada programa davetli üç konuk vardı. Neyse ki stüdyonun bandı bazı sesleri yakalamıştı.'],
  kisiler: ['muzeyyen', 'handan', 'fikret'],
  dert: [
    'Spiker, onun şarkısını yayında yarıda kesip hava durumunu okumuştu. Üstelik hava güzeldi.',
    'Spiker, verdiği bir kararı canlı yayında dinleyicilere oylatmış ve karar yüzde seksenle bozulmuştu.',
    'Dokuz kitabından bir dize okunması için dokuz ay beklemişti. Spiker onun yerine bir kombi reklamı okudu.'],
  silahlar: [
    { ad: 'Masa mikrofonu', simge: 'mikrofon', tur: 'Orta', not: 'Döküm gövdeli, eski model. En küçük fısıltıyı bile duyar, büyük darbeleri de kaydeder.' },
    { ad: 'Taş plak', simge: 'plak', tur: 'Hafif', not: 'Kırılınca kenarı ustura gibi olur. Üstünde bir tango kayıtlı.' },
    { ad: 'Demir anten', simge: 'anten', tur: 'Ağır', not: 'Üç ülkenin yayınını çeker. Taşıyanın da bütün gücünü çeker.' }],
  yerler: [
    { ad: 'Yayın stüdyosu', simge: 'yayin', tur: 'İç mekân', not: 'Duvarları süngerle kaplıdır, bağırsan dışarıya duyulmaz. Masada soğumuş bir çay ve okunmamış mektuplar durur. Kapının üstündeki kırmızı lamba yayın boyunca hiç sönmez.' },
    { ad: 'Plak arşivi', simge: 'raf', tur: 'İç mekân', not: 'On bin plak, tek bir sandalye. Raflar alfabetik dizilmiştir ama hangi alfabeye göre dizildiği bilinmez. Aradığın şarkı her zaman en üst raftadır.' },
    { ad: 'Verici çatısı', simge: 'verici', tur: 'Dış mekân', not: 'Şehrin bütün şarkıları buradan havaya karışır. Rüzgâr serttir, korkuluk ise yalnızca bir fikirden ibarettir. Fırtınada direkler kendi kendine ıslık çalar.' }],
  ipuclari: [
    { t: 'Şüphe, stüdyonun bandını başa sardı ve dinledi:', kaset: ['23.41  Stüdyonun kapısı açılıyor. İçeriye yeşil gözlü bir konuk giriyor.', '23.52  Çatıdan bir ses geliyor: “Burası çok rüzgârlı.” Ses, Şair Fikret’e ait değil.'] },
    'Taş plak arşivden alınmış, bir daha da yerine konmamıştı.',
    'Demir anten kapalı bir mekândaydı.',
    'Assolist Müzeyyen mikrofona dokunmadı. Kendi sesi ona yetiyordu.',
    'Taş plağı taşıyan kişi sol elini kullanıyordu.'],
  kanit: 'Spikerin yüzüne kırmızı bir ışık vuruyordu.',
  tuyo: 'Solak olan tek kişiden başla. Bu kişi arşivde de çatıda da olamaz.',
  cozum: [[0, 2, 1], [1, 0, 2], [2, 1, 0]], katil: 2,
  son: [
    'Şair Fikret mikrofonun başına geçti ve itirafını canlı yayında, yedi kıta hâlinde okudu. Dinleyici sayısı ilk kıtadan sonra yarıya indi. Kalanlar da memurların onu susturmasını istedi.',
    'Spikerin açıklayacağı şey masanın çekmecesindeydi: Fotoğrafın beşinci parçası. Arkasında yarım bir cümle okunuyordu: “O gece hepimiz…” Cümlenin devamı başka bir parçada kalmıştı.'] },

{ id: 'botanik', ad: 'Botanik Bahçesinde Nadir Çiçek',
  giris: [
    'Yüz yılda bir açan çiçek o gece açacaktı. Bütün gazeteler oradaydı, fotoğrafçılar saatlerce bekledi. Çiçek açmadı. Bahçe müdürü ise çiçeğin birkaç adım ötesinde bir daha uyanmamak üzere yatıyordu.',
    'Kalabalık dağılınca bahçede üç kişi kaldı. Üçünün de ayakkabısı topraklıydı ama botanik bahçesinde bu hiçbir şeyi kanıtlamıyordu. Şüphe çiçeğe baktı, çiçek de kapalı yapraklarının arasından Şüphe’ye bakıyor gibiydi.'],
  kisiler: ['ilyas', 'sabiha', 'nermin'],
  dert: [
    'Çiçeğe kırk yıldır kendi çocuğu gibi bakıyordu. Müdür, tanıtım levhasına yalnızca kendi adını yazdırmıştı.',
    'Çiçeğin o gece açacağını söyleyen kendisiydi. Müdür, tahmin tutmazsa parasını geri isteyeceğini bildirmişti.',
    'Çiçeğin yaşını noterde onaylatmaya gelmişti. Müdür doğum belgesini bir türlü bulamıyordu.'],
  silahlar: [
    { ad: 'Bahçe hortumu', simge: 'hortum', tur: 'Orta', not: 'Yirmi metre kauçuk. Düğümlenmek için her fırsatı değerlendirir.' },
    { ad: 'Zehirli mantar', simge: 'mantar', tur: 'Hafif', not: 'Kırmızı şapkalı, beyaz benekli. Görünüşüyle bile uyarıyor.' },
    { ad: 'Taş saksı', simge: 'saksi', tur: 'Ağır', not: 'İçi boşken bile iki kişiyle taşınır. Devrilirse önce yeri, sonra gündemi sarsar.' }],
  yerler: [
    { ad: 'Kaktüs serası', simge: 'kaktus', tur: 'İç mekân', not: 'Hava kuru, zemin kumdur. Bitkiler ziyaretçilere belli bir mesafeden selam verir. Buradan yara almadan çıkan pek azdır.' },
    { ad: 'Nilüfer havuzu', simge: 'nilufer', tur: 'Dış mekân', not: 'Kurbağalar akşam altıda konsere başlar. Nilüferler suyun üstünde uyur. Suyun kenarı, basanı affetmeyen kaygan bir yosunla kaplıdır.' },
    { ad: 'Tohum odası', simge: 'tohum', tur: 'İç mekân', not: 'Binlerce küçük çekmecede binlerce tohum bekler. Etiketler Latincedir, bu yüzden kimse yanlışını itiraf etmez. Kuru ve serindir, tek ses saatin tıkırtısıdır.' }],
  ipuclari: [
    { t: 'Tanıtım levhasının arkasına şifreli bir not yazılmıştı:', sifre: 'NZMGZI ROBZHGZ WVTRO' },
    'Açık havadaki kişi solaktı.',
    'Noter Nermin taş saksıyı taşımadı. Ellerini yalnızca mühür için yorar.',
    'Hortum, nilüfer havuzuna yetişecek kadar uzun değildi.',
    'Kaktüs serasındaki kişinin gözleri yeşildi.',
    'Taş saksı kapalı bir mekândaydı.'],
  kanit: 'Bahçe müdürünün saçlarından ince yosun şeritleri sarkıyordu.',
  tuyo: 'Hortum da saksı da havuzda olamıyorsa havuza tek bir silah kalır.',
  cozum: [[0, 2, 2], [1, 1, 1], [2, 0, 0]], katil: 1,
  son: [
    'Falcı Sabiha, “Sonumu biliyordum ama tarihini yanlış okumuşum,” dedi. Tahmini de bir gün şaşmıştı. Nadir çiçek ertesi gece, kimse bakmazken açtı. Onu yalnızca Delil gördü ve kimseye anlatmadı.',
    'Müdürün not defterinden fotoğrafın altıncı parçası çıktı. Parçada bir balo salonunun avizesi görünüyordu. Sabiha kapıdan çıkarken döndü ve fısıldadı: “O fotoğrafta on değil, on bir kişi var. Birini saymayı hep unutuyorlar.”'] },

{ id: 'satranc', ad: 'Turnuvada Şah Mat',
  giris: [
    'Uluslararası Satranç Turnuvası’nın finali altı saattir sürüyordu. Seyirciler nefeslerini tutmuş, birkaçı uykuya dalmıştı. Başhakem bir hamleye itiraz etmek için ayağa kalktı ve salondan çıktı. Bir daha kendi hamlesini yapamadı.',
    'Şüphe satrançtan pek anlamazdı ama katillerin nasıl düşündüğünü bilirdi. İkisi arasında büyük bir fark göremiyordu. Üç şüphelinin üçü de çok zekiydi, üçü de bunu her cümlede belirtiyordu. Bu vakada tek bir ipucuna güvenmek yetmeyecekti.'],
  kisiler: ['defne', 'turgut', 'saffet'],
  dert: [
    'Başhakem, fazla hızlı düşündüğü için ona uyarı vermişti. Kural kitabında böyle bir madde yoktu.',
    'Açılışlar üstüne altı ciltlik bir kitap yazmıştı. Başhakem kitabı sallanan masanın altına koydurdu.',
    'Emekli olunca turnuvada güvenlik şefi olmuştu. Başhakem onu, taşların rengini karıştırdığı için herkesin önünde azarladı.'],
  silahlar: [
    { ad: 'Mermer şah', simge: 'sah', tur: 'Ağır', not: 'Bahçe satrancından alınmış, yarım metre boyunda. Oyunda bir adım gider, burada daha uzağa gitmiş.' },
    { ad: 'Satranç saati', simge: 'satrancsaat', tur: 'Orta', not: 'İki kadranı var. Biri senin zamanını gösterir, öbürü rakibinin kalan ömrünü.' },
    { ad: 'Zehirli kalem', simge: 'kalem', tur: 'Hafif', not: 'Hamleleri yazmak için verilir. Bu kalemin mürekkebi ise sonuç yazmak için hazırlanmış.' }],
  yerler: [
    { ad: 'Turnuva salonu', simge: 'tahta', tur: 'İç mekân', not: 'Burada öksürmek bile kural ihlalidir. Altmış dört kareli zeminde yanlış renge basan ayıplanır. Tek duyulan ses, düşünen insanların iç çekişidir.' },
    { ad: 'Analiz odası', simge: 'karatahta', tur: 'İç mekân', not: 'Kaybedenler burada neden aslında kazandıklarını anlatır. Kara tahtada bitmemiş bir problem vardır. Havada sürekli tebeşir tozu uçuşur.' },
    { ad: 'Taş teras', simge: 'teras', tur: 'Dış mekân', not: 'Oyuncular buraya hava almaya çıkar ve daha gergin döner. Korkulukta unutulmuş üç şapka durur. Şehrin ışıkları buradan bir satranç tahtası gibi görünür.' }],
  ipuclari: [
    'Terastaki kişi, analiz odasındaki kişiden daha kısaydı.',
    'Zehirli kalemi taşıyan kişi, mermer şahı taşıyandan daha gençti.',
    'Satranççı Defne salondaysa mermer şah da salondaydı.',
    'Satranç saati salonda değildi.',
    'Emekli Komiser Saffet terasa çıkmadı. Soğuk hava dizlerine iyi gelmez.',
    'Satranççı Defne saate dokunmadı. Süre onun için hiçbir zaman sorun olmadı.',
    'Profesör Turgut salona girmedi.'],
  kanit: 'Başhakemin avucunda yarım kalmış bir tebeşir vardı.',
  tuyo: 'Önce zehirli kalemin kimde olduğunu bul. Defne saati almadı. Şahı alsaydı kalemin ondan da genç birinde olması gerekirdi.',
  cozum: [[0, 2, 2], [1, 1, 1], [2, 0, 0]], katil: 1,
  son: [
    'Profesör Turgut suçunu kabul etti, ardından bu konuda bir önsöz okudu. “Bu cinayet, kitabımın yedinci cildinde ayrıntılı biçimde ele alınacaktır,” dedi. Memurlar yedinci cildi beklemeden kelepçeyi taktı.',
    'Başhakemin puan kâğıtlarının arasında fotoğrafın yedinci parçası vardı. Emekli Komiser Saffet parçaya şöyle bir baktı ve omuz silkti. “Eski fotoğraflarla vakit kaybetme kızım,” dedi. Şüphe’ye mesleği öğreten kişi oydu, bu yüzden sözü aklında kaldı.'] },

{ id: 'batik', ad: 'Batıkta Kırk Kulaç',
  giris: [
    'Yüz yıl önce batan yük gemisi sonunda bulunmuştu. Araştırma ekibi hazineyi arıyordu, hazine de belli ki onları arıyordu. Dalış ekibinin başı sabah kahvesini içti, öğlen suya indi, akşam ise yoklamaya katılmadı.',
    'Şüphe deniz tutmasına karşı limon emerek tekneye çıktı. Delil, dört yanı suyla çevrili bu fikri baştan reddedip iskelede kaldı. Teknede bir dalış defteri vardı. Defter ıslaktı, yazılar dağılmıştı ama iki satır hâlâ okunuyordu.'],
  kisiler: ['suzan', 'zumrut', 'baris'],
  dert: [
    'Batığın haberini ilk o yazmak istiyordu. Ekip başı haberi rakip gazeteye, üstelik bedavaya vermişti.',
    'Çıkacak her parçayı daha çıkmadan satmıştı. Ekip başı ise hepsinin müzeye gideceğini açıkladı.',
    'Batığı yıllar önce kendisi bulmuştu. Ekip başı haritadaki adını silip yerine kendi adını yazdı.'],
  silahlar: [
    { ad: 'Dalgıç tüpü', simge: 'tup', tur: 'Ağır', not: 'İçinde kırk dakikalık hava var. Dışında birkaç taze ezik var.' },
    { ad: 'Kurşun kemer', simge: 'kemer', tur: 'Orta', not: 'Dalgıcı dibe indirir. Yukarıya çıkma işi dalgıcın kendisine kalır.' },
    { ad: 'Denizanası kavanozu', simge: 'denizanasi', tur: 'Hafif', not: 'Kapağı gevşek bir kavanoz ve sinirli bir denizanası. Değdiği yerde dantel gibi, kırmızı izler bırakır.' }],
  yerler: [
    { ad: 'Batığın ambarı', simge: 'batik', tur: 'İç mekân', not: 'Su geçirmez bölmesinde hâlâ yüz yıllık hava vardır. Sandıkların çoğu boş çıkmıştır. Duvarda kaptanın son notu okunur: “Buz falan görmüyorum.”' },
    { ad: 'Dalış teknesi', simge: 'tekne', tur: 'Dış mekân', not: 'Güneş, tuz ve kurumaya bırakılmış kıyafetler. Motoru yalnızca sakin havada çalışır. Güvertede herkes birbirinin havlusunu kullanır.' },
    { ad: 'Basınç odası', simge: 'basinc', tur: 'İç mekân', not: 'Hızlı çıkan dalgıçlar burada saatlerce bekler. Yuvarlak camından yalnızca bir çift göz görünür. İçeride okunacak tek şey kullanım kılavuzudur.' }],
  ipuclari: [
    { t: 'Dalış defterinde okunabilen iki satır şunlardı:', liste: ['14.10  Ambara biri indi. Boyu 1,70 metrenin altındaydı.', '14.25  Basınç odasının kapısı kapandı. İçerideki kişinin gözleri kahverengi değildi.'] },
    'Ağır silah açık havadaydı.',
    'Muhabir Suzan ambara inmedi. Kamerası su geçiriyordu.',
    'Dalgıç Barış kurşun kemeri takmadı. Kendi ağırlığı ona yetiyordu.'],
  kanit: 'Kurbanın kolunda dantel gibi, kıpkırmızı izler vardı.',
  tuyo: 'Ambara inebilecek iki kişi vardı, biri inmediğini söylüyor. Oradan zincir gibi ilerle.',
  cozum: [[0, 0, 1], [1, 1, 0], [2, 2, 2]], katil: 2,
  son: [
    'Dalgıç Barış nefesini tuttu ve dört dakika boyunca hiçbir soruya cevap vermedi. Beşinci dakikada her şeyi anlattı. Denizanası ise tanık olarak kabul edildi ve sahile kadar polis eşliğinde götürüldü.',
    'Ekip başının su geçirmez kutusunda hazine yoktu. Orada fotoğrafın sekizinci parçası ve bir gazete küpürü vardı. Küpürün başlığı kısaydı: “Limandaki Yangın Kaza Sayıldı.” Haberin altındaki imza okunmuyordu ama tarih, kulenin durduğu geceyi gösteriyordu.'] },

{ id: 'matbaa', ad: 'Matbaada Ters Harfler',
  giris: [
    'Akşam gazetesinin son baskısı dönerken makineler birden durdu. Başdizgici işinin başında değildi. Onu bulduklarında kendisi de bir manşet olmuştu, üstelik yazım hatası yoktu.',
    'Şüphe eski gazeteleri araştırmak için zaten matbaaya geliyordu. Limandaki yangınla ilgili sayıyı istemişti. Başdizgici telefonda sesini alçaltmış, “Onu ben dizmiştim, gelince anlatırım,” demişti. Birisi Şüphe’den önce davranmıştı.'],
  kisiler: ['nermin', 'fikret', 'suzan'],
  dert: [
    'Gazete, noterlik ilanındaki “aslı gibidir” sözünü “aslan gibidir” diye basmıştı. Bir haftadır herkes ona kükrüyordu.',
    'Şiirini gazeteye göndermişti. Başdizgici şiiri bulmaca sayfasına koydu ve okurlardan çözmelerini istedi.',
    'Başdizgici, onun haberini kısaltmıştı. Geriye yalnızca başlık ve bir virgül kalmıştı.'],
  silahlar: [
    { ad: 'Kurşun harf kasası', simge: 'harf', tur: 'Ağır', not: 'İçinde binlerce harf var, en çok da “a” harfi. Düşünce bütün alfabe acıyı hisseder.' },
    { ad: 'Mürekkep merdanesi', simge: 'merdane', tur: 'Orta', not: 'Mürekkebi kâğıda eşit yayar. Geçtiği yerde dümdüz, siyah bir şerit bırakır.' },
    { ad: 'Kâğıt bıçağı', simge: 'maket', tur: 'Hafif', not: 'Bin sayfayı tek seferde keser. Bin birincide biraz zorlanır.' }],
  yerler: [
    { ad: 'Baskı salonu', simge: 'baski', tur: 'İç mekân', not: 'Makineler çalışırken yer titrer, bardaklar masanın kenarına yürür. İşçiler işaret diliyle anlaşır. Haber burada saatte on bin kez tekrar edilir.' },
    { ad: 'Kâğıt deposu', simge: 'rulo', tur: 'İç mekân', not: 'Dev rulolar tavana kadar yükselir. Aralarında kaybolan çırak üç gün sonra bulunmuştu. Yeni kâğıt kokar ve her ses burada boğulur.' },
    { ad: 'Yükleme kapısı', simge: 'kamyon', tur: 'Dış mekân', not: 'Kamyonlar sabaha karşı burada sıraya girer. Balyalar elden ele uçar. Dağıtıcılar haberi okumaz, yalnızca ağırlığından şikâyet eder.' }],
  ipuclari: [
    { t: 'Dizgi masasında yarım kalmış bir satır duruyordu. Kurşun harfler ters dizilir:', ters: 'KÂĞIT BIÇAĞI AÇIK HAVADAYDI' },
    'Yeşil gözlü şüphelilerin hiçbiri harf kasasını yerinden oynatamadı.',
    'Kâğıt deposundaki kişi, harf kasasını taşıyan kişiden daha kısaydı.'],
  kanit: 'Başdizgicinin alnında dümdüz, siyah bir şerit vardı.',
  tuyo: 'İki şüphelinin gözleri yeşil. Harf kasası üçüncü kişide, boy karşılaştırmasını da onunla yap.',
  cozum: [[0, 1, 1], [1, 2, 2], [2, 0, 0]], katil: 0,
  son: [
    'Noter Nermin ifadesini okudu, dört yazım hatasını düzeltti ve öyle imzaladı. Başdizgicinin çalışma defterinde yangın gecesinin haberi duruyordu. Haber, basılmadan hemen önce bir emirle değiştirilmişti.',
    'Defterin kapağından fotoğrafın dokuzuncu parçası çıktı. Arkasındaki yazı beşinci parçadaki cümleyi tamamlıyordu: “O gece hepimiz aynı yalanı söyledik.” Emri verenin adı ise mürekkeple özenle karalanmıştı.'] },

{ id: 'dugun', ad: 'Düğünde Yarım Kalan Evet',
  giris: [
    'Gelin “Evet,” dedi. Damat da “Evet,” dedi. Sıra nikâh memurundaydı ama nikâh memuru artık hiçbir şey diyemiyordu. Davetliler önce alkışladı, sonra fısıldaştı, sonra da pastanın kesilip kesilmeyeceğini sordu.',
    'Şüphe düğüne kız tarafından davetliydi, ya da öyle sanıyordu. Kimse onu tanımadığı için kimse de itiraz etmedi. Salonun kapıları kapatıldı, davulcu susturuldu ve üç kişinin bir türlü yerinde oturmadığı anlaşıldı.'],
  kisiler: ['orhan', 'muzeyyen', 'gulizar'],
  dert: [
    'Gelin arabasını o kullanıyordu. Nikâh memuru yolda üç kez “Şuradan dönseydin,” demişti.',
    'Gecenin sürpriz şarkıcısıydı. Memur, uzun konuşmasıyla onun sahne süresini yirmi dakikadan iki dakikaya indirdi.',
    'Gelinliği dört ayda dikmişti. Memur eteğe bastı, sonra da kumaşın kalitesini eleştirdi.'],
  silahlar: [
    { ad: 'Gelin çiçeği', simge: 'buket', tur: 'Hafif', not: 'Zakkum dallarıyla süslenmiş. Zakkum güzel görünür ama hiç şakası yoktur.' },
    { ad: 'Davul tokmağı', simge: 'davul', tur: 'Orta', not: 'Ritmi iyi tutar. Vurduğu yerden ses gelmezse sorun büyüktür.' },
    { ad: 'Kristal avize', simge: 'avize', tur: 'Ağır', not: 'Tam üç yüz parça kristal. Takması iki gün, düşmesi iki saniye sürer.' }],
  yerler: [
    { ad: 'Nikâh masası', simge: 'nikah', tur: 'İç mekân', not: 'Beyaz örtü, iki mikrofon ve titreyen dört el. Masanın altında herkes birbirinin ayağına basmaya çalışır. Büyük defter açıktır ve son atılan imza hâlâ ıslaktır.' },
    { ad: 'Gelin odası', simge: 'duvak', tur: 'İç mekân', not: 'Tüller, tokalar ve ağlamaktan akmış rimeller. Aynanın önünde yedi teyze aynı anda fikir verir. Kapı üç kez vurulmadan açılmaz.' },
    { ad: 'Konvoy yolu', simge: 'konvoy', tur: 'Dış mekân', not: 'Süslenmiş arabalar burada dizilir ve sebepsiz yere korna çalar. Çocuklar zarf için önlerini keser. Dikiz aynalarında havlular sallanır.' }],
  ipuclari: [
    'Şoför Orhan gelin çiçeğine dokunmadı. Çiçekler onu hapşırtır.',
    'Nikâh masasındaki kişi, Terzi Gülizar’dan daha uzundu.',
    'Davul tokmağı açık havadaydı.',
    'Konvoy yolundaki kişinin gözleri elaydı.',
    'Terzi Gülizar gelin odasındaysa avize de gelin odasındaydı.'],
  kanit: 'Nikâh memurunun yanağında henüz kurumamış bir imza vardı.',
  tuyo: 'Terzi Gülizar’ın nerede olamayacağını iki ayrı ipucu söylüyor. Kalan yer, son ipucunu çalıştırır.',
  cozum: [[0, 1, 2], [1, 0, 0], [2, 2, 1]], katil: 1,
  son: [
    'Assolist Müzeyyen, “Veda konserim sonunda gerçek oldu,” dedi ve kapıya kadar selam vererek yürüdü. Çift, başka bir memur bulununca aynı gece evlendi. Pasta da kesildi, çünkü bazı şeyler ertelenemez.',
    'Nikâh defterinin son sayfasına fotoğrafın onuncu parçası yapıştırılmıştı. Parçada bir balo kıyafeti ve göğse takılmış pirinç bir rozet görünüyordu. Şüphe bu rozeti daha önce bir yerde görmüştü ama yerini çıkaramadı.'] },

{ id: 'gozlemevi', ad: 'Gözlemevinde Kayan Yıldız',
  giris: [
    'Astronom o gece yeni bir yıldız keşfettiğini duyurdu. Yıldıza kendi adını verecekti. Yıldızın aslında geçen bir uçak olduğu anlaşıldığında astronom çoktan hayata veda etmişti. Bu yüzden kimse ona yanıldığını söyleyemedi.',
    'Gözlemevi şehrin en yüksek tepesindeydi ve son otobüs çoktan gitmişti. Şüphe yokuşu yürüyerek çıktı, Delil ise Şüphe’nin omzunda çıktı. Tepedeki üç şüpheli de solaktı. Şüphe hemen boylara ve yaşlara bakmaya karar verdi.'],
  kisiler: ['perihan', 'sabiha', 'turgut'],
  dert: [
    'Uykusuzluk ilacını astronoma o satıyordu. Astronom, mesleği gereği geceleri uyanık kalması gerektiğini hatırladı ve bütün parasını geri istedi.',
    'Yıldız falı ile astronomiyi karıştırdığı için bu tepeden daha önce iki kez kovulmuştu.',
    'Evrenin sonuyla ilgili bir kitap yazmıştı. Astronom, kitabın sonuna kadar gelemediğini herkese anlattı.'],
  silahlar: [
    { ad: 'Göktaşı', simge: 'goktasi', tur: 'Ağır', not: 'Dört milyar yıl yol geldi ve bir rafta durdu. Son yolculuğu çok daha kısa sürdü.' },
    { ad: 'Teleskop merceği', simge: 'teleskop', tur: 'Orta', not: 'Uzaktakini yakına getirir. Yakındakini ise epey uzağa gönderebilir.' },
    { ad: 'Yıldız haritası', simge: 'harita', tur: 'Hafif', not: 'Sıkıca rulo yapılmış, uçlarına pirinç takılmış. Kuzeyi gösterir, niyeti göstermez.' }],
  yerler: [
    { ad: 'Dönen kubbe', simge: 'kubbe', tur: 'İç mekân', not: 'Bir kola basınca bütün tavan gıcırdayarak döner. Başı dönenler önce duvara, sonra birbirine tutunur. Büyük teleskop tam ortada durur.' },
    { ad: 'Karanlık oda', simge: 'film', tur: 'İç mekân', not: 'Yıldız fotoğrafları burada yıkanır. Işığı açan kovulur, kapıyı çalmayan da kovulur. Banyo suları yüzünden içerisi keskin bir sirke kokar.' },
    { ad: 'Gözlem terası', simge: 'yildizlar', tur: 'Dış mekân', not: 'Battaniyeler, termoslar ve donmuş ayaklar. Herkes yukarıya bakar, bu yüzden kimse merdiveni görmez. Şehrin ışıkları uzaktan hafifçe titrer.' }],
  ipuclari: [
    'Yıldız haritasını taşıyan kişi, öbür iki şüpheliden de kısaydı.',
    'Karanlık odadaki kişi altmış yaşından küçüktü.',
    'Göktaşı kubbenin altına hiç sokulmadı.',
    'Falcı Sabiha kubbeye girmedi. Yıldızları tavandan değil, gökten okur.'],
  kanit: 'Astronomun önlüğünden keskin bir sirke kokusu geliyordu.',
  tuyo: 'Yaşlardan yalnızca biri altmışın altında. O kişinin yerini bulunca kubbede kimin kaldığına bak.',
  cozum: [[0, 0, 1], [1, 2, 2], [2, 1, 0]], katil: 0,
  son: [
    'Eczacı Perihan, “Ona derin bir uyku borçluydum,” dedi. Göktaşı rafına geri kondu. Altındaki kartta artık iki ayrı çarpma tarihi yazıyor.',
    'Karanlık odadaki son banyoda, bir fotoğrafın yıkanmış kopyası yüzüyordu. Aradıkları fotoğraftan yalnızca on birinci parça kopyalanmıştı. Parçada dumanlar içinde bir depo ve depodan sakin adımlarla uzaklaşan bir adamın sırtı vardı. Adam paltosunu omzuna atmıştı.'] },

{ id: 'okul', ad: 'Mezunlar Gecesinde Son Zil',
  giris: [
    'Yatılı lisenin mezunları otuz yıl sonra yeniden bir araya geldi. Herkes birbirine hiç değişmediğini söyledi ve herkes yalan söyledi. Gecenin sonunda zil çaldı ama zili çalması gereken müdür yardımcısı ortada yoktu.',
    'Şüphe okul koridorlarında kendini suçlu hissetti, çünkü ödevini yine yapmamıştı. Nöbetçi öğrencinin tuttuğu yoklama defteri masanın üstündeydi. Müdür yardımcısı son nefesine kadar yoklama aldırmıştı. Bu alışkanlık onu kurtaramadı ama katilini yakalatabilirdi.'],
  kisiler: ['sakir', 'handan', 'kadir'],
  dert: [
    'Lisede yaptığı ilk numarada müdür yardımcısının peruğunu yok etmişti. Peruk otuz yıldır aranıyor, ceza da otuz yıldır sürüyordu.',
    'Okul tarihinde aldığı tek uyarı cezası bu adamın eseriydi. Handan davayı otuz yıl boyunca kapatmadı.',
    'Bu okulun eski gece bekçisiydi. Müdür yardımcısı onu, sabahları da uyuduğu için işten çıkarmıştı.'],
  silahlar: [
    { ad: 'Pirinç zil', simge: 'zil', tur: 'Orta', not: 'Dersi başlatır, teneffüsü bitirir. Bu gece ikisini birden yaptı.' },
    { ad: 'Dev yerküre', simge: 'kure', tur: 'Ağır', not: 'Üstünde artık var olmayan on dört ülke bulunuyor. Dünyanın yükü omuzlara buradan biniyor.' },
    { ad: 'Zehirli tebeşir', simge: 'tebesir', tur: 'Hafif', not: 'Beyaz, masum ve tozlu. Parmağını yalayan öğrenciler için hep kötü bir fikirdi.' }],
  yerler: [
    { ad: 'Kimya laboratuvarı', simge: 'deney', tur: 'İç mekân', not: 'Deney tüpleri, ispirto ocakları ve kaşları yanmış bir iskelet. Kükürt kavanozu hiç kapanmadığı için içerisi çürük yumurta kokar. Duvarda “Tatmayınız” yazar.' },
    { ad: 'Spor salonu', simge: 'top', tur: 'İç mekân', not: 'Ayakkabı gıcırtıları otuz yıldır yankılanır. Kasadan atlayamayanların ahı hâlâ duvarlardadır. Tavana kaçan üç top bir daha inmemiştir.' },
    { ad: 'Okul bahçesi', simge: 'cinar', tur: 'Dış mekân', not: 'Yaşlı çınarın gövdesine yüzlerce isim kazınmıştır. İsimlerin yanındaki kalplerin çoğu sonradan çizilmiştir. Kantinin arkasında hâlâ gizli toplantılar yapılır.' }],
  ipuclari: [
    { t: 'Yoklama defterinin son sayfasında şunlar yazıyordu:', liste: ['Laboratuvar: Bir kişi var, sol eliyle yazıyor.', 'Bahçe: Bir kişi var, Bekçi Kadir değil.'] },
    'Dev yerküre laboratuvarın kapısından sığmadı.',
    'Zehirli tebeşir, yeşil gözlü birinin cebindeydi.',
    'Ağır silahı şüphelilerin en uzunu taşıyordu.'],
  kanit: 'Müdür yardımcısının ceketine çürük yumurta kokusu sinmişti.',
  tuyo: 'Silahların sahipleri son iki ipucunda belli oluyor. Yerlere ondan sonra geç.',
  cozum: [[0, 0, 0], [1, 2, 2], [2, 1, 1]], katil: 0,
  son: [
    'Sihirbaz Şakir ortadan kaybolmayı denedi. Dolaba girdi, üçe kadar saydı ve dolaptan aynen çıktı. Numara otuz yıl sonra da işe yaramamıştı. Kayıp peruk ise şapkasının astarından çıktı.',
    'Mezunlar yıllığının arasında fotoğrafın on ikinci parçası vardı. Şüphe yıllığı biraz daha karıştırdı ve eski bir sınıf resminde o pirinç rozeti yeniden gördü. Altında şöyle yazıyordu: “Onur konuğumuz, Liman Karakolu’nun genç komiseri.” Komiserin adı mürekkep lekesinin altında kalmıştı.'] },

{ id: 'pastane', ad: 'Pastanede Yedi Kat Sır',
  giris: [
    'Pastacı, şehrin en ünlü tarifini kimseye vermiyordu. Yedi katlı pastasının altı katını herkes çözmüştü. Yedinci katın sırrını soranlara yalnızca gülümserdi. O sabah gülümsemesi yüzünde donup kalmıştı.',
    'Leman Hanım o hafta cezaevinden bir günlüğüne izinliydi ve izin gününü pasta yiyerek geçirmek istemişti. Şüphe bunu tesadüf saymadı. Yine de dükkândaki kuyruk uzundu ve pastacıdan bıkmış olan tek kişi Leman Hanım değildi.'],
  kisiler: ['leman', 'cemal', 'gulizar'],
  dert: [
    'Üç düğününün pastasını da bu pastacı yapmıştı. Dördüncü pasta için şimdiden indirim istedi, pastacı önce damadı sordu.',
    'Gizlice pasta yapmayı öğrenmek istiyordu. Pastacı bunu öğrenince mahalleye “Kasap Cemal krema sıkıyor!” diye yaydı.',
    'Pastacının önlüklerini dikerdi. Pastacı her yıl iki beden büyür ama hep eski ölçünün parasını öderdi.'],
  silahlar: [
    { ad: 'Oklava', simge: 'oklava', tur: 'Orta', not: 'Yarım asırlık gürgen. Hamura da itiraza da aynı biçimde davranır.' },
    { ad: 'Un çuvalı', simge: 'un', tur: 'Ağır', not: 'Tam elli kilo. Dikişi patlak olduğu için geçtiği her yeri beyaza boyar.' },
    { ad: 'Zehirli krema', simge: 'krema', tur: 'Hafif', not: 'Vanilyalı ve pürüzsüz. Üstündeki çilek, son bir nezaket gibi duruyor.' }],
  yerler: [
    { ad: 'Taş fırın', simge: 'firin', tur: 'İç mekân', not: 'Sıcağı yüzünden buraya kimse uzun süre dayanamaz. Kapağı açılınca kaşlar tehlikeye girer. İlk simit sabah beşte çıkar, beşi bir geçe de biter.' },
    { ad: 'Vitrin arkası', simge: 'pasta', tur: 'İç mekân', not: 'Çocukların burun izleri cama işlemiştir. Pastalar burada ışığın altında poz verir. En güzel görünen pasta her zaman maketten yapılmış olandır.' },
    { ad: 'Arka sokak', simge: 'sokak', tur: 'Dış mekân', not: 'Yanık çörekler buraya bırakılır, sabaha kalmaz. Sokak kedileri çalışma saatlerini fırına göre ayarlar. Duvarda sönük bir sokak lambası vardır.' }],
  ipuclari: [
    'Zehirli krema, şüphelilerin en kısa boylusundaydı.',
    'Krema sıcakta bozulduğu için fırının yanına götürülmedi.',
    'Leman Hanım dışarıya çıkmadı. Görevli memur onu kapıda bekliyordu.',
    'Oklava kapalı bir mekândaydı.',
    'Arka sokaktaki kişi sağ elini kullanıyordu.'],
  kanit: 'Pastacının yanından kapıya kadar beyaz bir iz uzanıyordu.',
  tuyo: 'Beyaz bir iz bırakabilecek silahı bul. Kremanın rengi seni aldatmasın, açıklamaları dikkatle oku.',
  cozum: [[0, 2, 1], [1, 1, 2], [2, 0, 0]], katil: 1,
  son: [
    'Kasap Cemal yine lafı uzatmadı: “Çuval ağırdı.” Yedinci katın sırrı da tarif defterinden çıktı. Pastacı oraya her defasında yalnızca biraz tuz koyuyormuş.',
    'Tuz kavanozunun dibinde fotoğrafın on üçüncü parçası vardı. Leman Hanım parçayı görünce çatalını bıraktı. “Ben saati durdurdum, doğru,” dedi. “Mektupları ise ben yazmadım. Menekşe kokusundan nefret ederim.” Şüphe o gece hiç uyumadı.'] },

{ id: 'stadyum', ad: 'Uzatma Dakikaları',
  giris: [
    'Derbi berabere bitmek üzereydi. Dördüncü hakem tabelayı kaldırdı ve yedi dakika uzatma gösterdi. Orta hakem o yedi dakikanın sonunu göremedi. Tribünlerin yarısı bunun adil olduğunu düşündü, öbür yarısı ise tekrarını izlemek istedi.',
    'Şüphe futbolu sevmez, sessizliği severdi. Seksen bin kişilik stadyumda ikisi de yoktu. Üstelik üç şüpheli birbirine çok benziyordu: Üçü de sağlaktı, ikisinin gözü ve saçı da aynı renkteydi. Bu kez yalnızca boylar, yaşlar ve biraz sabır işe yarayacaktı.'],
  kisiler: ['saffet', 'orhan', 'baris'],
  dert: [
    'Gençliğinde bu takımın kalecisiydi. Hakem ona yıllar önce haksız bir kırmızı kart göstermişti. Kartı hâlâ saklıyor.',
    'Tuttuğu takım on yıldır kupa almamıştı. Orhan bunun tek sebebinin bu hakem olduğunu her müşterisine anlatıyor.',
    'Takımın kondisyoneriydi. Hakem, oyuncuları fazla hızlı koşturduğu için onu tribüne gönderdi.'],
  silahlar: [
    { ad: 'Köşe bayrağı', simge: 'korner', tur: 'Hafif', not: 'Golden sonra tekme atılan bayrak. Ucundaki çivi, intikamı için yeterli.' },
    { ad: 'Gümüş kupa', simge: 'kupa', tur: 'Ağır', not: 'İki kulpu var, iki elle kaldırılır. Bu kez kimse alkışlamadı.' },
    { ad: 'Vuvuzela', simge: 'vuvuzela', tur: 'Orta', not: 'Sesiyle bile insanı yaralayabilir. Bu defa sesine gerek kalmamış.' }],
  yerler: [
    { ad: 'Ekran odası', simge: 'ekran', tur: 'İç mekân', not: 'Aynı pozisyon yirmi ekranda birden döner. İçeridekiler çizgi çizer, siler ve yeniden çizer. Karar, herkes evine gittikten sonra çıkar.' },
    { ad: 'Soyunma odası', simge: 'forma', tur: 'İç mekân', not: 'Kas merhemi, ter ve bağıran bir teknik direktör. Taktik tahtasındaki oklar birbirine girmiştir. Bir ayakkabının teki sezon başından beri kayıptır.' },
    { ad: 'Yedek kulübesi', simge: 'kulube', tur: 'Dış mekân', not: 'Oyuncular burada doksan dakika boyunca ısınır ve hiç oynamaz. Tentesi delik, bankı serttir. Yerler çekirdek kabuğundan görünmez.' }],
  ipuclari: [
    'Ekran odasındaki kişi, soyunma odasındaki kişiden daha yaşlıydı.',
    'Emekli Komiser Saffet kapalı bir mekândaydı.',
    'Gümüş kupayı taşıyan kişi, vuvuzelayı taşıyandan daha kısaydı.',
    'Dalgıç Barış vuvuzelaya dokunmadı. Nefesini boşa harcamaz.',
    'Köşe bayrağı açık havada değildi.'],
  kanit: 'Hakemin ceplerinden avuç avuç çekirdek kabuğu çıktı.',
  tuyo: 'Şüphelilerin en yaşlısı soyunma odasında olsaydı ekran odasındaki kişi ondan yaşlı olamazdı.',
  cozum: [[0, 1, 0], [1, 2, 2], [2, 0, 1]], katil: 1,
  son: [
    'Şoför Orhan, “O penaltı verilmezdi!” diye bağırdı. İtirafı bundan ibaretti. Karakola giderken maçın ilk yarısını, mahkemeye giderken de ikinci yarısını anlattı.',
    'Hakemin kartlarının arasında fotoğrafın on dördüncü parçası vardı. Emekli Komiser Saffet parçayı incelemek için istedi, sonra da cebinde unuttu. Şüphe geri isteyince gülümsedi ve “Yaşlılık,” dedi. Cebinden çıkan parça hafifçe menekşe kokuyordu. Şüphe bunu not aldı ama üstünde durmak istemedi.'] },

{ id: 'defile', ad: 'Defilede Kopan Dikiş',
  giris: [
    'Moda haftasının kapanışında ışıklar söndü, müzik başladı ve podyuma kimse çıkmadı. Ünlü modacı, koleksiyonunun adını “Son Nefes” koymuştu. Eleştirmenler bu adı fazla gerçekçi buldu.',
    'Şüphe’nin üstündeki yirmi yıllık pardösü kapıda büyük ilgi gördü. Üç kişi nereden aldığını sordu, biri de sipariş vermek istedi. İçerideki şüpheliler ise pardösüyle değil, saatle ilgileniyordu. Herkes bir an önce gitmek istiyordu.'],
  kisiler: ['muzeyyen', 'gulizar', 'fikret'],
  dert: [
    'Sahne kıyafetini bu modacıya diktirmişti. Kıyafetin yarısı ilk şarkıda, kalan yarısı da ikinci şarkıda söküldü.',
    'Koleksiyondaki on iki elbisenin on biri onun çizimiydi. Modacı bunu “ilham” diye açıkladı.',
    'Podyumda şiir okuması için çağrılmıştı. Modacı ona şiiri değil, yalnızca atkısını giymesini söyledi.'],
  silahlar: [
    { ad: 'Terzi makası', simge: 'makas', tur: 'Orta', not: 'Kumaşı tereyağı gibi keser. Kâğıt kesenlere hiç acımaz.' },
    { ad: 'Kömürlü ütü', simge: 'utu', tur: 'Ağır', not: 'Büyükanneden kalma, dökme demir. Kırışıklığın her türünü giderir.' },
    { ad: 'Mezura', simge: 'mezura', tur: 'Hafif', not: 'Bir buçuk metre uzunluğunda, sessiz ve esnek. Boyun ölçüsünü almayı iyi bilir.' }],
  yerler: [
    { ad: 'Podyum', simge: 'podyum', tur: 'İç mekân', not: 'Uzun, parlak ve acımasızdır. Yürüyenlerin hiçbiri gülmez, düşenlere ise herkes güler. Kıyafetlerden dökülen payetler her adımda ışıldar.' },
    { ad: 'Prova odası', simge: 'manken', tur: 'İç mekân', not: 'Başsız mankenler duvar boyunca dizilmiştir. Toplu iğneler en beklenmedik yerlerde pusu kurar. Burada herkes nefesini içine çeker.' },
    { ad: 'Kırmızı halı', simge: 'hali', tur: 'Dış mekân', not: 'Flaşlar yağmur gibi patlar. Ünlüler buradan yavaş, ünlü olmayanlar daha da yavaş geçer. Halının ucu her yıl aynı kişiyi düşürür.' }],
  ipuclari: [
    'Prova odasındaki kişi solaktı.',
    'Assolist Müzeyyen ütüyü taşımadı.',
    'Şair Fikret podyuma çıkmadı.',
    'Terzi makasını taşıyan kişi, kömürlü ütüyü taşıyandan daha uzundu.',
    'Ya mezura kırmızı halıdaydı ya da terzi makası podyumdaydı. İkisi birden doğru değildi.',
    'Kömürlü ütü, halıyı yakmasın diye dışarıya çıkarılmadı.'],
  kanit: 'Modacının saçlarında onlarca payet parlıyordu.',
  tuyo: 'Ütüyü şüphelilerin en uzunu taşıyor olamaz, çünkü makası ondan uzun biri taşımalıydı. Müzeyyen de taşımadıysa kim kaldı?',
  cozum: [[0, 2, 2], [1, 1, 0], [2, 0, 1]], katil: 1,
  son: [
    'Terzi Gülizar, “Dikişi ben attım, ipi de ben kestim,” dedi. Koleksiyon ertesi gün onun adıyla sergilendi ve ayakta alkışlandı. Kendisi alkışları nezarethanenin radyosundan dinledi.',
    'Gülizar götürülmeden önce Şüphe’ye küçük bir kumaş parçası uzattı. “Bu paltonun astarını otuz yıl önce ben diktim,” dedi. “Sahibi bir polisti.” Astarın içine fotoğrafın on beşinci parçası dikilmişti.'] },

{ id: 'muzayede', ad: 'Müzayedede Üçüncü Çekiç',
  giris: [
    '“Satıyorum, satıyorum…” Müzayedeci üçüncü sözü söyleyemedi. Çekiç havada kaldı, salondakiler de öyle. O gece satılan eşyaların hepsi eski bir balo salonundan gelmişti. Balo salonu, limandaki yangından sonra kapanmıştı.',
    'Şüphe arka sırada oturuyordu ve burnunu kaşıdığı için yanlışlıkla bir aynaya teklif vermişti. Aynayı ucuza kapattı ama şüphelileri ucuza kapatamadı. Neyse ki satış tutanağı her ayrıntıyı kaydetmişti.'],
  kisiler: ['rifki', 'zumrut', 'leman'],
  dert: [
    'Eski vapurunun dümenini geri almaya gelmişti. Müzayedeci dümeni avize diye satışa çıkardı.',
    'Müzayedeci onun üç antikasına “dekoratif eşya” demişti. Bu söz, antikacılar arasında düello sebebidir.',
    'İyi hâlden yeniden izinliydi. Üçüncü kocasının portresi satılıyordu ve müzayedeci açılış fiyatını çok düşük tutmuştu.'],
  silahlar: [
    { ad: 'Porselen vazo', simge: 'vazo', tur: 'Ağır', not: 'İnsan boyunun yarısı kadar. İçinden bir kez çocuk, iki kez kedi çıkarıldı.' },
    { ad: 'Çelik telli yelpaze', simge: 'yelpaze', tur: 'Hafif', not: 'Açılınca manzara, kapanınca hançer olur. Yalnızca meraklısı bilir.' },
    { ad: 'Müzik kutusu', simge: 'muzikkutusu', tur: 'Orta', not: 'Ceviz gövdesi beklenmedik kadar serttir. Kapağı açılınca küçük bir balerin döner ve bir vals çalar.' }],
  yerler: [
    { ad: 'Müzayede kürsüsü', simge: 'kursu', tur: 'İç mekân', not: 'Buraya çıkan herkes birden tok sesli olur. Ahşabı çekiç izleriyle doludur. Kürsünün arkasında bir bardak su ve bir yedek çekiç durur.' },
    { ad: 'Kasa dairesi', simge: 'kasa', tur: 'İç mekân', not: 'Kapısı iki karış kalınlığındadır. Kombinasyonu bilen üç kişiden ikisi unutmuştur. İçeride para, tahvil ve birinin öğle yemeği saklanır.' },
    { ad: 'Sütunlu giriş', simge: 'sutun', tur: 'Dış mekân', not: 'Şoförler burada bekler ve patronlarını çekiştirir. Yağmur sütunların arasından içeriye savrulur. Mermer aslanlardan birinin burnu yoktur.' }],
  ipuclari: [
    { t: 'Satış tutanağında üç kayıt vardı:', liste: ['Yelpaze: Alıcının saçları beyaz değildi.', 'Vazo: Alıcı, yelpazeyi alan kişiden daha uzundu.', 'Müzik kutusu: Kapalı bir mekânda teslim edildi.'] },
    'Kürsüde bütün gece tek bir nota bile duyulmadı.',
    'Antikacı Zümrüt yağmurda ıslanmadı, çünkü dışarıya hiç çıkmadı.'],
  kanit: 'Müzayedeci bulunduğunda odada hâlâ ağır bir vals çalıyordu.',
  tuyo: 'Tutanaktaki üç kaydı sırayla kullan. Her kayıt bir sonrakini kolaylaştırıyor.',
  cozum: [[0, 0, 2], [1, 1, 0], [2, 2, 1]], katil: 2,
  son: [
    'Leman Hanım müzik kutusunu usulca kapattı. “Bu vals, o gece de çalıyordu,” dedi. Yangın gecesi baloda on bir kişi vardı. On kişi susmak için para almış, on birinci kişi ise parayı dağıtmıştı. Leman Hanım onun adını söylemeye korkuyordu.',
    'Müzik kutusunun gizli bölmesinden fotoğrafın on altıncı parçası çıktı. Üçüncü kocanın portresinin arkasında da kısa bir not vardı: “Saatin içine sakladım. Bir gün dürüst bir polis bulur.” Şüphe notu iki kez okudu.'] },

{ id: 'sinema', ad: 'Yazlık Sinemada Kopan Film',
  giris: [
    'Mevsimin ilk ılık gecesinde yazlık sinema erken açıldı. Film tam da katilin yüzünü gösterecekken koptu. Seyirciler ıslık çaldı, çekirdek fırlattı ve makinisti çağırdı. Makinist gelmedi, çünkü o gecenin asıl filmi başka bir yerde oynuyordu.',
    'Bahçede bir güvenlik kamerası vardı ve kayıtlarını eski usul bir kasete yapıyordu. Şüphe, çantasındaki kasetin neden orada olduğunu o an anladı. Kaseti başa sardı, soğumuş kahvesinden bir yudum aldı ve izlemeye başladı.'],
  kisiler: ['ilyas', 'sakir', 'suzan'],
  dert: [
    'Sinemanın bahçesindeki çiçekler onun emeğiydi. Makinist, perdeyi kapattığı gerekçesiyle en sevdiği akasyayı budattı.',
    'Filmden önce gösteri yapacaktı. Makinist, ışıkları erken kapatarak bütün numaraları gerçekten görünmez kıldı.',
    'Yangın gecesinden kalma eski bir haber filminin peşindeydi. Makinist filmi satmayı kabul etti, sonra fiyatı üçe katladı.'],
  silahlar: [
    { ad: 'Film makarası', simge: 'makara', tur: 'Orta', not: 'İki saatlik bir aşk hikâyesi. Kenarı sac olduğu için sonu kötü bitiyor.' },
    { ad: 'Gazoz şişesi', simge: 'gazoz', tur: 'Hafif', not: 'Buz gibi, gazı kaçmamış. Kapağını dişiyle açan biri hâlâ aranıyor.' },
    { ad: 'Tahta sandalye', simge: 'sandalye', tur: 'Ağır', not: 'Dört sandalye birbirine çivilenmiş. Oturanı iki saatte pişman eder, kaldıranı hemen eder.' }],
  yerler: [
    { ad: 'Gösterim odası', simge: 'projektor', tur: 'İç mekân', not: 'Makine cırcır böceği gibi öter. Küçük pencereden çıkan ışıkta tozlar dans eder. İçerisi yanık film kokar ve tek bir tabure vardır.' },
    { ad: 'Büfe', simge: 'misir', tur: 'İç mekân', not: 'Patlamış mısır, leblebi ve ılık ayran. Fiyatlar arada iki katına çıkar. Büfeci filmlerin yalnızca seslerini bilir.' },
    { ad: 'Perde arkası', simge: 'hanimeli', tur: 'Dış mekân', not: 'Film buradan ters görünür, bedava izleyenler buna alışkındır. Duvarı baştan başa hanımeli sarmıştır. Beyaz çiçekler geçenlerin üstüne dökülür.' }],
  ipuclari: [
    { t: 'Şüphe güvenlik kasetini oynattı:', kaset: ['00.12  Büfede biri duruyor. Bardağını sol eliyle tutuyor.', '00.31  Perdenin arkasında bir gölge beliriyor. Gölge, üç şüphelinin en kısasına ait.'] },
    'Bahçıvan İlyas büfeye uğramadı. Leblebi dişlerine dokunuyor.',
    'Gazoz şişesi açık havadaydı.',
    'Tahta sandalye gösterim odasının kapısından geçmedi.'],
  kanit: 'Makinistin yakasında küçük, beyaz bir hanımeli çiçeği vardı.',
  tuyo: 'Kaset sana iki yer söylüyor. Birinde kişi belli, öbüründe iki aday var.',
  cozum: [[0, 0, 0], [1, 2, 1], [2, 1, 2]], katil: 2,
  son: [
    'Muhabir Suzan kasetin sonunu görünce defterini kapattı. “Filmi almak zorundaydım,” dedi. “O filmde şehrin bütün sırrı var.” Haberini kelepçeyle, tek eliyle yazdı ve yine herkesten önce yayımladı.',
    'Suzan’ın çantasındaki haber filmi yanmıştı, geriye tek bir kare kalmıştı. O kare, fotoğrafın on yedinci parçasıyla aynı yeri gösteriyordu. Yangının kapısında genç bir komiser duruyor ve kapıyı dışarıdan kilitliyordu. Yüzü gölgede kalmıştı.'] },

{ id: 'adliye', ad: 'Adliyede Kayıp Dosya',
  giris: [
    'Şüphe liman yangınının dosyasını istedi. Başkâtip gözlüğünü düzeltti ve dosyanın otuz yıldır rafta olduğunu söyledi. Beş dakika sonra raf boştu. On dakika sonra başkâtip de yerinde yoktu.',
    'Adliyede o gün tek bir duruşma vardı ve üç şüpheli de duruşmayı bekliyordu. Başkâtip ölmeden önce masasına bir bilmece bırakmıştı. Onu tanıyanlar buna şaşırmadı, çünkü adam alışveriş listesini bile madde madde ve gerekçeli yazardı.'],
  kisiler: ['nermin', 'cemal', 'handan'],
  dert: [
    'Başkâtip onun mühürlerini “okunaksız” diye geri çeviriyordu. Nermin için bundan ağır bir hakaret yoktu.',
    'Tapu davası on dört yıldır sürüyordu. Başkâtip dosyayı her defasında yanlış salona gönderiyordu.',
    'Kararlarını başkâtip temize çekerdi. Handan son kararında kendi yazmadığı üç cümle bulmuştu.'],
  silahlar: [
    { ad: 'Kanun kitabı', simge: 'kanun', tur: 'Ağır', not: 'İki bin sayfa, deri ciltli. Ağırlığı mahkemede de dışarıda da hissedilir.' },
    { ad: 'Adalet terazisi', simge: 'terazi', tur: 'Orta', not: 'Pirinçten yapılmış, bir kefesi hep biraz ağır basar. Kimse bunu düzeltmeye yanaşmaz.' },
    { ad: 'Kızgın mühür', simge: 'muhur', tur: 'Hafif', not: 'Mum üstünde ısıtılmış. Bastığı yerde resmî ve kalıcı bir iz bırakır.' }],
  yerler: [
    { ad: 'Duruşma salonu', simge: 'tokmak', tur: 'İç mekân', not: 'Sıralar serttir, sessizlik daha da serttir. Herkes doğruyu söyleyeceğine yemin eder ve sonra düşünmeye başlar. Duvar saati yıllardır öğle arasını gösterir.' },
    { ad: 'Emanet odası', simge: 'emanet', tur: 'İç mekân', not: 'Eski davaların eşyaları etiketli torbalarda bekler. Bir köşede sahibini arayan yedi bavul vardır. Görevli her şeyin yerini bilir, neden orada olduğunu bilmez.' },
    { ad: 'Adliye merdivenleri', simge: 'guvercin', tur: 'Dış mekân', not: 'Kazananlar buradan koşarak, kaybedenler sayarak iner. Avukatlar en güzel cümlelerini burada kurar. Basamakları güvercinler ve tüyleri kaplamıştır.' }],
  ipuclari: [
    { t: 'Başkâtibin bilmecesinde üç cümle vardı ve bu cümlelerden yalnızca biri doğruydu:', liste: ['1. Kasap Cemal merdivenlerdeydi.', '2. Noter Nermin merdivenlerdeydi.', '3. Noter Nermin merdivenlerde değildi.'] },
    'Adalet terazisi açık havadaydı.',
    'Noter Nermin teraziye elini sürmedi.',
    'Kanun kitabını taşıyan kişi, kızgın mührü taşıyandan daha uzundu.',
    'Kanun kitabı duruşma salonuna hiç getirilmedi.'],
  kanit: 'Başkâtibin cübbesine üç güvercin tüyü yapışmıştı.',
  tuyo: 'Bilmecenin ikinci ve üçüncü cümlesi birbirinin tersi. Bu yüzden ikisinden biri mutlaka doğru. Öyleyse birinci cümle için ne söyleyebilirsin?',
  cozum: [[0, 2, 0], [1, 0, 1], [2, 1, 2]], katil: 2,
  son: [
    'Hâkim Handan kendi hakkındaki hükmü ayakta verdi. “Dosyayı saklamam istendi, sakladım,” dedi. “Başkâtip bunu fark edince ben de terazinin öbür kefesine geçtim.” Karar oy birliğiyle alındı, çünkü salonda başka hâkim yoktu.',
    'Kayıp dosya Handan’ın cübbesinin altındaydı. İçinden fotoğrafın on sekizinci parçası ve tek satırlık bir rapor çıktı: “Olay kazadır, araştırmaya gerek yoktur.” Raporun altındaki imzanın yalnızca ilk harfi okunuyordu. O harf “S” idi.'] },

{ id: 'balon', ad: 'Balon Turunda Eksilen Ağırlık',
  giris: [
    'Gün doğarken vadinin üstünde kırk balon vardı. Kırkıncı balon ötekilerden daha hızlı yükseldi, çünkü pilotu artık içinde değildi. Turistler manzaranın büyüsüne kapılmıştı, bu yüzden hiçbiri pilotun nereye gittiğini sormadı.',
    'Şüphe yüksekten korktuğunu o sabah öğrendi. Soruşturmayı yerden yürütmeye karar verdi. Peri bacalarının arasında üç şüpheli vardı ve üçü de solaktı. Rüzgâr sert esiyor, ipuçlarını da şüphelilerin ifadelerini de savuruyordu.'],
  kisiler: ['sakir', 'perihan', 'kadir'],
  dert: [
    'Balondan kaybolma numarası için para ödemişti. Pilot onu değil, bavulunu kaybetti.',
    'Turistlere yükseklik ilacı satıyordu. Pilot, “Aşağıya bakmayın, bedava geçer,” diyerek işini bitirdi.',
    'Balonların gece bekçiliğini yapıyordu. Bir balon o uyurken uçup gitti, pilot da faturayı ona kesti.'],
  silahlar: [
    { ad: 'Kum torbası', simge: 'kum', tur: 'Ağır', not: 'Balonu yerde tutar, atılınca balon yükselir. Kimin üstüne atıldığı ayrı bir konudur.' },
    { ad: 'Pirinç dürbün', simge: 'durbun', tur: 'Orta', not: 'İki yuvarlak camı yan yana durur. Vadinin öbür ucundaki kuşu gösterir, yanındaki tehlikeyi göstermez.' },
    { ad: 'Demir rüzgârgülü', simge: 'ruzgar', tur: 'Hafif', not: 'Ucu ok gibi sivridir. Rüzgârın yönünü bilir ama kimseyi uyarmaz.' }],
  yerler: [
    { ad: 'Balon sepeti', simge: 'balon', tur: 'Dış mekân', not: 'Hasırdan örülmüştür, her adımda gıcırdar. Sekiz kişi alır, dokuzuncu için dua edilir. Yukarıda telefon çekmez, bu da bazılarına iyi gelir.' },
    { ad: 'Peri bacası', simge: 'peribacasi', tur: 'İç mekân', not: 'Kayanın içine oyulmuş serin bir oda. Eskiden keşişler, şimdi turistler sessizce oturur. Duvara sürtünenin üstünde ince, sarı bir taş tozu kalır.' },
    { ad: 'Kahvaltı çadırı', simge: 'kahvalti', tur: 'İç mekân', not: 'On iki çeşit reçel ve tek çeşit peynir vardır. Uçuştan inenler burada hayatta olmayı kutlar. Arılar açılış saatini herkesten iyi bilir.' }],
  ipuclari: [
    'Sepetin kapısı alçaktı, şüphelilerin en uzunu içeriye sığmadı.',
    'Sihirbaz Şakir balona binmedi. Yükseklik onu gerçekten kaybediyor.',
    'Kahvaltı çadırındaki kişi, peri bacasındaki kişiden daha gençti.',
    'Dürbünü taşıyan kişi, kum torbasını taşıyandan daha yaşlıydı.',
    'Demir rüzgârgülü açık havadaydı.'],
  kanit: 'Pilotun alnında yan yana iki yuvarlak iz vardı.',
  tuyo: 'Balona iki kişi binmediyse binen bellidir. Kalan iki kişiyi yaşlarına göre yerleştir.',
  cozum: [[0, 0, 2], [1, 2, 0], [2, 1, 1]], katil: 2,
  son: [
    'Bekçi Kadir ilk kez bütün bir geceyi uyanık geçirdi, o da nezarethanede. İfadesinde tek bir cümle dikkat çekiciydi: “Liman deposunun bekçisi de bendim. O gece uyuduğumu söylemem için bana para verdiler. Oysa uyumuyordum.”',
    'Kadir, otuz yıldır şapkasının içinde sakladığı on dokuzuncu parçayı masaya koydu. Parçada on bir kişilik bir masa vardı. Masanın başındaki sandalyede oturan adamın yalnızca elleri görünüyordu. Ellerin birinde bir çakmak vardı.'] },

{ id: 'fener', ad: 'Fener Adasında Karanlık',
  giris: [
    'Fener otuz yıldır ilk kez söndü. Karşı kıyıdaki balıkçılar karanlığa baktı ve hayra yormadı. Fener bekçisi, yangın gecesi alevleri denizden gören tek kişiydi. Şüphe’ye mektup yazıp her şeyi anlatacağını bildirmişti.',
    'Şüphe adaya son kayıkla çıktı. Bekçi onu iskelede karşılamadı. Fırtına başlamıştı, telsiz bozulmuştu ve adada bekçiden başka üç kişi daha vardı. Bekçi son mesajını fenerin ışığıyla, kısa ve uzun parıltılarla göndermişti.'],
  kisiler: ['defne', 'rifki', 'ilyas'],
  dert: [
    'Bekçiyle yıllardır mektupla satranç oynuyordu. Bekçi son mektubunda, vezirini yanlış kareye koyduğunu iddia etmişti.',
    'Vapurunu bu fenere bakarak yönetirdi. Bekçi bir gece ışığı kahvesini aramak için içeriye çevirmişti.',
    'Adanın tek ağacını o dikmişti. Bekçi, ışığın önünü kapattığı için ağacı kesti.'],
  silahlar: [
    { ad: 'Gaz lambası', simge: 'lamba', tur: 'Orta', not: 'Fitili kısık, camı isli. Yakınındaki her şeyi tutuşturmaya hevesli.' },
    { ad: 'Sis düdüğü', simge: 'duduk', tur: 'Ağır', not: 'Dökme demirden, bir insan kadar ağır. Sisi dağıtmaz ama uyuyanları kaldırır.' },
    { ad: 'Deniz kabuğu', simge: 'kabuk', tur: 'Hafif', not: 'Kulağına dayayınca denizi duyarsın. Kenarı ise jilet gibi keskindir.' }],
  yerler: [
    { ad: 'Fener kulesi', simge: 'fenerkule', tur: 'İç mekân', not: 'Tam yüz on basamaktır, sayanlar yüz dokuzda vazgeçer. Tepedeki büyük lamba gözü alır. Duvarlarda eski bekçilerin çizdiği takvimler vardır.' },
    { ad: 'Kayalıklar', simge: 'kaya', tur: 'Dış mekân', not: 'Dalgalar burada patlar ve herkesi eşit ıslatır. Gemiler buradan uzak durur, insanlar durmaz. Fırtınada kendi sesini bile duyamazsın.' },
    { ad: 'Kayıkhane', simge: 'kayik', tur: 'İç mekân', not: 'Üç kayık ters çevrilmiş, dördüncüsü yola hazırdır. Ağlar, kürekler ve yarım kalmış bir tamir göze çarpar. Tahtalara yeni sürülen katran henüz kurumamıştır.' }],
  ipuclari: [
    { t: 'Bekçinin ışıkla gönderdiği son mesajı karşı kıyıdaki balıkçılar not etmişti:', mors: 'KABUK DISARIDA' },
    'Fener kulesindeki kişi otuz yaşına henüz basmamıştı.',
    'Gaz lambası, yangın çıkmasın diye kayıkhaneye sokulmadı.',
    'Kaptan Rıfkı ağır silahı kaldıramadı. Beli iki gündür tutuktu.'],
  kanit: 'Fener bekçisinin avuçları taze katrana bulanmıştı.',
  tuyo: 'Mesajdaki nokta ve çizgileri tabloyla harf harf çöz. Bir silahın nerede olduğunu söylüyor.',
  cozum: [[0, 0, 0], [1, 2, 1], [2, 1, 2]], katil: 2,
  son: [
    'Bahçıvan İlyas toprağa bakarak konuştu. “Ağaç bahaneydi,” dedi. “Bekçi konuşursa benim adım da ortaya çıkacaktı. O gece deponun bahçesinde ben vardım ve gördüğümü kimseye anlatmadım.”',
    'Fırtına dindi, fener yeniden yandı. Işığın altında yirminci parça parlıyordu. Şüphe bütün parçaları yan yana dizdi. On kişinin yüzü artık belliydi. Masanın başındaki adamın yüzü ise tam ortadan koparılmıştı. Son parça tek bir yerde olabilirdi: Eski Liman Karakolu.'] },

{ id: 'karakol', ad: 'Eski Karakolda Son Parça',
  giris: [
    'Liman Karakolu yıllar önce kapanmıştı ama bodrumundaki arşiv hâlâ duruyordu. Arşiv memuru, Şüphe’yi telefonla aradı. “Aradığınız yüzü buldum,” dedi. “Siz de tanıyorsunuz.” Şüphe karakola vardığında hat hâlâ açıktı ama memur artık konuşmuyordu.',
    'İçeride üç kişi vardı ve üçü de fotoğrafı biliyordu. Biri fincanda dumanı görmüş, biri saati durdurmuş, biri de Şüphe’ye bu mesleği öğretmişti. Delil kapının eşiğinde durdu ve tüylerini kabarttı. Şüphe büyütecini, şifre halkasını ve bütün cesaretini yanına aldı.'],
  kisiler: ['sabiha', 'saffet', 'leman'],
  dert: [
    'Yangın gecesi balodakilerin falına bakmıştı. On bir fincanın birinde duman gördüğünü otuz yıldır kimseye söylememişti.',
    'Bu karakolun eski komiseriydi. Eski odasından birkaç özel eşyasını almaya geldiğini söylüyor.',
    'Üçüncü kocasının neden öldüğünü öğrenmek istiyordu. Arşiv memuru ona dosyayı göstereceğine söz vermişti.'],
  silahlar: [
    { ad: 'Eski daktilo', simge: 'daktilo', tur: 'Ağır', not: 'Şeridi kurumuş, “S” tuşu aşınmış. Yıllarca yalan ifadeler yazmış.' },
    { ad: 'Paslı kelepçe', simge: 'kelepce', tur: 'Orta', not: 'Anahtarı otuz yıldır kayıp. Taktığını bir daha bırakmaz.' },
    { ad: 'Zehirli esans', simge: 'esans', tur: 'Hafif', not: 'Küçük, mor bir şişe. Kapağı açılınca odayı ağır bir menekşe kokusu sarar.' }],
  yerler: [
    { ad: 'Sorgu odası', simge: 'sorgu', tur: 'İç mekân', not: 'Bir masa, iki sandalye ve tavandan sarkan çıplak bir ampul. Aynanın arkasında birinin durduğunu herkes bilir. Masada kimin içtiği belli olmayan soğuk bir kahve vardır.' },
    { ad: 'Dosya mahzeni', simge: 'dosya', tur: 'İç mekân', not: 'Şehrin unutulmuş bütün suçları burada uyur. Raflar rutubetten eğilmiştir. En alt çekmecenin kilidi yakın zamanda zorlanmıştır.' },
    { ad: 'Karakol avlusu', simge: 'ekipotosu', tur: 'Dış mekân', not: 'Lastikleri inmiş eski bir ekip arabası otların arasında durur. Bayrak direğinin ipi rüzgârda tıkırdar. Duvarın dibinde yakılmış kâğıtların külleri vardır.' }],
  ipuclari: [
    { t: 'Fotoğrafın kenarına, gözle görülemeyecek kadar küçük bir not yazılmıştı:', kucuk: 'Mahzene inen kişi, sorgu odasında bekleyen kişiden daha uzundu.' },
    { t: 'Arşiv memurunun avucunda şifreli bir kâğıt vardı:', sifre: 'HZYRSZ RXVIR TRINVWR' },
    'Zehirli esans kapalı bir mekândaydı.',
    'Leman Hanım esansa dokunmadı. O kokudan nefret eder.',
    'Ya daktilo avludaydı ya da kelepçe mahzendeydi. İkisi birden doğru değildi.'],
  kanit: 'Arşiv memurunun not defteri, son sayfasına kadar menekşe kokuyordu.',
  tuyo: 'Önce şifreyi çöz. Bir kişinin yeri kesinleşince boylar öbür ikisini ayırır.',
  cozum: [[0, 0, 2], [1, 2, 1], [2, 1, 0]], katil: 1,
  son: [
    'Şüphe son parçayı Saffet’in avucundan aldı ve fotoğrafı tamamladı. Masanın başındaki yüz, ona ilk büyütecini veren adamın yüzüydü. Liman deposunda kaçak mal saklıyordu. İz kalmasın diye depoyu yakmış, on kişiyi parayla susturmuştu. Susmayanlar için de menekşe kokulu mektuplar yazmıştı.',
    'Şüphe, “Çantayı kapıma neden bıraktın?” diye sordu. Saffet uzun süre sustu. Sonunda, “Yaşlandım,” dedi. “Beni birinin yakalaması gerekiyordu. En iyisinin yakalamasını istedim.” Kelepçenin kayıp anahtarı da onun cebinden çıktı.',
    'Şüphe üyelik kartını, büyütecini ve şifre halkasını çantaya geri koydu. Sonra kendine taze bir kahve yaptı. Delil fotoğrafın üstüne kıvrılıp uyudu. Dışarıda telefon yeniden çalıyordu.'] },
];
if (typeof module !== 'undefined') module.exports = { KISILER, VAKALAR };
