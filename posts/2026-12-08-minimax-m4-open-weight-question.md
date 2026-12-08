---
title: "MiniMax M4: model 2,74 nghìn tỷ tham số và câu hỏi open-weight khi nào"
titleEn: "MiniMax M4: A 2.74T-Parameter Model and the Question of When It Becomes Open-Weight"
slug: minimax-m4-open-weight-question
date: 2026-12-08
updated: 2026-12-08
tags: [ai, minimax, open-models, llm, inference]
cover: /images/posts/minimax-m4-open-weight-question/cover.jpg
excerpt: "MiniMax M4 ra mắt với 2,74T tham số tổng, 66B active, context 1M và API giá 0,80/3,10 USD mỗi 1M token input/output. Hãng hứa mở weight sau đánh giá an toàn, nhưng hiện chưa có file tải — một nhắc nhở rằng open-weight là trạng thái kiểm chứng được, không phải lời hứa marketing."
excerptEn: "MiniMax M4 launches with 2.74T total parameters, 66B active parameters, 1M-token context, and API pricing of $0.80/$3.10 per million input/output tokens. The company promises open weights after safety review, but no files are available yet — a reminder that open-weight is a verifiable state, not a marketing promise."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

**MiniMax M4** là một trong những model được nhắc nhiều nhất trên X trong tuần qua, đặc biệt sau khi Qoder cho dùng miễn phí trong khoảng 8–12/12. Theo MiniMax, đây là model multimodal với khoảng **2,74 nghìn tỷ tham số tổng**, **66B active**, context **1 triệu token** và chế độ thinking luôn bật.

Giá API công bố là khoảng **0,80 USD input**, **3,10 USD output** và **0,05 USD cache** cho mỗi 1M token. Nếu các con số này đúng trong sử dụng thật, M4 có giá khá hấp dẫn so với nhiều frontier model closed-source.

Nhưng câu hỏi làm chủ đề này hot không chỉ là benchmark. Đó là câu hỏi: **weight mở ở đâu?**

## “Sẽ mở weight” chưa phải open-weight

MiniMax nói weight sẽ được phát hành sau khi hoàn tất đánh giá an toàn. Tính tới thời điểm khảo sát, chưa có file tải công khai. Điều đó không có nghĩa hãng sẽ không mở, nhưng cũng không cho phép ta gọi model này là open-weight hiện tại.

Đây là khác biệt quan trọng. Open-weight không phải một ý định. Nó là trạng thái kiểm chứng được:

- có weight tải về;
- có license rõ ràng;
- có tokenizer/config đầy đủ;
- có thể inference ngoài API của hãng;
- cộng đồng có thể đo lại chất lượng.

Trước khi các điều này xảy ra, M4 là một API model rất mạnh trên giấy — không hơn, không kém.

## Spec ấn tượng nhưng cần đặt đúng chỗ

2,74T tổng và 66B active là quy mô rất lớn. Với MoE, tham số active quan trọng hơn tham số tổng khi nói chi phí inference, nhưng tham số tổng vẫn ảnh hưởng tới memory, routing và độ phức tạp hệ thống.

Context 1M cũng là con số marketing mạnh. Tuy nhiên context dài chỉ có giá trị nếu model giữ được thông tin ở giữa và cuối, không bị suy giảm nghiêm trọng khi prompt phình to. Cần test bằng retrieval thật, code repo lớn và tác vụ nhiều tài liệu, không chỉ nhìn con số tối đa.

Thinking luôn bật cũng là một lựa chọn thú vị. Nó có thể giúp chất lượng reasoning ổn định hơn, nhưng đồng thời làm latency và chi phí khó kiểm soát hơn. Với các tác vụ cần trả lời nhanh, người dùng có thể muốn tắt thinking hoặc giới hạn budget — nếu API cho phép.

## Benchmark tự công bố chưa đủ

MiniMax có công bố benchmark, nhưng hiện tại phần lớn là số do hãng tự đo. Điều này phổ biến trong ngành, không riêng MiniMax. Vấn đề là ta không nên dùng nó như bằng chứng cuối cùng.

Khi model được đưa vào Qoder hoặc các client coding khác, thứ quan trọng hơn là:

- sửa bug có đúng không;
- có tự kiểm tra diff không;
- chi phí mỗi task hoàn thành là bao nhiêu;
- long-context repo có làm mất instruction không;
- output có ổn định khi tool error không;
- cache thực sự giảm giá trong workflow lặp không.

Đây là những thứ benchmark tổng quát rất khó đo.

## API rẻ hay tự host?

