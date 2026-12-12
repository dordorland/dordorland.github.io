/* 花園探索地圖的六個區域。
   x / y 是圖示在電腦版橫式地圖上的位置，mx / my 是手機版直式地圖上的位置（百分比，0–100）。
   programs 對應 programs.js 的 id；journal 對應 journal.js 的分類 id。 */
window.GARDEN = window.GARDEN || {};
GARDEN.zones = [
  {
    id: 'seed', name: '種子園', en: 'Human Design', icon: 'seed', x: 18.1, y: 46.7, mx: 26.7, my: 30,
    themes: ['人類圖', '自我認識', '天賦', '決策', '生命節奏'],
    intro: '每一顆種子都帶著自己的樣子。在種子園，我們用人類圖慢慢認識自己的天賦、做決定的方式，和屬於你的生命節奏。',
    practice: {
      title: '觀察一個「說好」的瞬間',
      steps: ['回想今天你答應的一件事。', '那一刻，身體是放鬆、緊縮，還是沒什麼感覺？', '不用評價，只要記下來。這是認識自己決策方式的第一步。']
    },
    programs: ['hd-reading', 'hd-boardgame', 'hd-parenting', 'hd-workshop', 'hd-nav'],
    journal: 'seedlab'
  },
  {
    id: 'herb', name: '香草園', en: 'Ayurveda & Self-care', icon: 'herb', x: 43.8, y: 23.3, mx: 50, my: 10.9,
    themes: ['阿育吠陀', '身體覺察', '季節節律', '身心自我照顧'],
    intro: '香草園裡有芳香植物，還有跟著季節調整的生活照顧。在這裡，照顧身體就是照顧內在花園的土壤。',
    practice: {
      title: '一杯溫熱的飲品',
      steps: ['為自己泡一杯溫熱的茶。', '雙手捧著杯子，感受溫度慢慢傳到掌心。', '小口喝，留意身體此刻最想要的是什麼。']
    },
    programs: ['ayurveda-life'],
    journal: 'herb'
  },
  {
    id: 'candle', name: '燭光小屋', en: 'Candle & Ritual', icon: 'candle', x: 73.8, y: 27.8, mx: 73.3, my: 45.5,
    themes: ['製燭', '香氣', '創作', '生活儀式'],
    intro: '木頭小屋裡有溫暖的燭光。用天然精油和草藥做一顆蠟燭，也為自己的日子留一個小小的儀式。',
    practice: {
      title: '點亮一個小儀式',
      steps: ['點一盞燭光，或打開一盞溫暖的小燈。', '說出一句今天想對自己說的話。', '靜靜看著光三次呼吸，再吹熄或關燈。']
    },
    programs: ['candle-class'],
    shop: true,
    journal: 'candle'
  },
  {
    id: 'sound', name: '聲音花園', en: 'Sound & Mantra', icon: 'sound', x: 25, y: 77.8, mx: 26.7, my: 60.9,
    themes: ['梵唱', '水晶缽', '呼吸', '冥想'],
    intro: '聲音花園裡有梵唱、水晶缽和呼吸。也有親子場、照顧者支持與社區共好的聲音聚會。',
    practice: {
      title: '五分鐘的哼唱',
      steps: ['找一個舒服的坐姿，閉上眼睛。', '吸氣，吐氣時輕輕哼出「嗯——」的聲音。', '感受聲音在胸口和喉嚨的震動，重複五分鐘。']
    },
    programs: ['chanting'],
    journal: 'voice'
  },
  {
    id: 'roots', name: '根系森林', en: 'Subconscious Exploration', icon: 'roots', x: 50.3, y: 62.2, mx: 71.7, my: 77.3,
    themes: ['催眠', '潛意識', '自由書寫', '內在信念探索'],
    intro: '大樹的力量來自看不見的根。在根系森林，我們透過催眠陪伴和自由書寫，溫柔地看見潛意識裡的信念。',
    practice: {
      title: '十分鐘自由書寫',
      steps: ['準備紙筆，設定十分鐘。', '從「此刻我感覺……」開始寫，手不要停。', '寫完不用重讀，對自己說聲謝謝就好。']
    },
    programs: ['hypnosis'],
    journal: 'notes'
  },
  {
    id: 'birth', name: '生命孕育園', en: 'Birth & Nurturing', icon: 'birth', x: 82.5, y: 66.7, mx: 28.3, my: 91.8,
    themes: ['孕產陪伴', '產前教育', '育兒育己', '女性生命轉變'],
    intro: '花苞需要時間，新生命也是。在生命孕育園，陪伴懷孕中的媽媽與家人，也陪每一個正在育兒、育己的人。',
    practice: {
      title: '把手放在身上',
      steps: ['把一隻手放在胸口，一隻手放在腹部。', '感受手心的溫度和呼吸的起伏。', '在心裡對自己說：「我在這裡，我陪著你。」']
    },
    programs: ['birth-trial', 'birth-blessing', 'birth-care', 'hd-parenting'],
    journal: 'birth'
  }
];
