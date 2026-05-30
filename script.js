const appData = {
  moods: ['All', 'Healing', 'Fun', 'Romantic', 'Adventure', 'Aesthetic', 'Education', 'Family', 'Culture', 'Nature'],
  islands: [
    {
      name: 'Pulau Bali',
      food: [{
      name: "Warung Angel",
      menu: "Ayam Betutu",
      address: "Nusa Penida, Bali",
      maps: "https://maps.google.com/?q=Warung+Angel+Bali"
    }],
      destinations: [
        { id: 'bali1', 
          title: 'Diamond Beach', 
          mood: ['All', 'Healing', 'Aesthetic', 'Nature', 'Adventure'], 
          rating: 4.7, 
          desc: 'Diamond Beach merupakan pantai eksotis yang terkenal dengan pasir putih lembut, air laut biru jernih, dan tebing tinggi yang menjulang indah di sekelilingnya. Keindahan alam yang masih asri menciptakan suasana tenang dan menyejukkan. Dari atas tebing, pengunjung dapat menikmati pemandangan samudra luas yang sangat memukau dan aesthetic. Tempat ini menjadi destinasi favorit untuk berfoto, menikmati sunrise, maupun sekadar merasakan pesona alam Nusa Penida yang menakjubkan.', 
          address: 'Pejukutan, Kecamatan Nusa Penida, Kabupaten Klungkung, Bali.', 
          hours: '06:00 - 18:00', 
          price: 'Rp35.000', 
          image: 'https://pin.it/6Yq0wCbuY', 
          gallery: ['https://pin.it/6Yq0wCbuY', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=80'],  
          category: 'Beach' },
        { id: 'bali2', 
          title: 'Nuanu', 
          mood: ['All', 'Culture', 'Aesthetic', 'Fun', 'Education'], 
          rating: 4.4, desc: 'Nuanu Creative City merupakan destinasi modern dan aesthetic yang memadukan seni, alam, serta teknologi dalam satu kawasan unik di Bali. Tempat ini memiliki bangunan estetik, area hijau yang asri, serta berbagai spot menarik yang cocok untuk berfoto. Suasana tenang dengan sentuhan futuristik menjadikan Nuanu tempat yang sempurna untuk bersantai, menikmati karya seni, dan merasakan pengalaman wisata yang berbeda.', 
          address: 'Beraban, Kecamatan Kediri, Kabupaten Tabanan, Bali.', 
          hours: '08:00 - 23:00', 
          price: 'Rp25.000', 
          image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=900&q=80', 
          gallery: ['https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=600&q=80'], 
          category: 'Nature' },
        { id: 'bali3', 
          title: 'Pura Luhur Uluwatu', 
          mood: ['All', 'Culture', 'Aesthetic', 'Healing', 'Education'], 
          rating: 4.6, 
          desc: 'Pura Luhur Uluwatu adalah salah satu pura paling ikonik di Bali yang berdiri megah di atas tebing tinggi menghadap Samudra Hindia. Tempat ini terkenal dengan pemandangan sunset yang dramatis, di mana langit jingga berpadu dengan deburan ombak di bawah tebing. Selain keindahan alamnya, suasana di sini terasa sakral dan tenang, mencerminkan kearifan budaya Bali yang masih terjaga. Saat sore hari, pengunjung juga bisa menikmati pertunjukan Tari Kecak yang menambah pengalaman menjadi lebih magis dan tak terlupakan.', 
          address: 'Pecatu, Kecamatan Kuta Selatan, Kabupaten Badung, Bali.', 
          hours: '07:00 - 19:00', 
          price: 'Rp60.000', 
          image: 'https://images.unsplash.com/photo-1534850336045-c6effa9d3f8a?auto=format&fit=crop&w=900&q=80', 
          gallery: ['https://images.unsplash.com/photo-1534850336045-c6effa9d3f8a?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1509228627157-1f96f21e7bcc?auto=format&fit=crop&w=600&q=80'], 
          category: 'Spiritual' },
        { id: 'bali4', 
          title: 'Kelingking Beach', 
          mood: ['All', 'Healing', 'Aesthetic', 'Romantic', 'Adventure'], 
          rating: 4.8, 
          desc: 'Kelingking Beach adalah salah satu destinasi paling ikonik di Bali dengan tebing unik yang menyerupai bentuk T-Rex. Dari atas, kamu bisa menikmati pemandangan laut biru jernih yang kontras dengan pasir putih di bawahnya, menciptakan panorama yang super aesthetic. Tempat ini terkenal sebagai spot foto favorit karena keindahannya yang dramatis dan eksotis. Bagi yang suka tantangan, tersedia jalur trekking curam menuju pantai, memberikan pengalaman petualangan sekaligus keindahan alam yang tak terlupakan.', 
          address: 'Ubud, Bali', 
          hours: '06:00 - 17:00', 
          price: 'Gratis', 
          image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', 
          gallery: ['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1496483353456-90997957cf99?auto=format&fit=crop&w=600&q=80'], 
          category: 'Walk' },
        { id: 'bali5', 
          title: 'Pantai Suluban', 
          mood: ['All', 'Healing', 'Aesthetic', 'Romantic', 'Adventure'], 
          rating: 4.7, 
          desc: 'Bar pantai dan sunset party cocok untuk suasana ceria.', 
          address: 'Seminyak, Bali', 
          hours: '16:00 - 01:00', 
          price: 'Rp50.000', 
          image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', 
          gallery: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=80'], 
          category: 'Beach Bar' },
        { id: 'bali6', 
          title: 'Tegalalang Rice Terrace', 
          mood: ['All', 'Healing', 'Aesthetic', 'Culture', 'Education'], 
          rating: 4.5, 
          desc: 'Tegalalang Rice Terrace adalah salah satu tempat wisata paling ikonik di Bali dengan pemandangan sawah yang indah dan khas. Tempat ini terkenal karena keindahan alamnya yang menakjubkan dan suasana yang tenang, membuatnya menjadi destinasi yang sempurna untuk menikmati keindahan alam dan budaya Bali.', 
          address: 'Tegalalang, Bali', 
          hours: '06:00 - 17:00', 
          price: 'Gratis', 
          image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', 
          gallery: ['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1496483353456-90997957cf99?auto=format&fit=crop&w=600&q=80'], 
          category: 'Walk'}
      ]
    },
    {
      name: 'Lombok',
      food: ['Ayam Taliwang', 'Sate Rembiga', 'Plecing Kangkung'],
      destinations: [
        { id: 'lombok1', title: 'Gili Trawangan', mood: 'Fun', rating: 4.8, desc: 'Pulau kecil dengan snorkeling epik dan nightlife ceria.', address: 'Gili Trawangan, Lombok', hours: '24 Jam', price: 'Rp40.000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=600&q=70'], category: 'Island' },
        { id: 'lombok2', title: 'Pantai Pink', mood: 'Aesthetic', rating: 4.7, desc: 'Pasir merah muda lembut dengan laut biru dan panorama alam cantik.', address: 'Sekaroh, Lombok', hours: '07:00 - 18:00', price: 'Rp30.000', image: 'https://images.unsplash.com/photo-1519923046331-8418f2f7c78a?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1519923046331-8418f2f7c78a?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Beach' },
        { id: 'lombok3', title: 'Bukit Selong', mood: 'Adventure', rating: 4.6, desc: 'Trekking bukit dan pemandangan panorama lanskap Sasak.', address: 'Selong Belanak, Lombok', hours: '06:00 - 17:00', price: 'Rp20.000', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=600&q=70'], category: 'Hiking' },
        { id: 'lombok4', title: 'Mandalika Circuit', mood: 'Adventure', rating: 4.7, desc: 'Track racing internasional dengan view pantai dan perbukitan.', address: 'Mandalika, Lombok', hours: '08:00 - 18:00', price: 'Rp70.000', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70'], category: 'Motorsport' },
        { id: 'lombok5', title: 'Air Terjun Tiu Kelep', mood: 'Healing', rating: 4.9, desc: 'Air terjun memukau di tengah rimba dan alam segar.', address: 'Senaru, Lombok', hours: '07:00 - 16:00', price: 'Rp15.000', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1489721780913-1d3f9db7d9ea?auto=format&fit=crop&w=600&q=70'], category: 'Waterfall' }
      ]
    },
    {
      name: 'Raja Ampat',
      food: ['Ikan Bakar Sambal Tasya', 'Papeda', 'Gohu Ikan'],
      destinations: [
        { id: 'raja1', title: 'Pulau Wayag', mood: 'Aesthetic', rating: 4.9, desc: 'Pulau dengan formasi karst ikonik dan air laut jernih.', address: 'Waigeo, Raja Ampat', hours: '06:00 - 18:00', price: 'Rp250.000', image: 'https://images.unsplash.com/photo-1514516875924-4b0c88e3e3f5?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1514516875924-4b0c88e3e3f5?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Island' },
        { id: 'raja2', title: 'Misool', mood: 'Healing', rating: 4.8, desc: 'Laguna alami dan pantai tersembunyi di kawasan konservasi.', address: 'Misool, Raja Ampat', hours: '08:00 - 17:00', price: 'Rp190.000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1525031701030-2a6e24321fd9?auto=format&fit=crop&w=600&q=70'], category: 'Lagoon' },
        { id: 'raja3', title: 'Pulau Arborek', mood: 'Culture', rating: 4.6, desc: 'Desa nelayan tradisional dengan budaya Papua yang hangat.', address: 'Arborek, Raja Ampat', hours: '08:00 - 17:00', price: 'Rp90.000', image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70'], category: 'Village' },
        { id: 'raja4', title: 'Blue Magic', mood: 'Adventure', rating: 4.8, desc: 'Spot snorkeling kelas dunia dengan arus lembut dan terumbu karang.', address: 'Kabui Bay, Raja Ampat', hours: '06:00 - 16:00', price: 'Rp125.000', image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=70'], category: 'Snorkeling' },
        { id: 'raja5', title: 'Piaynemo Lookout', mood: 'Aesthetic', rating: 4.9, desc: 'Puncak panorama bebatuan karst dan laut zamrud.', address: 'Piaynemo, Raja Ampat', hours: '06:00 - 17:00', price: 'Rp150.000', image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1531932033454-6ddddac26ec1?auto=format&fit=crop&w=600&q=70'], category: 'Panorama' }
      ]
    },
    {
      name: 'Jawa',
      food: ['Gudeg', 'Rawon', 'Soto Betawi'],
      destinations: [
        { id: 'jawa1', title: 'Borobudur', mood: 'Culture', rating: 4.9, desc: 'Candi Budha terbesar dengan arsitektur bersejarah dan sunrise magis.', address: 'Magelang, Jawa Tengah', hours: '06:00 - 17:00', price: 'Rp60.000', image: 'https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=600&q=70'], category: 'Heritage' },
        { id: 'jawa2', title: 'Kawah Putih', mood: 'Aesthetic', rating: 4.7, desc: 'Danau kawah berwarna putih kehijauan dan lanskap mistis.', address: 'Ciwidey, Jawa Barat', hours: '08:00 - 16:00', price: 'Rp35.000', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70'], category: 'Volcano' },
        { id: 'jawa3', title: 'Kota Lama Semarang', mood: 'Culture', rating: 4.6, desc: 'Wisata kota tua bergaya kolonial Eropa yang instagramable.', address: 'Semarang, Jawa Tengah', hours: '07:00 - 19:00', price: 'Gratis', image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'City' },
        { id: 'jawa4', title: 'Gunung Bromo', mood: 'Adventure', rating: 4.8, desc: 'Sunrise epik di lautan pasir dengan gunung berapi ikonik.', address: 'Probolinggo, Jawa Timur', hours: '04:00 - 14:00', price: 'Rp35.000', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70'], category: 'Volcano' },
        { id: 'jawa5', title: 'Kawah Sikidang', mood: 'Adventure', rating: 4.5, desc: 'Kawah aktif dengan kolam belerang dan jalur wisata edukatif.', address: 'Dieng, Jawa Tengah', hours: '08:00 - 17:00', price: 'Rp20.000', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70'], category: 'Geothermal' }
      ]
    },
    {
      name: 'Sumatera',
      food: ['Rendang', 'Pempek', 'Soto Medan'],
      destinations: [
        { id: 'sumatra1', title: 'Danau Toba', mood: 'Healing', rating: 4.8, desc: 'Danau vulkanik luas dengan pemandangan pulau Samosir.', address: 'Toba, Sumatera Utara', hours: '06:00 - 18:00', price: 'Rp20.000', image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70'], category: 'Lake' },
        { id: 'sumatra2', title: 'Bukit Tinggi', mood: 'Culture', rating: 4.6, desc: 'Kota dengan rumah gadang dan pasar tradisional Minangkabau.', address: 'Bukittinggi, Sumatera Barat', hours: '07:00 - 18:00', price: 'Gratis', image: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1514516875924-4b0c88e3e3f5?auto=format&fit=crop&w=600&q=70'], category: 'Heritage' },
        { id: 'sumatra3', title: 'Pulau Weh', mood: 'Fun', rating: 4.7, desc: 'Spot diving dan pantai tropis dengan kehidupan bawah laut kaya.', address: 'Sabang, Aceh', hours: '06:00 - 17:00', price: 'Rp45.000', image: 'https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70'], category: 'Island' },
        { id: 'sumatra4', title: 'Bukit Lawang', mood: 'Adventure', rating: 4.7, desc: 'Petualangan trekking melihat orangutan liar di hutan tropis.', address: 'Bukit Lawang, Sumatera Utara', hours: '06:00 - 17:00', price: 'Rp110.000', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70'], category: 'Jungle' },
        { id: 'sumatra5', title: 'Taman Nasional Kerinci', mood: 'Healing', rating: 4.7, desc: 'Gunung danau kaldera dengan trekking dan keindahan alam liar.', address: 'Jambi, Sumatera', hours: '06:00 - 17:00', price: 'Rp30.000', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Nature' }
      ]
    },
    {
      name: 'Komodo',
      food: ['Ikan Bakar Madu', 'Sate Bulayak'],
      destinations: [
        { id: 'komodo1', title: 'Pulau Komodo', mood: 'Adventure', rating: 4.9, desc: 'Rumah komodo liar dan pemandangan pasir merah muda.', address: 'Padar, NTT', hours: '07:00 - 16:00', price: 'Rp375.000', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=70'], category: 'Wildlife' },
        { id: 'komodo2', title: 'Pulau Padar', mood: 'Aesthetic', rating: 4.8, desc: 'Bukit ikonik dengan pemandangan teluk berwarna gradasi.', address: 'Padar, NTT', hours: '05:00 - 15:00', price: 'Rp250.000', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Hike' },
        { id: 'komodo3', title: 'Pink Beach', mood: 'Aesthetic', rating: 4.7, desc: 'Pantai pasir pink dengan air biru dan snorkeling tenang.', address: 'Komodo, NTT', hours: '07:00 - 17:00', price: 'Rp175.000', image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=600&q=70'], category: 'Beach' },
        { id: 'komodo4', title: 'Manta Point', mood: 'Fun', rating: 4.8, desc: 'Snorkeling dengan ikan pari manta raksasa di perairan jernih.', address: 'Komodo, NTT', hours: '08:00 - 16:00', price: 'Rp210.000', image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70'], category: 'Marine' },
        { id: 'komodo5', title: 'Pulau Kelor', mood: 'Healing', rating: 4.6, desc: 'Pulau kecil dengan jalur trekking mudah dan pantai tenang.', address: 'Komodo, NTT', hours: '07:00 - 17:00', price: 'Rp140.000', image: 'https://images.unsplash.com/photo-1457841446669-50d0b62c4b7d?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1457841446669-50d0b62c4b7d?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=70'], category: 'Island' }
      ]
    },
    {
      name: 'Flores',
      food: ['Jagung Bose', 'Ikan Bakar', 'Nasi Kuning Ruteng'],
      destinations: [
        { id: 'flores1', title: 'Danau Kelimutu', mood: 'Aesthetic', rating: 4.7, desc: 'Danau tiga warna di puncak gunung penuh misteri.', address: 'Kelimutu, Flores', hours: '05:00 - 14:00', price: 'Rp30.000', image: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70'], category: 'Lake' },
        { id: 'flores2', title: 'Wae Rebo', mood: 'Culture', rating: 4.8, desc: 'Desa adat di lembah dengan rumah tradisional khas Flores.', address: 'Wae Rebo, Flores', hours: '07:00 - 16:00', price: 'Rp75.000', image: 'https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=70'], category: 'Village' },
        { id: 'flores3', title: 'Labuan Bajo', mood: 'Fun', rating: 4.6, desc: 'Pintu gerbang wisata komodo dengan marina eksotis.', address: 'Labuan Bajo, Flores', hours: '08:00 - 22:00', price: 'Rp0', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Town' },
        { id: 'flores4', title: 'Pulau Kode', mood: 'Adventure', rating: 4.7, desc: 'Pantai tersembunyi dengan snorkeling menawan dan pasir putih.', address: 'Flores, NTT', hours: '07:00 - 17:00', price: 'Rp180.000', image: 'https://images.unsplash.com/photo-1457841446669-50d0b62c4b7d?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1457841446669-50d0b62c4b7d?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=70'], category: 'Beach' },
        { id: 'flores5', title: 'Air Terjun Cunca Wulang', mood: 'Healing', rating: 4.7, desc: 'Oase air terjun tropis dengan kolam alami untuk berenang.', address: 'Ruteng, Flores', hours: '08:00 - 17:00', price: 'Rp50.000', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Waterfall' }
      ]
    },
    {
      name: 'Sulawesi',
      food: ['Coto Makassar', 'Pisang Epe', 'Kaledo'],
      destinations: [
        { id: 'sulawesi1', title: 'Tana Toraja', mood: 'Culture', rating: 4.8, desc: 'Kawasan adat dengan rumah tongkonan dan upacara unik.', address: 'Toraja, Sulawesi Selatan', hours: '08:00 - 18:00', price: 'Rp30.000', image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70'], category: 'Heritage' },
        { id: 'sulawesi2', title: 'Bunaken', mood: 'Fun', rating: 4.9, desc: 'Taman laut dengan kelimpahan biota laut untuk snorkeling & diving.', address: 'Bunaken, Sulawesi Utara', hours: '06:00 - 17:00', price: 'Rp45.000', image: 'https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70'], category: 'Marine' },
        { id: 'sulawesi3', title: 'Pantai Losari', mood: 'Fun', rating: 4.6, desc: 'Iconic sunset destination with lively waterfront ambience.', address: 'Makassar, Sulawesi Selatan', hours: '16:00 - 23:00', price: 'Gratis', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'City' },
        { id: 'sulawesi4', title: 'Togean Islands', mood: 'Healing', rating: 4.7, desc: 'Archipelago remote dengan pantai tenang dan rawa bakau.', address: 'Togean, Sulawesi Tengah', hours: '08:00 - 17:00', price: 'Rp160.000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=70'], category: 'Island' },
        { id: 'sulawesi5', title: 'Tana Toraja Rice Fields', mood: 'Healing', rating: 4.6, desc: 'Pemandangan sawah terasering hijau dengan budaya Toraja di sekelilingnya.', address: 'Toraja, Sulawesi Selatan', hours: '07:00 - 17:00', price: 'Gratis', image: 'https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=70'], category: 'Nature' }
      ]
    },
    {
      name: 'Kalimantan',
      food: ['Ikan Asap', 'Soto Banjar', 'Nasi Kuning Banjarmasin'],
      destinations: [
        { id: 'kalimantan1', title: 'Taman Nasional Tanjung Puting', mood: 'Adventure', rating: 4.8, desc: 'Wisata hutan hujan dan orangutan di pusat konservasi.', address: 'Kumai, Kalimantan Tengah', hours: '06:00 - 17:00', price: 'Rp220.000', image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Wildlife' },
        { id: 'kalimantan2', title: 'Kampung Sasirangan', mood: 'Culture', rating: 4.5, desc: 'Kampung tradisional dengan kain sasirangan khas Banjarmasin.', address: 'Banjarmasin, Kalimantan Selatan', hours: '08:00 - 18:00', price: 'Gratis', image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=600&q=70'], category: 'Craft' },
        { id: 'kalimantan3', title: 'Derawan Island', mood: 'Fun', rating: 4.7, desc: 'Pulau tropis dengan penyu, manta, dan pantai pasir putih.', address: 'Berau, Kalimantan Timur', hours: '06:00 - 18:00', price: 'Rp170.000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=600&q=70'], category: 'Island' },
        { id: 'kalimantan4', title: 'Bukit Baka', mood: 'Healing', rating: 4.6, desc: 'Wisata alam perbukitan dengan udara segar Kalimantan.', address: 'Palangka Raya, Kalimantan Tengah', hours: '07:00 - 16:00', price: 'Rp30.000', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=70'], category: 'Hill' },
        { id: 'kalimantan5', title: 'Pasar Terapung Banjarmasin', mood: 'Culture', rating: 4.6, desc: 'Salah satu pasar terapung paling terkenal di Indonesia.', address: 'Banjarmasin, Kalimantan Selatan', hours: '05:00 - 09:00', price: 'Gratis', image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1526481280690-8c537c4b6c02?auto=format&fit=crop&w=600&q=70'], category: 'Market' }
      ]
    },
    {
      name: 'Banda',
      food: ['Ikan Bakar Banda', 'Gohu Ikan', 'Kue Duma'],
      destinations: [
        { id: 'banda1', title: 'Pulau Banda Neira', mood: 'Culture', rating: 4.7, desc: 'Pulau bersejarah dengan benteng Belanda dan laut jernih.', address: 'Banda Neira, Maluku', hours: '08:00 - 18:00', price: 'Rp120.000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70'], category: 'History' },
        { id: 'banda2', title: 'Tanjung Gelam', mood: 'Healing', rating: 4.6, desc: 'Pantai tenang dengan fasilitas santai dan suasana tropis.', address: 'Banda Neira, Maluku', hours: '07:00 - 17:00', price: 'Rp90.000', image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70'], category: 'Beach' },
        { id: 'banda3', title: 'Benteng Belgica', mood: 'Culture', rating: 4.8, desc: 'Benteng tua di atas bukit dengan panorama pulau dan laut.', address: 'Banda Neira, Maluku', hours: '09:00 - 17:00', price: 'Rp20.000', image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=70'], category: 'Landmark' },
        { id: 'banda4', title: 'Pulau Hatta', mood: 'Fun', rating: 4.7, desc: 'Snorkeling spot dengan terumbu karang kaya dan air biru.', address: 'Banda Neira, Maluku', hours: '07:00 - 16:00', price: 'Rp110.000', image: 'https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1533639626848-af6fae84b946?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=70'], category: 'Marine' },
        { id: 'banda5', title: 'Benteng Nassau', mood: 'Culture', rating: 4.5, desc: 'Benteng kecil di atas bukit dengan pemandangan pelabuhan.', address: 'Banda Neira, Maluku', hours: '08:00 - 16:00', price: 'Rp15.000', image: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=900&q=70', gallery: ['https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=600&q=70', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70'], category: 'Fort' }
      ]
    }
  ]
};

const state = {
  selectedMood: 'Healing',
  searchQuery: '',
  favorites: new Set(),
  user: null,
  history: []
};

const selectors = {
  authOverlay: document.getElementById('authOverlay'),
  loginForm: document.getElementById('loginForm'),
  loginUsername: document.getElementById('loginUsername'),
  loginPassword: document.getElementById('loginPassword'),
  pageShell: document.getElementById('pageShell'),
  moodButtons: document.getElementById('moodButtons'),
  searchInput: document.getElementById('searchInput'),
  searchButton: document.getElementById('searchButton'),
  destinationGrid: document.getElementById('destinationGrid'),
  recommendations: document.getElementById('recommendations'),
  favoriteGrid: document.getElementById('favoriteGrid'),
  favoriteEmpty: document.getElementById('favoriteEmpty'),
  profileName: document.getElementById('profileName'),
  profileEmail: document.getElementById('profileEmail'),
  profileFavoritesCount: document.getElementById('profileFavoritesCount'),
  profileHistoryCount: document.getElementById('profileHistoryCount'),
  loginHistoryList: document.getElementById('loginHistoryList'),
  logoutButton: document.getElementById('logoutButton'),
  toast: document.getElementById('toast'),
  siteNav: document.getElementById('siteNav'),
  navLinks: document.querySelectorAll('.nav-link'),
  homePanel: document.getElementById('homePanel'),
  favoritePanel: document.getElementById('favoritePanel'),
  profilePanel: document.getElementById('profilePanel'),
  detailModal: document.getElementById('detailModal'),
  closeModal: document.getElementById('closeModal'),
  modalHero: document.getElementById('modalHero'),
  modalTitle: document.getElementById('modalTitle'),
  modalIsland: document.getElementById('modalIsland'),
  modalMood: document.getElementById('modalMood'),
  modalRating: document.getElementById('modalRating'),
  modalDescription: document.getElementById('modalDescription'),
  modalAddress: document.getElementById('modalAddress'),
  modalHours: document.getElementById('modalHours'),
  modalPrice: document.getElementById('modalPrice'),
  modalFoods: document.getElementById('modalFoods'),
  modalMapLink: document.getElementById('modalMapLink'),
  modalGallery: document.getElementById('modalGallery'),
  modalFavoriteButton: document.getElementById('modalFavoriteButton'),
  darkModeToggle: document.getElementById('darkModeToggle'),
  mobileMenuButton: document.getElementById('mobileMenuButton')
};

const authKey = 'temutrip-auth';
const favoritesKey = 'temutrip-favorites';
const historyKey = 'temutrip-history';

const getAllDestinations = () => appData.islands.flatMap(island => island.destinations.map(dest => ({ ...dest, island: island.name, foods: island.food })));

const showToast = message => {
  selectors.toast.textContent = message;
  selectors.toast.classList.add('show');
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => selectors.toast.classList.remove('show'), 2600);
};

const toggleFavorite = id => {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
    showToast('Destinasi dihapus dari favorit');
  } else {
    state.favorites.add(id);
    showToast('Destinasi disimpan ke favorit');
  }
  localStorage.setItem(favoritesKey, JSON.stringify([...state.favorites]));
  renderDestinations();
  renderFavorites();
  updateProfileStats();
};

const openDetailModal = destination => {
  selectors.modalHero.style.backgroundImage = `url(${destination.image})`;
  selectors.modalTitle.textContent = destination.title;
  selectors.modalIsland.textContent = destination.island;
  selectors.modalMood.textContent = destination.mood;
  selectors.modalRating.textContent = `⭐ ${destination.rating}`;
  selectors.modalDescription.textContent = destination.desc;
  selectors.modalAddress.textContent = destination.address;
  selectors.modalHours.textContent = destination.hours;
  selectors.modalPrice.textContent = destination.price;
  selectors.modalFoods.textContent = destination.foods.join(', ');
  selectors.modalMapLink.href = `https://www.google.com/maps/search/${encodeURIComponent(destination.address)}`;
  selectors.modalFavoriteButton.textContent = state.favorites.has(destination.id) ? 'Hapus Favorit' : 'Simpan Favorit';
  selectors.modalFavoriteButton.onclick = () => {
    toggleFavorite(destination.id);
    selectors.modalFavoriteButton.textContent = state.favorites.has(destination.id) ? 'Hapus Favorit' : 'Simpan Favorit';
  };

  selectors.modalGallery.innerHTML = destination.gallery.map(src => `<img src="${src}" alt="Gallery ${destination.title}" loading="lazy" />`).join('');
  selectors.detailModal.classList.remove('hidden');
};

const createDestinationCard = destination => {
  const isFavorite = state.favorites.has(destination.id);
  return `
    <article class="destination-card glass-card">
      <img class="card-image" src="${destination.image}" alt="${destination.title}" />
      <div class="card-body">
        <div class="destination-meta">
          <small>${destination.island}</small>
          <span class="rating-pill">⭐ ${destination.rating}</span>
        </div>
        <h3 class="destination-title">${destination.title}</h3>
        <p class="destination-description">${destination.desc}</p>
        <div class="card-actions">
          <button class="favorite-toggle ${isFavorite ? 'active' : ''}" data-id="${destination.id}" aria-label="Toggle favorite">
            ${isFavorite ? '♥' : '♡'}
          </button>
          <button class="btn btn-secondary" data-id="${destination.id}" data-action="details">View Details</button>
        </div>
      </div>
    </article>
  `;
};

const renderDestinations = () => {
  const query = state.searchQuery.trim().toLowerCase();

  const list = getAllDestinations().filter(dest => {

    const matchesMood =
      state.selectedMood === 'All' ||
      dest.mood.includes(state.selectedMood);

    const matchesSearch =
      !query ||
      dest.title.toLowerCase().includes(query) ||
      dest.island.toLowerCase().includes(query);

    return matchesMood && matchesSearch;
  });

  selectors.destinationGrid.innerHTML =
    list.map(createDestinationCard).join('') ||
    '<p class="empty-state">Tidak ada destinasi yang cocok.</p>';
};

const renderRecommendations = () => {
  const favorites = Array.from(state.favorites);
  const all = getAllDestinations().filter(dest => dest.rating >= 4.7);
  const picks = all.slice(0, 4);
  selectors.recommendations.innerHTML = picks.map(dest => `
    <article class="recommend-card glass-card">
      <div class="destination-meta">
        <small>${dest.island}</small>
        <span class="rating-pill">⭐ ${dest.rating}</span>
      </div>
      <h3 class="destination-title">${dest.title}</h3>
      <p class="destination-description">${dest.desc}</p>
      <button class="btn btn-primary" data-id="${dest.id}" data-action="details">Lihat Detail</button>
    </article>
  `).join('');
};

const renderFavorites = () => {
  const favorites = getAllDestinations().filter(dest => state.favorites.has(dest.id));
  selectors.favoriteGrid.innerHTML = favorites.length ? favorites.map(createDestinationCard).join('') : '';
  selectors.favoriteEmpty.classList.toggle('hidden', favorites.length > 0);
};

const renderMoodButtons = () => {
  selectors.moodButtons.innerHTML = appData.moods.map(mood => `
    <button class="mood-btn ${mood === state.selectedMood ? 'active' : ''}" data-mood="${mood}">${mood}</button>
  `).join('');
};

const updateProfileStats = () => {
  selectors.profileHistoryCount.textContent = state.history.length;
  selectors.profileFavoritesCount.textContent = state.favorites.size;
  if (state.user) {
    selectors.profileName.textContent = state.user.name;
    selectors.profileEmail.textContent = state.user.email;
  }
};

const renderHistory = () => {
  selectors.loginHistoryList.innerHTML = state.history.map(entry => `<li>${entry}</li>`).join('');
};

const showSection = panelId => {
  selectors.navLinks.forEach(link => {
    const active = link.dataset.panel === panelId;
    link.classList.toggle('active', active);
  });

  selectors.homePanel.classList.toggle('hidden', panelId !== 'homePanel');
  selectors.favoritePanel.classList.toggle('hidden', panelId !== 'favoritePanel');
  selectors.profilePanel.classList.toggle('hidden', panelId !== 'profilePanel');
};

const initializeAuth = () => {
  const storedAuth = JSON.parse(localStorage.getItem(authKey));
  const storedFavorites = JSON.parse(localStorage.getItem(favoritesKey) || '[]');
  const storedHistory = JSON.parse(localStorage.getItem(historyKey) || '[]');
  state.favorites = new Set(storedFavorites);
  state.history = storedHistory;

  if (storedAuth && storedAuth.name && storedAuth.email) {
    state.user = storedAuth;
    selectors.authOverlay.classList.add('hidden');
    selectors.pageShell.style.filter = 'none';
  } else {
    selectors.authOverlay.classList.remove('hidden');
    selectors.pageShell.style.filter = 'blur(0px)';
  }
};

selectors.loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const username = selectors.loginUsername.value.trim();
  const password = selectors.loginPassword.value.trim();
  if (!username || !password) return;

  const user = {
    name: username.includes('@') ? username.split('@')[0] : username,
    email: username.includes('@') ? username : `${username}@temutrip.id`,
    loggedAt: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
  };

  state.user = user;
  state.history.unshift(`${user.loggedAt} — ${user.email}`);
  if (state.history.length > 10) state.history.pop();
  localStorage.setItem(authKey, JSON.stringify(user));
  localStorage.setItem(historyKey, JSON.stringify(state.history));
  selectors.authOverlay.classList.add('hidden');
  renderHistory();
  updateProfileStats();
  showToast('Selamat datang di TemuTrip!');
  renderDestinations();
});

selectors.searchButton.addEventListener('click', () => {
  state.searchQuery = selectors.searchInput.value;
  renderDestinations();
});

selectors.searchInput.addEventListener('input', e => {
  state.searchQuery = e.target.value;
  renderDestinations();
});

selectors.siteNav.addEventListener('click', e => {
  if (!e.target.matches('.nav-link')) return;
  e.preventDefault();
  showSection(e.target.dataset.panel);
});

selectors.logoutButton.addEventListener('click', () => {
  localStorage.removeItem(authKey);
  selectors.authOverlay.classList.remove('hidden');
  showSection('homePanel');
  state.user = null;
  showToast('Kamu berhasil logout.');
});

selectors.closeModal.addEventListener('click', () => selectors.detailModal.classList.add('hidden'));
selectors.detailModal.addEventListener('click', e => {
  if (e.target === selectors.detailModal) {
    selectors.detailModal.classList.add('hidden');
  }
});

selectors.darkModeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  selectors.darkModeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

selectors.mobileMenuButton.addEventListener('click', () => {
  selectors.siteNav.classList.toggle('active');
});

selectors.moodButtons.addEventListener('click', e => {
  const mood = e.target.dataset.mood;
  if (!mood) return;
  state.selectedMood = mood;
  renderMoodButtons();
  renderDestinations();
});

selectors.destinationGrid.addEventListener('click', e => {
  const target = e.target.closest('[data-action="details"], .favorite-toggle');
  if (!target) return;
  const id = target.dataset.id;
  const destination = getAllDestinations().find(dest => dest.id === id);
  if (!destination) return;
  if (target.matches('.favorite-toggle')) {
    toggleFavorite(id);
    return;
  }
  openDetailModal(destination);
});

selectors.favoriteGrid.addEventListener('click', e => {
  const target = e.target.closest('[data-action="details"], .favorite-toggle');
  if (!target) return;
  const id = target.dataset.id;
  const destination = getAllDestinations().find(dest => dest.id === id);
  if (!destination) return;
  if (target.matches('.favorite-toggle')) {
    toggleFavorite(id);
    return;
  }
  openDetailModal(destination);
});

selectors.recommendations.addEventListener('click', e => {
  const target = e.target.closest('[data-action="details"]');
  if (!target) return;
  const id = target.dataset.id;
  const destination = getAllDestinations().find(dest => dest.id === id);
  if (destination) openDetailModal(destination);
});

const initializeUI = () => {
  renderMoodButtons();
  renderDestinations();
  renderRecommendations();
  renderFavorites();
  renderHistory();
  updateProfileStats();
  showSection('homePanel');
};

window.addEventListener('load', () => {
  setTimeout(() => {
    selectors.loader?.classList.add('hidden');
  }, 700);
});

initializeAuth();
initializeUI();