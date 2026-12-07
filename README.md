# profile-content

Kho dữ liệu nguồn duy nhất (**Single Source of Truth**) cho cả `profile-web` (Astro) và `profile-knowns` (Vite + React 19 + Knowns UI Pro). Sửa nội dung ở đây, chạy kiểm tra hợp lệ, rồi push `main` khi sẵn sàng phát hành.

## Cấu trúc

```
data/       9 file JSON theo schema (profile, about, experience, education, projects, skills, contact, pages, social)
posts/      Bài viết Markdown song ngữ VI/EN. Tên file = YYYY-MM-DD-slug.md
images/     avatar.jpg, og-cover.jpg, projects/<id>/, posts/<slug>/
files/      PDF tải về (resume-vi.pdf, resume-en.pdf, resume.pdf)
cv/         Mã nguồn XeLaTeX chuẩn HUIT (cv-vi.tex, cv-en.tex, style/, build-cv.ps1)
scripts/    validate-content.mjs kiểm tra schema, ảnh, PDF, bài viết và bảo mật
```

## Lệnh kiểm tra & biên dịch CV

```powershell
# 1. Biên dịch lại bộ đôi CV PDF chuẩn A4 song ngữ (tự chép ra files/resume-vi.pdf, resume-en.pdf, resume.pdf)
.\cv\build-cv.ps1

# 2. Kiểm định toàn bộ dữ liệu (JSON, ảnh, 3 file CV > 5 KB, bài viết, chống lộ bí mật)
npm run validate
# hoặc: node scripts/validate-content.mjs

# 3. Kiểm tra tương thích Zod với profile-web (nếu đặt cạnh nhau)
npm --prefix ..\profile-web run validate
```

## Quy ước dữ liệu

- **`data/projects.json`**: `status` chỉ dùng `"maintained" | "active" | "archived"` (KHÔNG dùng `"in-progress"`). Các dự án nội bộ/private giữ `repoPublic: false`, `repoUrl: null`, không chứa IP nội bộ.
- **Bài viết (`posts/`)**: `slug` trong frontmatter khớp phần cuối tên file `YYYY-MM-DD-slug.md`; dùng `status: draft | published`; tách phần tiếng Anh bằng `<!-- lang:en -->`. Bài `draft` bị ẩn trên bản phát hành.
- **Ảnh**: Cover ~1600px rộng, ảnh trong bài ~800–1000px, ưu tiên `.webp` (< 1–2MB).

## Workflow

1. Sửa JSON / bài viết hoặc cập nhật `cv/cv-vi.tex`, `cv/cv-en.tex` rồi chạy `.\cv\build-cv.ps1`.
2. Chạy `npm run validate` (exit `0`).
3. Push `main` (chỉ khi đã duyệt): `.github/workflows/notify-web.yml` gửi `repository_dispatch` (`content-updated`) sang `anionzo/profile-web` và `anionzo/profile-knowns`.
