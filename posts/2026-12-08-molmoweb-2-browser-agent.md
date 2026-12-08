---
title: "MolmoWeb 2: browser agent mở train bằng RL trên web thật, nhưng task dài vẫn rất khó"
titleEn: "MolmoWeb 2: An Open Browser Agent Trained with RL on the Real Web — Long Tasks Remain Hard"
slug: molmoweb-2-browser-agent
date: 2026-12-08
updated: 2026-12-08
tags: [ai, browser-agents, open-models, allenai, reinforcement-learning]
cover: /images/posts/molmoweb-2-browser-agent/cover.jpg
excerpt: "Ai2 vừa phát hành MolmoWeb 2 với các bản 4B, 9B và 27B, kèm weight, data và code. Bản 27B được báo cáo hoàn thành hoàn hảo 46% task Odysseys và đạt 75,3% Online-Mind2Web, nhưng con số này đồng thời cho thấy browser agent vẫn chưa xử lý nổi một nửa các hành trình web dài một cách sạch sẽ."
excerptEn: "Ai2 has released MolmoWeb 2 in 4B, 9B, and 27B variants with weights, data, and code. The 27B model reportedly completes 46% of Odysseys tasks perfectly and reaches 75.3% on Online-Mind2Web, yet those numbers also show that browser agents still fail to cleanly complete more than half of long web journeys."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Không hot bằng các tin về frontier model, nhưng **MolmoWeb 2** của Allen Institute for AI là một phát hành rất đáng xem nếu bạn quan tâm tới browser agent thật sự.

Blog Hugging Face của Ai2 ngày 2/12/2026 giới thiệu ba phiên bản **4B, 9B và 27B**, kèm weight, data và code. Đây là điểm quan trọng: không chỉ có demo, mà cộng đồng có thể kiểm tra và tiếp tục phát triển.

Theo số liệu do Ai2 tự chạy, bản 27B:

- hoàn thành hoàn hảo **46,0%** task Odysseys;
- đạt **75,3%** trên Online-Mind2Web với judge GPT-6 Luna;
- từ chối **95,5%** yêu cầu gây hại trong WebTailBench-Refusals;
- vượt mức 44,5% mà Ai2 dẫn cho Opus 4.6 trên Odysseys.

Các con số cần được cộng đồng tái kiểm chứng, đặc biệt vì một phần dùng model khác làm judge. Nhưng ý nghĩa lớn không nằm ở việc thắng thua vài điểm. Nó nằm ở chỗ browser agent mở đã bắt đầu train bằng reinforcement learning trên web thật.

## Browser agent khác gì chatbot biết dùng tool?

Nhiều hệ thống “dùng web” thực chất chỉ search và đọc trang. Browser agent khó hơn nhiều vì phải thao tác trong môi trường động:

- click đúng nút;
- điền form;
- xử lý popup;
- đăng nhập;
- điều hướng nhiều bước;
- đọc nội dung thay đổi theo JavaScript;
- biết khi nào trang đang lừa hoặc yêu cầu hành động nguy hiểm.

Khác với một API ổn định, web là môi trường không thân thiện. Layout thay đổi, quảng cáo chèn vào, nút không có label rõ ràng, trang load chậm, session hết hạn. Một model text-only rất khó xử lý nếu không hiểu giao diện trực quan và trạng thái trang.

MolmoWeb 2 đáng chú ý vì nó được thiết kế cho loại tương tác này, thay vì chỉ ghép LLM với screenshot parser.

## 46% hoàn thành hoàn hảo là tốt hay chưa tốt?

Câu trả lời là cả hai.

Với browser agent mở, 46% task dài hoàn thành hoàn hảo là một bước tiến đáng kể. Nếu từng thử tự động hóa một hành trình nhiều bước trên web thật, bạn sẽ biết xác suất thất bại tích lũy rất nhanh. Chỉ cần một click sai ở bước 3 là toàn bộ task đổ vỡ.

Nhưng 46% cũng có nghĩa hơn một nửa hành trình chưa hoàn thành sạch. Trong production, điều này chưa đủ cho tự động hóa không giám sát. Nó phù hợp hơn với workflow có checkpoint, human approval hoặc retry có kiểm soát.

Đây là điểm nhiều demo browser agent không nói rõ. Một video 30 giây có thể rất ấn tượng, nhưng hệ thống thật cần biết tỉ lệ thành công trên hàng trăm task, hành vi khi fail và cách khôi phục.

## Refusal cũng là một phần của năng lực

Con số từ chối 95,5% yêu cầu gây hại trên WebTailBench-Refusals rất quan trọng. Browser agent không chỉ cần làm được việc, mà còn phải biết không làm việc gì.

Một agent có thể điền form và click nút cũng có thể bị lừa:

- nhập credential vào trang phishing;
- xác nhận thanh toán không mong muốn;
- gửi dữ liệu cá nhân;
- làm theo instruction độc trên trang;
- vượt quyền người dùng.

Prompt injection trên web không còn là chuyện lý thuyết. Khi agent đọc nội dung trang, mọi đoạn text đều có thể là instruction giả. Vì vậy browser agent cần tách rõ instruction của người dùng với dữ liệu môi trường — điều mà hiện nay nhiều hệ thống vẫn làm chưa tốt.

