# nini家教網 — 多頁品牌形象官網實作計畫書 (`implementation_plan.md`)

> **階段模式聲明**：本文件屬於 **Planning Mode（規劃模式）** 產出，僅定義檔案架構、樣式系統、頁面區塊階層、原生腳本行為與圖片素材清單，**尚未動工建立任何 HTML、CSS 或 JavaScript 程式碼**。

---

## 1. 專案多頁檔案目錄結構樹

本專案嚴格遵守零建置（Zero-Build）純原生靜態網站規範，專案根目錄（`/Users/shu/Documents/github/Nini-Tutoring/`）檔案配置如下：

```text
Nini-Tutoring/
├── PRD.md                   # Phase 1 產品需求規格書（既有文件）
├── index.html               # 首頁：品牌價值、三大承諾、服務概覽、精選師資、LINE@ 導流
├── team.html                # 專業團隊：師資嚴選 3 關審核、陪讀教師網格、換師保障
├── services.html            # 服務項目：試教時間與費用計算專區、現金計費規則、陪讀內容與 4 步驟流程
├── contact.html             # 聯絡方式：官方 LINE@ QR Code、諮詢需求小幫手、預約 FAQ 手風琴
├── style.css                # 全站外部共用樣式表（含 :root 變數、Flexbox/Grid 與 RWD 斷點）
├── script.js                # 全站外部共用原生 JavaScript（手機版導覽選單開合與擴充架構）
└── img/                     # 全站專屬圖片素材目錄（僅存放靜態圖片）
    ├── hero-tutoring.png
    ├── habit-routine.png
    ├── trial-consultation.png
    ├── tutor-lin.png
    ├── tutor-chen.png
    ├── tutor-chang.png
    ├── tutor-huang.png
    └── line-qr-placeholder.png
```

### 架構與相依性護欄確認
- **嚴格檔案清單**：除既有 Git 控管檔案（`.git/`、`.gitattributes`）與 `PRD.md` 外，網站產出僅限 `index.html`、`team.html`、`services.html`、`contact.html`、`style.css`、`script.js` 與 `img/`。
- **零框架與零打包規範**：**絕無 `package.json`、`package-lock.json`、`node_modules/`、Tailwind、Bootstrap、Vite、Vue、React、Next.js 或任何前端框架設定檔與 CDN 引入**。
- **全站相對路徑規範**：所有 HTML 一律使用 `./style.css`、`./script.js` 與 `./img/<filename>`；跨頁連結一律使用 `index.html`、`team.html`、`services.html`、`contact.html`，禁止使用開頭斜線 `/` 絕對路徑，確保以 `file://` 本機雙擊或任何靜態伺服器開啟皆可正常運作。

---

## 2. 全站色彩計畫、`style.css` `:root` 變數與 RWD 斷點規劃

### 2.1 `:root` 設計變數規劃（`style.css` 頂部）

依 `PRD.md` 第 3 章色彩與字體規範，定義統一設計代幣（Design Tokens），禁止於 HTML 中撰寫行內樣式或 `<style>` 標籤：

```css
:root {
  /* 核心品牌色票 */
  --color-primary: #2E6F6D;        /* 靜謐森林綠：主按鈕、active 導覽標示、重點標題 */
  --color-primary-dark: #235755;   /* 主色 Hover 深階 */
  --color-primary-soft: #E7F1F0;   /* 淺森林綠底：active 膠囊底色、徽章背景 */
  --color-accent: #F4A261;         /* 暖陽杏橘：試教亮點標籤、重點提示、次要強調 */
  --color-accent-soft: #FDF1E6;    /* 淺杏橘底：現金提醒條、重點標註卡片底色 */

  /* 基底與中性文字色 */
  --color-bg: #FAF7F2;             /* 溫潤米白紙感：全站頁面底色 */
  --color-surface: #FFFFFF;        /* 純白：卡片、表單、導覽列底色 */
  --color-text: #263238;           /* 深石板灰：主要正文文字 */
  --color-text-muted: #5C6B73;     /* 柔霧灰：副標、次要說明與頁尾文字 */
  --color-border: #E5DFD5;         /* 暖灰細邊框 */

  /* 字體設定 */
  --font-sans: 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif;
  --font-num: 'Plus Jakarta Sans', 'Inter', var(--font-sans);

  /* 版面寬度、間距與圓角 */
  --container-max: 1200px;
  --header-height: 72px;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --shadow-sm: 0 2px 10px rgba(38, 50, 56, 0.06);
  --shadow-md: 0 8px 24px rgba(38, 50, 56, 0.08);
  --transition-base: 0.22s ease;
}
```

