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
/* 以下內容整理自 Google 表單（2026-12-13 讀取）：
   人類圖綻光解讀預約、人類圖導航課第 04 期、人類圖桌遊課、人類圖育兒育己工作坊、朵嶼 x 製燭工作坊、孕產陪伴。
   匯款帳號等資訊只放在表單裡，不放在網站上。 */
GARDEN.programs = [
  {
    id: 'hd-reading', zone: 'seed', form: 'sow', status: 'open',
    photo: 'img/programs/hd-reading.jpg',
    name: '人類圖綻光解讀',
    intro: '一對一、雙人或親子解讀，約 3 小時、十個主題。朵朵會準備專屬你的人類圖圖檔和彩色解讀講義，陪你深入覺察自己的生命運作，愛上你的設計。',
    when: '填表後約時間（09:30、14:00、18:30 三個時段）', where: '線上 Zoom（附錄影檔）・實體限台南', price: '3,333 元', priceNote: '雙人或親子解讀 5,800 元',
    link: 'hdform', btn: '填表預約',
    more: {
      who: '剛出社會、在職涯中卡住或想轉職的人；想認識自己、在生命中迷失的人；有孩子的爸爸媽媽；在關係中有衝突的伴侶。',
      items: ['完整人類圖解讀，共十個主題', '個人客製彩色解讀講義（約 48 頁）', '一起聊聊你在 13 月亮曆中的靈魂圖騰', '雙人解讀：理解彼此先天的運作方式', '親子解讀：主要照顧者一起解讀，學習尊重孩子的設計'],
      note: '填表後會保留名額 2 天，完成付款才算預約成功。出生時間越精確越好，不確定的話可以到戶政事務所申請出生證明。'
    }
  },
  {
    id: 'hd-boardgame', zone: 'seed', form: 'sow', status: 'soon',
    photo: 'img/programs/hd-boardgame.jpg',
    name: '人類圖桌遊課',
    intro: '用世界上第一款人類圖桌遊「未來導航」，邊玩邊認識四大能量類型、內在權威與策略，也從遊戲裡明白怎麼和不同類型的人相處。當天會幫每個人做一張人體圖小立牌。',
    when: '', where: '台南・高雄（依場次）', price: '1,111 元', priceNote: '雙人 2,000 元；純桌遊場 800 元',
    link: 'hdgame', btn: '填表報名',
    more: {
      who: '想輕鬆認識人類圖的人，完全沒接觸過也可以。',
      label: '舉辦過的場地',
      items: ['高雄 不南藝術空間', '台南 YUMA 律動共享空間', '台南北區工作室'],
      note: '3 人成團，最多 6 人，一場約 4 小時。'
    }
  },
  {
    id: 'hd-parenting', zone: 'seed', form: 'sow', status: 'soon',
    photo: 'img/programs/hd-parenting.jpg',
    name: '人類圖育兒育己工作坊',
    intro: '透過人類圖理解孩子的獨特性，也重新認識自己、回顧自己的成長歷程。育兒也是育己，孩子從 0 歲成長，父母也從 0 歲開始學習當父母。',
    when: '', where: '', price: '1,111 元', priceNote: '雙人 1,980 元',
    link: 'hdparent', btn: '填表報名',
    more: {
      who: '有孩子的爸爸媽媽、準爸爸準媽媽、人類圖新手、想了解自己的人，以及對內在小孩與童年療癒有興趣的人。',
      label: '工作坊內容',
      items: ['為什麼要做人類圖孩童教養', '新世代的孩子', '人類圖除了育兒，也是育己', '從類型、人生角色、PHS 飲食環境看孩子的教養', '討論時間：帶著你的育兒問題來'],
      note: '約 3 小時，3 人成班、10 人滿班。人類圖課程常態開課，會不定期新增日期。'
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
    id: 'candle-class', zone: 'candle', form: 'sow', status: 'open',
    name: '朵嶼 x 製燭工作坊', photo: 'img/programs/candle-class.jpg',
    intro: '煮燭就像一道料理：融蠟、搗花草、調精油，用家裡的鍋具和瓦斯爐「煮」一顆屬於你的蠟燭。芳療師帶你認識 5 種植物精油，課堂使用法國有機認證的芳療級純精油。',
    when: '新一期日期籌備中', where: '台南安南區', price: '3,600 元', priceNote: '雙人 6,800 元；舊學員複訓另有優惠',
    link: 'candleform', btn: '填表報名',
    more: {
      who: '想做蠟燭支持自己、喜歡天然精油與藥草入燭、想把蠟燭創作變成自己品牌的人。',
      items: ['用鍋具隔水「煮燭」，回家也能自己做', '搗藥草、花草，加入藥草粉與植物精油', '認識 5 種植物精油的功效與心靈作用', '沒有標準答案，打開五感調出你的香氣'],
      note: '一堂約 4 小時，最多 6 人。舊學員補貨 party：成本價 800 元、約 1.5–2 小時，下一場 12/31（四）10:00–12:00，在台南安南區朵嶼工作室。'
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
    id: 'birth-trial', zone: 'birth', form: 'sow', status: 'open',
    photo: 'img/programs/birth-trial.jpg',
    name: '單堂孕產教練體驗課',
    intro: '想先感受看看孕產陪伴是什麼樣子？一堂 1.5 小時的體驗課，可以私訊討論想聊的主題。',
    when: '填表後約時間', where: '私訊討論', price: '1,200 元', priceNote: '每人限一次',
    link: 'birthform', btn: '填表報名'
  },
  {
    id: 'birth-blessing', zone: 'birth', form: 'sow', status: 'open',
    photo: 'img/programs/birth-blessing.jpg',
    name: '產前祝福儀式',
    intro: '到宅舉行的產前祝福儀式，約 2 小時，可以邀請親友一起，為媽媽和寶寶獻上祝福。',
    when: '填表後約時間', where: '到宅', price: '3,333 元',
    link: 'birthform', btn: '填表報名'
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
    photo: 'img/programs/hd-nav.jpg',
    name: '人類圖 9 週導航課',
    intro: '9 + 1 週的線上深度課程，一週一堂，把人類圖真正用在日常的實驗裡。講師有醫護與催眠背景，會多解釋生理、心理與潛意識的關聯。',
    when: '每週一堂・平日 13:00–15:30（可討論）', where: 'Zoom 線上（附影音回放）', price: '12,800 元', priceNote: '2026 推廣價，2027 年調整為 19,800 元',
    link: 'hdnav', btn: '填表報名',
    more: {
      who: '想把人類圖真正用在生活裡，甚至長成助人志業的人。歡迎帶家人朋友的人類圖來上課。',
      items: ['官方人類圖 1–3 階：能量類型、九大能量中心、內在權威與策略、人生角色、通道迴路概論', '補充孩童教養、職場運用與靈性層面的結合', '生理、心理與潛意識的關聯，練習自我照顧與自我覺察', '協助學員開設品牌、推出個人服務與課程'],
      note: '每週討論上一堂課的生活覺察。填表後會保留名額 3 天，完成匯款才算報名完成。'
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
    photo: 'img/programs/birth-care.jpg',
    name: '孕產陪伴教練課',
    intro: '從懷孕陪伴到產後的實戰陪伴學習。每兩週一堂、每堂 2 小時，線上課加上實體產前教育課和產前祝福儀式，陪你擁有穩定安心的孕期，正向迎接生產。',
    when: '填表後討論上課時間', where: 'Zoom 線上（附錄影）＋實體課', price: '16,800 元', priceNote: '2026 年限定優惠；另有到宅生產教育課 1,200 元／2 小時',
    link: 'birthform', btn: '填表報名',
    more: {
      who: '正在懷孕，希望擁有穩定安心的孕期，建立正向、自信生產方式的媽媽。產前教育課需要伴侶一起參加。',
      items: ['每堂帶領覺知孕育瑜伽、冥想梵唱、呼吸練習', '從阿育吠陀體質了解孕期的身心與飲食照顧', '每個孕期媽媽和寶寶的身體變化，以及身心不適怎麼因應', '生產知識：產程啟動、疼痛管理、醫療措施、生產計劃書', '產後準備：泌乳、有寶寶後的生活和夫妻相處', '清理與轉化阻礙的信念，釋放恐懼，正向迎接生產', '2 次實體產前教育課＋產前祝福儀式，LINE 隨時發問'],
      note: '帶領者 Dorothy 朵朵：護理師、催眠師、人類圖工作者，受過阿育吠陀陪產員訓練，有嬰兒室護理工作經驗。'
    }
  }
];
/* 三條小徑：首頁的三欄和課程頁的分類。programs 是上面課程的 id，籌備中的課會自動移到「正在發芽」。 */
GARDEN.groups = [
  { id: 'candle', name: '燭光與手作', icon: 'candle', say: '想靜下來，用雙手做點什麼的時候。', programs: ['candle-class'],
    extra: [{ name: '蘊心燭', info: '五款精油蠟燭，150 元起', href: 'candles.html' }, { name: '客製能量蠟燭組合', info: '依你的出生日期量身調配，1,111 元', href: 'candles.html#custom' }], btn: '走進燭光小屋' },
  { id: 'birth', name: '孕育與陪伴', icon: 'birth', say: '懷孕了，或正在學著當爸媽的時候。', programs: ['birth-care', 'birth-trial', 'birth-blessing'], btn: '看孕產陪伴' },
  { id: 'self', name: '認識自己', icon: 'seed', say: '轉換跑道、對自己感到迷惘的時候。', programs: ['hd-reading', 'hd-nav', 'hypnosis'], btn: '從認識自己開始' }
];
