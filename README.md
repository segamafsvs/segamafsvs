# 繁體中文個人作品集

網站位於 `now/`，使用 HTML、CSS 與 JavaScript。林正傑、三項作品與 `hello@example.com` 都是示範資料。發布前請在 `now/index.html` 更新姓名、網站描述、作品內容及電子郵件連結。

## 本機預覽

在儲存庫根目錄執行以下指令，再於同一台電腦的瀏覽器開啟 <http://localhost:3000/now/>。

```sh
python3 -m http.server 3000
```

## GitHub Pages

將檔案推送至 `main` 後，在 GitHub 的 **Settings → Pages** 選擇 **Deploy from a branch**，來源設為 `main` 與 `/ (root)`。發布後，開啟 GitHub Pages 提供的網站網址並加上 `now/`。專案型 Pages 的網址會保留儲存庫名稱，例如 `https://segamafsvs.github.io/segamafsvs/now/`。網站透過相對路徑載入 CSS 與 JavaScript，因此也適用於以網域根目錄發布的 `/now/`。