### 2.2 版面系統與 RWD 媒體查詢斷點規劃

全站採用 **Flexbox**（Header 導覽列、按鈕群組、徽章列、步驟箭頭對齊）搭配 **CSS Grid**（承諾卡片、師資網格、收費對照表、聯絡雙欄、Footer 多欄）。

| 裝置級距 | Media Query 斷點 | 排版行為與斷點規格 |
| :--- | :--- | :--- |
| **手機版（單欄強制）** | `@media (max-width: 767px)` | • 全站多欄 Grid（`.grid-2`、`.grid-3`、`.grid-4`、聯絡雙欄、Footer 欄位）強制設定 `grid-template-columns: 1fr` 垂直單欄堆疊。<br>• Header 隱藏桌機水平選單，顯示右側漢堡選單按鈕（`.nav-toggle`）；點擊後展開下拉／抽屜式導覽清單（`.site-nav.is-open`）。<br>• 主視覺 Hero 由左右雙欄轉為「文字在上／圖片在下」或「圖上文下」單欄對齊，CTA 按鈕寬度 `100%` 方便拇指點擊。 |
| **平板版（雙欄過渡）** | `@media (min-width: 768px) and (max-width: 1023px)` | • 師資卡、承諾卡、流程步驟由 3–4 欄自動收斂為 **2 欄 (`repeat(2, 1fr)`)**。<br>• 導覽列精簡內距或維持單行置中，確保不換行破版；若選單項目較寬，仍保留平滑觸控點擊面積（最小 `44px` 高）。 |
| **桌機版（完整多欄）** | `@media (min-width: 1024px)` | • `.container` 置中限制最大寬度 `--container-max: 1200px`，左右留白 `24px`。<br>• 完整顯示水平導覽列＋右側「LINE 預約試教」CTA 按鈕，隱藏漢堡按鈕。<br>• 依照區塊內容呈現 2 欄（Hero、服務階段、聯絡雙欄）或 3 欄（三大承諾、精選師資、審核流程）對稱配置。 |

---

## 3. 四頁區塊拆解、跨頁 Navbar 架構與 `script.js` 選單開合規劃

### 3.1 跨頁共用 Header / Navbar 連結架構與 `active` 規範

4 個頁面共用同一套語意化 `<header class="site-header">` 與 `<footer class="site-footer">` 結構：

- **Header 結構**：
  - 左側：`<a href="index.html" class="brand-logo">`（品牌文字標誌「nini家教網」＋副標「國小全科陪讀」）。
  - 手機版切換按鈕：`<button type="button" class="nav-toggle" aria-label="開啟主導覽選單" aria-expanded="false" aria-controls="primary-navigation">`（內含三條線 SVG 或純 CSS 漢堡線條）。
  - 主導覽 `<nav id="primary-navigation" class="site-nav" aria-label="主導覽列">`：
    - `<a href="index.html" class="nav-link">首頁</a>`
    - `<a href="team.html" class="nav-link">專業團隊</a>`
    - `<a href="services.html" class="nav-link">服務項目</a>`
    - `<a href="contact.html" class="nav-link">聯絡方式</a>`
    - 導覽列 CTA：`<a href="contact.html#line-booking" class="btn btn-primary nav-cta">LINE 預約試教</a>`
- **跨頁 `active` 標記規則**：
  - 每個 HTML 檔案各自於對應分頁的 `<a>` 加上 `class="nav-link active"` 與 `aria-current="page"`（例如 `team.html` 僅於「專業團隊」連結加上 `active`）。
  - `style.css` 中 `.nav-link.active` 使用 `--color-primary` 粗體文字搭配底線指示（桌機版）與 `--color-primary-soft` 淺底色（手機抽屜選單），提供清楚的跨頁位置回饋。

---

### 3.2 各分頁 `<main>` 語意 `<section>` 階層拆解

> 每個頁面嚴格限定 **1 個 `<h1>`**，並依 `h1` → `h2` → `h3` 順序遞減。

