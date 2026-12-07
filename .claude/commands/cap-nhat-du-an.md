---
description: Thêm hoặc cập nhật thông tin dự án trong data/projects.json và đồng bộ CV
---

Thực hiện quy trình chuẩn khi cập nhật dự án trong `profile-content`:

1. Đọc `data/projects.json`, `data/about.json` và `data/experience.json` để đảm bảo số liệu dự án thống nhất.
2. Cập nhật hoặc thêm mục dự án mới vào `data/projects.json` với đầy đủ trường song ngữ VI/EN (`title`, `titleEn`, `description`, `descriptionEn`, `highlights`, `highlightsEn`, `longDescriptionMarkdown`, `longDescriptionMarkdownEn`, `tags`, `tech`, `role`, `org`, `startDate`, `endDate`, `date`).
3. Kiểm tra các ràng buộc bắt buộc:
   - `status` chỉ dùng `"maintained"`, `"active"` hoặc `"archived"` (KHÔNG dùng `"in-progress"`).
   - Giữ `repoPublic: false`, `repoUrl: null`, `liveUrl: null` cho các hệ thống nội bộ/private.
   - Không ghi IP nội bộ, mật khẩu, hoặc chuỗi kết nối DB.
   - `thumbnail` và `cover` trỏ tới ảnh có thật trong `images/projects/`.
4. Nếu dự án thay đổi cột mốc quan trọng, cập nhật `cv/cv-vi.tex` và `cv/cv-en.tex` (giữ đúng 1 trang A4), sau đó chạy `.\cv\build-cv.ps1`.
5. Chạy `npm run validate` và (nếu có) `npm --prefix ..\profile-web run validate` để bảo đảm cả hai đều exit `0`.
