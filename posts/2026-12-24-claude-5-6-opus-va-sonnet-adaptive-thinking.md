---
title: "Claude Opus 5.6 và Sonnet 5.6 ra mắt: nâng trần coding, giữ nguyên giá và Adaptive Thinking mặc định"
titleEn: "Claude Opus 5.6 and Sonnet 5.6 Launch: Higher Coding Ceilings, Flat Pricing, and Default Adaptive Thinking"
slug: claude-5-6-opus-va-sonnet-adaptive-thinking
date: 2026-12-24
updated: 2026-12-24
tags: [ai, anthropic, claude, coding-agents, benchmarks]
cover: /images/posts/claude-5-6-opus-va-sonnet-adaptive-thinking/cover.jpg
excerpt: "Ngày 21/12/2026, Anthropic phát hành đồng thời Claude Opus 5.6 và Sonnet 5.6 với context 1M token, 128K output, Adaptive Thinking bật mặc định ở mức Medium và bước nhảy mạnh trên FrontierCode 2.0 — nhưng giá API vẫn giữ nguyên ($4/$20 và $2/$10)."
excerptEn: "On December 21, 2026, Anthropic shipped Claude Opus 5.6 and Sonnet 5.6 together with a 1M-token context window, 128K output, default Medium Adaptive Thinking, and sharp jumps on FrontierCode 2.0 — all while keeping API pricing unchanged ($4/$20 and $2/$10)."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Chỉ vài ngày trước Giáng sinh (21/12/2026), Anthropic tung ra bản nâng cấp kép cho dòng Claude 5: **Claude Opus 5.6** (`claude-opus-5-6`) và **Claude Sonnet 5.6** (`claude-sonnet-5-6`). Nếu hồi tháng 9 chúng ta mới thấy bức tranh đầu tiên của [Claude 5 và Fable 5.1](/blog/claude-5-va-fable-5-1), thì đợt cập nhật cuối năm này cho thấy nhịp cạnh tranh thực tế hơn nhiều: **tăng trần suy luận và kỹ thuật phần mềm đáng kể mà không tăng giá mỗi triệu token**.

## Giữ nguyên giá, nâng trần kỹ thuật

Điểm khiến đội phát triển chú ý đầu tiên không chỉ là điểm benchmark, mà là biểu giá không đổi so với thế hệ 5.5:

- **Claude Opus 5.6 (`claude-opus-5-6`)**: **$4.00 / 1M input**, **$20.00 / 1M output**, đọc prompt cache **$0.20 / 1M token**.
- **Claude Sonnet 5.6 (`claude-sonnet-5-6`)**: **$2.00 / 1M input**, **$10.00 / 1M output**, hỗ trợ giảm 50% qua Batch API và prompt caching.
- **Context & output**: cả hai đều có cửa sổ ngữ cảnh **1 triệu token** và sinh tối đa **128.000 output token**.
- **Phủ rộng nền tảng**: có mặt trên Claude Platform API, Amazon Bedrock, Google Cloud Vertex AI và Microsoft Foundry; riêng **Sonnet 5.6 trở thành model mặc định cho gói Free** trên `claude.ai`, kèm ưu đãi nhân đôi hạn mức sử dụng từ 21/12 đến 3/1 cho gói trả phí đủ điều kiện.

Khi một bản nâng cấp giữ nguyên mức giá nhưng mở rộng năng lực rõ rệt, chi phí chuyển đổi trong pipeline hiện hữu gần như bằng không — phần còn lại là đo xem hành vi mặc định có đổi theo hướng bạn cần hay không.

## Adaptive Thinking mặc định ở mức Medium

Thay đổi về kiến trúc sử dụng đáng chú ý nhất là **Adaptive Thinking bật sẵn** ở mức nỗ lực mặc định **Medium** trên cả Opus 5.6 lẫn Sonnet 5.6. Thay vì ép lập trình viên chọn cứng giữa “không suy luận” và “suy luận tốn tiền”, model tự điều tiết bước kiểm tra nguồn, rà lại điều kiện biên và đối chiếu kết quả trước khi trả lời.

Với công việc kỹ thuật hằng ngày (đọc diff lớn, đối chiếu schema SQL, kiểm tra luồng phân quyền), thói quen tự kiểm tra lại trước khi chốt câu trả lời giúp giảm đáng kể kiểu lỗi “trả lời rất trôi chảy nhưng sai một chi tiết nhỏ”. Tuy nhiên, với các tác vụ cực đơn giản cần độ trễ thấp, bạn vẫn nên kiểm tra lại mức `effort` và thời gian phản hồi thực tế để tránh trả thêm token suy luận không cần thiết.