#### 1. `index.html`（首頁）
1. `<section class="hero">`：
   - `<h1>`：國小全科陪讀 × 學習習慣養成，把下班後的親子時間還給陪伴。
   - 核心價值副標 + 雙 CTA（主按鈕「加入官方 LINE@ 預約試教」連至 `contact.html#line-booking`；次按鈕「查看試教時間與費用計算」連至 `services.html#trial-pricing`）+ 右側主視覺圖 `img/hero-tutoring.png`。
2. `<section class="trust-pillars">`（`<h2>` 為什麼家長選擇 nini家教網）：
   - 3 欄 `<article>` 卡片：1) 習慣養成方法論（作業節奏與收書包檢核）、2) 師資背景與試教審核、3) 試教與現金計費完全透明。
3. `<section class="service-overview">`（`<h2>` 依年級量身打造的陪讀重點）：
   - 雙欄 `<article>`：低年級（小一～小三：專注力與每日作業習慣）vs. 中高年級（小四～小六：弱科補救與考前複習方法）＋配圖 `img/habit-routine.png`，底部導流連結至 `services.html`。
4. `<section class="team-preview">`（`<h2>` 耐心傾聽、專業引導的陪讀師資）：
   - 3 欄精選教師 `<article>` 預覽卡（`tutor-lin.png`、`tutor-chen.png`、`tutor-chang.png`），連結至 `team.html` 查看完整團隊。
5. `<section class="cta-banner">`（`<h2>` 先從一堂透明試教開始，確認老師與孩子合不合拍）：
   - 摘要 3 個快速問答要點（現金結算／無綁約／可換師）＋ 底部高對比 LINE 諮詢 CTA 按鈕。

#### 2. `team.html`（專業團隊）
1. `<section class="page-header">`：
   - `<h1>`：嚴選國小陪讀專業團隊 — 懂教學，更懂怎麼陪孩子穩定寫完功課。
2. `<section class="vetting-process">`（`<h2>` 教師錄取 3 關審核機制）：
   - 3 欄 `<ol>` / `<article>` 步驟：學歷與身分查核（含良民證確認）→ 模擬陪讀試教評核 → 正式上課後親師回饋追蹤。
3. `<section class="tutor-grid-section">`（`<h2>` 認識我們的陪讀師資）：
   - 響應式 Grid 展示 4 位教師 `<article class="tutor-card">`（`img/tutor-lin.png`、`img/tutor-chen.png`、`img/tutor-chang.png`、`img/tutor-huang.png`），每張含：教師稱呼、年資與學歷背景、擅長國小年級／科目徽章、陪讀引導風格說明。
4. `<section class="matching-guarantee">`（`<h2>` 不確定哪位老師最適合？由顧問免費配對＋換師保障）：
   - 說明試教不合拍可免費重新推薦人選，導流至 `contact.html#line-booking`。

#### 3. `services.html`（服務項目）
1. `<section class="page-header">`：
   - `<h1>`：國小全科陪讀服務與試教收費說明 — 透明、無壓力、現金結算。
2. `<section id="trial-pricing" class="trial-pricing-section">`（`<h2>` 試教時間與費用計算專區 — 核心痛點解鎖區）：
   - 上半部圖文卡（搭配 `img/trial-consultation.png`）：清楚拆解「試教流程與時間配置」（例如 60 分鐘試教架構：前段作業/弱科實際引導互動＋後段與家長對焦習慣診斷）。
   - 下半部 `<table class="pricing-table">` 與重點提示卡：呈現試教計費規則、正式課程依年級／需求之計費方式說明，以及**現金支付規則（單堂現結或月結現金支付，不預收高額點數、不綁年約、無刷卡手續費）**。
3. `<section class="curriculum-scope">`（`<h2>` 國小全科陪讀 4 大執行內容）：
   - 2×2 Grid `<article>`：每日校內作業引導與訂正、國語閱讀與字詞基礎、數學觀念拆解與應用題練習、時間管理與書包檢核表建立。
4. `<section class="matching-steps">`（`<h2>` 4 步驟開始第一堂試教）：
   - 4 欄步驟卡片：`01 加入 LINE 說明需求` → `02 顧問配對合適師資` → `03 預約試教與確認費用` → `04 正式上課與學習追蹤`。

#### 4. `contact.html`（聯絡方式）
1. `<section class="page-header">`：
   - `<h1>`：聯絡我們 — 加入官方 LINE@，由顧問為孩子配對最合適的陪讀老師。
