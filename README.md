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
