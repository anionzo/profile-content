---
title: "Google Gemini Helium ra mắt: khi cuộc đua agent chuyển sang tối ưu từng token đầu ra"
titleEn: "Google Launches Gemini Helium: When the Agent Race Shifts to Output-Token Efficiency"
slug: google-gemini-helium-toi-uu-agent-swarm
date: 2026-12-20
updated: 2026-12-20
tags: [ai, google, gemini, multi-agent, inference]
cover: /images/posts/google-gemini-helium-toi-uu-agent-swarm/cover.jpg
excerpt: "Ngày 18/12/2026, Google DeepMind phát hành Gemini Helium (API: gemini-helium) — nhánh tinh gọn từ Gemini 4 Hydrogen với context 1M đa phương thức, giá $1.50/$7.50 và cắt hơn 40% lượng output token ở mức thinking mặc định cho các luồng multi-agent và subagent song song."
excerptEn: "On December 18, 2026, Google DeepMind released Gemini Helium (API: gemini-helium) — a streamlined adaptation of Gemini 4 Hydrogen with 1M multimodal context, $1.50/$7.50 pricing, and over 40% fewer output tokens at default thinking settings for parallel subagents and multi-step automation."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Nếu nửa đầu năm 2026 mọi người còn bàn nhiều về việc “model nào có điểm reasoning cao nhất”, thì càng về cuối năm, nút thắt thật sự của các đội chạy **multi-agent** lại là chuyện khác: **độ trễ tích lũy và lượng token suy luận phình to khi nhiều subagent chạy song song**. Ngày 18/12/2026, Google DeepMind tung ra **Gemini Helium** (`gemini-helium`) nhắm thẳng vào đúng điểm đau đó.

## Gemini Helium nằm ở đâu trong hệ sinh thái Gemini 4?

Theo công bố từ Google DeepMind, Gemini Helium được tinh chỉnh từ **Gemini 4 Hydrogen** để tối ưu hiệu suất vận hành cho lập trình viên và quy trình tự động hóa nhiều bước. Các thông số chính đáng chú ý:

- **Ngữ cảnh hợp nhất 1 triệu token**: nhận đồng thời văn bản, ảnh, âm thanh và video trong cùng một phiên làm việc.
- **Đầu ra linh hoạt**: mặc định tới **128K output token** ở chế độ đồng bộ và có thể mở rộng tới **1 triệu token** qua chế độ *background long decode* cho các tác vụ tổng hợp lớn.
- **Tùy chỉnh mức suy luận**: hỗ trợ cấu hình độ sâu thinking (`low`, `medium`, `high` / `xhigh`).
- **Điểm nhấn hiệu năng**: đạt hoặc vượt mặt bằng thông minh của Hydrogen trong khi **tiêu thụ ít hơn trên 40% số lượng output token ở cấu hình thinking mặc định**.
- **Độ phủ phát hành**: mở rộng rãi trên Gemini API, Google AI Studio (`gemini-helium`), Google Antigravity, Gemini for Business, ứng dụng Gemini (qua cơ chế tự định tuyến), Search AI Mode và một số gói Google Workspace.

## Biểu giá dễ tính cho pipeline chạy khối lượng lớn

Với các hệ thống gọi API hàng nghìn lượt mỗi ngày, bảng giá dự đoán được quan trọng ngang chất lượng đầu ra:

- **Input**: **$1.50 / 1M token**
- **Output** (tính chung cho cả phần trả lời lẫn thinking token nội bộ): **$7.50 / 1M token**
- **Implicit Context Caching**: **$0.075 / 1M token**
- **Grounding (Google Search & Maps)**: miễn phí 5.000 lượt gọi/tháng, sau đó **$14 / 1.000 lượt**.

Nhìn vào hai con số **$7.50 output** kết hợp với việc **giảm trên 40% output token ở chế độ mặc định**, chi phí thực tế cho mỗi tác vụ hoàn chỉnh giảm sâu hơn nhiều so với chỉ nhìn đơn giá niêm yết.

## Vì sao “ít output token hơn” lại quyết định trải nghiệm multi-agent?

Ai từng vận hành quy trình điều phối nhiều agent (chẳng hạn kiểu *Lead → Peer → Reviewer* mình đang dùng trong [SLP Toolkit](/projects/slp-toolkit)) sẽ thấy rất rõ: hóa đơn lẫn thời gian chờ hiếm khi chết ở prompt đầu vào — nhất là khi prompt cache ngày càng rẻ ($0.075/1M). Thứ đốt tiền và làm chậm cả dây chuyền là **output token** (bao gồm cả chuỗi suy luận nội bộ) nhân lên trên 5–10 subagent chạy nối tiếp hoặc song song.

Một model ngắn gọn hơn 40% ở đầu ra mà vẫn giữ chất lượng tương đương mang lại ba lợi ích tức thì:
1. **Rút ngắn wall-clock time** cho từng vòng lặp gọi tool — mỗi bước đọc file, sửa code, chạy test quay vòng nhanh hơn rõ rệt.
2. **Giảm chi phí nền cho swarm / fan-out**: dễ tách việc cho nhiều subagent đọc chéo hoặc kiểm tra song song mà không đội ngân sách.
3. **Ít tràn ngữ cảnh tích lũy hơn** trong các phiên làm việc dài hàng chục lượt gọi công cụ.

