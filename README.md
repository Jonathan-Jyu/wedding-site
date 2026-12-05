# Wedding Site

婚禮邀請網站，包含電子喜帖、活動倒數、照片相簿、故事、婚禮時程、交通資訊與 RSVP。

## 技術與目錄

使用 Next.js App Router、React、TypeScript、Tailwind CSS 與 Framer Motion。RSVP 由伺服器端 Route Handler 寫入 Google Sheets。

| 目錄 | 用途 |
|---|---|
| `app/` | 首頁、Metadata、Favicon、全域樣式及 RSVP API |
| `components/`、`hooks/` | 頁面區塊、倒數、相簿、音樂及動態偏好 |
| `data/` | 婚禮共用資訊、時程及故事 |
| `lib/` | RSVP 驗證、錯誤契約、請求防護及台北時間格式 |
| `public/`、`tests/` | 圖片、音樂與 Node 自動化測試 |

## 本機開發

需要 Node.js 20.9 以上及 npm。

```sh
npm ci
npm run dev
```

開啟 `http://localhost:3000`。需要串接 RSVP 時，依 [RSVP 設定文件](RSVP_SETUP.md) 配置伺服器端環境變數。一般開發及測試使用 Mock。Production 與 Preview 目前共用 Sheets 憑證，連到實際 API 的 Preview RSVP 提交可能寫入正式試算表。

## 更新婚禮資訊

在 [data/wedding.ts](data/wedding.ts) 維護中英文姓名、婚禮日期、文定及家宴時間、場地、地址與 Maps 連結。婚禮日期同時用於 Hero、Story 結婚段落、頁尾與分享描述。倒數取文定時間，維持台北時間（UTC+08:00）。其他故事內容見 [data/story.ts](data/story.ts)。

現有分享封面位於 `public/gallery/OG_image.png`，其中的文字是圖像的一部分。若日後經主辦方同意更新活動資料，請另行確認封面文字與分享預覽。

## 語言切換

喜帖、Hero、Gallery、Story、Timeline、RSVP、Location 與頁尾支援繁體中文、英文、泰文。以 `?lang=zh-TW`、`?lang=en` 或 `?lang=th` 分享指定語言。合法的網址設定優先，其次是瀏覽器內儲存的選擇，最後使用繁體中文。切換選單會更新原網址並保留其他參數及頁面錨點。

[data/i18n.ts](data/i18n.ts) 彙整喜帖、Hero、[其他區塊文案](data/i18n-sections.ts) 與 [RSVP 文案及錯誤翻譯](data/i18n-rsvp.ts)。新增或修改翻譯欄位時請同步更新三語。姓名、婚禮日期、時間及場地仍從 `data/wedding.ts` 取得，故事日期和素材仍在 `data/story.ts`。RSVP 表單切換語言只轉換顯示文字，錯誤翻譯使用既有安全訊息對應，API 契約與 Google Sheets 寫入格式沿用。

導覽、倒數和音樂按鈕維持原有英文。Google Maps 嵌入介面的語言由 Google 提供。

## 品質檢查

```sh
node --test
node node_modules/typescript/bin/tsc --noEmit --incremental false
npm run lint
npm run build
npm run start
```

`npm run start` 用於檢查已完成 build 的本機 production 版本。Build 會下載專案使用的 Google Fonts。RSVP 自動化測試使用 Mock。

## Vercel 部署

在現有 Vercel 專案透過 Git 整合部署。新建專案時匯入 repository，選擇 Next.js preset 並沿用預設 build 指令；RSVP 環境變數與既有 Firewall 規則見 [RSVP 設定文件](RSVP_SETUP.md)。正式部署後可抽查首次開啟喜帖、頁籤圖示及分享預覽。
