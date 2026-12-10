---
title: "Qwen4-35B-A3B một tuần sau ra mắt: nhanh hơn, rõ hơn, và vài cạm bẫy cần biết"
titleEn: "Qwen4-35B-A3B One Week Later: Faster, Clearer, and a Few Traps Worth Knowing"
slug: qwen4-mot-tuan-sau-ra-mat
date: 2026-12-10
updated: 2026-12-10
tags: [ai, open-weight, local-llm, qwen, inference]
cover: /images/posts/qwen4-mot-tuan-sau-ra-mat/cover.jpg
excerpt: "Một tuần sau khi Qwen4-35B-A3B mở trọng số theo Apache 2.0, bức tranh đã rõ hơn nhiều: module MTP tăng tốc, benchmark độc lập đầu tiên, cấu hình chạy được trên laptop 18GB RAM — và cả những chi tiết ít ai nhắc như bảng n-gram 20B nằm ngoài con số 35B hay tokenizer không tương thích hoàn toàn."
excerptEn: "One week after Qwen4-35B-A3B went open-weight under Apache 2.0, the picture is much clearer: an MTP speed update, the first independent benchmarks, an 18GB-RAM laptop configuration — and the rarely mentioned details like the 20B n-gram table outside the advertised 35B or tokenizer inconsistencies."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Tuần trước mình viết về [Qwen4-35B-A3B](/blog/qwen4-model-mo-chay-tai-may) như một tín hiệu: model mở đã bước qua ngưỡng tâm lý để trở thành lựa chọn kiến trúc thật. Một tuần sau, đủ dữ liệu để trả lời câu hỏi quan trọng hơn: **sau khi hype lắng xuống, model này thực tế thế nào?**

Câu trả lời ngắn: tốt hơn kỳ vọng ở vài điểm, và có vài chi tiết kỹ thuật đáng biết trước khi triển khai.

## Update MTP ngày 7/12: nhanh hơn mà không đổi chất lượng

Ngày 7/12, Qwen team cập nhật module **Multi-Token Prediction (MTP)** trên Hugging Face để cải thiện tốc độ sinh token. Điểm quan trọng trong thông báo: **trọng số chính không đổi**, nghĩa là chất lượng đầu ra giữ nguyên — chỉ có tốc độ tăng.

MTP là một drafter nhỏ dự đoán trước nhiều token một lúc, sau đó model chính xác nhận hàng loạt thay vì sinh tuần tự từng token. Với GGUF và OMLX — hai format phổ biến cho chạy local — đây là kiểu tối ưu có tác động trực tiếp đến trải nghiệm: cùng một GPU, assistant trả lời nhanh hơn rõ rệt.

Nếu bạn đã tải model từ ngày 4-6/12, đáng pull lại. Đây cũng là một nhắc nhở thực tế: với model mở, tuần đầu sau release thường là tuần của các bản vá inference — theo dõi repo là một phần của chi phí vận hành.

## Kiến trúc thật sự: không chỉ “35B kích hoạt 3B”

Blog chính thức của Hugging Face tiết lộ cấu trúc chi tiết hơn model card ban đầu:

- **256 routed experts**, khoảng **3.8B tham số active** mỗi token.
- **Khoảng 20.5B tham số Per-Layer N-gram Embedding (PLE)** — nâng tổng khối lượng lên ~56B, nhưng phần này nằm ngoài con số 35B được quảng bá.
- Decoder lặp một pattern 4 lớp mười lần: ba lớp **Gated DeltaNet** (linear attention, cập nhật memory kích thước cố định khi đọc từng token) xen một lớp **Qwen Sparse Attention (QSA)** cho phép token hiện tại nhìn lại bất kỳ token nào trong context.
- **Multi-Token Prediction drafter** cho GGUF/OMLX, và các mức `reasoning_effort` gồm `xhigh`, `high`, `low`, `off`.

Chi tiết PLE đáng chú ý vì hai lý do. Một, nó giải thích vì sao context một triệu token khả thi với cache footprint nhỏ: n-gram embedding xử lý phần lớn pattern cục bộ, còn sparse attention chỉ nhìn điểm cần thiết. Hai, nó là cạm bẫy triển khai đầu tiên.

## Cạm bẫy 1: bảng n-gram 20B không nằm trong VRAM của model

Khi đọc “35B, chạy được trên một GPU quantized”, nhiều người hình dung toàn bộ model nằm gọn trong VRAM. Thực tế bảng n-gram ~20B tham số là một khối riêng, và theo phân tích của AI Primer, nó **có thể nằm trong host RAM hoặc thậm chí trên SSD**.

Điều này vừa là tin tốt vừa là tin cần cẩn thận:

- **Tin tốt**: GPU nhỏ vẫn chạy được vì phần nặng nhất không bắt buộc VRAM. Unsloth có cấu hình chạy trên máy **18GB RAM** với quant 3-bit và SSD offload.
- **Tin cần cẩn thận**: tốc độ thực tế phụ thuộc vào băng thông RAM/SSD của bạn, không chỉ GPU. Hai máy cùng card đồ họa có thể cho trải nghiệm rất khác nhau.

