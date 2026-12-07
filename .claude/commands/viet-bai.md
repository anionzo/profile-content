---
description: Tạo hoặc cập nhật một bài viết blog song ngữ VI/EN trong posts/
---

Thực hiện quy trình chuẩn khi viết bài mới cho `profile-content`:

1. Hỏi (hoặc suy ra từ yêu cầu) chủ đề, ngày đăng (`YYYY-MM-DD`), `slug` không dấu viết thường ngăn cách bằng `-`, và trạng thái (`draft` hay `published`).
2. Tạo file `posts/YYYY-MM-DD-<slug>.md` với frontmatter đầy đủ:
   ```yaml
   ---
   title: "Tiêu đề tiếng Việt"
   titleEn: "English Title"
   slug: "<slug>"
   date: "YYYY-MM-DD"
   description: "Tóm tắt 1–2 câu tiếng Việt."
   descriptionEn: "1–2 sentence English summary."
   tags: ["tag-1", "tag-2"]
   status: "published"
   ---
   ```
3. Viết phần tiếng Việt rõ ràng, thực tế, không dùng số liệu bịa đặt hay lộ IP/bí mật nội bộ.
4. Thêm dấu phân tách `<!-- lang:en -->` rồi viết bản dịch tiếng Anh tự nhiên tương ứng.
5. Nếu bài có ảnh minh họa, lưu vào `images/posts/<slug>/` (ưu tiên `.webp`, < 1MB).
6. Chạy `npm run validate` và xác nhận exit `0`.
