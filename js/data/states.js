/* 內在花園 Check-in 的五種狀態。
   新增一種狀態：複製一整段 { ... }，改 id（英文、不重複）和文字即可。
   plant 可用：seed（種子）、rest（休息的花）、season（換季）、sprout（嫩芽）、bloom（綻放）
   explore 裡的 zone 對應 zones.js 的 id，點了會打開花園地圖的那一區；
   沒有 zone 的項目，用 href 指到頁面上的區塊。 */
window.GARDEN = window.GARDEN || {};
GARDEN.states = [
  {
    id: 'seed', plant: 'seed',
    name: '等待發芽的種子',
    feel: '對未來有些迷惘，想更認識自己。',
    words: '種子不需要在還沒準備好的時候發芽。允許自己帶著好奇，慢慢探索。',
    task: '寫下三件讓你感到自在、有生命力的事情。',
    explore: [
      { label: '人類圖解讀', zone: 'seed' },
      { label: '人類圖 9 週導航課', zone: 'seed' }
    ]
  },
  {
    id: 'rest', plant: 'rest',
    name: '需要休息的花朵',
    feel: '最近有點疲憊，想好好照顧自己。',
    words: '花朵也有休息的季節。今天不必急著完成更多事情。',
    task: '為自己準備一杯溫熱的茶，放下手機，安靜坐五分鐘。',
    explore: [
      { label: '阿育吠陀生活練習', zone: 'herb' },
      { label: '水晶缽與梵唱', zone: 'sound' }
    ]
  },
  {
    id: 'season', plant: 'season',
    name: '正在換季的花園',
    feel: '正在經歷工作、關係或生命角色的轉變。',
    words: '換季不代表失去，有時候只是生命正在重新整理自己的空間。',
    task: '寫下目前想放下的一件事，以及想為自己保留的一件事。',
    explore: [
      { label: '自由書寫與潛意識探索', zone: 'roots' },
      { label: '生命轉變與孕產陪伴', zone: 'birth' }
    ]
  },
  {
    id: 'sprout', plant: 'sprout',
    name: '渴望生長的嫩芽',
    feel: '想學習、創作，為生活注入新的養分。',
    words: '讓好奇心帶領你，不需要每一份興趣都變成成就。',
    task: '安排十五分鐘，做一件單純讓自己感到喜悅的事。',
    explore: [
      { label: '製燭工作坊', zone: 'candle' },
      { label: '小園丁灌溉計畫', href: 'courses.html' }
    ]
  },
  {
    id: 'bloom', plant: 'bloom',
    name: '正在綻放的花朵',
    feel: '享受現在的生活，也想與他人分享。',
    words: '享受自己的花期，也讓這份喜悅自然流動。',
    task: '記錄今天值得感謝的一件小事，或分享一份祝福給他人。',
    explore: [
      { label: '花園聚會與共創活動', href: 'courses.html' },
      { label: '梵唱圈', zone: 'sound' }
    ]
  }
];
