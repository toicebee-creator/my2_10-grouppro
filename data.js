// Dataset & SVG category icons for FoodReview (Thailand-wide real Google Maps restaurants)

window.FOODREVIEW_DATA = {
  regions: ['ทั่วประเทศ', 'กรุงเทพฯ', 'ภาคเหนือ', 'ภาคอีสาน', 'ภาคกลาง/ตะวันออก/ตะวันตก', 'ภาคใต้'],

  presetLocations: [
    { name: 'สยาม / ปทุมวัน (กรุงเทพฯ)', sub: 'ใจกลางกรุงเทพฯ • ใกล้ร้านแนะนำ', lat: 13.7462, lng: 100.5347 },
    { name: 'นิมมานเหมินท์ (เชียงใหม่)', sub: 'ภาคเหนือ • ใกล้ต๋องเต็มโต๊ะ & ข้าวซอย', lat: 18.7961, lng: 98.9675 },
    { name: 'เมืองเก่า (ภูเก็ต)', sub: 'ภาคใต้ • ใกล้ตู้กับข้าว & หมี่ต้นโพธิ์', lat: 7.8845, lng: 98.3905 },
    { name: 'เมืองอุดรธานี (อุดรฯ)', sub: 'ภาคอีสาน • ใกล้วีที แหนมเนือง', lat: 17.4138, lng: 102.7872 },
    { name: 'พัทยาเหนือ (ชลบุรี)', sub: 'ภาคตะวันออก • ใกล้มุมอร่อย นาเกลือ', lat: 12.9522, lng: 100.8924 },
    { name: 'หาดใหญ่ (สงขลา)', sub: 'ภาคใต้ • ใกล้โชคดีแต่เตี้ยม', lat: 7.0086, lng: 100.4747 }
  ],

  categories: [
    {
      id: 'อาหารไทย',
      label: 'อาหารไทย',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <path d="M10 24h28c0 9.5-6.2 15-14 15s-14-5.5-14-15z" fill="#E8724A" stroke="#3A2516" stroke-width="2" />
          <path d="M12 24c0-4 5-7 12-7s12 3 12 7" fill="#F8D57E" stroke="#3A2516" stroke-width="1.8" />
          <path d="M17 21c2-2 5-2 7 0M24 21c2-2 5-2 7 0" stroke="#D96935" stroke-width="2" stroke-linecap="round" />
          <path d="M29 10l9 7M26 12l11 8" stroke="#6E4726" stroke-width="2" stroke-linecap="round" />
          <path d="M16 12c0-2 1.5-3 1.5-5M22 11c0-2 1.5-3 1.5-5" stroke="#B6A38E" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      `
    },
    {
      id: 'อาหารญี่ปุ่น',
      label: 'อาหารญี่ปุ่น',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <ellipse cx="24" cy="34" rx="17" ry="6" fill="#D4C2A8" stroke="#3A2516" stroke-width="1.8" />
          <rect x="11" y="21" width="14" height="10" rx="5" fill="#FFFDF9" stroke="#3A2516" stroke-width="1.8" />
          <path d="M10 23c0-4 3.5-7 8-7s8 3 8 7c-2.5 1.5-13.5 1.5-16 0z" fill="#F27649" stroke="#3A2516" stroke-width="1.8" />
          <path d="M14 18l3 4M19 17l3 5" stroke="#FAD0B5" stroke-width="1.5" stroke-linecap="round" />
          <rect x="24" y="23" width="13" height="9" rx="4.5" fill="#FFFDF9" stroke="#3A2516" stroke-width="1.8" />
          <path d="M24 25c0-3.5 3-6 6.8-6s6.8 2.5 6.8 6c-2 1.2-11.6 1.2-13.6 0z" fill="#F27649" stroke="#3A2516" stroke-width="1.8" />
          <rect x="28.5" y="21" width="4" height="11" rx="1" fill="#3A4A36" />
        </svg>
      `
    },
    {
      id: 'อาหารอีสาน',
      label: 'อาหารอีสาน',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <ellipse cx="24" cy="30" rx="16" ry="9" fill="#FFFDF9" stroke="#3A2516" stroke-width="2" />
          <ellipse cx="24" cy="29" rx="12" ry="6" fill="#F5E1BE" />
          <path d="M16 26c3-3 7-3 10 0M22 28c4-3 8-2 10 1" stroke="#75A852" stroke-width="2.4" stroke-linecap="round" />
          <path d="M15 29l7-4M21 31l9-5" stroke="#EFA863" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="19" cy="25" r="2.6" fill="#E85D4A" stroke="#3A2516" stroke-width="1.4" />
          <circle cx="29" cy="27" r="2.2" fill="#E85D4A" stroke="#3A2516" stroke-width="1.4" />
          <path d="M29 21c2.5-1.5 5 0 5 2.5-2.5 1.5-5 0-5-2.5z" fill="#9BC963" stroke="#3A2516" stroke-width="1.4" />
        </svg>
      `
    },
    {
      id: 'อาหารทะเล',
      label: 'อาหารทะเล',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <path d="M10 25h28c0 8.5-6.2 14-14 14s-14-5.5-14-14z" fill="#6BA4B8" stroke="#3A2516" stroke-width="2" />
          <path d="M13 25c1-4.5 5-7 11-7s10 2.5 11 7" fill="#FFF6DE" stroke="#3A2516" stroke-width="1.8" />
          <path d="M17 23c0-4 4-6.5 7.5-4.5 2.5 1.5 2 5-.5 6.5" fill="#F27D52" stroke="#3A2516" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="30" cy="22" r="3" fill="#F4C43F" stroke="#3A2516" stroke-width="1.5" />
          <path d="M21 15l2 3M27 14l-1 3" stroke="#5E8C54" stroke-width="2" stroke-linecap="round" />
        </svg>
      `
    },
    {
      id: 'ของหวาน',
      label: 'ของหวาน',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <path d="M28 7l-3 10" stroke="#5A3C22" stroke-width="3" stroke-linecap="round" />
          <path d="M16 17h16l-2.2 21a2.5 2.5 0 0 1-2.5 2.2h-6.6a2.5 2.5 0 0 1-2.5-2.2L16 17z" fill="#F8D486" stroke="#3A2516" stroke-width="2" />
          <rect x="14.5" y="15" width="19" height="4" rx="2" fill="#FFFDF9" stroke="#3A2516" stroke-width="1.8" />
          <circle cx="21" cy="34" r="1.8" fill="#4A2F1C" />
          <circle cx="26.5" cy="35" r="1.8" fill="#4A2F1C" />
          <circle cx="24" cy="31.5" r="1.8" fill="#4A2F1C" />
          <circle cx="20.5" cy="29.5" r="1.6" fill="#4A2F1C" />
          <circle cx="27.5" cy="30" r="1.6" fill="#4A2F1C" />
        </svg>
      `
    },
    {
      id: 'ฟาสต์ฟู้ด',
      label: 'ฟาสต์ฟู้ด',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <path d="M11 22c0-6.5 5.8-11 13-11s13 4.5 13 11H11z" fill="#F0AA47" stroke="#3A2516" stroke-width="2" />
          <circle cx="19" cy="16" r="1" fill="#FFF5D6" />
          <circle cx="24" cy="14" r="1" fill="#FFF5D6" />
          <circle cx="29" cy="16.5" r="1" fill="#FFF5D6" />
          <path d="M10 24c2.5 1.8 5.5 1.8 8 0s5.5-1.8 8 0 5.5 1.8 8 0 3.5-1 4 0" stroke="#6EAD4C" stroke-width="3" stroke-linecap="round" />
          <rect x="10" y="26.5" width="28" height="4.5" rx="2.2" fill="#7D4418" stroke="#3A2516" stroke-width="1.8" />
          <path d="M17 26.5l4 3.5 4-3.5" fill="#F4C43F" />
          <path d="M12 31h24v3a3.5 3.5 0 0 1-3.5 3.5h-17A3.5 3.5 0 0 1 12 34v-3z" fill="#EBA444" stroke="#3A2516" stroke-width="2" />
        </svg>
      `
    },
    {
      id: 'คาเฟ่',
      label: 'คาเฟ่',
      iconSvg: `
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <ellipse cx="24" cy="36" rx="14" ry="4" fill="#E6D8C5" stroke="#3A2516" stroke-width="1.8" />
          <path d="M14 21h18v7a9 9 0 0 1-18 0v-7z" fill="#FFFDF9" stroke="#3A2516" stroke-width="2" />
          <path d="M32 23h2.5a3 3 0 0 1 0 6H32" stroke="#3A2516" stroke-width="2" />
          <ellipse cx="23" cy="21" rx="9" ry="3.2" fill="#8C5327" stroke="#3A2516" stroke-width="1.6" />
          <path d="M21 21c1-1.2 3-1.2 4 0" stroke="#F8E7CF" stroke-width="1.6" stroke-linecap="round" />
          <path d="M19 14c0-2 1.8-2.5 1.8-4.5M25 13c0-2 1.8-2.5 1.8-4.5" stroke="#B6A38E" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      `
    }
  ],

  restaurants: [
    // === Featured Weekly (Mockup Core + Real Bangkok GPS) ===
    {
      id: 'rest-1',
      name: 'M.N.P Café 2/5',
      category: 'คาเฟ่',
      tags: ['คาเฟ่', 'ของหวาน'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.8,
      reviewCount: 2500,
      distanceKm: 1.2,
      image: 'assets/cafe-mnp.jpg',
      address: 'ซอยสุขุมวิท 39 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ',
      hours: '08:00 - 20:00 น.',
      priceRange: '฿฿ (120 - 300 บาท)',
      description: 'คาเฟ่สไตล์มินิมอลโทนอบอุ่นท่ามกลางสวนสีเขียว มีทั้งเมล็ดกาแฟคั่วพิเศษ ชาเขียวมัทฉะพรีเมียม เบเกอรี่โฮมเมด และมุมถ่ายรูปสวยทุกมุม',
      lat: 13.7367,
      lng: 100.5715,
      featuredWeekly: true,
      reviews: [
        { author: 'น้องแพรว สายคาเฟ่', rating: 5, date: '2 วันที่แล้ว', text: 'ลาเต้เย็นหอมมาก บรรยากาศร้านร่มรื่น นั่งทำงานสบาย ถ่ายรูปสวยทุกมุมเลยค่ะ' },
        { author: 'ต้นกล้า รีวิวไว', rating: 5, date: '5 วันที่แล้ว', text: 'ครัวซองต์อบใหม่กรอบนอกนุ่มใน แนะนำให้มาช่วงบ่ายแสงสวยมาก' }
      ]
    },
    {
      id: 'rest-2',
      name: 'ครัวอิ่มสุข',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารทะเล'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.7,
      reviewCount: 1800,
      distanceKm: 2.1,
      image: 'assets/thai-stirfry.jpg',
      address: 'ถนนบรรทัดทอง แขวงวังใหม่ เขตปทุมวัน กรุงเทพฯ',
      hours: '11:00 - 22:30 น.',
      priceRange: '฿฿ (150 - 450 บาท)',
      description: 'ร้านอาหารไทยรสจัดจ้านถึงเครื่อง เมนูซิกเนเจอร์คือหอยเชลล์ผัดฉ่ากระทะร้อนและกุ้งแม่น้ำคั่วพริกเกลือ วัตถุดิบทะเลสดใหม่ทุกวัน',
      lat: 13.7429,
      lng: 100.5236,
      featuredWeekly: true,
      reviews: [
        { author: 'บอส กินจุ', rating: 5, date: 'เมื่อวาน', text: 'หอยเชลล์ผัดฉ่าเด็ดมาก หอมพริกไทยอ่อน รสชาติเข้มข้น กินกับข้าวสวยร้อนๆ คือที่สุด' }
      ]
    },
    {
      id: 'rest-3',
      name: 'Sweet Time Dessert',
      category: 'ของหวาน',
      tags: ['ของหวาน', 'คาเฟ่'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.9,
      reviewCount: 1100,
      distanceKm: 3.3,
      image: 'assets/strawberry-bingsu.jpg',
      address: 'สยามสแควร์ ซอย 7 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ',
      hours: '11:30 - 22:00 น.',
      priceRange: '฿฿ (140 - 290 บาท)',
      description: 'บิงซูเกล็ดหิมะรสนมสดละลายในปาก ท็อปด้วยสตรอว์เบอร์รีสดลูกโต วิปครีมโฮมเมด และซอสสตรอว์เบอร์รีสูตรเฉพาะของทางร้าน',
      lat: 13.7445,
      lng: 100.5341,
      featuredWeekly: true,
      reviews: [
        { author: 'มิ้นท์ เลิฟสตรอว์เบอร์รี', rating: 5, date: '3 วันที่แล้ว', text: 'สตรอว์เบอร์รีลูกใหญ่หวานฉ่ำ ตัวน้ำแข็งไสนมนุ่มฟู ไม่หวานเลี่ยนเลยค่ะ' }
      ]
    },
    {
      id: 'rest-4',
      name: 'ร้านครัวบ้านนา',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารทะเล'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.7,
      reviewCount: 1200,
      distanceKm: 0.8,
      image: 'assets/thai-kruabanna.jpg',
      address: 'ถนนพระราม 1 ซอยจุฬาฯ 12 เขตปทุมวัน กรุงเทพฯ',
      hours: '10:30 - 21:30 น.',
      priceRange: '฿฿ (100 - 320 บาท)',
      description: 'อาหารไทยพื้นบ้านรสชาติกลมกล่อม ยำกุ้งแม่น้ำสมุนไพรสด ต้มยำน้ำใส และเมนูกับข้าวพื้นถิ่นที่คัดสรรวัตถุดิบส่งตรงจากฟาร์ม',
      lat: 13.7418,
      lng: 100.5278,
      featuredWeekly: false,
      reviews: [
        { author: 'คุณนักชิม (Foodie)', rating: 5, date: '3 วันที่แล้ว', text: 'พล่ากุ้งแม่น้ำสมุนไพรหอมตะไคร้ กุ้งตัวโตเนื้อเด้ง อยู่ใกล้เดินทางสะดวกมาก' }
      ]
    },

    // === Real Famous Google Maps Restaurants: Bangkok ===
    {
      id: 'rest-bkk-jeho',
      name: 'เจ๊โอว ข้าวต้มเป็ด (Jeh O Chula)',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารทะเล'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.6,
      reviewCount: 9800,
      image: 'assets/thai-stirfry.jpg',
      address: '113 ซอยจรัสเมือง แขวงรองเมือง เขตปทุมวัน กรุงเทพฯ',
      hours: '16:30 - 00:00 น.',
      priceRange: '฿฿ (150 - 400 บาท)',
      description: 'ร้านดังย่านบรรทัดทองที่ขึ้นชื่อเรื่องมาม่าโอ้โหหม้อไฟเครื่องแน่น หมูกรอบชิ้นโต และยำแซลมอนรสจัดจ้าน',
      lat: 13.7379,
      lng: 100.5182,
      reviews: [
        { author: 'สายดึกบรรทัดทอง', rating: 5, date: '2 วันที่แล้ว', text: 'มาม่าต้มยำหม้อไฟคือเดอะเบสท์ หมูกรอบหนังฟูมาก แนะนำจองคิวล่วงหน้าครับ' }
      ]
    },
    {
      id: 'rest-bkk-thipsamai',
      name: 'ทิพย์สมัย ผัดไทยประตูผี',
      category: 'อาหารไทย',
      tags: ['อาหารไทย'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.5,
      reviewCount: 14200,
      image: 'assets/thai-stirfry.jpg',
      address: '313-315 ถนนมหาไชย แขวงสำราญราษฎร์ เขตพระนคร กรุงเทพฯ',
      hours: '09:00 - 00:00 น.',
      priceRange: '฿฿ (100 - 250 บาท)',
      description: 'ตำนานผัดไทยเส้นจันท์มันกุ้งห่อไข่เจ้าเก่าแก่ย่านประตูผี พร้อมน้ำส้มคั้นสดเกล็ดส้มแท้',
      lat: 13.7538,
      lng: 100.5034,
      reviews: [
        { author: 'นักชิมพระนคร', rating: 5, date: '4 วันที่แล้ว', text: 'ผัดไทยมันกุ้งห่อไข่หอมกลิ่นกระทะ น้ำส้มคั้นสดอร่อยสดชื่นมาก' }
      ]
    },
    {
      id: 'rest-bkk-jayfai',
      name: 'เจ๊ไฝ ประตูผี (Jay Fai)',
      category: 'อาหารทะเล',
      tags: ['อาหารทะเล', 'อาหารไทย'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.6,
      reviewCount: 4100,
      image: 'assets/thai-kruabanna.jpg',
      address: '327 ถนนมหาไชย แขวงสำราญราษฎร์ เขตพระนคร กรุงเทพฯ',
      hours: '09:00 - 19:30 น. (ปิด อา.-อังคาร)',
      priceRange: '฿฿฿฿ (800 - 1,500+ บาท)',
      description: 'ร้านอาหารริมทางระดับมิชลิน 1 ดาวชื่อก้องโลก เมนูระดับตำนานคือไข่เจียวปูเนื้อแน่นและราดหน้าทะเลเตาถ่าน',
      lat: 13.7542,
      lng: 100.5037,
      reviews: [
        { author: 'Gourmet BKK', rating: 5, date: '1 สัปดาห์ที่แล้ว', text: 'ไข่เจียวปูเนื้อปูแน่นเป็นก้อนใหญ่ ผัดขี้เมาทะเลหอมกระทะมาก' }
      ]
    },
    {
      id: 'rest-bkk-somboon',
      name: 'สมบูรณ์โภชนา (สาขาสุรวงศ์)',
      category: 'อาหารทะเล',
      tags: ['อาหารทะเล', 'อาหารไทย'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.6,
      reviewCount: 7400,
      image: 'assets/thai-kruabanna.jpg',
      address: '169 ถนนสุรวงศ์ แขวงสุริยวงศ์ เขตบางรัก กรุงเทพฯ',
      hours: '11:00 - 22:00 น.',
      priceRange: '฿฿฿ (300 - 800 บาท)',
      description: 'ต้นตำรับปูผัดผงกะหรี่เจ้าดังของไทย เนื้อปูสดหวานคลุกเคล้าซอสผงกะหรี่เข้มข้น กุ้งอบวุ้นเส้น และต้มยำกุ้ง',
      lat: 13.7285,
      lng: 100.5281,
      reviews: [
        { author: 'ครอบครัวสุขสันต์', rating: 5, date: '3 วันที่แล้ว', text: 'ปูผัดผงกะหรี่อร่อยเหมือนเดิมไม่เคยเปลี่ยน พาครอบครัวมากินทีไรประทับใจทุกครั้ง' }
      ]
    },
    {
      id: 'rest-bkk-afteryou',
      name: 'After You Dessert Café (สยามพารากอน)',
      category: 'ของหวาน',
      tags: ['ของหวาน', 'คาเฟ่'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.8,
      reviewCount: 6200,
      image: 'assets/strawberry-bingsu.jpg',
      address: 'ชั้น G สยามพารากอน ถนนพระราม 1 เขตปทุมวัน กรุงเทพฯ',
      hours: '10:00 - 22:00 น.',
      priceRange: '฿฿ (180 - 350 บาท)',
      description: 'คาเฟ่ของหวานยอดฮิตตลอดกาล ทั้งชิบูย่าฮันนี่โทสต์กรอบนอกนุ่มใน และคากิโกริรสข้าวเหนียวมะม่วง-สตรอว์เบอร์รีชีสเค้ก',
      lat: 13.7463,
      lng: 100.5350,
      reviews: [
        { author: 'มิ้นท์ เลิฟสตรอว์เบอร์รี', rating: 5, date: 'เมื่อวาน', text: 'คากิโกริเนื้อละเอียดละมุนมาก กินกี่ทีก็ฟิน' }
      ]
    },
    {
      id: 'rest-bkk-factory',
      name: 'Factory Coffee Bangkok',
      category: 'คาเฟ่',
      tags: ['คาเฟ่'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.8,
      reviewCount: 5100,
      image: 'assets/cafe-mnp.jpg',
      address: '49 ถนนพญาไท แขวงถนนพญาไท เขตราชเทวี กรุงเทพฯ',
      hours: '08:00 - 16:30 น.',
      priceRange: '฿฿ (120 - 250 บาท)',
      description: 'สเปเชียลตี้คอฟฟี่ดีกรีแชมป์บาริสต้าประเทศไทย เสิร์ฟเมนูกาแฟครีเอทีฟอย่าง Phayathai และ Supreme ถึงโต๊ะ',
      lat: 13.7561,
      lng: 100.5336,
      reviews: [
        { author: 'คอกาแฟ BKK', rating: 5, date: '2 วันที่แล้ว', text: 'เมนูกาแฟนม Phayathai หอมนุ่มลงตัวมาก ครัวซองต์ก็อร่อยครับ' }
      ]
    },
    {
      id: 'rest-bkk-kaze',
      name: 'Kaze Sushi & Don (อารีย์)',
      category: 'อาหารญี่ปุ่น',
      tags: ['อาหารญี่ปุ่น'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.9,
      reviewCount: 860,
      image: 'assets/sushi-set.svg',
      address: 'อารีย์ ซอย 4 ฝั่งเหนือ แขวงสามเสนใน เขตพญาไท กรุงเทพฯ',
      hours: '11:30 - 21:30 น.',
      priceRange: '฿฿฿ (280 - 690 บาท)',
      description: 'ซูชิและซาชิมิปลานำเข้าสดหวานละลายในปาก ปั้นคำต่อคำโดยเชฟมากประสบการณ์',
      lat: 13.7796,
      lng: 100.5446,
      reviews: [
        { author: 'เคนจิ ทาวน์', rating: 5, date: '4 วันที่แล้ว', text: 'แซลมอนนิกิริเบิร์นไฟหอมมาก คุ้มค่าเกินราคาครับ' }
      ]
    },

    // === North (ภาคเหนือ: เชียงใหม่, เชียงราย) ===
    {
      id: 'rest-cnx-tongtemtoh',
      name: 'ต๋องเต็มโต๊ะ (นิมมานเหมินท์)',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารอีสาน'],
      province: 'เชียงใหม่',
      region: 'ภาคเหนือ',
      rating: 4.6,
      reviewCount: 6800,
      image: 'assets/somtum-esan.jpg',
      address: '11 ซอย 13 ถนนนิมมานเหมินท์ ต.สุเทพ อ.เมือง เชียงใหม่',
      hours: '08:00 - 23:00 น.',
      priceRange: '฿฿ (100 - 280 บาท)',
      description: 'ร้านอาหารเหนือยอดฮิตย่านนิมมานฯ ออเดิร์ฟเมือง น้ำพริกหนุ่ม ไส้อั่ว และหมูสามชั้นทอดน้ำปลา',
      lat: 18.7942,
      lng: 98.9751,
      reviews: [
        { author: 'แอ่วเหนือรีวิว', rating: 5, date: '2 วันที่แล้ว', text: 'ออเดิร์ฟเมืองจัดเต็มมาก แกงฮังเลเข้มข้น ต้องแวะทุกครั้งที่มาเชียงใหม่' }
      ]
    },
    {
      id: 'rest-cnx-lamduan',
      name: 'ข้าวซอยลำดวน ฟ้าฮ่าม',
      category: 'อาหารไทย',
      tags: ['อาหารไทย'],
      province: 'เชียงใหม่',
      region: 'ภาคเหนือ',
      rating: 4.5,
      reviewCount: 4300,
      image: 'assets/thai-stirfry.jpg',
      address: '352/22 ถนนเจริญราษฎร์ ต.ฟ้าฮ่าม อ.เมือง เชียงใหม่',
      hours: '08:30 - 16:30 น.',
      priceRange: '฿ (60 - 140 บาท)',
      description: 'ข้าวซอยสูตรดั้งเดิมแห่งเมืองเชียงใหม่ น้ำแกงกะทิหอมเครื่องเทศเข้มข้น ทั้งข้าวซอยเนื้อ ไก่ และหมูสะเต๊ะ',
      lat: 18.8015,
      lng: 99.0054,
      reviews: [
        { author: 'คนรักข้าวซอย', rating: 5, date: '5 วันที่แล้ว', text: 'น้ำแกงข้าวซอยกลมกล่อม เส้นนุ่มกำลังดี หมูสะเต๊ะน้ำจิ้มเข้มข้น' }
      ]
    },
    {
      id: 'rest-cei-chivit',
      name: 'ชีวิตธรรมดา คอฟฟี่เฮาส์',
      category: 'คาเฟ่',
      tags: ['คาเฟ่', 'ของหวาน'],
      province: 'เชียงราย',
      region: 'ภาคเหนือ',
      rating: 4.7,
      reviewCount: 3900,
      image: 'assets/cafe-mnp.jpg',
      address: '179 หมู่ 2 ซอย 3 ต.ริมกก อ.เมือง เชียงราย (ริมแม่น้ำกก)',
      hours: '09:00 - 21:00 น.',
      priceRange: '฿฿ (150 - 380 บาท)',
      description: 'คาเฟ่และบิสโทรบรรยากาศบ้านสีขาวสไตล์อังกฤษริมแม่น้ำกก ร่มรื่นด้วยสวนสวย เค้กโฮมเมดและกาแฟพรีเมียม',
      lat: 19.9248,
      lng: 99.8407,
      reviews: [
        { author: 'นทท.เชียงราย', rating: 5, date: '1 สัปดาห์ที่แล้ว', text: 'วิวริมแม่น้ำกกสวยมาก บรรยากาศเงียบสงบ เค้กแครอทอร่อยสุดๆ' }
      ]
    },

    // === Northeast (ภาคอีสาน: อุดรธานี, นครราชสีมา) ===
    {
      id: 'rest-udn-vt',
      name: 'วีที แหนมเนือง (สาขาใหญ่ อุดรฯ)',
      category: 'อาหารอีสาน',
      tags: ['อาหารอีสาน', 'อาหารไทย'],
      province: 'อุดรธานี',
      region: 'ภาคอีสาน',
      rating: 4.6,
      reviewCount: 7200,
      image: 'assets/somtum-esan.jpg',
      address: 'ถนนโพธิ์ศรี (หลังวัดโพธิสมภรณ์) อ.เมือง อุดรธานี',
      hours: '06:00 - 20:30 น.',
      priceRange: '฿฿ (120 - 300 บาท)',
      description: 'ต้นตำรับแหนมเนืองชื่อดังของอุดรธานี ผักสดสะอาด น้ำจิ้มสูตรเด็ด กุ้งพันอ้อย และปอเปี๊ยะทอดกรอบ',
      lat: 17.4115,
      lng: 102.7885,
      reviews: [
        { author: 'คนอุดรชวนชิม', rating: 5, date: '3 วันที่แล้ว', text: 'แหนมเนืองเสิร์ฟไว ผักสดกรอบมาก ซื้อชุดของฝากกลับกรุงเทพฯ ประจำ' }
      ]
    },
    {
      id: 'rest-nma-banmai',
      name: 'บ้านไม้ชายน้ำ (ปากช่อง เขาใหญ่)',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารอีสาน'],
      province: 'นครราชสีมา',
      region: 'ภาคอีสาน',
      rating: 4.5,
      reviewCount: 5400,
      image: 'assets/thai-kruabanna.jpg',
      address: '21 หมู่บ้านเกาะแก้ว ถนนมิตรภาพ อ.ปากช่อง นครราชสีมา',
      hours: '10:00 - 21:00 น.',
      priceRange: '฿฿ (150 - 350 บาท)',
      description: 'ร้านอาหารไทยพื้นบ้านริมลำตะคองที่ตกแต่งด้วยของสะสมโบราณหายาก เมนูแนะนำคือหมี่โคราช แกงคั่วเห็ดเผาะ และส้มตำ',
      lat: 14.6973,
      lng: 101.4080,
      reviews: [
        { author: 'เที่ยวเขาใหญ่', rating: 5, date: '6 วันที่แล้ว', text: 'มุมถ่ายรูปของโบราณเยอะมาก อาหารไทยรสชาติดี บรรยากาศริมน้ำเย็นสบาย' }
      ]
    },

    // === Central / East / West (อยุธยา, พัทยา, หัวหิน) ===
    {
      id: 'rest-aya-tonnam',
      name: 'กุ้งเผาต้นน้ำ ริเวอร์วิว',
      category: 'อาหารทะเล',
      tags: ['อาหารทะเล', 'อาหารไทย'],
      province: 'พระนครศรีอยุธยา',
      region: 'ภาคกลาง/ตะวันออก/ตะวันตก',
      rating: 4.5,
      reviewCount: 3100,
      image: 'assets/thai-kruabanna.jpg',
      address: '26/7 หมู่ 6 ต.บ้านเลน อ.บางปะอิน พระนครศรีอยุธยา',
      hours: '10:00 - 20:30 น.',
      priceRange: '฿฿฿ (300 - 900 บาท)',
      description: 'ร้านกุ้งแม่น้ำเผาเตาถ่านริมแม่น้ำเจ้าพระยา กุ้งตัวโตมันเยิ้ม น้ำจิ้มซีฟู้ดรสแซ่บ ใกล้พระราชวังบางปะอิน',
      lat: 14.2342,
      lng: 100.5752,
      reviews: [
        { author: 'สายกุ้งเผา', rating: 5, date: '4 วันที่แล้ว', text: 'กุ้งแม่น้ำเผามันเยิ้มเต็มหัว เนื้อเด้งหวาน วิวริมน้ำเจ้าพระยาดีมากครับ' }
      ]
    },
    {
      id: 'rest-cbi-mumaroi',
      name: 'มุมอร่อย (สาขานาเกลือ พัทยา)',
      category: 'อาหารทะเล',
      tags: ['อาหารทะเล', 'อาหารไทย'],
      province: 'ชลบุรี',
      region: 'ภาคกลาง/ตะวันออก/ตะวันตก',
      rating: 4.5,
      reviewCount: 8900,
      image: 'assets/thai-kruabanna.jpg',
      address: 'ซอยนาเกลือ 4 บางละมุง พัทยา ชลบุรี',
      hours: '10:30 - 22:30 น.',
      priceRange: '฿฿฿ (250 - 700 บาท)',
      description: 'ร้านอาหารทะเลวิวทะเลสุดปังแห่งพัทยา ปูม้านึ่ง กะหล่ำปลีทอดน้ำปลา และหอยนางรมสดพร้อมวิวพระอาทิตย์ตก',
      lat: 12.9712,
      lng: 100.9135,
      reviews: [
        { author: 'พัทยาเลิฟเวอร์', rating: 5, date: '2 วันที่แล้ว', text: 'นั่งโซนริมทะเลลมเย็นสบาย อาหารทะเลสดทุกจาน กะหล่ำปลีทอดน้ำปลาห้ามพลาด' }
      ]
    },
    {
      id: 'rest-pkn-jaekhiao',
      name: 'เจ๊เขียว ซีฟู้ด (เขาตะเกียบ หัวหิน)',
      category: 'อาหารทะเล',
      tags: ['อาหารทะเล', 'อาหารไทย'],
      province: 'ประจวบคีรีขันธ์',
      region: 'ภาคกลาง/ตะวันออก/ตะวันตก',
      rating: 4.5,
      reviewCount: 4700,
      image: 'assets/thai-stirfry.jpg',
      address: '42 ซอยตะเกียบ 7 ต.หนองแก อ.หัวหิน ประจวบคีรีขันธ์',
      hours: '10:00 - 21:30 น.',
      priceRange: '฿฿฿ (250 - 650 บาท)',
      description: 'ร้านซีฟู้ดชื่อดังติดทะเลเขาตะเกียบ ปูม้านึ่งสดหวาน กรรเชียงปูผัดพริกขี้หนูสวน และต้มยำรวมมิตรน้ำข้น',
      lat: 12.5452,
      lng: 99.9754,
      reviews: [
        { author: 'ทริปหัวหิน', rating: 5, date: '5 วันที่แล้ว', text: 'อาหารออกไว สดมาก กรรเชียงปูเน้นๆ นั่งรับลมทะเลชิลล์สุดๆ' }
      ]
    },

    // === South (ภาคใต้: ภูเก็ต, หาดใหญ่) ===
    {
      id: 'rest-hkt-tukabkhao',
      name: 'ตู้กับข้าว (Tu Kab Khao ภูเก็ต)',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารทะเล'],
      province: 'ภูเก็ต',
      region: 'ภาคใต้',
      rating: 4.7,
      reviewCount: 6100,
      image: 'assets/thai-stirfry.jpg',
      address: '8 ถนนพังงา ต.ตลาดใหญ่ อ.เมือง ภูเก็ต (ย่านเมืองเก่า)',
      hours: '11:00 - 21:00 น.',
      priceRange: '฿฿฿ (200 - 550 บาท)',
      description: 'ร้านอาหารพื้นเมืองภูเก็ตในตึกชิโนโปรตุกีสสุดคลาสสิก แกงปูใบชะพลู หมูฮ้องภูเก็ต และใบเหลียงผัดไข่',
      lat: 7.8827,
      lng: 98.3887,
      reviews: [
        { author: 'คนภูเก็ตแท้', rating: 5, date: '1 วันที่แล้ว', text: 'หมูฮ้องนุ่มละลายในปาก แกงปูใบชะพลูเข้มข้นมาก ร้านตกแต่งสวยบริการประทับใจ' }
      ]
    },
    {
      id: 'rest-hkt-meetonpoe',
      name: 'หมี่ต้นโพธิ์ (วงเวียนหอนาฬิกา ภูเก็ต)',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารทะเล'],
      province: 'ภูเก็ต',
      region: 'ภาคใต้',
      rating: 4.4,
      reviewCount: 3800,
      image: 'assets/thai-stirfry.jpg',
      address: '214/7-8 ถนนภูเก็ต ต.ตลาดใหญ่ อ.เมือง ภูเก็ต',
      hours: '09:00 - 18:30 น.',
      priceRange: '฿ (70 - 150 บาท)',
      description: 'หมี่ฮกเกี้ยนผัดสูตรต้นตำรับภูเก็ตกว่า 70 ปี เส้นเหลืองกลมผัดน้ำซุปเข้มข้นใส่กุ้ง หมึก และไข่ลวกเยิ้มๆ',
      lat: 7.8860,
      lng: 98.3950,
      reviews: [
        { author: 'สายกินเมืองเก่า', rating: 4, date: '6 วันที่แล้ว', text: 'หมี่ฮกเกี้ยนใส่ไข่หอมมาก สั่งคู่กับห่อหมกภูเก็ตคือลงตัวที่สุด' }
      ]
    },
    {
      id: 'rest-sgk-chokdee',
      name: 'โชคดีแต่เตี้ยม (หาดใหญ่)',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'ฟาสต์ฟู้ด'],
      province: 'สงขลา',
      region: 'ภาคใต้',
      rating: 4.5,
      reviewCount: 7900,
      image: 'assets/thai-stirfry.jpg',
      address: '58/25 ถนนละม้ายสงเคราะห์ อ.หาดใหญ่ จ.สงขลา',
      hours: '06:00 - 11:30 น. / 17:00 - 21:00 น.',
      priceRange: '฿฿ (100 - 250 บาท)',
      description: 'ร้านติ่มซำและบักกุ๊ดเต๋ชื่อดังอันดับหนึ่งของหาดใหญ่ เข่งนึ่งร้อนๆ หลากหลายหน้า พร้อมซุปกระดูกหมูยาจีนหอมกรุ่น',
      lat: 7.0118,
      lng: 100.4735,
      reviews: [
        { author: 'เด็กหาดใหญ่', rating: 5, date: '3 วันที่แล้ว', text: 'ติ่มซำนึ่งใหม่สดทุกเข่ง บักกุ๊ดเต๋ซดร้อนๆ ตอนเช้าคือดีมากครับ' }
      ]
    },
    {
      id: 'rest-bkk-burger',
      name: 'Prime Skillet & Burger (ทองหล่อ)',
      category: 'ฟาสต์ฟู้ด',
      tags: ['ฟาสต์ฟู้ด'],
      province: 'กรุงเทพฯ',
      region: 'กรุงเทพฯ',
      rating: 4.8,
      reviewCount: 730,
      image: 'assets/hero-steak.jpg',
      address: 'ทองหล่อ ซอย 13 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ',
      hours: '11:30 - 23:00 น.',
      priceRange: '฿฿฿ (250 - 590 บาท)',
      description: 'สเต๊กเนื้อริบอายกระทะร้อนและคราฟท์เบอร์เกอร์เนื้อดรายเอจฉ่ำๆ เสิร์ฟพร้อมซอสโรสแมรี่สูตรโฮมเมด',
      lat: 13.7332,
      lng: 100.5818,
      reviews: [
        { author: 'คุณนักชิม (Foodie)', rating: 5, date: '1 สัปดาห์ที่แล้ว', text: 'เนื้อริบอายย่างแบบมีเดียมแรร์นุ่มชุ่มฉ่ำ กลิ่นโรสแมรี่หอมฟุ้งเลย' }
      ]
    }
  ],

  initialFavorites: ['rest-1', 'rest-3'],

  initialMyReviews: [
    {
      id: 'myrev-1',
      restaurantId: 'rest-4',
      restaurantName: 'ร้านครัวบ้านนา',
      rating: 5,
      date: '3 วันที่แล้ว',
      text: 'พล่ากุ้งแม่น้ำสมุนไพรหอมตะไคร้ กุ้งตัวโตเนื้อเด้ง อยู่ใกล้เดินทางสะดวกมาก'
    },
    {
      id: 'myrev-2',
      restaurantId: 'rest-bkk-burger',
      restaurantName: 'Prime Skillet & Burger (ทองหล่อ)',
      rating: 5,
      date: '1 สัปดาห์ที่แล้ว',
      text: 'เนื้อริบอายย่างแบบมีเดียมแรร์นุ่มชุ่มฉ่ำ กลิ่นโรสแมรี่หอมฟุ้งเลย'
    }
  ]
};