## Bước nhảy lớn nằm ở Sonnet 5.6 và năng lực thị giác của Opus 5.6

Nhìn vào các con số benchmark công bố trong đợt phát hành:

- **Claude Opus 5.6**: nhảy từ 47,3% ở Opus 5.5 lên **57,6% trên FrontierCode 2.0 (Main)** và từ 58,7% lên **79,3% trên Terminal-Bench-Science 0.1**, tiếp tục nằm nhóm dẫn đầu cho các vòng lặp coding agent chạy dài nhiều giờ. Ngoài code, Opus 5.6 được nâng cấp mạnh về **nhận thức thị giác và không gian**: đọc biểu đồ dày đặc, dựng giao diện frontend, mô phỏng 3D và bắt lỗi UI trực quan tốt hơn rõ rệt.
- **Claude Sonnet 5.6**: đây mới là bất ngờ lớn nhất cho số đông developer. Trên FrontierCode 2.0, Sonnet 5.6 đạt **47% đến 52,1%** (tùy mức effort), so với chỉ **15%** ở Sonnet 5.5 — đồng thời đạt **83,4% trên AutomationBench-AA 1.5** cho các luồng công việc văn phòng, xử lý tài liệu và gọi công cụ tự động.

Khoảng cách giữa model tầm trung (Sonnet) và model đầu bảng (Opus) lại thu hẹp thêm một nấc. Trong nhiều hệ thống multi-agent, bạn hoàn toàn có thể giao phần lớn tác vụ lập trình và rà soát thường nhật cho Sonnet 5.6 ở mức giá bằng một nửa, chỉ gọi Opus 5.6 khi gặp bài toán kiến trúc khó hoặc cần kiểm tra thị giác UI phức tạp.

## Hai lưu ý thực tế về safeguard và dữ liệu trước khi đưa vào production

Không có bản phát hành nào chỉ có tin vui. Có hai điểm cần ghi vào danh sách kiểm tra cho đội vận hành:

1. **Cơ chế safeguard nghiêm ngặt ở nhóm chủ đề rủi ro cao**: Anthropic áp dụng lớp kiểm soát chặt cho sinh học, an ninh mạng, mật mã học và nghiên cứu pre-training LLM; một số truy vấn nhạy cảm có thể bị định tuyến ngược về model cũ. Nếu nhóm bạn làm tác vụ defensive security hoặc phân tích mật mã hợp pháp, cần test trước hành vi từ chối / định tuyến lại trên bộ test thật.
2. **Chính sách lưu giữ dữ liệu API 30 ngày**: mặc định API giữ log 30 ngày trừ khi tổ chức đáp ứng điều kiện Zero Data Retention (ZDR) cấp doanh nghiệp. Với hệ thống nội bộ có yêu cầu bảo mật chặt (như dữ liệu trường học hay hồ sơ khách hàng), hãy kiểm tra kỹ điều khoản ZDR trên AWS Bedrock / Vertex AI / Anthropic Enterprise trước khi gửi dữ liệu nhạy cảm.

## Góc nhìn thực dụng cho cuối năm 2026

Điều mình thích ở đợt ra mắt ngày 21/12 không nằm ở việc Anthropic có đứng hạng nhất trên mọi bảng xếp hạng hay không, mà ở việc **mặt bằng chất lượng ở mức giá $2/$10 đã tiệm cận frontier của vài tháng trước**. Khi đặt cạnh các bước tiến cùng tháng như [Qwen4-35B-A3B](/blog/qwen4-mot-tuan-sau-ra-mat) ở nhánh open-weight và cuộc đua từ OpenAI lẫn Google, năm 2027 nhiều khả năng sẽ không còn là câu chuyện “có đủ tiền dùng model xịn không”, mà là **thiết kế quy trình kiểm thử, phân vai agent và kiểm soát rủi ro dữ liệu tốt đến đâu**.

<!-- lang:en -->

