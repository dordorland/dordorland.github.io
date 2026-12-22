# DorDorLand 柔育花園 × Inner Work

網址：https://dordorland.github.io/

這個網站是靜態網頁，放在 GitHub Pages 上。不需要安裝任何工具，也不需要「建置」：檔案推上 `main` 分支，大約一分鐘後網站就會更新。

## 檔案在哪裡

```
index.html            首頁：介紹、三條小徑、近期活動、蘊心燭、Podcast、常見問題
courses.html          課程與陪伴（內容來自 js/data/programs.js）
candles.html          蘊心燭品項頁
cart.html             購物籃（只整理訂單，不收款）
garden.html           花園練習：Check-in、花園地圖、7 日護照、我的植物
css/garden.css        設計系統（色票、字體）和花園練習的樣式
css/site.css          首頁、課程頁、購物籃的排版
js/home.js 等         互動邏輯（通常不用改）
js/data/              ← 平常更新內容，只要改這裡
  links.js            LINE、IG、FB、報名表單、Podcast 連結
  programs.js         課程與活動；最下面的 groups 是「三條小徑」的分類
  events.js           近期活動（有日期的場次，過期自動收起）
  shop.js             購物籃的商品與價格（candles.html 的價格要一起改）
  states.js           內在花園 Check-in 的五種狀態
  zones.js            花園地圖的六個區域
  passport.js         7 日灌溉護照的任務與祝福文字
  journal.js          花園日誌的分類（文章第二階段加入）
img/                  圖片
```

改完 `js/data/` 或 `css/` 裡的檔案後，請把每個 .html 檔裡的 `?v=` 後面的版本號改成新的（例如今天的日期加一個英文字母），訪客的瀏覽器才會抓到新版本。

## 常見更新

### 填上一個連結
打開 `js/data/links.js`，把 `''` 換成網址，例如：

```js
line: 'https://lin.ee/xxxxxx',
```

網站上所有用到這個連結的按鈕都會一起生效。Podcast 的連結還沒填的時候，按鈕會自動隱藏。

### 新增或更新一堂課程、活動
打開 `js/data/programs.js`，複製一整段 `{ ... }` 貼在清單裡，再修改內容：

- `zone`：屬於哪個花園區域（`seed` 種子園、`herb` 香草園、`candle` 燭光小屋、`sound` 聲音花園、`roots` 根系森林、`birth` 生命孕育園）
- `form`：參與形式（`sow` 播種體驗、`water` 灌溉練習、`deep` 深耕旅程）
- `status`：`open` 是開放報名或預約，`soon` 是籌備中
- `when`、`where`、`price`：還沒確定就留空 `''`，網站會顯示「籌備中」
- `photo`：課程照片（選填），例如 `'img/programs/candle.jpg'`。沒有照片時會顯示該區的植物插畫
- `link`：報名按鈕要用 `links.js` 裡的哪個連結

如果要讓課程出現在花園地圖某一區的「相關課程」裡，還要把它的 `id` 加進 `zones.js` 那一區的 `programs` 清單。

### 新增一種內在花園狀態，或修改灌溉任務
打開 `js/data/states.js`，複製一段再修改。`plant` 決定插圖，可以用 `seed`、`rest`、`season`、`sprout`、`bloom`。如果需要新的植物插畫，要在 `js/garden.js` 的 `PLANTS` 裡加一個畫法。

### 修改 7 日護照的任務
打開 `js/data/passport.js` 直接改文字。每天的 `id`（`d1`～`d7`）是用來記住訪客完成紀錄的，不要改；改了，訪客原本的紀錄就會對不上。

### 新增花園日誌文章（第二階段）
文章會放在 `js/data/journal.js` 的 `posts` 裡，一篇一段：

```js
{ id: 'first-post', title: '標題', date: '2026-12-20',
  categories: ['diary', 'notes'], summary: '一兩句摘要', url: 'journal/first-post.html' }
```

`categories` 可以放多個分類 id。花園地圖每一區會自動顯示該分類最新的三篇文章。

