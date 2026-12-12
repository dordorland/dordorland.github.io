/* 小園丁灌溉計畫：課程與活動。
   所有日期、地點、費用、名額都只填已經確定的資料；還不確定就留空，網站會顯示「籌備中」。
   欄位說明：
     id      英文代號，不重複（zones.js 會用到）
     zone    所屬花園區域：seed / herb / candle / sound / roots / birth
     form    參與形式：sow（播種體驗）/ water（灌溉練習）/ deep（深耕旅程）
     status  open（開放報名／預約）/ soon（籌備中）
     photo   照片路徑（選填，沒有就顯示該區的植物插畫）
     when / where / price  日期時間、地點、費用；空字串會顯示「籌備中」
     link    報名按鈕要連到 links.js 的哪一個；btn 是按鈕文字
     more    「了解更多」展開後的內容（選填）

   ── 新增活動的範本：複製下面這一段，貼到清單裡（任何兩段之間），再把內容換掉 ──
  {
    id: 'candle-2027-01', zone: 'candle', form: 'sow', status: 'open',
    name: '活動名稱',
    intro: '一兩句話介紹這個活動。',
    when: '2027/1/18（六）14:00–16:30', where: '地點', price: '1,200 元',
    photo: 'img/programs/candle-2027-01.jpg',
    link: 'form', btn: '填表報名'
  },
   照片放進 img/programs/ 資料夾；報名連結如果是新的表單，先加進 links.js 再把 link 改成那個名字。 */
