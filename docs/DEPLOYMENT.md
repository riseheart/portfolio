# Kế hoạch Deploy Portfolio

> **Tài liệu này tổng hợp**: tình hình hiện tại, gap còn lại, và roadmap deploy theo phase. Không có việc gì được làm tự động — bạn duyệt từng bước trước khi thực thi.

**Ngày tạo**: 2026-05-24
**Cập nhật**: 2026-07-19 — chuyển sang static export, xem § 0
**Status**: Pre-deploy planning
**Mục tiêu deploy**: GitHub Pages (static export) — Vercel vẫn dùng được
**Audience #1**: Recruiter / khách thuê freelance mobile dev

---

## 0. Cập nhật 2026-07-19 — chuyển sang static export

Site giờ build ra HTML tĩnh (`output: 'export'`) để host được trên **GitHub
Pages**, phục vụ nhu cầu có URL công khai cho Privacy Policy / Terms của app
Flutter. Vercel vẫn deploy được bình thường từ cùng source.

**Những gì đã đổi so với phần mô tả bên dưới:**

| Trước | Sau | Vì sao |
|---|---|---|
| `proxy.ts` redirect `/` → `/vi` | `public/index.html` redirect bằng JS | Proxy/middleware cần server, static export không hỗ trợ |
| Theme lưu cookie, render server-side | Theme lưu `localStorage`, đặt class bằng script trong `<head>` | `cookies()` không dùng được khi export |
| Routes `ƒ (Dynamic)` do `cookies()` | Toàn bộ `● (SSG)` — 9 trang tĩnh | Hệ quả của hai thay đổi trên |
| Legal pages "Coming soon" | Nội dung đầy đủ (chỉ tiếng Anh) | Cần cho store review |

**File mới**: `lib/theme-script.ts`, `lib/site.ts`,
`components/legal/legal-document.tsx`, `app/sitemap.ts`, `app/robots.ts`,
`public/index.html`, `public/.nojekyll`, `.github/workflows/deploy.yml`.

**Đã thêm luôn** (giải quyết H1, H3 bên dưới): `sitemap.xml` + `robots.txt` sinh
lúc build, metadata riêng cho từng trang legal, `hreflang` ghép bản vi/en của
trang chủ, và đã
xoá 5 SVG mặc định không dùng trong `public/`.

### Deploy

1. Tạo repo trên GitHub, push nhánh `main`.
2. Repo → **Settings → Pages → Source = GitHub Actions**. Bỏ bước này thì
   workflow chạy xong vẫn không có gì lên mạng.
3. Push → workflow tự build và deploy.

`basePath` và `SITE_URL` **không cần khai tay** — workflow lấy từ
`actions/configure-pages`, nên tự đúng cả khi sau này gắn custom domain.

