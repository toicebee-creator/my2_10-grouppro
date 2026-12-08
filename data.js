// Default dataset & SVG category icons for FoodReview

window.FOODREVIEW_DATA = {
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
    {
      id: 'rest-1',
      name: 'M.N.P Café 2/5',
      category: 'คาเฟ่',
      tags: ['คาเฟ่', 'ของหวาน'],
      rating: 4.8,
      reviewCount: 2500,
      distanceKm: 1.2,
      image: 'assets/cafe-mnp.jpg',
      address: 'ซอยสุขุมวิท 39 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ',
      hours: '08:00 - 20:00 น.',
      priceRange: '฿฿ (120 - 300 บาท)',
      description: 'คาเฟ่สไตล์มินิมอลโทนอบอุ่นท่ามกลางสวนสีเขียว มีทั้งเมล็ดกาแฟคั่วพิเศษ ชาเขียวมัทฉะพรีเมียม เบเกอรี่โฮมเมด และมุมถ่ายรูปสวยทุกมุม',
      mapX: 21,
      mapY: 45,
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
      rating: 4.7,
      reviewCount: 1800,
      distanceKm: 2.1,
      image: 'assets/thai-stirfry.jpg',
      address: 'ถนนบรรทัดทอง แขวงวังใหม่ เขตปทุมวัน กรุงเทพฯ',
      hours: '11:00 - 22:30 น.',
      priceRange: '฿฿ (150 - 450 บาท)',
      description: 'ร้านอาหารไทยรสจัดจ้านถึงเครื่อง เมนูซิกเนเจอร์คือหอยเชลล์ผัดฉ่ากระทะร้อนและกุ้งแม่น้ำคั่วพริกเกลือ วัตถุดิบทะเลสดใหม่ทุกวัน',
      mapX: 70,
      mapY: 70,
      lat: 13.7429,
      lng: 100.5236,
      featuredWeekly: true,
      reviews: [
        { author: 'บอส กินจุ', rating: 5, date: 'เมื่อวาน', text: 'หอยเชลล์ผัดฉ่าเด็ดมาก หอมพริกไทยอ่อน รสชาติเข้มข้น กินกับข้าวสวยร้อนๆ คือที่สุด' },
        { author: 'พลอยใส ชอบชิม', rating: 4, date: '4 วันที่แล้ว', text: 'อาหารออกไว พนักงานบริการดี ช่วงเย็นคนค่อนข้างเยอะแต่รอไม่นานครับ' }
      ]
    },
    {
      id: 'rest-3',
      name: 'Sweet Time Dessert',
      category: 'ของหวาน',
      tags: ['ของหวาน', 'คาเฟ่'],
      rating: 4.9,
      reviewCount: 1100,
      distanceKm: 3.3,
      image: 'assets/strawberry-bingsu.jpg',
      address: 'สยามสแควร์ ซอย 7 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ',
      hours: '11:30 - 22:00 น.',
      priceRange: '฿฿ (140 - 290 บาท)',
      description: 'บิงซูเกล็ดหิมะรสนมสดละลายในปาก ท็อปด้วยสตรอว์เบอร์รีสดลูกโต วิปครีมโฮมเมด และซอสสตรอว์เบอร์รีสูตรเฉพาะของทางร้าน',
      mapX: 43,
      mapY: 20,
      lat: 13.7445,
      lng: 100.5341,
      featuredWeekly: true,
      reviews: [
        { author: 'มิ้นท์ เลิฟสตรอว์เบอร์รี', rating: 5, date: '3 วันที่แล้ว', text: 'สตรอว์เบอร์รีลูกใหญ่หวานฉ่ำ ตัวน้ำแข็งไสนมนุ่มฟู ไม่หวานเลี่ยนเลยค่ะ' },
        { author: 'เจมส์ สายหวาน', rating: 5, date: '1 สัปดาห์ที่แล้ว', text: 'มากินกับเพื่อนแทบทุกอาทิตย์ โทสต์เนยสดก็อร่อยไม่แพ้บิงซู' }
      ]
    },
    {
      id: 'rest-4',
      name: 'ร้านครัวบ้านนา',
      category: 'อาหารไทย',
      tags: ['อาหารไทย', 'อาหารทะเล'],
      rating: 4.7,
      reviewCount: 1200,
      distanceKm: 0.8,
      image: 'assets/thai-kruabanna.jpg',
      address: 'ถนนพระราม 1 ซอยจุฬาฯ 12 เขตปทุมวัน กรุงเทพฯ',
      hours: '10:30 - 21:30 น.',
      priceRange: '฿฿ (100 - 320 บาท)',
      description: 'อาหารไทยพื้นบ้านรสชาติกลมกล่อม ยำกุ้งแม่น้ำสมุนไพรสด ต้มยำน้ำใส และเมนูกับข้าวพื้นถิ่นที่คัดสรรวัตถุดิบส่งตรงจากฟาร์ม',
      mapX: 55,
      mapY: 51,
      lat: 13.7458,
      lng: 100.5278,
      featuredWeekly: false,
      reviews: [
        { author: 'คุณนักชิม (Foodie)', rating: 5, date: '3 วันที่แล้ว', text: 'พล่ากุ้งแม่น้ำสมุนไพรหอมตะไคร้ กุ้งตัวโตเนื้อเด้ง อยู่ใกล้เดินทางสะดวกมาก' },
        { author: 'นัท พาเที่ยว', rating: 4, date: '6 วันที่แล้ว', text: 'ราคาเป็นกันเอง รสมือเหมือนทานอาหารบ้านคุณแม่เลยครับ' }
      ]
    },
    {
      id: 'rest-5',
      name: 'Kaze Sushi & Don',
      category: 'อาหารญี่ปุ่น',
      tags: ['อาหารญี่ปุ่น'],
      rating: 4.9,
      reviewCount: 860,
      distanceKm: 1.6,
      image: 'assets/sushi-set.svg',
      address: 'อารีย์ ซอย 4 ฝั่งเหนือ แขวงสามเสนใน เขตพญาไท กรุงเทพฯ',
      hours: '11:30 - 21:30 น.',
      priceRange: '฿฿฿ (280 - 690 บาท)',
      description: 'ซูชิและซาชิมิปลานำเข้าจากตลาดโทโยสุ สดหวานละลายในปาก ปั้นคำต่อคำโดยเชฟมากประสบการณ์',
      mapX: 48,
      mapY: 32,
      lat: 13.7796,
      lng: 100.5446,
      featuredWeekly: false,
      reviews: [
        { author: 'เคนจิ ทาวน์', rating: 5, date: '4 วันที่แล้ว', text: 'แซลมอนนิกิริเบิร์นไฟหอมมาก คุ้มค่าเกินราคาครับ' }
      ]
    },
    {
      id: 'rest-6',
      name: 'แซ่บนัว ริมทาง',
      category: 'อาหารอีสาน',
      tags: ['อาหารอีสาน'],
      rating: 4.6,
      reviewCount: 940,
      distanceKm: 1.4,
      image: 'assets/somtum-esan.jpg',
      address: 'ซอยรางน้ำ แขวงถนนพญาไท เขตราชเทวี กรุงเทพฯ',
      hours: '11:00 - 22:00 น.',
      priceRange: '฿ (60 - 180 บาท)',
      description: 'ส้มตำปลาร้าต้มสุกนัวถึงใจ คอหมูย่างเตาถ่านฉ่ำๆ และลาบเป็ดสูตรต้นตำรับอุดรฯ',
      mapX: 30,
      mapY: 74,
      lat: 13.7589,
      lng: 100.5398,
      featuredWeekly: false,
      reviews: [
        { author: 'สายแซ่บ 100%', rating: 5, date: '2 วันที่แล้ว', text: 'ตำปูปลาร้าสั่งเผ็ดกลางกำลังดี คอหมูย่างนุ่มมาก น้ำจิ้มแจ่วเด็ดสุดๆ' }
      ]
    },
    {
      id: 'rest-7',
      name: 'Prime Skillet & Burger',
      category: 'ฟาสต์ฟู้ด',
      tags: ['ฟาสต์ฟู้ด'],
      rating: 4.8,
      reviewCount: 730,
      distanceKm: 2.6,
      image: 'assets/hero-steak.jpg',
      address: 'ทองหล่อ ซอย 13 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ',
      hours: '11:30 - 23:00 น.',
      priceRange: '฿฿฿ (250 - 590 บาท)',
      description: 'สเต๊กเนื้อริบอายกระทะร้อนและคราฟท์เบอร์เกอร์เนื้อดรายเอจฉ่ำๆ เสิร์ฟพร้อมซอสโรสแมรี่สูตรโฮมเมด',
      mapX: 82,
      mapY: 58,
      lat: 13.7332,
      lng: 100.5818,
      featuredWeekly: false,
      reviews: [
        { author: 'คุณนักชิม (Foodie)', rating: 5, date: '1 สัปดาห์ที่แล้ว', text: 'เนื้อริบอายย่างแบบมีเดียมแรร์นุ่มชุ่มฉ่ำ กลิ่นโรสแมรี่หอมฟุ้งเลย' }
      ]
    },
    {
      id: 'rest-8',
      name: 'อ่าวไทยซีฟู้ด ริเวอร์ไซด์',
      category: 'อาหารทะเล',
      tags: ['อาหารทะเล', 'อาหารไทย'],
      rating: 4.7,
      reviewCount: 650,
      distanceKm: 3.0,
      image: 'assets/thai-kruabanna.jpg',
      address: 'ถนนเจริญนคร เขตคลองสาน กรุงเทพฯ',
      hours: '15:00 - 23:00 น.',
      priceRange: '฿฿฿ (220 - 650 บาท)',
      description: 'ซีฟู้ดสดเป็นๆ จากทะเลอ่าวไทย กุ้งเผาตัวใหญ่ ปูผัดผงกะหรี่ และหอยนางรมสดพร้อมเครื่องเคียงครบชุด',
      mapX: 78,
      mapY: 26,
      lat: 13.7245,
      lng: 100.5094,
      featuredWeekly: false,
      reviews: [
        { author: 'พลอยใส ชอบชิม', rating: 5, date: '5 วันที่แล้ว', text: 'น้ำจิ้มซีฟู้ดมะนาวแท้แซ่บมาก กุ้งสดเนื้อหวานครับ' }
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
      restaurantId: 'rest-7',
      restaurantName: 'Prime Skillet & Burger',
      rating: 5,
      date: '1 สัปดาห์ที่แล้ว',
      text: 'เนื้อริบอายย่างแบบมีเดียมแรร์นุ่มชุ่มฉ่ำ กลิ่นโรสแมรี่หอมฟุ้งเลย'
    }
  ]
};
