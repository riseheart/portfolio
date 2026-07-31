# Hướng dẫn chỉnh sửa Portfolio

Mọi nội dung user-facing (text, app, link, social...) đều nằm trong **2 file dictionary JSON**. Sửa JSON → reload browser → thay đổi xuất hiện ngay (dev mode hot-reload).

## 📂 File cốt lõi

```
app/[lang]/dictionaries/
├── vi.json    ← Nội dung tiếng Việt
└── en.json    ← Nội dung tiếng Anh

public/
├── cv.pdf                ← CV của bạn (upload thủ công)
├── icons/
│   ├── flags/{vn,gb}.svg ← Cờ ngôn ngữ
│   ├── tech/{...}.svg    ← Icons tech stack (Skills section)
│   ├── apps/{...}.svg    ← Icons app projects
│   └── stores/{...}.svg  ← Apple/Google Store badges
```

**Nguyên tắc**: Cấu trúc 2 file dict PHẢI giống nhau (cùng keys, cùng số phần tử trong array). Nếu khác → TypeScript build sẽ báo lỗi.

---

## 1. Sửa thông tin cá nhân (Hero section)

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `hero`

```json
"hero": {
  "eyebrow": "Mobile Developer",          ← Label nhỏ phía trên tên
  "name": "Lancelot",                     ← Tên hiển thị to nhất
  "tagline": "Xây dựng ứng dụng...",      ← Mô tả 1 câu
  "ctaPrimary": "Liên hệ",                ← Button chính (link tới email)
  "ctaSecondary": "Xem CV",               ← Button phụ (link tới CV)
  "ctaSecondaryHref": "/cv.pdf"           ← URL của CV (xem mục 8 bên dưới)
}
```

---

## 2. Sửa About / Giới thiệu

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `about`

```json
"about": {
  "title": "Giới thiệu",
  "paragraphs": [
    "Đoạn 1 — giới thiệu bản thân ngắn gọn.",
    "Đoạn 2 — kinh nghiệm, chuyên môn.",
    "Đoạn 3 — định hướng, đang tìm cơ hội gì."
  ]
}
```

Thêm/bớt đoạn bằng cách thêm/bớt phần tử trong array `paragraphs`. Không giới hạn số đoạn.

---

## 3. Sửa Skills (Tech stack)

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `skills.items`

```json
"skills": {
  "title": "Kỹ năng",
  "items": [
    { "name": "Flutter", "icon": "flutter" },
    { "name": "Dart",    "icon": "dart" }
  ]
}
```

**Thêm tech mới**:

1. Download SVG icon từ **Devicon**:
   ```
   https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/{tech}/{tech}-original.svg
   ```
   Ví dụ React: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg`
2. Lưu vào `public/icons/tech/{tên-bạn-đặt}.svg`
3. Thêm vào dict:
   ```json
   { "name": "React Native", "icon": "react" }
   ```
   `icon` phải khớp filename (không có `.svg`).

Devicon có **150+ tech**: react, vue, nodejs, python, typescript, java, mysql, mongodb, docker, kubernetes, ...

**Layout**: Mobile 3 cols / Desktop 5 cols. Đề xuất giữ **5-6 items** để cân đối.

---

## 4. Sửa Projects (App showcase)

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `projects.items`

```json
{
  "icon": "myapp",              ← Tên file SVG trong public/icons/apps/
  "name": "My App Name",        ← Tên hiển thị
  "tagline": "Tagline ngắn",    ← Label uppercase phía dưới tên
  "description": "1-2 câu mô tả app, công nghệ đã dùng, vai trò của bạn.",
  "tags": ["Flutter", "Firebase"],  ← Tech tags (chip nhỏ)
  "appStoreUrl": "https://apps.apple.com/app/...",     ← OPTIONAL — bỏ field nếu không có
  "playStoreUrl": "https://play.google.com/store/..."  ← OPTIONAL — bỏ field nếu không có
}
```

**Thêm app**:

1. Download icon app (PNG/SVG 512×512) → lưu `public/icons/apps/{tên}.svg`
   - Từ Iconify (nếu app phổ biến): `https://api.iconify.design/logos:{app-name}.svg`
   - Từ store screenshot hoặc design file
