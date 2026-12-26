// Kanıt Defteri: kişiler ve vakalar. Metinlerin tamamı bu oyun için yazıldı.
// Yeni vaka ekleyince denetim.mjs'e mantık karşılığını da ekle; çözümün tek olduğunu o doğrular.
// cozum: [şüpheli, silah, yer] sıraları; katil: şüpheli sırası.
const KISILER = {
  sabiha:   { ad: 'Falcı Sabiha', simge: '🔮', yas: 61, boy: 1.58, el: 'Solak', goz: 'Yeşil', sac: 'Kızıl', not: 'Geleceği görür. Kira gününün geldiğini ise hiç göremez.' },
  rifki:    { ad: 'Kaptan Rıfkı', simge: '🚢', yas: 58, boy: 1.80, el: 'Sağlak', goz: 'Mavi', sac: 'Beyaz', not: 'Otuz yıldır vapur kullanır. İskeleye yalnızca dört kez çarptı.' },
  cemal:    { ad: 'Kasap Cemal', simge: '🥩', yas: 50, boy: 1.85, el: 'Sağlak', goz: 'Kahverengi', sac: 'Siyah', not: 'Kıymayı iki kez çeker, lafı bir kez söyler.' },
  muzeyyen: { ad: 'Assolist Müzeyyen', simge: '🎤', yas: 45, boy: 1.70, el: 'Sağlak', goz: 'Ela', sac: 'Siyah', not: 'Alkışı sever. Alkışlamayanı da asla unutmaz.' },
  turgut:   { ad: 'Profesör Turgut', simge: '🎓', yas: 66, boy: 1.68, el: 'Solak', goz: 'Kahverengi', sac: 'Kel', not: 'Her konuda bir kitabı var. Okuyanı henüz çıkmadı.' },
  nermin:   { ad: 'Noter Nermin', simge: '🖋️', yas: 39, boy: 1.64, el: 'Sağlak', goz: 'Yeşil', sac: 'Sarı', not: 'Günaydını bile mühürsüz kabul etmez.' },
  sakir:    { ad: 'Sihirbaz Şakir', simge: '🎩', yas: 34, boy: 1.76, el: 'Solak', goz: 'Ela', sac: 'Siyah', not: 'Tavşanı kaybetmeyi başarıyor. Geri getirme kısmına hâlâ çalışıyor.' },
  perihan:  { ad: 'Eczacı Perihan', simge: '💊', yas: 42, boy: 1.73, el: 'Solak', goz: 'Mavi', sac: 'Kahverengi', not: 'Reçetesiz gülümsemez.' },
  orhan:    { ad: 'Şoför Orhan', simge: '🚕', yas: 47, boy: 1.78, el: 'Sağlak', goz: 'Ela', sac: 'Kır', not: 'Bütün kestirmeleri bilir, nedense hep uzun yoldan gider.' },
  leman:    { ad: 'Leman Hanım', simge: '👒', yas: 72, boy: 1.60, el: 'Sağlak', goz: 'Mavi', sac: 'Beyaz', not: 'Üç kez dul kaldı. Üçünde de siyah ona çok yakıştı.' },
  fikret:   { ad: 'Şair Fikret', simge: '📜', yas: 29, boy: 1.82, el: 'Solak', goz: 'Yeşil', sac: 'Kahverengi', not: 'Ayrılık üstüne dokuz kitap yazdı. Henüz kimse onunla birlikte olmadı.' },
  suzan:    { ad: 'Muhabir Suzan', simge: '📷', yas: 31, boy: 1.66, el: 'Sağlak', goz: 'Kahverengi', sac: 'Kızıl', not: 'Haberi herkesten önce duyar. Bazen olaydan bile önce.' },
};