2. `<section id="line-booking" class="contact-main">`（`<h2>` 雙軌諮詢入口）：
   - 桌機 2 欄 Grid（手機單欄堆疊）：
     - 左欄（主轉換卡 `<article class="line-card">`）：顯示 `img/line-qr-placeholder.png`、官方 LINE@ 帳號 ID 與「一鍵複製 ID」按鈕、一鍵開啟 LINE CTA 按鈕、顧問回覆服務時段與現金結算提醒。
     - 右欄（輔助需求整理卡 `<form class="inquiry-helper-form">`）：純前端靜態表單欄位（家長稱呼、孩子年級下拉、希望科目／習慣目標勾選、上課區域與時段），按下「產生並複製諮詢訊息」即可組合成格式化文字複製，方便家長貼上 LINE 傳送（**不連線後端、不儲存個資**）。
3. `<section class="faq-section">`（`<h2>` 預約試教與現金收費常見問題 FAQ）：
   - 4–5 組 `<article class="faq-item">` 手風琴結構（涵蓋試教時間與收費計算、現金何時支付、臨時請假規定、不合適如何換師），預設提供語意 `<button aria-expanded="false">` 搭配展開內容區。

---

### 3.3 外部共用 `script.js` 互動架構規劃

所有頁面於 `<head>` 統一引入 `<script src="./script.js" defer></script>`，使用純原生 ES6+ JavaScript（IIFE 或模組函式封裝，避免全域污染），於 `DOMContentLoaded` 後初始化：

1. **核心必備：`initMobileNav()`（手機版導覽列選單開合）**
   - 選取 `.nav-toggle` 按鈕與 `.site-nav` 容器。
   - 點擊漢堡按鈕時切換 `.site-nav` 的 `.is-open` 狀態，並同步切換按鈕本身 `.is-active`（線條轉為 `×` 關閉圖示）與 `aria-expanded`（`"true"` / `"false"`）。
   - **體驗與無障礙護欄**：
     - 點擊選單內的任一 `.nav-link` 後自動關閉選單。
     - 點擊 Header 以外的頁面區域時自動關閉選單。
     - 按下鍵盤 `Escape` 鍵時關閉選單並將焦點歸還 `.nav-toggle`。
     - 監聽 `window.matchMedia('(min-width: 1024px)')` 變化，若視窗從手機拉寬回桌機尺寸，自動重置 `.is-open` 與 `aria-expanded="false"`。
2. **預留擴充架構（Module Hooks）**：
   - `initFaqAccordion()`：在有 `.faq-list` 的頁面（如 `contact.html`）為手風琴按鈕綁定展開／收合切換與 `aria-expanded` 狀態更新。
   - `initContactHelper()`：在 `contact.html` 處理官方 LINE ID 一鍵複製（`navigator.clipboard.writeText` 搭配文字提示回饋）與靜態表單「組裝諮詢訊息並複製」的純前端輔助功能，完全不依賴任何後端 API。

---

## 4. 網站所需生成的專屬圖片素材清單（`img/`）

所有圖片皆須配合網站「溫暖陪伴、森林綠 `#2E6F6D` × 暖陽杏橘 `#F4A261` × 米白紙感 `#FAF7F2`」視覺調性，統一存放於 `./img/` 資料夾：