2. Thêm object vào `projects.items` trong CẢ vi.json và en.json
3. Mock 10 apps hiện tại (Facebook, Instagram...) chỉ là **demo** — **xoá trước khi deploy thật**

**Single-store app** (chỉ iOS hoặc chỉ Android):
- App iOS-only: bỏ field `playStoreUrl` (chỉ giữ `appStoreUrl`)
- App Android-only: bỏ field `appStoreUrl` (chỉ giữ `playStoreUrl`)
- Card tự động ẩn button không có URL

**App không lên store** (vd: open source, web app): bỏ cả 2 field, card chỉ có icon + description + tags.

**Empty state**: Nếu `items: []` rỗng → tự động hiển thị placeholder "Đang phát triển".

---

## 5. Sửa Social links (Footer)

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `social`

```json
"social": [
  { "icon": "email",    "label": "Email",    "href": "mailto:bạn@email.com" },
  { "icon": "github",   "label": "GitHub",   "href": "https://github.com/bạn" },
  { "icon": "linkedin", "label": "LinkedIn", "href": "https://linkedin.com/in/bạn" },
  { "icon": "facebook", "label": "Facebook", "href": "https://facebook.com/bạn" },
  { "icon": "x",        "label": "X",        "href": "https://x.com/bạn" }
]
```

Icon key đã hỗ trợ: `email`, `github`, `linkedin`, `facebook`, `x`.

**Bỏ social không dùng**: xoá object tương ứng khỏi array.

**Thêm social mới** (vd: Instagram, Discord, Twitch...):

1. Mở `lib/icons.tsx`
2. Import icon từ `react-icons/si` (Simple Icons) hoặc `react-icons/fa6` (Font Awesome 6):
   ```tsx
   import { SiInstagram, SiTwitch } from 'react-icons/si';
   ```
3. Thêm vào `SOCIAL_ICONS` map:
   ```tsx
   export const SOCIAL_ICONS = {
     ...
     instagram: { Icon: SiInstagram, color: '#E4405F' },
     twitch:    { Icon: SiTwitch,    color: '#9146FF' },
   };
   ```
4. Thêm vào dict:
   ```json
   { "icon": "instagram", "label": "Instagram", "href": "..." }
   ```

