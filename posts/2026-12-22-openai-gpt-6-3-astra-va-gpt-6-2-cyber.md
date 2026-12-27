---
title: "OpenAI tung GPT-6.3 Astra và GPT-6.2 Cyber: từ tác vụ tự trị 24 giờ đến cột mốc FrontierCyber Elite"
titleEn: "OpenAI Ships GPT-6.3 Astra and GPT-6.2 Cyber: 24-Hour Persistent Tasks and a FrontierCyber Elite Milestone"
slug: openai-gpt-6-3-astra-va-gpt-6-2-cyber
date: 2026-12-22
updated: 2026-12-22
tags: [ai, openai, gpt-6, security, agents]
cover: /images/posts/openai-gpt-6-3-astra-va-gpt-6-2-cyber/cover.jpg
excerpt: "Tháng 12/2026, OpenAI tung liền hai bản cập nhật lớn: GPT-6.3 Astra (11/12) bổ sung Persistent Mode chạy tác vụ kéo dài tới 24 giờ cùng hiểu âm thanh/video bản địa, và GPT-6.2 Cyber (21/12) mở qua chương trình Daybreak Red với 82,7% ExploitBench Plus và lần đầu vượt ải Elite trên FrontierCyber."
excerptEn: "In December 2026, OpenAI shipped two major milestones: GPT-6.3 Astra (Dec 11) with a 24-hour Persistent Mode and native audio/video understanding, followed by GPT-6.2 Cyber (Dec 21) under the vetted Daybreak Red program, hitting 82.7% on ExploitBench Plus and solving FrontierCyber Elite challenges for the first time."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Hồi tháng 9 mình từng viết hai bài theo dõi dòng GPT-6: [GPT-6 Astra](/blog/gpt-6-astra) và tin [OpenAI hé lộ GPT-6 Cyber](/blog/openai-he-lo-gpt-6-cyber). Đến giữa và cuối tháng 12/2026, cả hai nhánh này đều đã bước sang giai đoạn phát hành thật với những con số đủ rõ để đánh giá tác động lên công việc kỹ thuật lẫn an ninh mạng.

## GPT-6.3 Astra (11/12/2026): Persistent Mode và tư duy tác vụ dài hạn

Nếu những bản trước còn tập trung vào câu hỏi “một lượt trả lời thông minh tới đâu”, thì **GPT-6.3 Astra** đẩy trọng tâm sang **độ bền của agent trên các tác vụ dài**:

- **Cửa sổ ngữ cảnh ~1,05 triệu token** (hỗ trợ khoảng 922.000 input token và 128.000 output token văn bản), kèm **hiểu âm thanh và video bản địa** bên cạnh văn bản và mã nguồn.
- **Persistent Mode**: chế độ cho phép model tự trị thực thi những bài toán kéo dài **tối đa 24 giờ** mà không bị gò cứng mức nỗ lực trên từng lượt, kết hợp thang `reasoning_effort` linh hoạt (`low`, `medium`, `high`, `xhigh`, `max`).
- **Giá API giữ ở mức nền quen thuộc**: **$8.00 / 1M input** ($0.40 cho cached input) và **$40.00 / 1M output**, với bậc giá cao hơn khi ngữ cảnh vượt ngưỡng 272.000 token. Đồng thời OpenAI bắt đầu dọn dẹp hệ sinh thái bằng lộ trình dừng một số model cũ thuộc nhóm GPT-5 đời đầu, o3 và o3-pro.

Trên các benchmark ở mức nỗ lực trung bình (*Medium Effort*), GPT-6.3 Astra đạt:
- **67,3% trên Terminal-Bench 4.1** (coding agent, chi phí tham chiếu khoảng $4.40 mỗi task);
- **89,6% trên Vals Code Migration v1.1** — con số rất đáng chú ý với các đội đang nâng cấp hệ thống cũ;
- **71,7% trên Vals Index v2.3** (công việc chuyên môn) và **78,9% trên Terminal-Bench-Science 0.1**.

## Điểm đáng suy nghĩ trong System Card: năng lực an ninh mạng ở mức Critical

Chi tiết không nên đọc lướt nằm trong thẻ hệ thống (*system card*) của GPT-6.3 Astra: OpenAI xếp năng lực an ninh mạng tổng quát của model này ở mức **Critical** theo Preparedness Framework. Trong bài đánh giá chuyển hóa các lỗ hổng Chrome gần đây thành thực thi mã, GPT-6.3 Astra thành công ở **90% số lần thử**, tăng mạnh so với **60%** trên GPT-6.2 Astra.

Điều này giải thích trực tiếp vì sao chỉ mười ngày sau (21/12/2026), OpenAI tách riêng và phát hành có kiểm soát **GPT-6.2 Cyber**.

## GPT-6.2 Cyber (21/12/2026): mô hình chuyên biệt cho đội phòng thủ có thẩm định

Khác với model phổ thông mở đại trà, **GPT-6.2 Cyber** được thiết kế riêng cho nghiên cứu lỗ hổng có ủy quyền, dịch ngược nhị phân, xác minh khai thác và kiểm thử bản vá phòng thủ:

- **Kiểm soát truy cập chặt**: chỉ mở cho tổ chức và chuyên gia phòng thủ đã được xác minh qua chương trình **Daybreak Red** (API BYOK và đối tác tích hợp như Amazon Bedrock).
- **Thông số & giá**: ngữ cảnh ~1,1 triệu token; giá API ở mức chuyên biệt **$40.00 / 1M input** ($2.00 cached input) và **$200.00 / 1M output**.
- **Kết quả đánh giá bảo mật**:
  - **82,7% trên ExploitBench Plus** (giải 43/52 tình huống);
  - **78,3% trên ExploitGym** (so với 65,7% của GPT-6.2 Astra bản chuẩn) và **75,4% trên ExploitGym Hardened** dù môi trường đã bật các lớp phòng vệ như ASLR và stack canary;
  - **FrontierCyber (đánh giá độc lập)**: lần đầu tiên một model của OpenAI vượt qua được các bài thuộc hạng **Elite** (giải 2/18 thử thách Elite, trong khi các bản Astra tiêu chuẩn đều ở mức 0).

