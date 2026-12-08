---
title: "Nemotron-Cascade và Sigma: khi NVIDIA mở cả model lẫn cách train"
titleEn: "Nemotron-Cascade and Sigma: NVIDIA Opens Both Models and Training Recipes"
slug: nvidia-nemotron-cascade-sigma
date: 2026-12-08
updated: 2026-12-08
tags: [ai, nvidia, open-models, llm, neurips]
cover: /images/posts/nvidia-nemotron-cascade-sigma/cover.jpg
excerpt: "Tại NeurIPS 2026, NVIDIA gây chú ý với Nemotron-Cascade 14B đoạt Best Paper, Labs-Sigma 8B sinh ngôn ngữ bằng diffusion và Alpamayo 2 Edge cho robot/edge AI. Điểm đáng xem không chỉ là benchmark, mà là việc weight, data và nhiều chi tiết training được mở để cộng đồng kiểm chứng."
excerptEn: "At NeurIPS 2026, NVIDIA drew attention with Best Paper winner Nemotron-Cascade 14B, the diffusion-based Labs-Sigma 8B language model, and Alpamayo 2 Edge for robotics and edge AI. The important part is not only benchmark performance, but the release of weights, data, and training details for public verification."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Trong hai ngày cuối NeurIPS 2026, các researcher của NVIDIA liên tục đăng về một nhóm model mới: **Nemotron-Cascade**, **Nemotron-Labs-Sigma** và **Alpamayo 2 Edge**. Trên X, chủ đề này nóng không chỉ vì có Best Paper, mà vì NVIDIA đang đi theo hướng ít gặp với model mạnh: mở weight, mở data và công khai cả cách train.

Thông tin nổi bật nhất là **Nemotron-Cascade 14B** đoạt Best Paper. Theo các tác giả, bản Thinking vượt DeepSeek-R1-0528 trên LiveCodeBench và đạt mức huy chương bạc IOI 2025. Con số này cần được cộng đồng tái kiểm chứng như mọi benchmark khác, nhưng ý tưởng đằng sau nó rất đáng chú ý: thứ tự reinforcement learning theo từng domain có thể quan trọng hơn việc chỉ tăng thêm tham số.

## Cascade: RL không chỉ là “train thêm”

Nhiều model reasoning hiện nay được mô tả như một pipeline đơn giản: pretrain, supervised fine-tuning, rồi RL. Cascade cho thấy bản thân giai đoạn RL cũng có cấu trúc. Model không học mọi domain cùng lúc một cách hỗn loạn; thứ tự đưa toán, code, logic hay scientific reasoning vào quá trình RL có thể thay đổi đáng kể chất lượng cuối cùng.

Điều này quen thuộc với cách con người học. Học sinh không nên làm olympic tin học ngay khi chưa ổn tư duy thuật toán; cũng không nên chỉ luyện một kiểu bài mãi rồi kỳ vọng tổng quát hóa. Với LLM, “giáo trình RL” có thể là một biến thiết kế quan trọng không kém kiến trúc model.

Nếu cách tiếp cận này được kiểm chứng, các lab mở sẽ có thêm một hướng cạnh tranh thực tế: không nhất thiết train model to hơn, mà train thông minh hơn.

## Sigma: sinh ngôn ngữ theo block, không theo từng token

Model thứ hai là **Nemotron-Labs-Sigma**, khoảng 8B tham số, dùng diffusion để sinh ngôn ngữ. Khác với autoregressive model sinh lần lượt từng token, diffusion language model có thể chỉnh và hoàn thiện một khối văn bản cùng lúc.

NVIDIA ghi nhận khoảng 16 token cho mỗi lần gọi. Đây là chi tiết kỹ thuật quan trọng vì nó gợi ý một hướng inference khác: thay vì chờ từng token như đánh máy, model có thể tạo và sửa theo block. Nếu chất lượng đủ tốt, hướng này có thể thay đổi latency cho các tác vụ dài như viết code, soạn tài liệu hoặc tạo plan.

Tất nhiên, diffusion cho ngôn ngữ không mới ở mức ý tưởng. Điểm đáng xem là NVIDIA đưa nó vào một model có weight mở, đủ nhỏ để cộng đồng thử nghiệm thay vì chỉ đọc paper.

## Alpamayo 2 Edge: model nhỏ cho robot và edge AI

Bài blog ngày 7/12 của NVIDIA cũng nhắc tới **Alpamayo 2 Edge**, một vision-language-action model khoảng 2B tham số. Theo hãng, model đứng đầu INSIGHT-Bench, VSI-Bench và VLNVerse.