Just days before Christmas (December 21, 2026), Anthropic released a dual update to the Claude 5 line: **Claude Opus 5.6** (`claude-opus-5-6`) and **Claude Sonnet 5.6** (`claude-sonnet-5-6`). Back in September we saw the early contours of [Claude 5 and Fable 5.1](/blog/claude-5-va-fable-5-1); this year-end drop reflects a far more pragmatic phase of competition: **meaningfully higher reasoning and software-engineering ceilings with flat per-token pricing**.

## Flat pricing, higher technical ceiling

The first thing engineering teams notice is not just the benchmark jump, but the unchanged API rate card relative to 5.5:

- **Claude Opus 5.6 (`claude-opus-5-6`)**: **$4.00 / 1M input**, **$20.00 / 1M output**, and **$0.20 / 1M cached input reads**.
- **Claude Sonnet 5.6 (`claude-sonnet-5-6`)**: **$2.00 / 1M input**, **$10.00 / 1M output**, with up to 50% Batch API discounts and prompt caching.
- **Context & output**: both models carry a **1-million-token context window** and support up to **128,000 output tokens**.
- **Broad availability**: live across the Claude Platform API, Amazon Bedrock, Google Cloud Vertex AI, and Microsoft Foundry. Notably, **Sonnet 5.6 becomes the default model on the Free tier** of `claude.ai`, paired with a temporary 2× holiday usage bump from December 21 through January 3 for eligible paid plans.

When an upgrade keeps pricing flat while widening capability, migration friction in existing pipelines drops close to zero — the real work is verifying whether default behavior matches your latency and accuracy budget.

## Adaptive Thinking enabled by default at Medium effort

The biggest behavioral shift is **always-on Adaptive Thinking**, defaulting to **Medium** reasoning effort on both Opus 5.6 and Sonnet 5.6. Rather than forcing engineers into a binary toggle between zero reasoning and expensive deep-think calls, the model checks sources and cross-verifies edge cases before committing to an answer.

In daily software work — reviewing large diffs, checking SQL constraints, auditing permission boundaries — that built-in verification cuts down on fluent-sounding single-detail mistakes. Still, for trivial low-latency tasks, teams should benchmark response times and tune effort levels rather than paying hidden reasoning tokens unnecessarily.

## The biggest surprise is Sonnet 5.6 — plus Opus 5.6's vision jump

Looking at the launch benchmarks:

- **Claude Opus 5.6**: rises from 47.3% on Opus 5.5 to **57.6% on FrontierCode 2.0 (Main)** and from 58.7% to **79.3% on Terminal-Bench-Science 0.1**, reinforcing its spot at the top for multi-hour autonomous coding loops. Beyond code, Opus 5.6 gets a substantial boost in **vision and spatial reasoning**, improving UI/frontend work, dense chart reading, 3D simulations, and visual bug-fixing.
- **Claude Sonnet 5.6**: arguably the bigger headline for everyday engineering teams. On FrontierCode 2.0, Sonnet 5.6 jumps to **47%–52.1%** (depending on effort), up from **15%** on Sonnet 5.5, while scoring **83.4% on AutomationBench-AA 1.5** for high-volume document processing and automated tool use.

The gap between mid-tier and flagship narrows once again. In multi-agent workflows, most routine implementation and review passes can now sit comfortably on Sonnet 5.6 at half the price, reserving Opus 5.6 for thorny architecture decisions or complex visual debugging.

## Two operational caveats before rolling into production

No launch is purely upside. Two details belong on any production checklist:

1. **Strict high-risk safeguards**: Anthropic enforces tighter controls around biology, cybersecurity, cryptography, and LLM pre-training research, which can redirect certain queries to legacy models. If your team handles legitimate defensive security or cryptography workflows, run your real test suite first to measure redirect rates.
2. **30-day API data retention default**: API requests follow a 30-day retention policy unless enterprise Zero Data Retention (ZDR) terms are in place. For sensitive internal systems — university records or customer databases — verify ZDR coverage across Bedrock, Vertex AI, or Anthropic Enterprise before sending restricted payloads.

## A practical year-end takeaway

What stands out about the December 21 release is not whether Anthropic holds #1 on every leaderboard, but that **the $2/$10 tier now delivers near-frontier coding reliability**. Alongside open-weight progress like [Qwen4-35B-A3B](/blog/qwen4-mot-tuan-sau-ra-mat) and December releases from OpenAI and Google, the bottleneck heading into 2027 is no longer whether capable models are affordable — it is **how disciplined your verification loops, agent role boundaries, and data governance are**.
