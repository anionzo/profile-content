---
title: "Qwen4-35B-A3B và tuần model mở chạy tại máy: vừa đủ mạnh, vừa đủ gần"
titleEn: "Qwen4-35B-A3B and the Week of Local Open Models: Strong Enough, Close Enough"
slug: qwen4-model-mo-chay-tai-may
date: 2026-12-04
updated: 2026-12-04
tags: [ai, open-weight, local-llm, qwen, inference]
cover: /images/posts/qwen4-model-mo-chay-tai-may/cover.jpg
excerpt: "Giữa tin frontier model đắt đỏ, Qwen4-35B-A3B bất ngờ trở thành tâm điểm trên X vì chạy được trên phần cứng phổ thông. Cùng với MiniMax M4 và Amazon Ergo, tuần này cho thấy cuộc đua model mở không chỉ là benchmark — mà là quyền kiểm soát chi phí, dữ liệu và độ trễ tại chỗ."
excerptEn: "Amid expensive frontier-model news, Qwen4-35B-A3B became an X favorite because it can run on commodity hardware. Together with MiniMax M4 and Amazon Ergo, this week shows that open models are not just benchmark entries — they are leverage over cost, data locality, and latency."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Tuần đầu tháng 12/2026, trong khi phần lớn timeline X bàn về mật mã, an toàn frontier model và những tuyên bố chính sách của các phòng lab lớn, một luồng tin khác lặng lẽ nhưng rất thực dụng xuất hiện: **model mở chạy tại máy đang trở nên đủ tốt để được xem xét nghiêm túc trong hệ thống thật**.

Tâm điểm là **Qwen4-35B-A3B** mà Alibaba phát hành ngày 4/12 theo giấy phép Apache 2.0. Các bản tin kỹ thuật mô tả nó như một Mixture-of-Experts khoảng 35 tỷ tham số, chỉ kích hoạt khoảng 3 tỷ tham số cho mỗi token, cửa sổ ngữ cảnh tiệm cận một triệu token, và có khả năng xử lý cả văn bản lẫn hình ảnh/video.

Nhưng điều khiến nó lan trên X không phải là thông số trong model card. Điều khiến mọi người bookmark là những video chạy thử trên phần cứng rất đời thường: một card GTX 1660 Super 6 GB vẫn cho ra token, các bản quantized dưới 12 GB vẫn giữ phần lớn chất lượng, và một số máy cao cấp đạt tốc độ đủ nhanh để dùng trực tiếp như trợ lý local.

Những con số cụ thể vẫn cần benchmark độc lập xác nhận. Nhưng tín hiệu quan trọng đã rõ: người dùng không còn nhìn model mở như một món đồ chơi ngoài lề. Họ đang hỏi một câu rất thực tế: **model này có thay thế được một phần API cloud trong hệ thống của mình không?**

## Vì sao 35B-A3B đáng chú ý hơn một con số benchmark

Cái tên 35B-A3B nghe như biệt ngữ marketing, nhưng nó chỉ ra một cân bằng rất quan trọng.

- **35B tổng tham số** cho model đủ “tri thức” và khả năng biểu đạt.
- **3B active parameters** giúp chi phí inference thấp hơn nhiều so với dense model cùng kích thước.
- **Quantization** cho phép nhét model vào VRAM hoặc RAM của máy trạm phổ thông.
- **Cửa sổ ngữ cảnh lớn** mở ra các tác vụ đọc tài liệu dài, log dài, repo lớn hoặc hồ sơ nghiệp vụ nhiều trang.

Trước đây, muốn có chất lượng đủ dùng cho code review, tóm tắt nghiệp vụ hoặc truy vấn dữ liệu nội bộ, lựa chọn mặc định gần như luôn là API frontier. Model local thường rơi vào một trong hai cực đoan: hoặc quá nhỏ nên trả lời thiếu chiều sâu, hoặc quá lớn nên cần cụm GPU đắt đỏ.