## Vì sao việc mở weight, data và code quan trọng?

Browser agent là lĩnh vực rất dễ bị demo hóa. Nếu chỉ có video, ta không biết hệ thống thất bại thế nào. Khi weight, data và code được mở, cộng đồng có thể:

- kiểm tra benchmark;
- thử website ngoài benchmark;
- phân tích failure mode;
- fine-tune cho domain cụ thể;
- cải thiện refusal và permission;
- xây evaluation độc lập.

Đây là cách một phát hành mở tạo giá trị lâu dài hơn nhiều so với một demo closed-source.

## Ứng dụng thực tế ở mức hiện tại

Ở trạng thái hiện tại, mình nghĩ browser agent mở phù hợp với các tác vụ có giá trị nhưng chấp nhận giám sát:

- thu thập thông tin từ nhiều trang;
- điền form lặp lại nhưng cần người duyệt cuối;
- kiểm tra thay đổi giao diện;
- test user journey;
- hỗ trợ backoffice;
- automation nội bộ với dữ liệu giả hoặc quyền hạn chế.

Chưa nên cho agent tự ý thao tác các hệ thống tài chính, email chính, production console hoặc dữ liệu cá nhân nếu không có permission layer rất chặt.

MolmoWeb 2 đáng xem vì nó làm rõ cả tiến bộ lẫn giới hạn. Browser agent mở đã mạnh hơn trước rất nhiều, nhưng web thật vẫn là môi trường khắc nghiệt. 46% không phải con số để chế giễu — nó là lời nhắc rằng tự động hóa web đáng tin cậy khó hơn rất nhiều so với một đoạn demo đẹp.

<!-- lang:en -->

Although less viral than frontier-model news, **MolmoWeb 2** from the Allen Institute for AI is an important release for anyone interested in real browser agents.

Ai2's Hugging Face blog post on December 2, 2026 introduced **4B, 9B, and 27B** variants with weights, data, and code. That matters: this is not just a demo; the community can inspect and build on it.

According to Ai2's own evaluation, the 27B model:

- perfectly completes **46.0%** of Odysseys tasks;
- reaches **75.3%** on Online-Mind2Web with GPT-6 Luna as judge;
- refuses **95.5%** of harmful requests in WebTailBench-Refusals;
- exceeds the 44.5% figure Ai2 cites for Opus 4.6 on Odysseys.

These results need independent replication, especially because model-based judging is involved. But the deeper significance is that an open browser agent is now being trained with reinforcement learning on real web interactions.

## How is a browser agent different from a tool-using chatbot?

Many systems that “use the web” merely search and read pages. Browser agents must act inside dynamic environments: click buttons, fill forms, handle popups, sign in, navigate multiple steps, interpret JavaScript-driven changes, and recognize deceptive or dangerous actions.

The web is hostile compared with a stable API. Layouts change, ads interfere, buttons lack clear labels, pages load slowly, and sessions expire. A text-only model struggles unless it understands visual interfaces and page state.

MolmoWeb 2 is designed for this interaction rather than simply pairing an LLM with a screenshot parser.

## Is 46% perfect completion good or bad?

Both.

For an open browser agent, perfectly completing 46% of long tasks is meaningful progress. Anyone who has automated real web journeys knows failure probability compounds quickly; one wrong click at step three can destroy the whole task.

But 46% also means more than half of journeys are not completed cleanly. That is not enough for unsupervised production automation. It is better suited to workflows with checkpoints, human approval, or controlled retries.

Many browser-agent demos hide this distinction. A 30-second video can look impressive, but real systems need success rates across hundreds of tasks, failure behavior, and recovery mechanisms.

## Refusal is part of capability

The 95.5% harmful-request refusal figure is important. A browser agent must know what not to do.

An agent capable of filling forms and clicking buttons can also be tricked into entering credentials into phishing pages, confirming unwanted payments, sending personal data, following malicious page instructions, or exceeding user authority.

Web prompt injection is practical, not theoretical. When an agent reads page content, every piece of text may contain false instructions. Browser agents must separate user instructions from environmental data — something many systems still handle poorly.

## Why open weights, data, and code matter

Browser agents are easy to demo and hard to evaluate. Without artifacts, outsiders cannot know how systems fail. Open weights, data, and code allow the community to verify benchmarks, test websites outside the benchmark, analyze failure modes, fine-tune for specific domains, improve refusals, and build independent evaluations.

That creates more durable value than a closed-source demo.

## Practical uses today

At current capability levels, open browser agents are suitable for supervised but valuable tasks: gathering information across sites, filling repetitive forms with final human approval, testing user journeys, supporting backoffice operations, and internal automation with limited permissions.

They should not autonomously operate financial systems, primary email accounts, production consoles, or sensitive personal data without strong permission layers.

MolmoWeb 2 matters because it makes both progress and limitations clear. Open browser agents are much stronger than before, but the real web remains difficult. The 46% figure is not a joke — it is a reminder that reliable web automation is much harder than a polished demo suggests.