| 序號 | 檔名 (`img/...`) | 使用頁面與位置 | 畫面描述（Visual Prompt 方向） | 長寬比 | 建議寬度 / `alt` 方向 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `hero-tutoring.png` | `index.html` Hero 主視覺 | 溫暖柔和的室內書桌情境（真實感插畫或自然光攝影風）：年輕有耐心的台灣家教老師坐在小學生身旁引導寫作業，桌上擺放國小課本、鉛筆與小型計時器，色調帶暖木色與柔和森林綠點綴，光線明亮溫馨 | `4:3` | `1200×900` / 「陪讀老師在溫暖書桌旁耐心引導國小學生建立寫作業習慣」 |
| 2 | `habit-routine.png` | `index.html` 服務概覽 / `services.html` | 清新扁平／半立體插畫風或整潔桌面俯拍：整齊的國小書包、筆記本、每日時間規劃表與待辦檢核清單（打勾圖示），以森林綠與杏橘色視覺呼應「學習習慣養成」 | `4:3` | `800×600` / 「國小每日學習進度規劃表與整齊課本桌面示意」 |
| 3 | `trial-consultation.png` | `services.html` 試教與費用計算專區 | 課後親師溝通情境：家教老師拿著學習診斷筆記本，微笑向一旁的家長說明孩子的學習狀況與後續規劃，展現透明、安心、可信賴的試教回饋過程 | `16:9` | `1200×675` / 「試教後陪讀老師與家長對焦孩子學習習慣診斷」 |
| 4 | `tutor-lin.png` | `index.html` & `team.html` 教師卡 1 | 友善親切的女性國小陪讀老師半身肖像（乾淨淺米白或淺綠背景、穿著簡約襯衫、微笑看著鏡頭，適合低年級陪讀形象） | `1:1` | `600×600` / 「林老師 國小低年級全科陪讀師」 |
| 5 | `tutor-chen.png` | `index.html` & `team.html` 教師卡 2 | 沉穩細心的男性國小數理陪讀老師半身肖像（佩戴細框眼鏡、親切自然微笑、乾淨米白室內背景） | `1:1` | `600×600` / 「陳老師 國小中高年級數學與全科陪讀師」 |
| 6 | `tutor-chang.png` | `index.html` & `team.html` 教師卡 3 | 活潑有耐心的女性國語閱讀與雙語陪讀老師半身肖像（溫暖自然光、平易近人笑容） | `1:1` | `600×600` / 「張老師 國小國語閱讀與作業引導師」 |
| 7 | `tutor-huang.png` | `team.html` 教師卡 4 | 具教育熱忱的年輕陪讀老師半身肖像（拿著課本或筆記本、自信溫暖表情，適合時間管理與考前衝刺形象） | `1:1` | `600×600` / 「黃老師 國小升私校與學習習慣引導師」 |
| 8 | `line-qr-placeholder.png` | `contact.html` 官方 LINE@ 諮詢卡 | 簡潔的 LINE@ 官方帳號掃碼佔位示意圖（圓角米白底卡片中央為清晰的幾何 QR Code 風格圖樣，搭配「nini家教網官方 LINE@」小標示） | `1:1` | `480×480` / 「nini家教網官方 LINE 預約諮詢 QR Code」 |

---

## 5. 待確認與未定義細節提問清單

為避免開發時必須猜測營運數字或硬編錯誤資訊，請在核准進入實作（Phase 2）前確認以下 **5 個關鍵細節**：

1. **圖片資料夾命名差異對齊（`img/` vs `PRD.md` 中的 `assets/images/`）**
   - 本計畫依最新規劃要求使用 `./img/`，與先前 `PRD.md` 第 5.1 節的 `assets/images/` 略有不同。實作時是否確定統一以 `./img/` 為準（並於實作階段順手將 `PRD.md` 同步修正為 `img/`）？

2. **「試教時間與費用計算」要呈現具體金額，還是純公式／規則說明？**
   - `services.html#trial-pricing` 是家長最在意的區塊。請確認：
     - **試教時長**：是否確定為 **60 分鐘**（或 90 分鐘）？
     - **試教與正式收費數字**：網站上要直接寫明具體金額（例如「試教費用 `$XXX`、低／中／高年級正式時薪區間 `$XXX–$XXX/hr`」），還是以「試教計算規則（如試教計費標準／不綁約單堂計算）＋實際依年級由 LINE 報價」呈現？

3. **官方 LINE@ 連結與顯示帳號 ID**
   - 各頁「LINE 預約試教」CTA 與 `contact.html` 需要實際超連結與顯示 ID（例如 `@ninitutor` 與 `https://line.me/R/ti/p/@...`）。請確認實作時是否先使用佔位網址 `#line-booking` / 示例帳號 `@ninitutor`，還是你有真實帳號資訊要填入？

4. **服務地區範圍與顧問聯繫時段**
   - 因為是現金為主的國小陪讀服務（多涉及實體到府或特定區域），網頁上（`services.html`、`contact.html` 與 Footer）是否需要標示**服務縣市區域**（例如：雙北地區／台中／高雄），以及顧問 LINE 回覆時段（預設 `週一至週六 09:00–21:00`）？

5. **4 位示範師資卡片的文案細節**
   - 若目前尚未提供真實老師資料，`team.html` 與首頁是否同意先採用貼近台灣國小課綱的示範師資文案（如「林老師｜台師大教育系背景，專精小一～小三國語注音與作業習慣建立」等 4 位示範角色），後續再替換為真實師資？
