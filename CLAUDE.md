# CLAUDE.md — profile-content

Kho dữ liệu nguồn duy nhất (**Single Source of Truth**) cho cả hai frontend:
- `profile-web` (Astro)
- `profile-knowns` (Vite + React 19 + Knowns UI Pro)

## Quy tắc bắt buộc
1. **Schema Zod tương thích ngược**: `data/projects.json` chỉ dùng `status: "maintained" | "active" | "archived"`. **TUYỆT ĐỐI KHÔNG** dùng `"in-progress"`.
2. **Bảo mật & Riêng tư**:
   - Giữ `repoPublic: false`, `repoUrl: null`, `liveUrl: null` cho tất cả dự án nội bộ/private.
   - Không ghi IP máy chủ nội bộ (RFC1918), chuỗi kết nối DB, mật khẩu, hay `KNOWNS_LICENSE_KEY` / `KNOWNS-*`.
   - Không ghi số điện thoại cá nhân lên CV hay `contact.json` (`phone: null`).
3. **Bài viết (`posts/`)**:
   - Tên file bắt buộc: `YYYY-MM-DD-<slug>.md`, trường `slug` trong frontmatter phải trùng khớp `<slug>`.
   - Chỉ dùng `status: draft` hoặc `status: published`.
   - Khuyến khích bổ sung bản tiếng Anh sau dấu phân tách `<!-- lang:en -->` cùng các trường `titleEn`, `descriptionEn`.
4. **Biên dịch bộ đôi CV PDF song ngữ (`cv/`)**:
   - Nguồn LaTeX nằm tại `cv/cv-vi.tex` và `cv/cv-en.tex` (XeLaTeX + mẫu HUIT trong `cv/style/`).
   - File `.tex` lưu UTF-8 **không BOM**; script PowerShell có tiếng Việt (`cv/build-cv.ps1`) lưu UTF-8 **có BOM**.
   - Mỗi bản CV phải vừa vặn đúng **1 trang A4**, không lỗi `Overfull/Underfull` đáng kể.
   - Chạy `.\cv\build-cv.ps1` để xuất ra `files/resume-vi.pdf`, `files/resume-en.pdf` và đồng bộ `files/resume.pdf`.
5. **Kiểm định trước khi commit**:
   - Chạy `npm run validate` (`node scripts/validate-content.mjs`) -> phải exit `0`.
   - Nếu có sibling `../profile-web`, chạy thêm `npm --prefix ..\profile-web run validate` -> phải exit `0`.
   - Chỉ `git push` khi người dùng xác nhận (push lên `main` sẽ kích hoạt `notify-web.yml` cập nhật production).