### 只要給四樣東西，就能加一個新活動
活動名稱、日期、價格、照片、報名連結。`js/data/programs.js` 最上面有一段可以直接複製的範本，照著填就好，版面不用動。照片放進 `img/programs/`（寬 1200px 以內、200KB 左右最剛好）。

### 我的一株植物：植物種類、生長階段、灌溉方向
打開 `js/data/plants.js`：

- `species`：植物種類。新增一種就複製一段，`shape` 可以用 `daisy`（雛菊）、`lavender`（薰衣草穗）、`rose`（小玫瑰），再改顏色
- `stages`：生長階段，`min` 是澆水幾次後進到這一階段。植物不會枯萎，也沒有懲罰
- `directions`：「今天，我想如何灌溉自己？」的選項
- `welcome`：小園丁隔天以後再回來時看到的歡迎文字

Check-in 的練習、花園地圖每一區的免費練習、7 日護照的每一天，完成後都會幫植物澆一次水。

### 給 IG 用的連結
在 IG 分享某個主題時，可以直接把讀者帶到花園裡對應的角落：

| 想帶去哪裡 | 連結 |
|---|---|
| 種子園（人類圖） | `https://dordorland.github.io/#zone-seed` |
| 香草園（阿育吠陀） | `https://dordorland.github.io/#zone-herb` |
| 燭光小屋（製燭） | `https://dordorland.github.io/#zone-candle` |
| 聲音花園（梵唱、水晶缽） | `https://dordorland.github.io/#zone-sound` |
| 根系森林（催眠、自由書寫） | `https://dordorland.github.io/#zone-roots` |
| 生命孕育園（孕產陪伴） | `https://dordorland.github.io/#zone-birth` |
| 今天的內在花園 Check-in | `https://dordorland.github.io/#checkin` |
| 直接選好某個狀態 | `#checkin-seed`、`#checkin-rest`、`#checkin-season`、`#checkin-sprout`、`#checkin-bloom` |
| 7 日灌溉護照 | `https://dordorland.github.io/#passport` |
| 我的一株植物 | `https://dordorland.github.io/#my-plant` |

花園地圖每一區打開後，也有「複製這個角落的連結」按鈕。

## 存在訪客瀏覽器裡的資料

網站不會收集或上傳任何資料。7 日護照的完成紀錄和收藏的灌溉任務，只存在訪客自己的瀏覽器（localStorage）：

- `dordorland.passport.v1`：7 日護照完成紀錄
- `dordorland.savedTasks.v1`：收藏的灌溉任務
- `dordorland.myPlant.v1`：我的一株植物（名字、種類、灌溉紀錄、園丁日記）。小園丁可以自己匯出成文字檔，或按「重新播種」清除

如果瀏覽器不允許保存（例如無痕模式），網站一樣可以使用，只是關掉頁面後會重新開始，頁面上也會顯示提示。

## 設計系統

色票、字體、間距、圓角都寫在 `css/garden.css` 最上面的 `:root` 裡：

| 名稱 | 色碼 | 變數 |
|---|---|---|
| 種子白 | #F5F0E5 | `--seed` |
| 嫩芽綠 | #B5C1A4 | `--sprout` |
| 花園綠 | #778B65 | `--garden` |
| 土壤棕 | #AD9078 | `--soil` |
| 花瓣粉 | #D9B6AE | `--petal` |
| 深森林綠 | #455442 | `--forest` |

內文使用較深的 `--ink`，確保文字對比清楚。動畫在系統開啟「減少動態效果」時會全部停止。

## 本機預覽

在網站資料夾開一個靜態伺服器（例如 VS Code 的 Live Server），再打開 `http://localhost:埠號/`。不建議直接雙擊打開 `index.html`，有些瀏覽器會限制本機檔案的儲存功能。

## 版本與備份

- 改版前的網站：git 標籤 `backup-before-garden-redesign`
- 改版開發分支：`garden-redesign`
- 手帳感視覺、我的一株植物：分支 `garden-polish`

## 第三階段預留

會員、跨裝置同步、活動紀錄、社群等功能需要後端服務，目前不開發。資料都已經拆在 `js/data/` 裡，localStorage 的 key 也都帶有版本號（`.v1`），日後要搬到雲端時，可以照這些 key 轉移紀錄。
