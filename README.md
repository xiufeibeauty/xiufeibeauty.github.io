# 虎尾秀妃美容｜GitHub Pages 提案版 V1.0

## 上傳
1. 建立 GitHub Repository（例如 `xiufei-beauty`），設為 Public。
2. 將 ZIP 解壓縮後的 `index.html`、`.nojekyll`、`robots.txt` 放在 repository 根目錄。也可僅上傳 index.html，單檔即可顯示全部圖片與功能。
3. Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save。
4. 由 GitHub Pages 提供的網址打開，核對電話、手機排版、Facebook 與導航。

## 正式公開前（請店家確認）
- 目前是可公開展示但不要求搜尋引擎建立索引的提案版。店家同意後，把 index.html 的 `<meta name="robots" content="noindex, follow">` 改成 `index, follow`，移除頁尾「品牌網站提案」，並以最終網址補上 canonical、og:url、OG 分享圖絕對網址、sitemap.xml；Google Search Console 提交。若以 GitHub 專案子路徑部署，robots.txt 只有位於網域根目錄時才具有 robots 協定效果。
- 核實電話、地址、營業時間、LINE（未提供）、最新服務、費用、店名、服務對象、孕期服務及除毛是否仍供應。歷史服務項目不等同現在可預約。
- 原創向量插畫全內嵌，非真實店景／人物。品牌標誌是提案圖形，非既有商標；取得業主同意後替換正式 Logo、店景、本人或服務照片。
- Facebook 為使用者提供的公開連結，未能直接抓取貼文（存取受限）。網站不是複製 Facebook 文案；品牌敘事為原創提案，服務項目源自同名公開歷史部落格。
- 無資料庫、無預約表單、無追蹤程式、無任何 API 金鑰；電話與 Facebook 為聯絡導流，並非自動完成預約。

## 資料來源與核對日期：2026-11-30
- 使用者提供 Facebook：https://www.facebook.com/sandydeen0072
- 中華黃頁（地址電話）：https://www.iyp.com.tw/056326536
- 同帳號痞客邦（2013–2015 歷史服務）：https://sandydeen0072.pixnet.net/blog
- 臉部與身體保養歷史文章：https://sandydeen0072.pixnet.net/blog/posts/3042391942
- 手足保養歷史文章：https://sandydeen0072.pixnet.net/blog/posts/3040111087

## 檔案
index.html：所有 HTML、CSS、JS、原創 SVG 插畫及圖標均內嵌。
.nojekyll：GitHub Pages 靜態部署。
robots.txt：允許抓取；提案頁由 HTML noindex 控制不建立索引。
assets/：原始 SVG 素材備份，修改後須替換 HTML 內對應 data URI（或改用相對路徑）。
