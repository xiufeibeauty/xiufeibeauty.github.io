# XIUFEI V7.2.2｜雙據點 Google 地圖升級

- 基線：V7.2.1 完整包 SHA256 998b818a0b472dd850df0720bb9eeb7766c6c40612647830abfe02023ba3a43f。
- 首頁、聯絡預約、店內環境：根目錄及 zh/en/ja/ko 各加入兩張 Google iframe 互動地圖；聯絡頁地圖位於主標題下方。地圖使用完整商家名稱與地址的免金鑰搜尋嵌入（非 Google 分享產生的 pb iframe），延遲載入，提供原生導航備援。
- 商家搜尋取得秀妃 Place ID ChIJKUBeMVW7bjQRO1p2hor_2Ow、宣如 Place ID ChIJ3yz1tDKxbjQRvBKd7KFW_dg；導航及商家檢視使用精確 Place ID。使用者提供的短網址 PtKnCUDJvqTEKxL7A、c2ksMgY4sLVjKfa28 及既有 Jij4RHHVcUjKzuSo7 無法在本環境解開，故不猜測 c2 的指向。保留原有秀妃 sameAs，改用已查得的 Place ID 連結導航。宣如地址六十甲路76號、電話0918-029-107 來自公開商家搜尋；經營關係來自使用者，尚未確認宣如服務與營業時段，不共用秀妃服務或價格。
- 全站有頁尾的頁面增加雙據點資訊與站內地圖入口；Google 地圖及 Facebook 外連 target=_blank + rel=noopener noreferrer。首頁/聯絡/環境頁新增獨立 BeautySalon 節點，不複製秀妃電話、地址、評價及服務，不宣稱法人分店關係。聯絡頁 meta/OG 描述同步；原 sitemap、canonical、hreflang、影片、照片、Logo、服務、價格與原有 JS 保留。
- 本地靜態驗收：128 個頁尾、15 頁雙地圖共 30 個 iframe、586 個 Google/Facebook 外連 target/rel 檢查；原圖、原 JS、既有樣式、sitemap、robots、canonical、hreflang 不變。Chromium 離線內聯樣式測試 1440/390/320px 各15頁，共45組，雙欄/單欄及卡片邊界通過（外部 iframe 以空白替代，不代表地圖載入成功）。
- 既有網站不部署，外部 iframe 實際商家標記仍須連網驗證；若定位有誤，請提供 Google Maps 分享→嵌入地圖的 iframe 原碼。外語新增文字未經母語審校。
- 解壓到網站根目錄直接覆蓋；差異包僅適用 V7.2.1，若本機有新改動先備份並比較，保留 GitHub 設定與驗證檔。

---

# XIUFEI V7.2.1｜肖像修正版

兩張個人肖像換成先前提供的 AI 輔助影像優化版本，新增四語系說明，並使用新檔名避免瀏覽器舊圖快取。三張交流合照保留 V7.2 原始照片校色版（不重製證書）。原有影片、Logo、其他頁面及服務不變。差異包直接解壓覆蓋網站根目錄。未直接部署；請丁老師確認優化照片及公開授權。

---

# XIUFEI V7.2｜真人照片與品牌信任升級

- 以使用者提供的完整 web.zip 為基線，保留 V7.1 首頁影片。
- 五張原始真人照片僅做像素亮度、色彩、輕度銳化及 WebP 壓縮；不使用 AI 重繪人物、證書或活動。原始檔留在使用者端。
- 根目錄及 zh/en/ja/ko：首頁新增真人小照、關於頁置換真人主照並新增三張交流照片、資歷頁置換真人照及交流連結。既有標誌、影片、服務內容、價格、sitemap、robots、原有 CSS/JS 不改。關於及資歷頁的 OG 與結構化圖片引用同步更新；未主動把肖像加入圖片 sitemap。公開前應確認肖像、合照人物與證書資料的公開同意；公開圖片仍可能被索引。外語新增文字未經母語審校。
- 部署：將本 ZIP 解壓後的檔案直接覆蓋 GitHub Pages main 分支根目錄，或使用差異 ZIP。不要把 web/ 外層資料夾上傳成子目錄。保留原有 GitHub 設定及其他驗證檔。
- 未新增銀髮服務頁、未改動原有服務或醫療聲明。未直接發布。原包內舊版備份 ZIP 不納入新版部署包。

---

# XIUFEI V7.0｜品牌識別與搜尋收錄版
上傳整個 ZIP 解壓縮後的內容至 GitHub main 分支根目錄（含 assets、zh、en、ja、ko、favicon.ico、兩份 sitemap）。本版已開放搜尋索引，請在業主確認所有內容、價格、服務、圖片、AI 肖像及證照公開授權後才部署。原有 404 保留 noindex。若尚未獲授權，繼續使用 V6 提案版，不上傳本版。
- 正式採用 XF 標誌，保留原圖，橫式版由圖形及原文字裁切組合；ICO 只使用 XF 圖形。CSS 改為 assets/site-v7.css。五套路徑的專業資歷頁均改用已定稿坐姿 AI 輔助肖像，原活動照保留但不冒充 AI 肖像。
- 繁中根目錄為 canonical，/zh/ 保留可用但不重複提交；英日韓各自 canonical。外語仍是 V6 的摘要版，未經母語人士核對。
- Google Search Console：新增網址前置字元資源 https://xiufeibeauty.github.io/，依 Google 提供的 HTML 驗證檔上傳至根目錄；成功後提交 sitemap.xml 和 image-sitemap.xml，使用網址檢查要求首頁與重點內頁建立索引。不可保證索引或 sitelinks、圖片預覽。證照與個人肖像不主動列入圖片 Sitemap，但公開圖片仍可能被抓取；不等於隱私防護。
- 其他內容、醫療宣稱控管、服務及價格不變。請保留原有 Search Console 驗證檔（如有）。網站未經業主同意前不應正式發布。


## V7.3.1 (2026-12-02)
- Restore inner-page banner layout; compact text marquee in original X position, mobile single row.
- Replace third homepage slide with existing body SPA illustration; no teacher portrait, no unconfirmed senior service claims.
- Rebuild site search dialog and bundled index (25 pages per directory, 125 entries; root and zh duplicate separately).
- Offline Chromium: four languages plus root search, desktop and mobile 390/320, third slide switching. Local URL navigation blocked by environment; tests used inlined local assets. Production deployment and online navigation pending.
- Preserve existing maps, original logo, and prior footer changes.


## V7.3.2
- Compact marquee: continuous 16-second cycle; no hover pause; manual pause/resume. Reduced-motion preference starts paused and can be manually overridden.
- New versioned CSS/JS references; no other layout or content changes.
- Production deployment not performed.


## V7.3.3
- Inner pages: marquee plays automatically even if reduced motion is configured, as explicitly requested. No separate visible play/pause button; the text region itself can be paused/resumed by click/tap or keyboard Enter/Space. Homepage motion preferences unchanged.
- Original champagne-gold rose line ornament at the far right; decorative subicons on eight pages hidden to avoid overlap. Banner/title layout unchanged.
- Production deployment not performed.
