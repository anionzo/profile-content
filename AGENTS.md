# AGENTS.md — profile-content

Hướng dẫn dùng chung cho AI Agent (Claude, Codex, Antigravity, OpenCode) làm việc trên kho `profile-content`.

## Cấu trúc thư mục
- `data/` — 9 file JSON: `profile.json`, `about.json`, `experience.json`, `education.json`, `projects.json`, `skills.json`, `contact.json`, `pages.json`, `social.json`.
- `posts/` — Bài blog Markdown (`YYYY-MM-DD-slug.md`), song ngữ VI/EN qua `<!-- lang:en -->`.
- `images/` — `avatar.jpg`, `og-cover.jpg`, `projects/<id>/`, `posts/<slug>/`.
- `files/` — Tài liệu tải về gồm `resume-vi.pdf`, `resume-en.pdf`, `resume.pdf`.
- `cv/` — Mã nguồn XeLaTeX chuẩn HUIT (`cv-vi.tex`, `cv-en.tex`, `style/`, `figures/`, `build-cv.ps1`). Thư mục `cv/build/` được `.gitignore`.
- `scripts/validate-content.mjs` — Trình kiểm tra schema, bảo mật, ảnh, PDF và bài viết (Node ESM thuần).

## Lệnh nhanh
```powershell
npm run validate           # Kiểm tra toàn bộ JSON, PDF, bài viết và rò rỉ thông tin
.\cv\build-cv.ps1          # Biên dịch CV VI/EN -> files/resume-vi.pdf, resume-en.pdf, resume.pdf
.\cv\build-cv.ps1 -Clean   # Dọn file tạm trong cv/build/
```

## Ràng buộc cứng
- `projects.json`: `status` chỉ nhận `"maintained" | "active" | "archived"`, không dùng `"in-progress"`.
- Giữ `repoPublic: false`, `repoUrl: null`, `phone: null`; tuyệt đối không đưa IP nội bộ, secret hay AI attribution vào commit.
- Không `git push` ra public khi chưa có chỉ thị trực tiếp từ chủ sở hữu.