## Dùng Gemini Helium ở vai nào cho hợp lý?

Đặt cạnh các lựa chọn cuối năm 2026 — từ [Claude Opus 5.6 / Sonnet 5.6](/blog/claude-5-6-opus-va-sonnet-adaptive-thinking) đến [GPT-6.3 Astra](/blog/openai-gpt-6-3-astra-va-gpt-6-2-cyber) và nhánh tự host như [Qwen4-35B-A3B](/blog/qwen4-mot-tuan-sau-ra-mat) — cách phân vai hiệu quả nhất vẫn là **không dùng một model duy nhất cho mọi việc**:

- **Gemini Helium rất hợp** làm tầng worker tốc độ cao: chạy subagent khảo sát codebase lớn (lợi thế context 1M + cache $0.075), xử lý tài liệu đa phương thức (ảnh/video/âm thanh), tóm tắt log dài hoặc chạy workflow tự động hóa khối lượng cao.
- Với các quyết định kiến trúc sâu, bài toán bảo mật đặc thù hay vòng refactor khó kéo dài nhiều giờ, vẫn nên kết hợp tầng reasoning hạng nặng để review chéo trước khi hợp nhất.

Tháng 12/2026 cho thấy thị trường AI đang trưởng thành rõ rệt: cuộc đua không còn chỉ đo bằng điểm tối đa trong phòng lab, mà đo bằng **hiệu suất trên mỗi giây chờ và mỗi đô la chi ra trong hệ thống chạy thật**.

<!-- lang:en -->

Through the first half of 2026, most conversations centered on which model posted the highest peak reasoning score. By year-end, teams actually running **multi-agent pipelines** hit a different bottleneck: **compounding latency and ballooning reasoning tokens when parallel subagents run together**. On December 18, 2026, Google DeepMind launched **Gemini Helium** (`gemini-helium`) squarely at that problem.

## Where Gemini Helium sits in the Gemini 4 lineup

According to Google DeepMind, Gemini Helium is adapted from **Gemini 4 Hydrogen**, engineered specifically for high-volume developer workflows, parallel subagents, and multi-step automation:

- **1-million-token unified context**: processes text, images, audio, and video natively in the same window.
- **Flexible output decoding**: up to **128K synchronous output tokens** by default, scaling up to **1M tokens** through background long decode for heavy synthesis jobs.
- **Configurable thinking levels**: supports `low`, `medium`, and `high` / `xhigh` thinking depth.
- **Core efficiency win**: matches or beats Hydrogen's intelligence benchmarks while emitting **over 40% fewer output tokens at default thinking settings**.
- **Broad availability**: live across the Gemini API, Google AI Studio (`gemini-helium`), Google Antigravity, Gemini for Business, the Gemini app (via automatic routing), Search AI Mode, and select Google Workspace tiers.

## Predictable pricing for high-volume pipelines

For services issuing thousands of calls a day, predictable economics matter as much as raw accuracy:

- **Input**: **$1.50 / 1M tokens**
- **Output** (covers both final replies and internal thinking tokens): **$7.50 / 1M tokens**
- **Implicit Context Caching**: **$0.075 / 1M tokens**
- **Grounding (Search & Maps)**: 5,000 free calls per month, then **$14 per 1,000 calls**.

Combine **$7.50 output pricing** with **40%+ fewer output tokens by default**, and the effective cost per completed task drops far more than the sticker price alone suggests.

## Why “fewer output tokens” defines multi-agent ergonomics

Anyone running a multi-agent workflow (such as the *Lead → Peer → Reviewer* pattern I maintain in [SLP Toolkit](/projects/slp-toolkit)) quickly learns that latency and spend rarely blow up on input prompts — especially with $0.075/1M context caching. The real multiplier is **output tokens** (including hidden reasoning chains) across five or ten sequential or parallel subagents.

Cutting output verbosity by over 40% at equal intelligence delivers three immediate wins:
1. **Shorter wall-clock loops** across tool-calling cycles (read → edit → test turns finish noticeably faster).
2. **Cheaper fan-out swarms**: parallel exploration and cross-checking become practical without blowing up token budgets.
3. **Slower context bloat** during long multi-turn sessions with dozens of tool calls.

## Where Gemini Helium fits in a multi-model stack

Alongside late-2026 peers — [Claude Opus 5.6 / Sonnet 5.6](/blog/claude-5-6-opus-va-sonnet-adaptive-thinking), [GPT-6.3 Astra](/blog/openai-gpt-6-3-astra-va-gpt-6-2-cyber), and self-hosted open weights like [Qwen4-35B-A3B](/blog/qwen4-mot-tuan-sau-ra-mat) — the most resilient pattern remains **routing by role rather than betting everything on one model**:

- **Gemini Helium shines** as a high-throughput worker tier: parallel codebase exploration (1M context + $0.075 caching), native multimodal ingestion (images/audio/video), long log synthesis, and high-volume enterprise automation.
- For deep architectural decisions, specialized security audits, or intricate multi-hour refactors, pairing it with a heavier frontier reviewer still pays off before merging.

December 2026 marks a clear shift in maturity: the AI race is no longer judged solely by peak lab benchmarks, but by **useful work completed per second of latency and per dollar spent in production**.