**Brand color**: Tra cứu tại [Simple Icons](https://simpleicons.org/). Set `color` undefined nếu muốn adaptive (đổi theo dark/light theme — vd: GitHub, X).

---

## 6. Sửa Footer

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `footer`

```json
"footer": {
  "copyright": "© 2026 Lancelot"
}
```

Footer không có link Privacy/Terms: tài liệu pháp lý thuộc về từng app, không
phải về portfolio. Bản thân site tĩnh này không thu thập gì của người xem —
`localStorage` chỉ lưu theme và ngôn ngữ, thuộc nhóm strictly necessary, không
phát sinh nghĩa vụ công bố chính sách.

---

## 7. Legal pages (Privacy / Terms)

Mỗi app một bộ tài liệu riêng, ở `/legal/{slug}/privacy/` và
`/legal/{slug}/terms/`. Đây là URL bạn dán vào Google Play Console và
App Store Connect.

**Chỉ có tiếng Anh, không nằm dưới `/{lang}/`**: store chỉ nhận đúng một URL
cho mỗi chính sách, và một bản dịch là một tài liệu pháp lý thứ hai phải giữ
khớp từng câu với bản gốc. Phần còn lại của site vẫn song ngữ như cũ.

**Ba nơi cần biết**:

| File | Chứa gì |
|---|---|
| `lib/legal/apps.ts` | Danh sách app + thông tin nhà phát hành |
| `lib/legal/content.json` | Toàn bộ văn bản |
| `lib/legal/document.ts` | Logic ghép, không cần đụng khi thêm app |

### Thêm một app mới

Chỉ sửa `lib/legal/apps.ts` — route và sitemap tự có:

```ts
{
  slug: 'sudoku',                 // → /legal/sudoku/privacy/
  name: 'Sudoku',                 // thay cho token {app}
  updatedAt: '2026-08-15',        // ISO, đổi mỗi lần sửa nội dung
  version: '1',                   // tăng khi thay đổi trọng yếu
  features: [],                   // 'ads' | 'iap'
  analyticsRetentionMonths: 2,    // khớp Firebase Console
}
```

### Bật tính năng khi app thay đổi

`features` quyết định tài liệu có thêm phần nào. Nội dung cho `ads` và `iap` đã
viết sẵn trong `privacy.modules` / `terms.modules` của `content.json`, chỉ nằm
im cho tới khi bạn bật cờ:

| Cờ | Privacy | Terms |
|---|---|---|
| `ads` | Viết lại mục "Chia sẻ với ai" (Google thành đơn vị kiểm soát độc lập), thêm mục Quảng cáo + dòng Advertising ID vào bảng | Thêm mục Quảng cáo |
| `iap` | Thêm mục Mua trong ứng dụng + dòng dữ liệu mua hàng | Viết lại Quyền sử dụng, thêm mục Mua trong ứng dụng |

> **Chỉ bật khi bản build đã thực sự có tính năng đó.** Khai thừa cũng sai như
> khai thiếu: form Data safety (Play) và Privacy label (App Store) phải khớp
> đúng bản đang phát hành, và hai form đó vẫn phải khai riêng cho từng app.

Chưa có sẵn module cho **đăng nhập/tài khoản** (kèm nghĩa vụ nút xoá tài khoản
in-app) và **FCM push** (push token). Cần thì thêm cờ mới vào `APP_FEATURES`,
viết `modules.<cờ>` trong `content.json`, và khai section neo trong
`APPEND_AFTER` của `lib/legal/document.ts`.

### Sửa văn bản

Sửa JSON, không đụng component. Cấu trúc một section:

| Field | Hiển thị |
|---|---|
| `heading` | Tiêu đề mục — **không viết số**, component tự đánh số |
| `paragraphs[]` | Mỗi phần tử một đoạn văn |
| `list[]` | Bullet list; mảng rỗng thì không render |
| `note` | Khung nhấn mạnh viền trái; chuỗi rỗng thì không render |
| `dataTable` | Bảng, chèn vào section có `id` là `collect` |

Token được thay lúc build từ `lib/legal/apps.ts`, viết token thay vì viết cứng:

`{app}` · `{publisher}` · `{email}` · `{address}` · `{jurisdiction}` ·
`{retention}`

Token lạ làm build fail ngay, không lọt ra trang đã publish.

Sửa nội dung trọng yếu thì cập nhật `updatedAt`, tăng `version`, và bump
`ConsentService.policyVersion` bên app Flutter để user được hỏi lại consent.

> Bản nháp này soạn dựa trên dữ liệu kỹ thuật thực tế của app, **không phải tư
> vấn pháp lý**. App có doanh thu thật hoặc người dùng EU thật thì nên cho người
> có chuyên môn rà lại.

---

## 8. CV (PDF)

**Hiện tại nút "Xem CV" đang tắt**: `hero.ctaSecondaryHref` để chuỗi rỗng thì
Hero không render nút (`components/landing/hero.tsx`). Điền đường dẫn vào là nút
hiện lại — không phải sửa component.

**Bật lại với file trong repo** (link đẹp, tải nhanh):

1. Export CV ra PDF (Word, Figma, Canva, Notion...)
2. Copy vào `public/cv-vi.pdf` và `public/cv-en.pdf`
3. vi.json: `"ctaSecondaryHref": "/cv-vi.pdf"` · en.json: `"ctaSecondaryHref": "/cv-en.pdf"`

Chỉ có một bản CV thì dùng chung `public/cv.pdf` cho cả hai dict.

**Bật lại với link ngoài** (Google Drive, Notion...):

```json
"ctaSecondaryHref": "https://drive.google.com/file/d/..."
```

> ⚠️ CV đặt trong `public/` là file công khai: Google index được nội dung PDF,
> và file nằm lại trong lịch sử git kể cả sau khi bạn xoá. Cân nhắc không để số
> điện thoại và địa chỉ nhà trong bản này. Muốn giữ số điện thoại thì thêm
> `disallow: ['/cv-vi.pdf', '/cv-en.pdf']` vào `app/robots.ts` để chặn index.

---

## 9. Đổi tên file project (Metadata SEO)

**File**: `app/[lang]/dictionaries/{vi,en}.json` → `meta`

```json
"meta": {
  "title": "Lancelot — Mobile Developer",   ← <title> tag (SEO + tab name)
  "description": "Lancelot — Flutter..."    ← <meta description> (SEO)
}
```

Khuyến nghị: title 50-60 ký tự, description 150-160 ký tự (Google hiển thị tốt nhất).

---

## 10. Theme (Dark / Light)

**Default**: dark mode. User toggle → save vào cookie `theme=light|dark`, persist 1 năm.

Đổi default sang light: sửa `app/[lang]/layout.tsx`:
```tsx
const isDark = theme !== 'light';   ← Đổi thành: theme === 'dark'
```

Logic mới: nếu chưa toggle thì default = light. Toggle sang dark → cookie lưu.

**Đổi màu accent**: sửa CSS variables trong `app/globals.css` (block `:root` và `.dark`). Chi tiết xem comment trong file.

---

## 11. Thêm ngôn ngữ mới (vd: Tiếng Nhật)

Phức tạp hơn các edit khác — cần đụng code:

1. **Tạo dict mới**: `app/[lang]/dictionaries/ja.json` — copy `en.json` và dịch toàn bộ
2. **Update dict loader**: `app/[lang]/dictionaries.ts`:
   ```tsx
   const dictionaries = {
     vi: () => import('./dictionaries/vi.json').then(...),
     en: () => import('./dictionaries/en.json').then(...),
     ja: () => import('./dictionaries/ja.json').then(...),  ← Thêm
   };
   ```
3. **Update LOCALES**: `lib/i18n.ts`:
   ```ts
   export const LOCALES = ['vi', 'en', 'ja'] as const;
   export const LOCALE_META = {
     vi: { code: 'VI', flag: 'vn' },
     en: { code: 'EN', flag: 'gb' },
     ja: { code: 'JA', flag: 'jp' },   ← Thêm
   };
   ```
4. **Download cờ**: `curl https://api.iconify.design/circle-flags:jp.svg -o public/icons/flags/jp.svg`
5. **Update LangSwitcher**: hiện đang là toggle 2 ngôn ngữ. Với 3+ ngôn ngữ cần đổi thành dropdown — file `components/landing/lang-switcher.tsx` cần refactor.
6. **Font**: nếu chữ Nhật/Hàn → có thể cần subset thêm. Edit `app/[lang]/layout.tsx` (`subsets: [...]`).

---

## 12. Test local & Deploy

**Test trên máy**:
```bash
npm run dev        # Dev server: http://localhost:3000
npm run lint       # Check lint
npm run build      # Build production (catch lỗi TypeScript)
npm run start      # Chạy production build local
```

**Deploy Vercel** (đề xuất, free):
1. `git init && git add . && git commit -m "init"` (nếu chưa init)
2. Push lên GitHub
3. Vào [vercel.com](https://vercel.com) → Import project từ GitHub → auto-detect Next.js → Deploy
4. Mỗi lần `git push` → Vercel tự deploy lại
5. Custom domain: Vercel Settings → Domains → mua ~10$/năm trên Namecheap/Cloudflare

**Lưu ý production checklist**:
- [ ] Xoá 10 mock app projects (Facebook, Instagram...) khỏi `projects.items`
- [ ] Thay email, GitHub, LinkedIn... trong `social` bằng link thật
- [ ] Upload CV vào `public/cv.pdf` (hoặc đổi `ctaSecondaryHref`)
- [ ] Viết nội dung Privacy/Terms thật (xem mục 7)
- [ ] Đổi `meta.title` và `meta.description` cho SEO
- [ ] Đổi `footer.copyright` (năm + tên thật)

---

## 13. Cấu trúc thư mục (Tham khảo)

```
app/
├── [lang]/                          ← Routing theo ngôn ngữ /vi /en
│   ├── layout.tsx                   ← Root layout #1 (font, html lang, theme)
│   ├── page.tsx                     ← Trang chủ (Hero, About, Skills, Projects)
│   ├── dictionaries.ts              ← Loader cho dict files
│   └── dictionaries/
│       ├── vi.json                  ← *** Sửa nội dung tại đây ***
│       └── en.json                  ← *** Sửa nội dung tại đây ***
├── legal/                           ← Chỉ tiếng Anh, đứng ngoài [lang]
│   ├── layout.tsx                   ← Root layout #2 (html lang="en")
│   └── [app]/                       ← Một bộ tài liệu cho mỗi app trong LEGAL_APPS
│       ├── privacy/page.tsx         ← Render trang Privacy
│       └── terms/page.tsx           ← Render trang Terms
├── globals.css                      ← Theme tokens (màu, font, ...)
└── (KHÔNG có layout.tsx ở root)     ← Hai nhánh trên tự dựng <html> của mình

components/landing/                   ← UI components (đa số là Server Components)
├── header.tsx, footer.tsx           ← Top bar + Footer
├── hero.tsx, about.tsx, skills.tsx  ← Sections
├── projects.tsx, project-card.tsx   ← Projects grid + card
├── lang-switcher.tsx                ← Client component (toggle)
├── theme-toggle.tsx                 ← Client component (toggle)
└── fade-up.tsx                      ← Client component (scroll animation)

lib/
├── i18n.ts                          ← LOCALES, LOCALE_META (flag, code)
├── fonts.ts                         ← Font dùng chung cho cả hai root layout
├── icons.tsx                        ← SOCIAL_ICONS map (cho footer social)
└── legal/
    ├── apps.ts                      ← *** Khai app mới ở đây ***
    ├── content.json                 ← *** Sửa văn bản pháp lý ở đây (EN) ***
    ├── content.ts                   ← Type cho content.json
    ├── document.ts                  ← Ghép section theo features, thay token
    └── page.tsx                     ← Phần dựng trang dùng chung Privacy/Terms

proxy.ts                              ← Next.js 16 proxy (đổi tên từ middleware)
                                      Redirect / → /vi (default locale)

public/                               ← Static assets, serve trực tiếp tại /
├── cv.pdf                           ← *** Upload CV ở đây ***
└── icons/
    ├── flags/                       ← Cờ ngôn ngữ
    ├── tech/                        ← Icons Skills section
    ├── apps/                        ← Icons project cards
    └── stores/                      ← Apple/Google badge
```

---

## 14. FAQ / Troubleshooting

**Q: Sửa dict xong không thấy đổi**
- Đảm bảo dev server đang chạy (`npm run dev`)
- Hard reload browser: Ctrl+Shift+R
- Check console browser xem có error JSON syntax không

**Q: Build báo lỗi TypeScript về dict**
- vi.json và en.json phải có **cùng cấu trúc**. Vd: nếu vi có `social[5]` thì en cũng phải có `social[5]` cùng key.

**Q: Icon không hiển thị**
- Check file SVG có tồn tại tại `public/icons/.../{name}.svg` không
- Field `icon` trong dict phải khớp tên file (không có `.svg`)
- Hard reload browser (cache)

**Q: Build pass nhưng dev báo hydration mismatch**
- Thường do extension browser (vd: Dark Reader) edit DOM trước React mount
- Test trong Incognito mode (no extensions) để xác nhận

**Q: Muốn dùng GitHub Pages thay Vercel**
- Site hiện đang **dynamic rendering** (đọc cookie để bootstrap theme). GitHub Pages chỉ serve static → cần config thêm `output: 'export'` trong `next.config.ts` và viết lại theme logic (mất feature đọc cookie). **Không khuyến nghị** — dùng Vercel free đi.

---

## 15. Các file KHÔNG nên sửa (trừ khi biết rõ)

- `next.config.ts` — Next.js config
- `tsconfig.json` — TypeScript config
- `eslint.config.mjs` — ESLint rules
- `proxy.ts` — locale redirect logic
- `app/[lang]/layout.tsx` — root layout (sửa font/theme bootstrap)
- `app/[lang]/dictionaries.ts` — dict loader (chỉ sửa khi thêm ngôn ngữ)

---

**Câu hỏi thêm?** Mở issue ở repo hoặc liên hệ qua email portfolio để được hỗ trợ.