Đây là lý do các con số token/giây trên X phân tán rất rộng — người ta đang đo những cấu hình offload khác nhau mà không luôn nói rõ.

## Cạm bẫy 2: tokenizer không hoàn toàn nhất quán

Một chi tiết ít được nhắc: tài liệu tương thích tokenizer của Qwen ghi nhận **cùng một đoạn chat text đã format có thể cho token IDs khác nhau tùy implementation**.

Với người dùng cuối thì điều này gần như vô hình. Nhưng với người xây hệ thống:

- benchmark so sánh giữa các backend (llama.cpp, vLLM, transformers) có thể lệch một phần vì tokenization, không phải vì model;
- prompt cache hit rate có thể thấp hơn kỳ vọng nếu bạn trộn nhiều client;
- các bài test regression cần cố định cả tokenizer implementation lẫn model version.

Nếu triển khai nghiêm túc, chuẩn hóa một inference path và một tokenizer version ngay từ đầu.

## Benchmark độc lập đầu tiên: thắng có, thua có

Artificial Analysis chấm Qwen4-35B-A3B đạt **25 điểm intelligence index** so với 20 của Qwen3.8-27B dense — cải thiện có ý nghĩa cho một model nhẹ hơn nhiều. Managed inference đo khoảng **231 token/giây**, với giá tham khảo quanh $0.024 input / $0.144 output mỗi triệu token trên một số provider.

Nhưng so chi tiết với Qwen3.8-Flash-Next thì kết quả không một chiều:

- **Qwen4 thắng** trên DeepSWE và HealthBench;
- **Qwen4 thua** trên Terminal Bench và FrontierCode.

Cách đọc của mình: đây là model đa dụng rất tốt cho tài liệu, phân tích, RAG và agent workflow thông thường — nhưng không phải chuyên gia coding agent. Với workload coding nặng, frontier model hoặc model chuyên code vẫn có chỗ đứng.

## Open-weight không đồng nghĩa open-source

VentureBeat có một góc nhìn đáng giá cho đội legal/security: Qwen4-35B-A3B đạt **39/100 trên Openness Index của Artificial Analysis** — ngang Mistral Large 4 và Inkling 2 Small.

Lý do: Apache 2.0 là giấy phép rất thoáng cho **việc dùng** — được fine-tune, distill, nhúng vào sản phẩm thương mại — nhưng Alibaba **không công bố dữ liệu pre-training và post-training**. Theo định nghĩa chặt của OSI, đây là open-weight chứ không phải open-source.

Với đa số người dùng self-host, điều này không đổi gì thực tế. Nhưng nếu tổ chức của bạn có yêu cầu audit dữ liệu huấn luyện hoặc compliance nghiêm về provenance, đây là điểm cần ghi vào tài liệu đánh giá — không phải chi tiết bỏ qua được.

## Một tuần nhìn lại: ai nên dùng, ai nên chờ

Sau một tuần, khuyến nghị thực tế của mình:

**Nên thử ngay nếu:**
- bạn cần RAG/phân tích tài liệu nội bộ với context dài;
- dữ liệu không được phép rời hạ tầng;
- có GPU tầm trung hoặc máy RAM 32GB+ và chấp nhận tốc độ vừa phải;
- workload là batch (tóm tắt, extract, classify) hơn là reasoning đỉnh cao.

**Nên chờ thêm nếu:**
- workload chính là coding agent tự trị — benchmark Terminal Bench/FrontierCode cho thấy chưa phải thế mạnh;
- bạn cần một inference stack ổn định ngay — các bản vá tuần đầu như MTP cho thấy hệ sinh thái vẫn đang lắng;
- phần cứng sát ngưỡng tối thiểu — nên chờ các bản quant tối ưu hơn thay vì chạy ngay cấu hình 3-bit.

Còn với hệ thống kiểu mình đang vận hành — nhiều tác vụ nội bộ, dữ liệu cần kiểm soát, và cloud API vẫn xử lý phần reasoning khó — Qwen4-35B-A3B đã đủ thuyết phục để đưa vào danh sách thử nghiệm thật. Không phải vì nó mạnh nhất, mà vì nó **vừa đủ mạnh ở đúng vùng giá** — và một tuần sau ra mắt, vùng giá đó vẫn chưa có đối thủ nào đổi được.

<!-- lang:en -->

Last week I wrote about [Qwen4-35B-A3B](/blog/qwen4-model-mo-chay-tai-may) as a signal that open models had crossed a psychological threshold. One week later, there is enough data to answer the more important question: **now that the hype has settled, how good is it really?**

The short answer: better than expected in some areas, with a few technical details worth knowing before deployment.

## The December 7 MTP update: faster without quality changes

On December 7, the Qwen team updated the **Multi-Token Prediction (MTP)** module on Hugging Face to improve generation speed. The important part of the announcement: **the main weights are unchanged**, so output quality stays the same — only speed improves.