Nếu weight thật sự mở, câu hỏi tiếp theo sẽ là chi phí tự host. Một model active 66B không hề nhẹ. Chạy được không có nghĩa là rẻ. Bạn cần tính:

- GPU memory cho weight và KV cache;
- throughput mong muốn;
- quantization có làm giảm chất lượng không;
- expert routing có hỗ trợ tốt trong inference stack không;
- chi phí vận hành so với API 0,80/3,10 USD.

Rất có thể với nhiều team, API vẫn hợp lý hơn tự host. Open-weight khi đó có giá trị khác: audit, fine-tune, private deployment, nghiên cứu và giảm lock-in — không nhất thiết là tiết kiệm tiền ngay.

## Cách dùng thử có trách nhiệm

Đợt miễn phí trên Qoder là cơ hội tốt để đánh giá, nhưng đừng chỉ hỏi model vài prompt rồi kết luận. Hãy chọn một tập task cố định:

- 5 bug thật trong repo của bạn;
- 3 task refactor cần đọc nhiều file;
- 2 task long-context với tài liệu dài;
- 1 task yêu cầu chạy test và sửa lỗi;
- 1 task multimodal nếu workflow của bạn cần.

Ghi lại số vòng lặp, token input/output, cache hit, thời gian và chất lượng diff cuối cùng. Sau đó so với model bạn đang dùng. Một model mạnh nhưng tốn gấp đôi token để hoàn thành cùng task có thể không rẻ như bảng giá gợi ý.

MiniMax M4 đáng theo dõi vì nó cho thấy frontier API đang bị ép giá mạnh. Nhưng cho tới khi weight xuất hiện và cộng đồng kiểm chứng, câu chuyện “mở” vẫn chỉ là lời hứa. Trong AI, lời hứa có thể tạo hype; artifact mới tạo niềm tin.

<!-- lang:en -->

**MiniMax M4** has been one of the most discussed models on X this week, especially after Qoder made it free to use from December 8–12. According to MiniMax, it is a multimodal model with roughly **2.74T total parameters**, **66B active parameters**, a **1M-token context**, and always-on thinking.

Published API pricing is around **$0.80 input**, **$3.10 output**, and **$0.05 cache** per million tokens. If these numbers hold in real workloads, M4 is attractively priced compared with many closed frontier models.

But the hot question is not only benchmark performance. It is: **where are the open weights?**

## “Weights will be open” is not open-weight

MiniMax says the weights will be released after safety review. At the time of research, no public files were available. That does not mean the company will not release them, but it does mean the model is not open-weight today.

Open-weight is a verifiable state: downloadable weights, a clear license, complete tokenizer/config files, independent inference, and community measurement. Until then, M4 is a promising API model — nothing more, nothing less.

## Impressive specs need context

2.74T total and 66B active parameters are enormous. In MoE systems, active parameters matter more for inference cost, but total parameters still affect memory, routing, and serving complexity.

A 1M-token context is also a strong marketing number. It only matters if the model retains information in the middle and end of long inputs without severe degradation. Real tests should include retrieval, large repositories, and multi-document tasks.

Always-on thinking may improve reasoning stability, but it can make latency and cost harder to control. Users may want the ability to disable or budget it.

## Vendor benchmarks are not enough

MiniMax has published benchmarks, but most current numbers are self-reported. That is common across the industry. They should not be treated as final evidence.

More important questions include whether the model fixes real bugs, checks its own diffs, completes tasks at reasonable cost, preserves instructions in long contexts, recovers from tool errors, and benefits from caching in repeated workflows.

## Cheap API or self-hosting?

If weights are released, the next question will be self-hosting cost. A 66B-active model is not lightweight. Running it does not mean running it cheaply. GPU memory, KV cache, throughput, quantization quality, MoE inference support, and API pricing all matter.

For many teams, the API may remain more practical. Open weights would still matter for auditing, fine-tuning, private deployment, research, and reducing lock-in — even if they do not immediately save money.

## How to test it responsibly

The Qoder free window is a useful evaluation opportunity, but do not judge the model from a few prompts. Build a fixed task set: five real bugs, three multi-file refactors, two long-context tasks, one test-and-fix workflow, and one multimodal task if relevant.

Measure iterations, input/output tokens, cache hits, latency, and final diff quality. Compare it with the model you already use. A strong model that consumes twice as many tokens may not be as cheap as the pricing table suggests.

MiniMax M4 is important because it shows frontier APIs are under pricing pressure. But until the weights appear and are independently verified, the “open” story remains a promise. In AI, promises create hype; artifacts create trust.