Đây là tín hiệu cho thấy cuộc đua edge AI không chỉ xoay quanh chatbot nhỏ chạy trên laptop. Khi model có thể nhìn, hiểu không gian và ra hành động, phạm vi ứng dụng mở sang robot, xe tự hành, thiết bị công nghiệp và hệ thống nhúng.

Với Việt Nam, đây là hướng đáng theo dõi vì chi phí hạ tầng. Không phải bài toán nào cũng cần API frontier. Một model vài tỷ tham số chạy tại chỗ có thể đủ cho kiểm tra hình ảnh, điều hướng, robot kho hoặc thiết bị không được phép gửi dữ liệu ra ngoài.

## Điều quan trọng nhất: mở để bị kiểm chứng

Mình không nghĩ điểm mạnh nhất của đợt ra mắt này là vài con số benchmark. Điểm mạnh là NVIDIA đang đẩy nhiều artifact ra ngoài: weight, data, training insight và model nhỏ đủ để người khác tự chạy.

Trong giai đoạn benchmark AI ngày càng dễ bị marketing hóa, khả năng tái kiểm chứng là tài sản lớn. Một model 14B “thắng” trên paper chưa chắc thay đổi production. Nhưng một training recipe mở, nếu đúng, có thể ảnh hưởng tới rất nhiều model sau đó.

Nemotron-Cascade nhắc ta rằng reasoning không chỉ là scale. Sigma nhắc rằng inference không nhất thiết phải mãi autoregressive. Còn Alpamayo 2 Edge nhắc rằng tương lai AI không chỉ nằm trong khung chat, mà còn trong các máy móc phải hành động với thế giới thật.

<!-- lang:en -->

During the final two days of NeurIPS 2026, NVIDIA researchers repeatedly posted about a new group of models: **Nemotron-Cascade**, **Nemotron-Labs-Sigma**, and **Alpamayo 2 Edge**. The topic became hot on X not only because of a Best Paper award, but because NVIDIA is taking an increasingly rare approach: opening weights, data, and meaningful training details.

The headline result is **Nemotron-Cascade 14B**, which won Best Paper. According to the authors, its Thinking variant beats DeepSeek-R1-0528 on LiveCodeBench and reaches silver-medal level on IOI 2025. These numbers still need independent verification, but the underlying idea matters: the order of domain-specific reinforcement learning may be more important than simply adding parameters.

## Cascade: RL is not just “more training”

Many reasoning models are described through a simple pipeline: pretrain, supervised fine-tune, then apply RL. Cascade suggests that the RL phase itself has structure. The order in which math, code, logic, or scientific reasoning is introduced can materially change the final model.

That resembles human learning. A student should not jump directly into informatics olympiad problems before building algorithmic foundations, nor train only one narrow problem type and expect broad generalization. For LLMs, the “RL curriculum” may be as important as architecture.

If validated, this gives open labs another competitive direction: train smarter, not merely bigger.

## Sigma: block-based language generation

The second model is **Nemotron-Labs-Sigma**, an approximately 8B-parameter diffusion language model. Instead of generating one token at a time, it can iteratively refine blocks of text.

NVIDIA reports around 16 tokens per call. That matters because it suggests a different inference shape: rather than waiting for text token by token, a model could draft and revise chunks. If quality holds, this could change latency for long-form writing, coding, and planning.

Diffusion for language is not a new idea. What matters is that NVIDIA is releasing a small enough model for the community to test instead of leaving it as a paper-only result.

## Alpamayo 2 Edge: small models for physical systems

NVIDIA's December 7 blog also mentions **Alpamayo 2 Edge**, a roughly 2B-parameter vision-language-action model. The company claims leading results on INSIGHT-Bench, VSI-Bench, and VLNVerse.

This indicates that edge AI is no longer just about small chatbots on laptops. Models that see, understand space, and choose actions can be used in robots, vehicles, industrial devices, and embedded systems.

For cost-sensitive deployments, this direction is important. Not every problem needs a frontier API. A few-billion-parameter local model may be enough for visual inspection, navigation, warehouse robots, or systems that cannot send data externally.

## Open artifacts are the real story

The most important part of this release is not a benchmark table. It is the willingness to publish artifacts: weights, data, training insights, and models small enough for outsiders to run.

At a time when AI benchmarks are increasingly shaped by marketing, reproducibility is valuable. A 14B model winning a paper benchmark may not change production. But a validated open training recipe can influence many models that come after it.

Nemotron-Cascade is a reminder that reasoning is not only scale. Sigma is a reminder that inference does not have to remain purely autoregressive. And Alpamayo 2 Edge is a reminder that the future of AI is not confined to chat windows; it also belongs to machines acting in the physical world.
