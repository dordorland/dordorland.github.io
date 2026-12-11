/* 花園日誌。第二階段會加入文章列表、分類篩選和搜尋。
   文章之後放在 posts 裡，每篇一段 { id, title, date, categories: ['diary', ...], summary, url }。 */
window.GARDEN = window.GARDEN || {};
GARDEN.journal = {
  categories: [
    { id: 'diary',   name: 'Ryen 的花園日記', desc: '個人生命故事與生活觀察' },
    { id: 'notes',   name: '小園丁的灌溉筆記', desc: '自我照顧與覺察練習' },
    { id: 'seedlab', name: '種子觀察室', desc: '人類圖知識與生活實驗' },
    { id: 'herb',    name: '香草生活', desc: '阿育吠陀、芳香植物與生活照顧' },
    { id: 'candle',  name: '燭光日常', desc: '製燭、香氣與生活儀式' },
    { id: 'voice',   name: '花園裡的聲音', desc: '梵唱、水晶缽與漫步朵語 Podcast' },
    { id: 'birth',   name: '生命的孕育', desc: '孕產陪伴與育兒育己' },
    { id: 'together',name: '花園共好日誌', desc: '活動紀錄、社區合作與共創' }
  ],
  posts: []
};
