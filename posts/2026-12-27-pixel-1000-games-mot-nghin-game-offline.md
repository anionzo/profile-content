---
title: "PIXEL 1000: tự làm kho 1.000 game pixel chơi 100% offline trên trình duyệt"
titleEn: "PIXEL 1000: Building a 1,000-Game Offline Retro Pixel Console in the Browser"
slug: pixel-1000-games-mot-nghin-game-offline
date: 2026-12-27
updated: 2026-12-27
tags: [gamedev, pwa, canvas, typescript, open-source]
cover: /images/posts/pixel-1000-games-mot-nghin-game-offline/cover.jpg
excerpt: "Tái hiện cảm giác chiếc máy băng 1000-in-1 ngày xưa ngay trên web tại game.anionzo.dev: 25 core pixel engine nhân 40 biến thể gameplay chơi thật, đồ họa Canvas 320×240, âm thanh chiptune Web Audio không dùng CDN ngoài và PWA precache chạy được cả khi tắt mạng."
excerptEn: "Bringing back the nostalgic 1000-in-1 cartridge console on the web at game.anionzo.dev: 25 core pixel engines times 40 playable gameplay variants, 320×240 Canvas rendering, procedural Web Audio chiptune with zero external CDNs, and an offline-first precached PWA."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Hồi nhỏ, ai từng cầm máy băng 4 nút hay máy cầm tay xếp gạch đều nhớ cái nhãn **“1000 IN 1”** — dù mở ra thường chỉ có vài chục trò lặp đi lặp lại rồi đổi tên. Mình muốn thử làm lại cảm giác đó trên trình duyệt, nhưng đặt một luật chơi nghiêm túc hơn về kỹ thuật: **cả 1.000 mục (`#0001` – `#1000`) đều phải chơi được thật, tải cực nhanh, không gọi CDN bên ngoài và chạy bình thường khi tắt mạng**.

