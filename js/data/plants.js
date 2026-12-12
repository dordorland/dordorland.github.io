/* 我的一株植物：植物種類、生長階段、灌溉方向。
   新增一種植物：在 species 複製一段 { ... }，改 id（英文、不重複）、name 和顏色。
     shape   花的畫法：daisy（雛菊）/ lavender（薰衣草穗）/ rose（小玫瑰）
     petal   花瓣顏色；center 花心顏色
   生長階段：min 是「灌溉幾次後」進到這個階段。植物永遠不會枯萎。
   灌溉方向：小園丁澆水前可以選的「今天想如何灌溉自己」。 */
window.GARDEN = window.GARDEN || {};
GARDEN.plants = {
  species: [
    { id: 'daisy',    name: '雛菊',   shape: 'daisy',    petal: '#FFFEFA', center: '#F6D57B', note: '自在、單純的喜悅' },
    { id: 'lavender', name: '薰衣草', shape: 'lavender', petal: '#C9B6D9', center: '#A893BF', note: '安定、好好休息' },
    { id: 'rose',     name: '小玫瑰', shape: 'rose',     petal: '#F28B7B', center: '#C4958B', note: '溫柔地愛自己' }
  ],
  stages: [
    { min: 0,  name: '等待發芽的種子' },
    { min: 1,  name: '冒出了嫩芽' },
    { min: 3,  name: '長出新的葉子' },
    { min: 6,  name: '結出小小的花苞' },
    { min: 10, name: '第一朵花開了' },
    { min: 20, name: '花開滿枝' }
  ],
  directions: [
    '為自己留下一點安靜的時間',
    '觀察自己的身體與情緒',
    '做一件喜歡的事',
    '透過書寫認識自己',
    '允許自己好好休息'
  ],
  welcome: '歡迎回來，親愛的小園丁。無論離開了多久，都可以從今天重新開始。'
};