Nếu thông số A3B đúng như các báo cáo ban đầu, Qwen4 nằm ở vùng ngọt hơn: không mạnh như frontier cloud, nhưng đủ mạnh cho một tập tác vụ nội bộ rất rộng, trong khi vẫn chạy được trên hạ tầng kiểm soát được.

## Local không có nghĩa là miễn phí

Mỗi lần model mở nổi trên X, luôn có bình luận kiểu “vậy khỏi trả tiền API nữa”. Điều này chỉ đúng một phần.

Chạy local vẫn tốn:

- GPU hoặc CPU đủ mạnh;
- điện, tản nhiệt, bảo trì;
- thời gian đóng gói inference server;
- công sức theo dõi model version, quantization format và regression;
- chi phí kiểm thử đầu ra cho từng nghiệp vụ.

Nhưng đổi lại, bạn có ba thứ API cloud không dễ cho:

1. **Dữ liệu không rời khỏi ranh giới hạ tầng** — quan trọng với hồ sơ sinh viên, dữ liệu nội bộ hoặc tài liệu chưa công bố.
2. **Chi phí biên gần như cố định** — hữu ích cho các tác vụ batch lớn, tóm tắt log, indexing, classification.
3. **Độ trễ và khả năng hoạt động độc lập** — không phụ thuộc hoàn toàn vào mạng ra ngoài hoặc trạng thái API bên thứ ba.

Với các hệ thống trường học mà mình quen, ba yếu tố này rất thực tế. Không phải dữ liệu nào cũng nên đưa lên API ngoài, nhưng cũng không phải tác vụ nào cũng cần model frontier đắt nhất.

## Qwen4 không đứng một mình

Tuần này còn có hai tín hiệu khác:

- **MiniMax M4** xuất hiện như một API MoE rất lớn, cho thấy ranh giới giữa model mở trọng số và model API đang mờ dần.
- **Amazon Ergo** tung trọng số tải được và tích hợp Bedrock, nhắm rõ vào nhu cầu doanh nghiệp muốn model kiểm soát được nhưng vẫn có đường vận hành cloud.

Điều đáng chú ý là ba hướng này không loại trừ nhau. Kiến trúc thực tế có thể là:

- model local nhỏ xử lý classification, routing, redaction, extraction;
- model mở tầm trung như Qwen4 xử lý tài liệu nội bộ và RAG;
- model frontier cloud xử lý reasoning khó, code architecture hoặc tác vụ cần độ tin cậy cao nhất.

Nói cách khác, model mở không thay frontier. Nó làm frontier rẻ hơn vì không phải gánh mọi request.

## Cẩn thận với token/giây trên X

Một phần sức hút của Qwen4 đến từ các con số phần cứng: 42 token/giây trên card cũ, hơn 1.000 token/giây trên GPU cao cấp, quantized dưới 12 GB gần như không mất chất lượng.

Nghe rất hấp dẫn, nhưng cần nhớ token/giây phụ thuộc rất nhiều vào:

- độ dài prompt và context cache;
- batch size;
- quantization format;
- backend inference;
- loại token, ngôn ngữ và sampling;
- việc đo một stream hay throughput nhiều request.

Một con số đẹp trên X không đủ để quyết định mua GPU. Cách đúng là chọn một bộ prompt đại diện cho nghiệp vụ thật, cố định độ dài input/output, đo latency và quality trên chính workload của mình.

## Bài học cho người xây hệ thống

Mình không nghĩ model local sẽ thay thế Claude, GPT hay Gemini trong mọi việc. Nhưng mình tin rằng từ tuần này, model mở chạy tại máy đã bước qua một ngưỡng tâm lý: nó không còn chỉ dành cho người thích vọc. Nó đã trở thành một lựa chọn kiến trúc thật.