Build tay ở máy để kiểm tra thì set hai biến tương ứng, ví dụ:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio \
NEXT_PUBLIC_SITE_URL=https://<owner>.github.io/portfolio \
npm run build
```

Thiếu `NEXT_PUBLIC_BASE_PATH` khi site nằm dưới `/<repo>` thì toàn bộ `/_next`
sẽ 404. Thiếu `NEXT_PUBLIC_SITE_URL` thì chỉ mất URL tuyệt đối trong metadata
và sitemap — site vẫn chạy.

⚠️ **`public/.nojekyll` không được xoá.** GitHub Pages mặc định chạy Jekyll, mà
Jekyll bỏ qua mọi thư mục bắt đầu bằng `_` — tức là toàn bộ `/_next`. Mất file
này thì site lên nhưng không có CSS và JS.

**Các mục bên dưới đã được giải quyết bởi thay đổi này**: H2 (legal placeholder),
M2 (routes dynamic do cookies), và mục "Theme cookie mismatch" trong Risk
Register.

---

## 1. Tình hình hiện tại — Snapshot

### ✅ Đã hoàn thành (Build)

**Tech infrastructure:**
- Next.js 16.2.6 App Router setup, TypeScript strict mode pass
- i18n VN/EN với native dictionaries pattern (không dependency `next-intl`)
- `proxy.ts` redirect `/` → `/vi` (default locale)
- Theme system dark/light với cookie persist, server-side render (no FOUC)
- Font Geist Sans + Geist Mono qua `next/font/google` (Vietnamese supported)
- Tailwind 4 + shadcn theme tokens (neutral palette)
- `npm run build` + `npm run lint` PASS

**UI/UX:**
- Single-page landing scroll dài, phong cách Modern Minimal (Vercel/Linear vibe)
- Header sticky với lang switcher (cờ VN/UK) + theme toggle
- 5 sections: Hero, About, Skills (5 tech brand icons), Projects (cards grid), Footer (5 social icons)
- Legal pages theo từng app (`/legal/{app}/privacy`, `/legal/{app}/terms`) — dùng để khai lên store, không link từ footer
- Animations: hero fade-up stagger, scroll-triggered fade-up, hover lift/scale
- Mobile-responsive: 1 col mobile / 2 col tablet / 3 col desktop large (projects)
- Accessibility: `motion-safe:` prefix tôn trọng `prefers-reduced-motion`

**Documentation:**
- `docs/EDITING.md` — 15-section maintenance guide (content updates)
- `docs/DEPLOYMENT.md` — file này
- `.gitignore` đã cover AI tooling (`.claude/`, `_bmad/`, `_bmad-output/`, `skills/`)

---

### ⚠️ Gap còn lại — phân loại

#### 🔴 BLOCKER (không deploy được nếu thiếu)

| # | Gap | Loại | Ai xử lý |
|---|---|---|---|
| B1 | Tên thật trong `hero.name` (hiện "Lancelot" — đúng tên user hay placeholder?) | Content | User confirm |
| B2 | Email thật trong `social[0].href` (hiện `lancelot@example.com`) | Content | User cung cấp |
| B3 | GitHub URL thật (hiện `github.com/lancelot`) | Content | User cung cấp |
| B4 | LinkedIn URL thật (hiện `linkedin.com/in/lancelot`) | Content | User cung cấp |
| B5 | CV PDF tại `public/cv.pdf` (hiện chưa upload → 404 khi click) | Content | User cung cấp |
| B6 | 10 mock project cards là app của Meta/Spotify/Netflix... | Content + IP risk | User cung cấp project thật / strategy thay thế |
| B7 | Git chưa init | Infra | Dev (lệnh đơn giản) |
| B8 | README.md vẫn là default Next.js scaffold | Docs | Dev viết lại |

#### 🟡 HIGH (nên fix trước deploy, không phải blocker tuyệt đối)

| # | Gap | Loại | Ai xử lý |
|---|---|---|---|
| H1 | 5 file SVG mặc định không dùng trong `public/` (next/vercel/file/globe/window) | Cleanup | Dev xoá |
| H2 | Legal pages body chỉ "Coming soon" — cần nội dung tối thiểu | Content | User viết hoặc Dev gen template |
| H3 | Thiếu `robots.txt`, `sitemap.xml` cho SEO | SEO | Dev tạo |
| H4 | Thiếu `app/[lang]/opengraph-image.tsx` (preview khi share Facebook/Twitter) | SEO | Dev tạo |
| H5 | Facebook/X URL placeholder (nếu user không dùng → xoá khỏi `social[]`) | Content | User confirm |
| H6 | Spec file outdated trong `_bmad-output/` (gitignored nhưng "lệch") | Cleanup | Dev xoá hoặc kệ |

#### 🟢 MEDIUM / LOW (sau deploy OK)

| # | Gap | Lý do defer |
|---|---|---|
| M1 | Test coverage = 0 | Portfolio nhỏ, manual test đủ; setup vitest tạo story sau |
| M2 | Routes là `ƒ (Dynamic)` do cookies() | Vercel free tier xử lý dư sức cho personal portfolio |
| M3 | `skills/` folder ở root non-standard | Đã gitignored, không vào prod |
| M4 | Vercel Analytics chưa setup | Bật sau deploy, không block launch |
| M5 | Custom domain (~$10/năm) | `*.vercel.app` đủ cho recruiter ban đầu |

---

## 2. Câu hỏi cho User — phải trả lời trước khi qua Phase 1

> Đây là 5 câu chốt thông tin nội dung. Trả lời được càng nhiều càng nhanh deploy.

1. **Tên hiển thị trên Hero**: "Lancelot" giữ hay tên thật của bạn là gì?
2. **3 thông tin liên hệ thật**:
   - Email công khai: `__________`
   - GitHub: `https://github.com/__________`
   - LinkedIn: `https://linkedin.com/in/__________`