MTP is a small drafter that predicts several tokens ahead, letting the main model verify them in batches rather than generating strictly token by token. For GGUF and OMLX — the two common local formats — this kind of optimization directly affects the experience: same GPU, noticeably faster responses.

If you downloaded the model between December 4-6, pull it again. This is also a practical reminder: with open models, the first week after release is usually a week of inference patches — tracking the repository is part of the operational cost.

## The real architecture: not just "35B activating 3B"

The official Hugging Face blog post reveals more detail than the initial model card:

- **256 routed experts**, roughly **3.8B active parameters** per token.
- **Around 20.5B Per-Layer N-gram Embedding (PLE) parameters** — bringing the total to ~56B, but this part sits outside the advertised 35B figure.
- The decoder repeats a four-layer pattern ten times: three **Gated DeltaNet** layers (linear attention updating a fixed-size memory as it reads each token) interleaved with one **Qwen Sparse Attention (QSA)** layer that lets the current token look back at any individual token in the context.
- **Multi-Token Prediction drafter** for GGUF/OMLX, with `reasoning_effort` levels of `xhigh`, `high`, `low`, and `off`.

The PLE detail matters for two reasons. First, it explains why a million-token context is feasible with a small cache footprint: n-gram embeddings handle most local patterns while sparse attention only looks where needed. Second, it is the first deployment trap.

## Trap 1: the 20B n-gram table does not live in the model's VRAM

Reading "35B, runs on a single quantized GPU," many people imagine the whole model fitting in VRAM. In reality, the ~20B n-gram table is a separate block, and according to AI Primer's analysis, it **can live in host RAM or even on SSD**.

This is both good news and a caution:

- **Good news**: small GPUs still work because the heaviest part does not require VRAM. Unsloth ships a configuration running on an **18GB RAM** machine with a 3-bit quant and SSD offload.
- **The caution**: real-world speed depends on your RAM/SSD bandwidth, not just the GPU. Two machines with identical graphics cards can deliver very different experiences.

This is why tokens-per-second numbers on X spread so widely — people are measuring different offload configurations without always saying so.

## Trap 2: the tokenizer is not fully consistent

A rarely mentioned detail: Qwen's tokenizer compatibility notes acknowledge that **identical formatted chat text can produce different token IDs depending on the implementation**.

For end users this is nearly invisible. But for system builders:

- benchmark comparisons across backends (llama.cpp, vLLM, transformers) may diverge partly due to tokenization, not the model;
- prompt cache hit rates may fall below expectations if you mix multiple clients;
- regression tests need to pin both the tokenizer implementation and the model version.

If you deploy seriously, standardize one inference path and one tokenizer version from the start.

## First independent benchmarks: some wins, some losses

Artificial Analysis scored Qwen4-35B-A3B at **25 on its intelligence index** versus 20 for the dense Qwen3.8-27B — a meaningful improvement for a much lighter model. Managed inference measures around **231 tokens per second**, with reference pricing near $0.024 input / $0.144 output per million tokens on some providers.

But compared in detail against Qwen3.8-Flash-Next, results are mixed:

- **Qwen4 wins** on DeepSWE and HealthBench;
- **Qwen4 trails** on Terminal Bench and FrontierCode.

My reading: this is an excellent general-purpose model for documents, analysis, RAG, and ordinary agent workflows — but not a coding-agent specialist. For heavy coding workloads, frontier models or code-specialized models still have their place.

## Open-weight does not mean open-source

VentureBeat raised a point worth the attention of legal and security teams: Qwen4-35B-A3B scores **39/100 on Artificial Analysis's Openness Index** — tied with Mistral Large 4 and Inkling 2 Small.

The reason: Apache 2.0 is a very permissive license for **use** — you can fine-tune, distill, embed it in commercial products — but Alibaba **does not publish its pre-training and post-training data**. By OSI's strict definition, this is open-weight, not open-source.

For most self-hosting users, this changes nothing in practice. But if your organization requires training-data audits or strict provenance compliance, this belongs in your evaluation document — it is not a detail to skip.

## One week later: who should adopt, who should wait

My practical recommendations after a week:

**Try it now if:**
- you need internal RAG/document analysis with long context;
- data cannot leave your infrastructure;
- you have a mid-range GPU or a 32GB+ RAM machine and can accept moderate speed;
- your workload is batch-oriented (summarize, extract, classify) rather than peak reasoning.

**Wait a bit longer if:**
- your primary workload is autonomous coding agents — Terminal Bench and FrontierCode results show this is not its strength yet;
- you need a stable inference stack immediately — first-week patches like MTP show the ecosystem is still settling;
- your hardware sits at the minimum threshold — wait for better optimized quants rather than running a 3-bit configuration today.

For the kind of systems I operate — many internal tasks, data that needs control, and cloud APIs still handling the hardest reasoning — Qwen4-35B-A3B is convincing enough to put on the real evaluation list. Not because it is the strongest, but because it is **strong enough in exactly the right price zone** — and one week after launch, nothing has challenged that zone yet.