## Hệ quả thực tế với đội phát triển phần mềm

Nhìn từ góc độ người xây và vận hành hệ thống web hằng ngày, hai bản phát hành tháng 12 này gửi đi hai thông điệp rất rõ:

1. **Migration và refactor lớn đang trở thành bài toán nửa tự động**: mức gần 90% trên Vals Code Migration cùng Persistent Mode 24 giờ cho thấy các đợt nâng cấp framework, dọn nợ kỹ thuật hoặc viết lại bộ test quy mô lớn sẽ ngày càng ít tốn nhân lực gõ tay — miễn là ta có bộ kiểm thử tự động và quy trình review đủ chặt để làm “lan can an toàn”.
2. **Thời gian từ lúc công bố CVE đến lúc xuất hiện mã khai thác sẽ rút ngắn kịch tính**: khi cả model tổng quát lẫn model chuyên biệt đã xử lý tốt môi trường có ASLR/stack canary, việc chậm vá thư viện, để lộ dịch vụ nội bộ hay thiếu quét tệp tải lên sẽ nguy hiểm hơn nhiều so với 1–2 năm trước. Phòng thủ bây giờ không còn là “làm khi rảnh”, mà phải tự động hóa ngang tốc độ của chính các agent.

<!-- lang:en -->

Back in September I wrote two posts tracking the GPT-6 line: [GPT-6 Astra](/blog/gpt-6-astra) and [OpenAI's early preview of GPT-6 Cyber](/blog/openai-he-lo-gpt-6-cyber). By mid-to-late December 2026, both tracks have moved into real releases with concrete specs and evaluations that directly affect both software engineering and security teams.

## GPT-6.3 Astra (Dec 11, 2026): Persistent Mode and long-horizon autonomy

Where earlier drops focused on how smart a single turn could be, **GPT-6.3 Astra** shifts attention toward **agent endurance on extended tasks**:

- **~1.05M-token context window** (up to ~922,000 input tokens and 128,000 text output tokens), paired with **native audio and video understanding** alongside text and code.
- **Persistent Mode**: allows autonomous execution on long-running jobs for **up to 24 hours** without rigid per-turn effort ceilings, alongside configurable `reasoning_effort` levels (`low`, `medium`, `high`, `xhigh`, `max`).
- **Base API pricing stays flat**: **$8.00 / 1M input** ($0.40 cached input) and **$40.00 / 1M output**, with higher tier rates above the 272K-token threshold. At the same time, OpenAI began retiring older API models (including early GPT-5 iterations, o3, and o3-pro) to consolidate around the GPT-6 lineup.

At medium reasoning effort, GPT-6.3 Astra reports:
- **67.3% on Terminal-Bench 4.1** (agentic coding, ~$4.40 per task);
- **89.6% on Vals Code Migration v1.1** — a standout number for teams modernizing legacy codebases;
- **71.7% on Vals Index v2.3** (professional work) and **78.9% on Terminal-Bench-Science 0.1**.

## The system card detail worth pausing on: Critical cyber capability

One number in GPT-6.3 Astra's system card deserves careful attention: OpenAI classifies its general cybersecurity capability as **Critical** under the Preparedness Framework. In evaluations turning recent Chrome vulnerabilities into code execution, GPT-6.3 Astra succeeded in **90% of attempts**, up sharply from **60%** on GPT-6.2 Astra.

That context directly explains why ten days later (December 21, 2026), OpenAI released **GPT-6.2 Cyber** behind a dedicated vetted-access boundary.

## GPT-6.2 Cyber (Dec 21, 2026): gated tooling for verified defenders

Unlike general-availability models, **GPT-6.2 Cyber** is tailored specifically for authorized vulnerability research, binary reverse engineering, exploit verification, and defensive patch validation:

- **Strict vetted access**: restricted to approved defenders and organizations through OpenAI's **Daybreak Red** program (via organization API keys / BYOK and partners such as Amazon Bedrock).
- **Specs & pricing**: ~1.1M-token context window, priced at a specialized tier of **$40.00 / 1M input** ($2.00 cached) and **$200.00 / 1M output**.
- **Security benchmark results**:
  - **82.7% on ExploitBench Plus** (solving 43 of 52 cases);
  - **78.3% on ExploitGym** (vs. 65.7% for standard GPT-6.2 Astra), holding **75.4% on ExploitGym Hardened** environments protected by ASLR and stack canaries;
  - **FrontierCyber (external eval)**: the first OpenAI model to crack the **Elite** difficulty tier (solving 2 of 18 Elite challenges, where standard Astra variants scored 0).

## What this means in practice for engineering teams

From the perspective of someone building and operating web systems every day, these two December releases send two clear signals:

1. **Large migrations and refactors are becoming semi-autonomous**: nearly 90% on Vals Code Migration paired with 24-hour Persistent Mode means framework upgrades, legacy cleanup, and broad test backfills require far less manual typing — provided you maintain strong automated test suites and disciplined code review as guardrails.
2. **The window between CVE disclosure and working exploits is shrinking fast**: once general and specialized models navigate ASLR and stack canaries reliably, lagging on dependency patches, exposing internal services, or skipping upload scanning carries far higher risk than even a year ago. Defensive hygiene now has to be automated at the same speed as the agents themselves.