window.GARDEN = window.GARDEN || {};
GARDEN.forms = {
  sow:   { name: '播種體驗', desc: '適合第一次走進花園的小園丁' },
  water: { name: '灌溉練習', desc: '把自我照顧帶進日常生活' },
  deep:  { name: '深耕旅程', desc: '想進行系統性的內在探索' }
};
GARDEN.programs = [
  {
    id: 'hd-reading', zone: 'seed', form: 'sow', status: 'open',
    name: '人類圖解讀',
    intro: '一對一、雙人或親子解讀，約 3 小時。完整解讀你的人類圖，一起聊聊你在 13 月亮曆中的靈魂圖騰，並附贈一份人類圖解讀報告書。',
    when: '填表後約定時間', where: '線上・實體', price: '歡迎私訊詢問',
    link: 'hdform', btn: '填表報名',
    more: {
      who: '剛出社會、在職涯中卡住或想轉職的人；想認識自己、在生命中迷失的人；有孩子的爸爸媽媽；在關係中有衝突的伴侶。',
      items: ['完整人類圖解讀', '一起聊聊你在 13 月亮曆中的靈魂圖騰', '附贈一份人類圖解讀報告書']
    }
  },
  {
    id: 'hd-workshop', zone: 'seed', form: 'sow', status: 'soon',
    name: '人類圖主題工作坊',
    intro: '約 2.5 小時的團體工作坊，從一個生活主題輕鬆認識人類圖。也歡迎企業合作。',
    when: '', where: '', price: '1,111 元', priceNote: '企業合作依合作方式報價',
    link: 'form', btn: '報名',
    more: {
      who: '想輕鬆認識人類圖、從一個生活主題開始的人。',
      label: '舉辦過的主題',
      items: ['親子教養工作坊', '人類圖育兒育己工作坊', '個體人工作坊', '人類圖職場工作坊', '大學生職涯探索工作坊']
    }
  },
  {
    id: 'candle-class', zone: 'candle', form: 'sow', status: 'soon',
    name: '精油手作蠟燭課', photo: 'img/candles/forest.jpg',
    intro: '6–8 人團體課，約 4 小時，含材料。用天然精油與藥草入燭，結合芳療背景，認識 5 種植物精油的功效與心靈作用。',
    when: '', where: '', price: '3,600 元',
    link: 'form', btn: '報名',
    more: {
      who: '想做蠟燭支持自己、喜歡天然精油與藥草入燭、重視永續環保的人。',
      items: ['製作裸燭、酥油裸燭、大豆蠟燭，學會分辨蠟材、運用天然元素', '製燭時的調頻與自主心法', '結合芳療背景，認識 5 種植物精油的功效與心靈作用'],
      note: '舊生福利：定期舉辦製燭派對，只要付場地費和材料費，就能回來複習、帶蠟燭回家。不少學員後來開始販售自己的蠟燭，用創作支持自己和身邊的人。'
    }
  },
  {
    id: 'chanting', zone: 'sound', form: 'sow', status: 'soon',
    name: '梵唱與水晶缽體驗',
    intro: '用聲音、呼吸與冥想陪伴自己。未來也會有親子場、照顧者支持與社區共好場次。',
    when: '', where: '', price: '',
    link: 'line', btn: '私訊詢問'
  },
  {
    id: 'ayurveda-life', zone: 'herb', form: 'water', status: 'soon',
    name: '阿育吠陀生活課',
    intro: '認識身體與季節的節律，把簡單的自我照顧帶進每一天。',
    when: '', where: '', price: '',
    link: 'line', btn: '私訊詢問'
  },
  {
    id: 'garden-gathering', zone: 'sound', form: 'water', status: 'soon',
    name: '定期花園聚會',
    intro: '聲音練習、自由書寫與分享，讓小園丁們定期回來，互相灌溉。',
    when: '', where: '', price: '',
    link: 'line', btn: '私訊詢問'
  },
  {
    id: 'hd-nav', zone: 'seed', form: 'deep', status: 'open',
    name: '人類圖 9 週導航課',
    intro: '9 週、9 + 1 堂，含一堂實體課。把人類圖真正用在生活裡，甚至長成助人志業。',
    when: '歡迎私訊詢問下一期', where: '線上＋一堂實體課', price: '12,800 元', priceNote: '之後會調漲',
    link: 'form', btn: '報名',
    more: {
      who: '想把人類圖真正用在生活裡，甚至長成助人志業的人。',
      items: ['能量類型、九大能量中心、通道閘門概論', '內在權威、策略、人生角色', '用 Ikigai（生之義）五大支柱，對焦靈魂真正想做的事', '探索愛的閘門：怎麼愛自己、在關係裡怎麼相處'],
      note: '實體課一起討論如何創造自己的品牌，並共同推出一場工作坊。另加贈兩堂職人講座：活出自身設計的講師分享人類圖實踐與志業故事，以及阿育吠陀呼吸課。'
    }
  },
  {
    id: 'hypnosis', zone: 'roots', form: 'deep', status: 'open',
    name: '個別催眠陪伴',
    intro: '一對一催眠，陪你溫柔看見潛意識裡的課題。團體催眠會在主題工作坊中進行。',
    when: '私訊約定時間', where: '', price: '2,222 元', priceNote: '一對一',
    link: 'line', btn: '私訊預約',
    more: {
      who: '帶著個人創傷議題的女性（例如強迫症、路怒症、生產創傷）；想做催眠生產、冥想放鬆、內在小孩療癒，或探索原生家庭、關係、職涯的人。',
      items: ['一對一催眠，陪你看見潛意識裡的課題', '團體催眠在主題工作坊中進行，例如「蛻變女人圈」', '過去「溫柔孕育工作坊」帶領胎內療癒團體催眠，回溯在母親子宮裡的孕育旅程，重新出生一次']
    }
  },
  {
    id: 'birth-care', zone: 'birth', form: 'deep', status: 'open',
    name: '孕產陪伴',
    intro: '陪伴懷孕中的媽媽擁有穩定安心的孕期，建立正向、自信的生產方式。準爸爸也可以一起參與。',
    when: '私訊詢問', where: '', price: '16,800 元',
    link: 'line', btn: '私訊詢問',
    more: {
      who: '正在懷孕，希望擁有穩定安心的孕期，建立正向、自信生產方式的女性。',
      items: ['孕期知識、生產準備、產後照顧、新生兒照護技巧', '每堂課都有覺知孕育瑜伽、梵唱、視覺心像冥想引導', '寶寶靈魂入駐 120 天祝福儀式（一堂）', '產前教育課（兩堂）：準爸爸一起了解生產過程，學會在待產和生產時實際支持媽媽']
    }
  }
];