Sản phẩm hiện đã chạy trực tiếp tại **[game.anionzo.dev](https://game.anionzo.dev)** (cài được như ứng dụng PWA trên điện thoại lẫn desktop) và mở mã nguồn tại **[trungtien-org/pixel-1000-games](https://github.com/trungtien-org/pixel-1000-games)**. Bạn có thể bấm mở chơi thử ngay một ván trước khi đọc tiếp phần kỹ thuật bên dưới.

## Bài toán 1.000 game: 25 Core Engine × 40 Biến thể có thông số riêng

Viết tay 1.000 codebase tách biệt là bất khả thi cho một dự án gọn nhẹ, còn nhân bản y hệt rồi đổi tên thì vô nghĩa. Mình chọn kiến trúc **25 Core Pixel Engines × 40 biến thể gameplay có seed riêng**, chia đều cho 5 nhóm thể loại:

- **Arcade (`#0001`–`#0200`)**: Rắn Săn Mồi, Phá Gạch, Bắn Tàu, Né Đạn, Mê Cung.
- **Phản xạ (`#0201`–`#0400`)**: Đua Xe Retro, Chim Bay, Khủng Long, Ếch Qua Đường, Đập Chuột.
- **Giải đố (`#0401`–`#0600`)**: Xếp Gạch (Tetromino), 2048, Dò Mìn, Lật Hình, Tắt Đèn.
- **Chiến thuật (`#0601`–`#0800`)**: Nối 3, Bóng Bàn AI, Thủ Thành, Nối 4, Nhớ Nhịp Đèn.
- **Phiêu lưu (`#0801`–`#1000`)**: Hầm Ngục, Nhảy Bệ, Đấu Xe Tăng, Câu Cá, Thiên Thạch.

Mỗi biến thể trong 40 phiên bản của một engine không chỉ đổi bảng màu: nó mang seed PRNG riêng để đổi bố cục màn chơi, tốc độ, luật phụ (tường xuyên hay tường cứng, trọng lực, mật độ vật cản, độ khó AI) và tên gợi nhớ rõ ràng. Khi mở trang 1 của kho game, chế độ mặc định **Nổi bật (25 hệ)** trải đều đủ cả 25 engine để người mới mở lên là thấy ngay sự đa dạng thay vì nhìn 20 bản Rắn Săn Mồi liên tiếp.

## Không font ngoài, không ảnh ngoài, không file MP3

Để ứng dụng hoạt động bền bỉ khi offline hoàn toàn, mình loại bỏ toàn bộ tài nguyên bên ngoài:

- **Đồ họa `320×240` logical trên HTML5 Canvas 2D**: mọi sprite, chữ bitmap, khung HUD và 16 bảng màu retro đều vẽ bằng mã TypeScript; thêm tùy chọn bật/tắt hiệu ứng CRT scanline.
- **Âm thanh chiptune 8-bit bằng Web Audio API**: tổng hợp trực tiếp sóng vuông, tam giác và nhiễu trắng cho hiệu ứng ăn điểm, nhảy, va chạm, game over — không tốn dung lượng tải tệp âm thanh.
- **Điều khiển kép**: hỗ trợ đầy đủ phím mũi tên / `WASD` / `Space` / `Z` / `X` trên máy tính và D-Pad + nút A/B cảm ứng khi mở trên điện thoại.

## Đảm bảo 100% offline và kiểm chứng cả 1.000 game

Hai điểm kỹ thuật mình tâm đắc nhất ở dự án nhỏ này nằm ở khâu build và test:

1. **Plugin Vite tự động băm SHA-256 cho Service Worker**: mỗi lần `npm run build`, plugin nội bộ trong `vite.config.ts` duyệt toàn bộ file trong `dist/`, tính hash SHA-256 và ghi trực tiếp `CACHE_VERSION` cùng danh sách `PRECACHE_URLS` vào `sw.js`. Ở tầng Nginx container, `sw.js` và `index.html` được đặt `Cache-Control: no-cache, no-store, must-revalidate` để trình duyệt nhận bản cập nhật ngay, trong khi toàn bộ bundle nằm gọn trong cache cho những lần mở không có mạng. Kỷ lục (`HI`), game yêu thích và lịch sử chơi lưu cục bộ trong `localStorage`.
2. **Smoke test tự động đủ 1.000 game bằng Vitest**: bộ test không chỉ kiểm tra catalog hay bộ lọc tìm kiếm tiếng Việt không dấu (`rắn`, `tetris`, `pacman`, `#0420`), mà còn khởi chạy vòng lặp cập nhật cho toàn bộ 1.000 mã game để chắc chắn không có biến thể nào lỗi khởi tạo hay kẹt trạng thái.

## Chơi thử hoặc tự chạy trong 1 lệnh

- **Chơi ngay trên trình duyệt:** [https://game.anionzo.dev](https://game.anionzo.dev)
- **Mã nguồn mở (Docker sẵn):** [https://github.com/trungtien-org/pixel-1000-games](https://github.com/trungtien-org/pixel-1000-games)

Nếu muốn tự chạy trên máy cá nhân bằng Docker, chỉ cần clone repo rồi chạy `docker compose up -d --build` là có ngay máy băng pixel mở trên cổng `3081`. Chúc bạn tìm lại được vài phút thư giãn giữa những giờ debug!

<!-- lang:en -->

Anyone who grew up with 8-bit cartridges or handheld brick consoles remembers the **“1000 IN 1”** label — even though most carts repeated the same handful of games under different names. I wanted to recreate that feeling in the browser with stricter engineering rules: **all 1,000 entries (`#0001` – `#1000`) must be genuinely playable, load instantly with zero external CDNs, and work completely offline**.

The console is now live at **[game.anionzo.dev](https://game.anionzo.dev)** (installable as a PWA on both mobile and desktop) and open-sourced at **[trungtien-org/pixel-1000-games](https://github.com/trungtien-org/pixel-1000-games)**. Feel free to launch a quick round before reading the engineering notes below.

## Solving the 1,000-game catalog: 25 Core Engines × 40 Parameterized Variants

Hand-coding 1,000 separate codebases is impractical for a lean web bundle, while cloning games with new titles misses the point. Instead, the console is built around **25 Core Pixel Engines × 40 seeded gameplay variants**, evenly split across five genres:

- **Arcade (`#0001`–`#0200`)**: Snake, Brick Breaker, Space Shooter, Dodger, Chomp Maze.
- **Reflex (`#0201`–`#0400`)**: Retro Racer, Flappy Pixel, Dino Runner, Frogger Cross, Whack Pixel.
- **Puzzle (`#0401`–`#0600`)**: Tetromino, 2048, Minesweeper, Memory Match, Lights Out.
- **Strategy (`#0601`–`#0800`)**: Match-Three, Pong AI, Tower Defense, Connect Four, Simon Pulse.
- **Adventure (`#0801`–`#1000`)**: Dungeon Crawl, Platform Jump, Tank Arena, Fishing Timing, Asteroids Drift.

Each of the 40 variants per engine carries its own deterministic PRNG seed, pacing, layout rules (wrap-around vs. solid walls, gravity, obstacle density, AI difficulty), and palette. By default, page one uses a **Featured (25 engines)** sort so first-time visitors immediately see all 25 gameplay systems instead of twenty consecutive Snake clones.

## Zero external fonts, zero sprite sheets, zero MP3 files

To keep offline behavior rock-solid and payloads tiny, everything is synthesized in code:

- **`320×240` logical HTML5 Canvas 2D**: bitmap fonts, pixel sprites, HUD overlays, 16 retro palettes, and toggleable CRT scanlines are rendered directly in TypeScript.
- **Procedural 8-bit chiptune via Web Audio API**: square, triangle, and noise oscillators synthesize pickups, jumps, collisions, and game-over cues on the fly with zero audio file downloads.
- **Dual controls**: full keyboard bindings (`Arrows` / `WASD` / `Space` / `Z` / `X`) on desktop alongside an on-screen D-Pad and A/B touch controls on mobile.

## True offline PWA and automated 1,000-game verification

Two engineering details I enjoyed building most sit in the build and test pipeline:

1. **SHA-256 Service Worker precache plugin**: on every `npm run build`, a custom Vite plugin walks `dist/`, computes a content hash, and injects both `CACHE_VERSION` and the complete `PRECACHE_URLS` list into `sw.js`. In the Nginx container, `sw.js` and `index.html` are served with `Cache-Control: no-cache, no-store, must-revalidate` so updates propagate cleanly while the precached bundle stays playable offline. High scores (`HI`), favorites, and play history persist locally in `localStorage`.
2. **1,000-game Vitest smoke suite**: alongside unit tests for catalog filtering and accent-insensitive Vietnamese search (`rắn`, `tetris`, `pacman`, `#0420`), the suite boots and steps through all 1,000 game IDs to guarantee no variant crashes or locks up on initialization.

## Play live or self-host in one command

- **Play directly in your browser:** [https://game.anionzo.dev](https://game.anionzo.dev)
- **Open-source repository (Docker ready):** [https://github.com/trungtien-org/pixel-1000-games](https://github.com/trungtien-org/pixel-1000-games)

To run your own local instance with Docker, clone the repository and run `docker compose up -d --build` to serve the console on port `3081`. Have fun sneaking in a quick retro session between debugging runs!