3. **Social phụ** (bỏ qua nếu không dùng):
   - Facebook: `__________` hoặc XOÁ
   - X (Twitter): `__________` hoặc XOÁ
4. **CV PDF**:
   - [ ] Đã có file CV → bạn sẽ upload vào `public/cv.pdf`
   - [ ] Chưa có → cần thời gian viết. Tạm ẩn button "Xem CV" cho đến khi có
5. **Projects thật** (chiến lược thay 10 mock cards):
   - [ ] Có ≥3 app cá nhân/freelance/open-source đã ship → liệt kê (tên + 1 dòng mô tả + store URL/GitHub link)
   - [ ] Có project nhưng chưa public → có thể show case study với screenshot, không link store
   - [ ] Chưa có gì → 2 options:
     - **A.** Xoá hẳn Projects section, ẩn cho tới khi có project
     - **B.** Giữ section với placeholder "In the works." (text only, không card)

---

## 3. Roadmap Deploy — 4 phase

```
Phase 0: User cung cấp content
   ↓
Phase 1: Cleanup + content swap (dev)
   ↓
Phase 2: Git + Vercel preview
   ↓
Phase 3: Smoke test + promote production
   ↓
Phase 4 (optional): Custom domain + analytics
```

### Phase 0 — User Input
**Owner**: User
**Duration**: Tự bạn — không có deadline cứng
**Output**: Trả lời 5 câu ở mục 2 + (optional) CV PDF file + project info

**Không qua Phase 1 nếu chưa xong B1-B6 trong Blocker list.**

---

### Phase 1 — Cleanup & Content Swap
**Owner**: Dev (Claude)
**Duration**: ~30-45 phút sau khi nhận content
**Tasks (sequence)**:

```
1. Update dict (vi.json + en.json) với content thật:
   - hero.name, social[*].href, projects.items[]
2. Upload public/cv.pdf (user gửi file → dev đặt vào public/)
3. Xoá 5 file SVG default trong public/
4. Viết lại README.md (template chuẩn portfolio)
5. Viết Privacy/Terms tối thiểu (200 từ mỗi trang) hoặc giữ stub
6. (Optional) Thêm robots.txt + sitemap.xml + opengraph-image
7. Update metadata (title, description) trong layout
8. Final build + lint check (must PASS)
```

**Acceptance**:
- `npm run build` PASS
- `npm run lint` 0 error
- Manual test: tất cả social link click ra URL thật
- `/cv.pdf` mở được file thật
- Không còn mock data Meta/Spotify

---

### Phase 2 — Git + Vercel Preview
**Owner**: User (run commands) + Dev (guide)
**Duration**: ~15 phút

**Steps**:

```bash
# 1. Git init (trong project root)
git init
git add .
git status            # ← Verify không có .claude/_bmad/skills/

# 2. First commit
git commit -m "feat: initial portfolio launch"

# 3. Tạo GitHub repo (private hoặc public — tùy)
# Vào github.com → New repo → KHÔNG init README/gitignore/license
# Copy URL repo mới

# 4. Push lên GitHub
git remote add origin https://github.com/<user>/portfolio.git
git branch -M main
git push -u origin main

# 5. Vercel deploy
# Vào vercel.com → Add New → Project → Import từ GitHub
# Framework auto-detect: Next.js (Next 16)
# KHÔNG cần sửa Build settings (default OK)
# Click Deploy → đợi ~2 phút

# 6. Vercel sẽ cấp URL: https://<project-name>-<hash>.vercel.app
```

**Output**: Preview URL Vercel cấp (chưa phải production)

---

### Phase 3 — Smoke Test + Promote
**Owner**: User
**Duration**: ~15 phút

**Test checklist trên preview URL**:

```
[ ] / → redirect 307 → /vi
[ ] /vi → Hero hiện đầy đủ, font Geist
[ ] /en → switch sang tiếng Anh, content khác
[ ] Click lang switcher (cờ + code) → đổi locale OK
[ ] Click theme toggle Dark↔Light → palette đổi, không flash khi reload
[ ] Scroll → fade-up animations chạy
[ ] Click Skills icons → hover lift + scale OK
[ ] Click project card → mở store URL ở tab mới (target="_blank")
[ ] Click social icon → URL thật mở ra
[ ] Click "Xem CV" → mở /cv.pdf
[ ] /legal/numo/privacy/ + /terms/ → hiện đầy đủ, không còn token {app} nào
[ ] Mobile (DevTools 375px) → responsive OK, không overflow horizontal
[ ] Lighthouse mobile → Performance ≥ 85, Accessibility ≥ 95
```

**Nếu PASS hết**: Vercel dashboard → Promote to Production.
**Nếu FAIL**: ghi lại issue, quay lại Phase 1 fix, push lại.

---

### Phase 4 — Optional Enhancements
**Owner**: User (sau khi site live)
**Khi nào**: Không gấp, làm dần

**Optional features**:

| Feature | Lợi | Cost | Effort |
|---|---|---|---|
| **Vercel Analytics** (bật trong dashboard) | Page views, top pages, geo | Free tier | 1 click |
| **Speed Insights** | Web Vitals realtime | Free tier | 1 click |
| **Custom domain** (vd: `lancelot.dev`) | Professional branding | ~$10/năm Namecheap/Cloudflare | 30 phút setup DNS |
| **OG image generation** | Đẹp khi share LinkedIn/Twitter | Free | 30 phút code |
| **RSS feed** (nếu có blog sau này) | SEO + subscribers | Free | 1 giờ |
| **Sitemap + Search Console** | Google index nhanh | Free | 30 phút |
| **Plausible Analytics** (alternative) | Privacy-first, không cookie | $9/tháng | 30 phút |

---

## 4. Production Checklist — quick reference

Trước khi push production (Phase 3):

```
CONTENT:
[ ] Tên thật trong hero.name
[ ] Email thật trong social[]
[ ] GitHub URL thật
[ ] LinkedIn URL thật
[ ] (Optional) Facebook/X URL thật hoặc đã xoá
[ ] CV PDF tại public/cv.pdf
[ ] Projects: thay 10 mock bằng content thật
[ ] About paragraphs phản ánh đúng experience
[ ] Skills items đúng tech stack thực
[ ] Privacy/Terms có nội dung tối thiểu

CODE:
[ ] npm run build PASS
[ ] npm run lint 0 error
[ ] Xoá 5 default SVG khỏi public/
[ ] README.md đã update (không còn create-next-app default)
[ ] (Optional) robots.txt + sitemap.xml

INFRA:
[ ] Git init + first commit
[ ] Push GitHub repo
[ ] Vercel import + preview deploy success
[ ] Smoke test pass trên preview URL
[ ] Promote production
[ ] (Optional) Custom domain setup
```

---