const VAKALAR = [
{ id: 'kiraathane', ad: 'Kıraathanede Son El', ders: true,
  giris: 'Dedektif Nazlı Şüphe ilk vakasına kedisi Delil ile gitti. Kıraathanenin sahibi, okeye dönerken öldürülmüştü. Üstelik eli çok iyiydi.',
  kisiler: ['sabiha', 'rifki', 'cemal'],
  silahlar: [
    { ad: 'Bakır cezve', simge: '☕', tur: 'Orta', not: 'Dibinde hâlâ telve var. Kimsenin falında cinayet çıkmamış.' },
    { ad: 'Okey ıstakası', simge: '🎲', tur: 'Ağır', not: 'Ceviz ağacından. Masaya vurunca ses, kafaya vurunca iz bırakır.' },
    { ad: 'İpek mendil', simge: '🧣', tur: 'Hafif', not: 'Köşesine baş harfler işlenmiş ama sökülmüş.' }],
  yerler: [
    { ad: 'Soba başı', simge: '🔥', tur: 'İç mekân', not: 'Kışın en kıymetli yer. Etrafı kül içinde.' },
    { ad: 'Arka bahçe', simge: '🌳', tur: 'Dış mekân', not: 'Dün yağmur yağdı, her yer çamur.' },
    { ad: 'Kapı önü', simge: '🚪', tur: 'Dış mekân', not: 'İki tabure, bir saksı ve bitmeyen dedikodu.' }],
  ipuclari: [
    'Arka bahçedeki kişi sol elini kullanıyordu.',
    'İpek mendili taşıyan kişinin gözleri maviydi.',
    'Falcı Sabiha’nın parmaklarında kahve telvesi vardı.',
    'Okey ıstakası soba başına hiç yaklaşmadı.'],
  kanit: 'Kurbanın ayakkabıları çamur içindeydi.',
  tuyo: 'Yerlerin açıklamalarını oku: Çamur yalnızca tek bir yerde var.',
  cozum: [[0, 0, 1], [1, 2, 0], [2, 1, 2]], katil: 0,
  son: 'Sabiha, “Bunu fincanda görmüştüm,” diye iç geçirdi. Şüphe, kurbanın cebinde pirinç bir dişli buldu. Sabiha’nın çantasında da menekşe kokan, imzasız bir mektup vardı: “O dişliyi bana getir.”' },

{ id: 'vapur', ad: 'Vapurda Bir Kişi Eksik',
  giris: 'Son vapur iskeleye yanaştığında yolcu sayısı tamdı ama çaycı sayısı bir eksikti. Şüphe’nin çayı da böylece hiç gelmedi.',
  kisiler: ['rifki', 'muzeyyen', 'turgut'],
  silahlar: [
    { ad: 'Çay tepsisi', simge: '🍵', tur: 'Orta', not: 'Üstünde hâlâ birkaç kesme şeker duruyor.' },
    { ad: 'Paslı çapa', simge: '⚓', tur: 'Ağır', not: 'Gemiyi yerinde tutar. İnsanı da.' },
    { ad: 'Düdük ipi', simge: '🧵', tur: 'Hafif', not: 'Çekince vapur öter, dolayınca kimse ötemez.' }],
  yerler: [
    { ad: 'Güverte', simge: '🌊', tur: 'Dış mekân', not: 'Rüzgâr, martı ve yarım simitler.' },
    { ad: 'Makine dairesi', simge: '⚙️', tur: 'İç mekân', not: 'Sıcak, gürültülü ve baştan aşağı makine yağı.' },
    { ad: 'Kaptan köşkü', simge: '🧭', tur: 'İç mekân', not: 'Kapısında “Girilmez” yazar, herkes girer.' }],
  ipuclari: [
    'Kaptan Rıfkı’nın üstü başı makine yağı olmuştu.',
    'Kaptan köşkündeki kişinin taranacak tek tel saçı yoktu.',
    'Ağır silah açık havada görüldü.',
    'Profesör Turgut tepsiye elini sürmedi: “Çay bana getirilir, ben çaya gitmem.”'],
  kanit: 'Çaycının saçlarının arasından iki kesme şeker çıktı.',
  tuyo: 'Silahların açıklamasında şekerden söz eden bir tane var. Önce kimin nerede olduğunu çöz, silahlar arkasından gelir.',
  cozum: [[0, 0, 1], [1, 1, 0], [2, 2, 2]], katil: 0,
  son: 'Kaptan Rıfkı suçunu kabul etti ama iskeleye çarpma suçlamalarını reddetti. Çaycının önlüğünden bir pirinç dişli daha çıktı. Kaptanın cebindeki mektup yine menekşe kokuyordu.' },

{ id: 'gazino', ad: 'Gazinoda Son Şarkı',
  giris: 'Saksafoncu en yüksek notaya çıktı ve bir daha inmedi. Seyirci bunu gösterinin parçası sanıp on dakika alkışladı.',
  kisiler: ['muzeyyen', 'orhan', 'sakir'],
  silahlar: [
    { ad: 'Mikrofon kablosu', simge: '🔌', tur: 'Hafif', not: 'Dört metre. Fazlasıyla yeterli.' },
    { ad: 'Saksafon', simge: '🎷', tur: 'Orta', not: 'Kurbanın kendi çalgısı. Akordu artık bozuk.' },
    { ad: 'Sahne ışığı', simge: '💡', tur: 'Ağır', not: 'Yıldızları aydınlatır, bazen de üstlerine düşer.' }],
  yerler: [
    { ad: 'Sahne', simge: '🎭', tur: 'İç mekân', not: 'Tahtaları gıcırdar, perdesi takılır.' },
    { ad: 'Kulis', simge: '💄', tur: 'İç mekân', not: 'Havada asılı duran bir pudra bulutu.' },
    { ad: 'Otopark', simge: '🅿️', tur: 'Dış mekân', not: 'Şoför Orhan taksisini buraya, iki kişilik yere park etmiş.' }],
  ipuclari: [
    'Sahnedeki kişi otuz beş yaşına daha girmemişti.',
    'Siyah saçlı şüphelilerin hiçbiri ağır silahı taşımıyordu.',
    'Şoför Orhan bütün gece taksisinin yanına uğramadı.',
    'Mikrofon kablosu açık havada bulundu.'],
  kanit: 'Saksafoncunun yakası pudra içindeydi.',
  tuyo: 'Şüphelilerden yalnızca birinin saçı siyah değil. Oradan başla.',
  cozum: [[0, 0, 2], [1, 2, 1], [2, 1, 0]], katil: 1,
  son: 'Şoför Orhan karakola da uzun yoldan gitti; taksimetre açıktı. Saksafonun içinden üçüncü dişli çıktı. Şüphe dişlileri yan yana koydu: Birbirlerine geçiyorlardı.' },

{ id: 'eczane', ad: 'Eczanede Yanlış Doz',
  giris: 'Eczane kalfası sabah raflara kaldırılmış hâlde bulundu. Alfabetik sıraya göre doğru yerdeydi.',
  kisiler: ['perihan', 'nermin', 'fikret'],
  silahlar: [
    { ad: 'Pirinç havan', simge: '🥣', tur: 'Ağır', not: 'Üç kuşaktır baş ağrısını giderir. Bu kez sebep oldu.' },
    { ad: 'Şırınga', simge: '💉', tur: 'Hafif', not: '“Hiç acımayacak,” diyen herkes yalan söyler.' },
    { ad: 'Zehirli şurup', simge: '🧪', tur: 'Hafif', not: 'Çilek aromalı. En azından bu düşünülmüş.' }],
  yerler: [
    { ad: 'İlaç deposu', simge: '📦', tur: 'İç mekân', not: 'Tavana kadar koli. Her yer naftalin kokuyor.' },
    { ad: 'Tezgâh arkası', simge: '🧾', tur: 'İç mekân', not: 'Okunmayan reçetelerin son durağı.' },
    { ad: 'Eczanenin önü', simge: '🚦', tur: 'Dış mekân', not: 'Nöbetçi tabelası yanıp sönüyor, çoğunlukla sönüyor.' }],
  ipuclari: [
    'Yeşil gözlü şüphelilerin ikisi de binanın içindeydi.',
    'Şırıngayı taşıyan, şüphelilerin ne en uzunu ne de en kısasıydı.',
    'Şair Fikret pirinç havana dokunmadı. Ona göre hayat zaten yeterince ağırdı.',
    'Zehirli şurup depoda değildi.'],
  kanit: 'Kalfanın gömleği buram buram naftalin kokuyordu.',
  tuyo: 'Boyları sırala: Ortada kalan kişi şırıngayı taşıyor.',
  cozum: [[0, 1, 2], [1, 0, 0], [2, 2, 1]], katil: 1,
  son: 'Noter Nermin itirafını üç nüsha hazırlayıp hepsini mühürledi. Havanın dibinden dördüncü dişli çıktı. Ekler bölümünde menekşe kokulu bir mektup vardı: “Dişliyi getirirsen mührün altın olur.”' },

{ id: 'carsi', ad: 'Kapalıçarşı’da Kesişen Yollar',
  giris: 'Halıcı, müşteriye “Bu halı ölümsüzdür,” dedikten beş dakika sonra öldürüldü. Halı gerçekten de sapasağlamdı.',
  kisiler: ['cemal', 'sabiha', 'suzan'],
  silahlar: [
    { ad: 'Bakır ibrik', simge: '🏺', tur: 'Ağır', not: 'Turiste antika, komşuya geçen haftanın malı.' },
    { ad: 'Gümüş hançer', simge: '🗡️', tur: 'Orta', not: 'Süs eşyası diye satılıyor. Pek süs gibi durmuyor.' },
    { ad: 'Halı püskülü', simge: '🧶', tur: 'Hafif', not: 'El dokuması, düğümü sağlam.' }],
  yerler: [
    { ad: 'Kuyumcu', simge: '💍', tur: 'İç mekân', not: 'Vitrini parlak, sahibi dalgın.' },
    { ad: 'Çarşının damı', simge: '🐈', tur: 'Dış mekân', not: 'Kedilerin toplantı salonu. Delil burada herkesi tanıyor.' },
    { ad: 'Sahaf', simge: '📚', tur: 'İç mekân', not: 'Sararmış sayfalar kitaplardan çoktan ayrılmış, yerlerde.' }],
  ipuclari: [
    'Damda kızıl saçlı biri vardı. Ama Falcı Sabiha değildi, o merdiven çıkmaz.',
    { t: 'Şüphe’nin cebine şifreli bir not bırakılmıştı:', sifre: 'HZYRSZ RYIRP GZHRWR' },
    'Sahaftaki kişi sağ elini kullanıyordu.',
    'Gümüş hançer damda bulunmadı.'],
  kanit: 'Halıcının üstüne sararmış sayfalar saçılmıştı.',
  tuyo: 'Şifre halkasında üstteki harf ile alttaki harf yer değiştirir: H yerine S, Z yerine A oku.',
  cozum: [[0, 1, 2], [1, 0, 0], [2, 2, 1]], katil: 0,
  son: 'Kasap Cemal lafı bir kez söyledi: “Ben yaptım.” Halının altından dişli, Cemal’in önlüğünden mektup çıktı. Şifreli notu kimin bıraktığı ise anlaşılamadı.' },

{ id: 'kosk', ad: 'Köşkte Akşam Yemeği',
  giris: 'Leman Hanım, Şüphe’yi yemeğe davet etti. Çorba geldi, ana yemek geldi, tatlı gelmedi. Aşçı mutfaktan bir daha çıkmadı.',
  kisiler: ['leman', 'turgut', 'perihan'],
  silahlar: [
    { ad: 'Gümüş şamdan', simge: '🕯️', tur: 'Ağır', not: 'Baştan aşağı gümüş. Aile yadigârı, hangi ailenin olduğu belirsiz.' },
    { ad: 'Bayat ekmek', simge: '🥖', tur: 'Orta', not: 'Geçen aydan kalma. Ekmekten çok sopa.' },
    { ad: 'Zehirli lokum', simge: '🍬', tur: 'Hafif', not: 'Bol pudra şekerli. Tadı gerçekten ölümcül.' }],
  yerler: [
    { ad: 'Kiler', simge: '🧀', tur: 'İç mekân', not: 'Peynirler dinleniyor, fareler çalışıyor.' },
    { ad: 'Kütüphane', simge: '📖', tur: 'İç mekân', not: 'Kitapların yarısı aslında gizli bölme.' },
    { ad: 'Gül bahçesi', simge: '🌹', tur: 'Dış mekân', not: 'Üç gül fidanı. Her biri bir kocanın hatırasına.' }],
  ipuclari: [
    'Mavi gözlü şüphelilerin hiçbiri kilere inmedi.',
    'Zehirli lokum dışarıda, açık havada ikram ediliyordu.',
    'Gümüş şamdanı taşıyan kişi altmış yaşını geçmişti.',
    'Kilerde gümüşten yapılmış hiçbir şey yoktu.'],
  kanit: 'Aşçının parmakları pudra şekeriyle kaplıydı.',
  tuyo: 'Gözleri mavi olmayan tek kişi kilerde. Orada gümüş olmadığına göre şamdan kimde?',
  cozum: [[0, 0, 1], [1, 1, 0], [2, 2, 2]], katil: 2,
  son: 'Eczacı Perihan, “Günde bir taneden fazla almaması gerekirdi,” dedi. Aşçının tarif defterinden bir dişli düştü. Leman Hanım dişliye biraz fazla uzun baktı.' },

{ id: 'tren', ad: 'Gece Treninde Rötar',
  giris: 'Tren yirmi dakika gecikti, kondüktör ise sonsuza dek. Yolcular daha çok yirmi dakikaya kızdı.',
  kisiler: ['fikret', 'muzeyyen', 'orhan'],
  silahlar: [
    { ad: 'Kömür küreği', simge: '⛏️', tur: 'Ağır', not: 'Sapı aşınmış, ucu hâlâ iş görüyor.' },
    { ad: 'Şiir kitabı', simge: '📕', tur: 'Orta', not: 'Sekiz yüz sayfa, tamamı ayrılık.' },
    { ad: 'Zehirli ayran', simge: '🥛', tur: 'Hafif', not: 'Köpüğü bol, sonu kötü.' }],
  yerler: [
    { ad: 'Lokomotif', simge: '🚂', tur: 'İç mekân', not: 'Giren herkes yüzü gözü kurum içinde çıkar.' },
    { ad: 'Yemekli vagon', simge: '🍽️', tur: 'İç mekân', not: 'Menüde tek yemek var, o da bitmiş.' },
    { ad: 'Vagonun damı', simge: '🌙', tur: 'Dış mekân', not: 'Manzarası güzel, tünelleri alçak.' }],
  ipuclari: [
    'Vagonun damındaki kişi şüphelilerin en uzunuydu.',
    'Ela gözlü şüphelilerin hiçbiri küreğe el sürmedi.',
    'Şoför Orhan lokomotife yaklaşmadı. Raydan giden araçlara güvenmez.',
    'Zehirli ayran yemekli vagonda değildi.'],
  kanit: 'Kondüktörün yüzü gözü kurum içindeydi.',
  tuyo: 'Önce kişileri yerlere yerleştir. Boylara ve Orhan’ın korkusuna bakman yeterli.',
  cozum: [[0, 0, 2], [1, 2, 0], [2, 1, 1]], katil: 1,
  son: 'Assolist Müzeyyen kelepçeyi bilezik gibi taşıdı. Kondüktörün saatinin içinde bir dişli saklıydı. Şüphe artık emindi: Birisi bir makineyi, hem de çok büyük bir makineyi durdurmak istiyordu.' },

{ id: 'sirk', ad: 'Sirkte Kayıp Numara',
  giris: 'Palyaço gösterinin ortasında yere düştü. Çocuklar güldü, büyükler güldü, sonra kimse gülmedi.',
  kisiler: ['sakir', 'suzan', 'rifki'],
  silahlar: [
    { ad: 'Labut', simge: '🎳', tur: 'Orta', not: 'Altı taneydiler, biri kayıp.' },
    { ad: 'Top güllesi', simge: '💣', tur: 'Ağır', not: 'İnsan fırlatma numarasından kalma. İnsan da kalmadı.' },
    { ad: 'Trapez ipi', simge: '🧵', tur: 'Hafif', not: 'Bir ucu kesik.' }],
  yerler: [
    { ad: 'Aslan kafesi', simge: '🦁', tur: 'Dış mekân', not: 'Aslan vejetaryen olduğunu iddia ediyor.' },
    { ad: 'Büyük çadır', simge: '🎪', tur: 'İç mekân', not: 'Talaş, alkış ve patlamış mısır.' },
    { ad: 'Gişe', simge: '🎟️', tur: 'İç mekân', not: 'Yerler yırtık bilet dolu.' }],
  ipuclari: [
    'Solak olan şüpheli çadıra adımını atmadı.',
    'Kaptan Rıfkı aslanın yanına hiç gitmedi.',
    'Ya Kaptan Rıfkı çadırdaydı ya da Muhabir Suzan aslan kafesindeydi. İkisi birden doğru değildi.',
    'Trapez ipini taşıyan kişi aslanla göz göze gelmişti.',
    'Labut çadırdan hiç çıkmadı.'],
  kanit: 'Palyaçonun cebinden yırtık biletler taştı.',
  tuyo: 'Suzan’ı aslan kafesine koymayı dene. O zaman Rıfkı’ya hangi yer kalıyor?',
  cozum: [[0, 2, 0], [1, 1, 2], [2, 0, 1]], katil: 1,
  son: 'Muhabir Suzan ertesi günün manşetini çoktan yazmıştı: “KATİL BENİM.” Palyaçonun burnunun içinden bir dişli çıktı. Suzan’ın notlarında ise tek bir adres vardı: Saat Kulesi.' },

{ id: 'hamam', ad: 'Hamamda Buhar Perdesi',
  giris: 'Buhar dağıldığında tellak yerde yatıyordu. Herkes peştamalına sarılıp bir şey görmediğini söyledi. Bu kısmen doğruydu.',
  kisiler: ['nermin', 'cemal', 'turgut'],
  silahlar: [
    { ad: 'Takunya', simge: '👡', tur: 'Orta', not: 'Tıkır tıkır gelir, sessizce gitmez.' },
    { ad: 'Sabun kalıbı', simge: '🧼', tur: 'Hafif', not: 'Zeytinyağlı. Yere düşmesi yeterli.' },
    { ad: 'Mermer kurna', simge: '🚰', tur: 'Ağır', not: 'Yerinden sökülmüş. Nasıl söküldüğü ayrı bir vaka.' }],
  yerler: [
    { ad: 'Göbek taşı', simge: '♨️', tur: 'İç mekân', not: 'Sıcacık. Uyuyakalanlar burada uyanır.' },
    { ad: 'Soğukluk', simge: '🧊', tur: 'İç mekân', not: 'Adı üstünde: İnsan burada buz keser.' },
    { ad: 'Avlu', simge: '⛲', tur: 'Dış mekân', not: 'Ortada bir şadırvan, çevresinde kuruyan havlular.' }],
  ipuclari: [
    { t: 'Aynanın buğusuna parmakla şifreli bir yazı yazılmıştı:', sifre: 'MVINRM ZEOFWZ' },
    'Göbek taşındaki kişi sağ elini kullanıyordu.',
    'Sabun kalıbı göbek taşının üstünde kayıp duruyordu.',
    'Mermer kurna açık havaya çıkarılmadı.'],
  kanit: 'Tellağın bedeni buz gibiydi. Oysa öleli beş dakika bile olmamıştı.',
  tuyo: 'Önce buğudaki yazıyı çöz: Bir kişinin nerede olduğunu söylüyor.',
  cozum: [[0, 0, 2], [1, 1, 0], [2, 2, 1]], katil: 2,
  son: 'Profesör Turgut bunun da kitabını yazacağını söyledi. Tellağın kesesinde dokuzuncu dişli vardı. Turgut’un mektubunda ilk kez bir tarih yazılıydı: “Yılın son gecesinden önce.”' },

{ id: 'lunapark', ad: 'Lunaparkta Son Tur',
  giris: 'Biletçi, “Son tur!” diye bağırdı ve haklı çıktı. Üç şüpheli de solaktı. Şüphe bunun hiçbir işe yaramayacağını hemen anladı.',
  kisiler: ['fikret', 'sakir', 'sabiha'],
  silahlar: [
    { ad: 'Elma şekeri', simge: '🍭', tur: 'Hafif', not: 'Diş kırar. Daha fazlasını da kırabilir.' },
    { ad: 'Güç çekici', simge: '🔨', tur: 'Ağır', not: 'Zili çaldırana oyuncak ayı veriliyor.' },
    { ad: 'Balon pompası', simge: '🎈', tur: 'Orta', not: 'Şişirir, şişirir, durmasını bilmez.' }],
  yerler: [
    { ad: 'Dönme dolap', simge: '🎡', tur: 'Dış mekân', not: 'Tepede durunca bütün şehir görünür, durmasa daha iyi olur.' },
    { ad: 'Korku tüneli', simge: '👻', tur: 'İç mekân', not: 'Plastik iskeletlerin kemikleri dökülüyor.' },
    { ad: 'Atlıkarınca', simge: '🎠', tur: 'Dış mekân', not: 'On bir at, bir de sebebi bilinmeyen deve.' }],
  ipuclari: [
    'Yeşil gözlü şüphelilerin hiçbiri dönme dolaba binmedi.',
    'Atlıkarıncadaki kişi kırk yaşını geçmişti.',
    'Güç çekici kapalı mekâna sokulmadı.',
    'Balon pompası dönme dolapta değildi.',
    'Elma şekerini taşıyan kişi, balon pompasını taşıyandan uzundu.'],
  kanit: 'Biletçinin avucunda plastik bir kemik vardı.',
  tuyo: 'Yerleri ilk iki ipucu veriyor. Sonra elma şekerini tek tek herkese verip boyları karşılaştır.',
  cozum: [[0, 0, 1], [1, 1, 0], [2, 2, 2]], katil: 0,
  son: 'Şair Fikret itirafını kafiyeli yaptı, tutanağı tutan memur ağladı. Biletçinin kasasından onuncu dişli çıktı. Geriye tek bir dişli kalmıştı ve Şüphe onun nerede olduğunu biliyordu.' },

{ id: 'kule', ad: 'On İkiye Beş Kala',
  giris: 'Saat Kulesi yıllardır on ikiye beş kalayı gösteriyordu. Yılın son gecesi, kuleyi onarmaya gelen saatçi öldürüldü. Şüphe’nin cebinde on dişli vardı, on birincisi içerideydi.',
  kisiler: ['leman', 'rifki', 'suzan'],
  silahlar: [
    { ad: 'Saatin akrebi', simge: '🕐', tur: 'Ağır', not: 'İki metre dökme demir. Vakti geleni bulur.' },
    { ad: 'Pirinç anahtar', simge: '🗝️', tur: 'Hafif', not: 'Kulenin kapısını açar. Kopyası olmaması gerekirdi.' },
    { ad: 'Gümüş saplı baston', simge: '🦯', tur: 'Orta', not: 'Sapının içi oyuk. İçinde ne taşındığı bilinmiyor.' }],
  yerler: [
    { ad: 'Çan katı', simge: '🔔', tur: 'Dış mekân', not: 'Dört yanı açık, rüzgâr içinden geçiyor.' },
    { ad: 'Mekanizma odası', simge: '⚙️', tur: 'İç mekân', not: 'Tavana kadar dişli. Biri hariç hepsi yerinde.' },
    { ad: 'Merdiven altı', simge: '🕸️', tur: 'İç mekân', not: 'Örümcekler burayı kiralamış.' }],
  ipuclari: [
    'Beyaz saçlı şüphelilerin hiçbiri ağır silahı kaldıramazdı.',
    'Saatin akrebi kapalı bir mekânda değildi.',
    'Ya Leman Hanım bastonu taşıyordu ya da baston merdiven altındaydı. İkisi birden doğru değildi.',
    { t: 'Kulenin duvarına tebeşirle şifreli bir yazı yazılmıştı:', sifre: 'ZMZSGZI OVNZMWZ' }],
  kanit: 'Saatçinin kol düğmesi dişlilerin arasına sıkışmıştı.',
  tuyo: 'Duvardaki yazıyı çöz: Bir silahın kimde olduğunu söylüyor. Bastonun yeri de ondan sonra belli olur.',
  cozum: [[0, 1, 1], [1, 2, 2], [2, 0, 0]], katil: 0,
  son: 'Kule, Leman Hanım’ın üçüncü kocasının öldüğü dakikada, onun elleriyle durdurulmuştu. Saat yeniden çalışırsa içinde saklı kalan delil ortaya çıkacaktı. Dişlileri paylaşan on bir kişi bunu biliyordu, menekşe kokulu mektuplar da bu yüzden yazılmıştı. Şüphe son dişliyi yerine taktı. Kule yıllar sonra ilk kez on ikiyi vurdu, Delil esnedi ve şehir yeni yıla girdi.' },
];
if (typeof module !== 'undefined') module.exports = { KISILER, VAKALAR };