Điều quan trọng với người làm hệ thống là đừng đặt câu hỏi “model nào mạnh nhất”. Hãy đặt câu hỏi:

- dữ liệu này có được phép rời khỏi máy chủ không;
- tác vụ này cần frontier reasoning hay chỉ cần đủ tốt 95% trường hợp;
- chi phí mỗi request có quan trọng hơn độ chính xác cuối cùng không;
- nếu API cloud chết, phần nào của hệ thống vẫn phải sống.

Khi trả lời được bốn câu đó, model mở không còn là trào lưu. Nó là một lớp resilience trong kiến trúc.

<!-- lang:en -->

During the first week of December 2026, while much of X was focused on cryptography, frontier-model safety, and policy statements from major labs, a quieter but highly practical trend emerged: **local open-weight models are becoming credible components in real systems**.

The center of attention was **Qwen4-35B-A3B**, released by Alibaba on December 4 under Apache 2.0. Early reports describe it as a Mixture-of-Experts model with roughly 35 billion total parameters, about 3 billion active per token, a context window approaching one million tokens, and multimodal support across text, images, and video.

What made it spread on X was not the model card. It was footage of the model running on ordinary hardware: a GTX 1660 Super with 6 GB VRAM, quantized versions fitting under 12 GB, and high-end machines reaching speeds that make local assistants feel responsive.

Those numbers still need independent benchmarking. But the signal is clear: users are no longer asking whether open models are toys. They are asking whether open models can replace part of their cloud API usage.

## Why 35B-A3B matters

The architecture represents a useful trade-off:

- 35B total parameters provide capacity and knowledge.
- Roughly 3B active parameters reduce inference cost compared with a dense model of similar size.
- Quantization makes workstation-class deployment realistic.
- A large context window enables long-document, repository, log, and business-record workflows.

Previously, teams often faced a binary choice: small local models that were fast but shallow, or cloud frontier models that were capable but expensive and external. Qwen4-like systems occupy a middle ground: not the best at everything, but good enough for a large class of internal workloads.

## Local does not mean free

Running locally still costs hardware, electricity, inference infrastructure, versioning, evaluation, and operational attention. But it buys three things cloud APIs cannot easily provide:

1. **Data locality** — important for student records, internal documents, and unreleased material.
2. **Predictable marginal cost** — valuable for batch summarization, classification, indexing, and extraction.
3. **Resilience and lower external dependency** — parts of the system can keep working when network access or a third-party API fails.

For university systems and internal platforms, those benefits are concrete. Not every workload needs the strongest frontier model, and not every dataset should leave the organization.

## A broader open-model week

Qwen4 did not appear alone. MiniMax M4 signaled that very large MoE APIs are still advancing, while Amazon Ergo combines downloadable weights with a managed cloud path through Bedrock. These approaches are complementary rather than mutually exclusive.

A realistic architecture may route tasks like this:

- small local models for classification, routing, redaction, and extraction;
- mid-sized open models like Qwen4 for internal RAG and document workflows;
- cloud frontier models for difficult reasoning, architecture-level coding, and high-stakes generation.

Open models do not replace frontier systems. They reduce the amount of work frontier systems must carry.

## Be skeptical of viral tokens-per-second numbers

Tokens per second depends on prompt length, context caching, batching, quantization, inference backend, sampling, and whether the measurement reflects single-stream latency or aggregate throughput. A viral benchmark is not enough to justify hardware purchases.

Measure a fixed set of representative prompts on your own workload before making infrastructure decisions.

## The real lesson

Local open models have crossed a psychological threshold. They are no longer just enthusiast projects; they are architectural options.

The right question is not “Which model is strongest?” It is:

- Can this data leave the machine?
- Does this task truly require frontier reasoning?
- Is request cost more important than the final few points of accuracy?
- Which parts of the system must keep running if the cloud API fails?

Once those questions are answered honestly, open models stop being a trend. They become a resilience layer in the system design.