## 5. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Recruiter thấy mock app Facebook/Netflix → mất uy tín | HIGH | HIGH | **Bắt buộc** xoá mock trước deploy (B6) |
| CV button click → 404 | HIGH | MEDIUM | Upload PDF trước hoặc ẩn button |
| Email placeholder bounce nếu ai test | MEDIUM | MEDIUM | Update email thật trước deploy |
| Vercel free tier vượt quota function invocations | LOW | LOW | Portfolio traffic thấp; nếu vượt → consider URL-based locale + localStorage (loại bỏ dynamic) |
| Vietnamese diacritics không render | LOW | HIGH | Đã verify Geist Sans support — pass curl test |
| Theme cookie mismatch giữa server/client | LOW | LOW | Đã fix bằng cookie-based server render |
| Custom domain DNS propagation chậm | LOW | LOW | Đợi 24-48h sau khi đổi DNS |

---

## 6. Rollback Strategy

Nếu deploy production có vấn đề:

**Vercel rollback** (instant):
1. Vào Vercel dashboard → Deployments
2. Click deployment trước đó (last known good)
3. Click "..." → "Promote to Production"
4. Done — rollback hoàn tất trong < 30s

**Git rollback**:
```bash
git revert HEAD
git push
# Vercel sẽ auto-deploy commit mới (rollback)
```

**Hard reset** (last resort):
```bash
git reset --hard <previous-good-commit-sha>
git push --force
# ⚠️ Destructive — chỉ dùng khi không có ai khác làm việc với repo
```

---

## 7. Sau Deploy — Maintenance Plan

**Khi có thay đổi content** (vd: thêm project mới):
1. Edit `app/[lang]/dictionaries/{vi,en}.json` theo `docs/EDITING.md`
2. Test local: `npm run dev`
3. Commit + push GitHub
4. Vercel auto-deploy → live trong ~2 phút

**Khi muốn rebuild lớn**:
- Tạo branch mới: `git checkout -b feature/<name>`
- Push branch → Vercel tự tạo Preview Deployment riêng
- Test preview URL → OK thì merge vào main → production deploy

**Khi có app mới (mobile app cá nhân)**:
- Thêm vào `projects.items[]` trong dict
- Lưu app icon vào `public/icons/apps/{slug}.svg`
- Update Privacy/Terms nếu app thu thập data (xem `docs/EDITING.md` mục 7)

---

## 8. Estimated Timeline

| Phase | Effort | Calendar time |
|---|---|---|
| Phase 0 (user input) | Tự user | 1-2 ngày (gồm viết CV nếu cần) |
| Phase 1 (cleanup + content) | 30-45 phút | Sau Phase 0 |
| Phase 2 (git + vercel) | 15 phút | Cùng ngày Phase 1 |
| Phase 3 (smoke test) | 15 phút | Cùng ngày |
| **Tổng** | **~1.5 giờ dev** | **2-3 ngày** (chính là chờ user gom content) |

---

## 9. Decisions Pending — cần user chốt sau khi đọc tài liệu này

- [ ] Tên hiển thị (B1)
- [ ] 3 social links chính (B2-B4)
- [ ] Strategy cho CV: upload PDF ngay hay defer (B5)
- [ ] Strategy cho 10 mock projects: thay thật / placeholder / xoá section (B6)
- [ ] Có dùng Facebook/X social không, hay chỉ Email/GitHub/LinkedIn (H5)
- [ ] Custom domain: dùng vercel.app hay mua domain ngay (Phase 4)
- [ ] Vercel Analytics: bật ngay sau deploy hay defer (Phase 4)
- [ ] Privacy/Terms: viết tối thiểu hay giữ "Coming soon" cho launch đầu tiên (H2)

---

**End of plan.**

Khi nào bạn ready, trả lời các câu trong mục 2 (User Input) và mục 9 (Decisions Pending) — tôi sẽ thực thi Phase 1 ngay.
