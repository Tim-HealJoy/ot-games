# 遊戲站 games.otshih.com（GitHub Pages，公開 repo）

這個 repo 是「上線用副本」：push main 約 1～2 分鐘自動上線。各遊戲的正本在老闆 Mac 的 iCloud 專案資料夾（雲端讀不到），所以從手機改的東西要登記，讓老闆回電腦時抄回正本。

## 老闆用手機（雲端 Claude Code）改遊戲的流程

1. 找到要改的遊戲資料夾（例：`mole/`）。先 `git pull origin main`。
2. **先做預覽檔，不動正式檔**：把 `index.html` 複製成同資料夾的 `index-pv.html`，只改 `index-pv.html`，並在 `<head>` 加 `<meta name="robots" content="noindex">`。放在同資料夾，音樂和圖片的相對路徑才會正常。
3. commit → `git push origin HEAD:main`，等 1～2 分鐘，把預覽網址給老闆用手機看：`https://games.otshih.com/<資料夾>/index-pv.html`。要再改就繼續改 `index-pv.html` 再推。
4. 老闆說「上線」→ 把 `index-pv.html` 的修改套回 `index.html`（拿掉那行 noindex）→ `git rm` 刪掉 `index-pv.html` → 在 `_待抄回正本.md` 表格加一行（日期、資料夾、改了什麼）→ commit → push main。
5. 回報時只講：改了哪款遊戲、改了什麼、網址。

## 注意

- 不可強制推送（老闆的安全規則禁止 `git push -f`）。
- 這是公開 repo：不要把老闆的個人資料、密碼、金鑰寫進任何檔案或 commit 訊息。
- 要換圖片、音樂：請老闆回電腦再做（素材正本在 iCloud）。

## 跟老闆溝通

- 一律繁體中文（台灣用語），先給答案再解釋，不用技術術語。
