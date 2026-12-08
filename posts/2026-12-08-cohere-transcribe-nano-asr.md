---
title: "Cohere Transcribe Nano: khi ASR 450M đã đủ mạnh để chạy trên máy cá nhân"
titleEn: "Cohere Transcribe Nano: When a 450M ASR Model Is Strong Enough for Personal Machines"
slug: cohere-transcribe-nano-asr
date: 2026-12-08
updated: 2026-12-08
tags: [ai, speech, asr, cohere, edge-ai]
cover: /images/posts/cohere-transcribe-nano-asr/cover.jpg
excerpt: "Cohere vừa phát hành Transcribe 2 và Nano; bản Nano chỉ 450M tham số, Apache 2.0, hỗ trợ 14 ngôn ngữ, timestamp từng từ và có thể chạy local. Các phép đo cộng đồng ban đầu cho thấy tốc độ hàng trăm lần realtime trên Apple Silicon — tín hiệu rõ ràng rằng speech AI đang rời khỏi API-only."
excerptEn: "Cohere has released Transcribe 2 and Nano; the Nano version has only 450M parameters, uses Apache 2.0, supports 14 languages, provides word-level timestamps, and can run locally. Early community measurements show hundreds-of-times realtime speed on Apple Silicon — a clear sign that speech AI is moving beyond API-only deployment."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Một trong những phát hành đáng chú ý nhưng ít “drama” hơn trên X tuần này là **Cohere Transcribe 2** và đặc biệt là bản **Nano**.

Theo thông tin được TechCrunch và cộng đồng chia sẻ ngày 7/12/2026, Transcribe Nano chỉ có khoảng **450M tham số**, phát hành với license **Apache 2.0**, hỗ trợ **14 ngôn ngữ**, có **timestamp từng từ** và hai chế độ transcript: verbatim hoặc clean. Cohere nói model này đứng đầu nhóm model mở trên Open ASR Leaderboard và vượt ElevenLabs Scribe v3 — đó là claim của hãng, cần cộng đồng kiểm tra thêm.

Nhưng điều làm chủ đề lan truyền không phải leaderboard. Đó là việc ngay sau phát hành, người dùng đã port model chạy local và đo hiệu năng rất cao trên máy cá nhân.

## Những con số cộng đồng đáng chú ý

Một số phép đo ban đầu trên X cho thấy:

- bản Metal trên Apple M5 đạt khoảng **397 lần realtime**;
- WER khoảng **1,77%** trong phép đo của một người dùng;
- port `speech.cpp` ghi nhận tiếng Nhật CER khoảng **5,7%** trên asr-ja-bench;
- RAM giảm từ khoảng **12,9GB xuống 2,3GB** trong một implementation tối ưu.

Các con số này chưa phải benchmark độc lập hoàn chỉnh. Mỗi phép đo phụ thuộc vào audio, quantization, implementation và cách tính realtime. Nhưng ngay cả khi giảm một nửa kỳ vọng, một model 450M chạy nhanh hơn realtime hàng chục hoặc hàng trăm lần vẫn là thay đổi lớn.

## Vì sao ASR local quan trọng?

Speech-to-text là một trong những workload rất nhạy cảm. Audio có thể chứa cuộc họp nội bộ, dữ liệu khách hàng, thông tin y tế, giọng nói cá nhân hoặc nội dung chưa công bố.

Nếu ASR chỉ chạy tốt qua API, doanh nghiệp phải chọn giữa tiện lợi và kiểm soát dữ liệu. Model local đủ tốt thay đổi cán cân:

- không gửi audio ra ngoài;
- chi phí dễ dự đoán hơn;
- có thể xử lý batch lớn;
- chạy offline;
- dễ tích hợp vào thiết bị edge;
- giảm phụ thuộc rate limit.

Với cá nhân, điều này mở ra các ứng dụng như ghi chú cuộc họp riêng tư, subtitle video local, voice input không gửi cloud, hoặc phân tích podcast offline.

## Timestamp từng từ là chi tiết rất thực dụng

Nhiều người chỉ nhìn WER, nhưng timestamp từng từ mới là thứ biến transcript thành dữ liệu có thể dùng.

Nếu biết chính xác từng từ xuất hiện lúc nào, bạn có thể:

- tạo subtitle chuẩn hơn;
- seek tới đúng đoạn audio;
- align transcript với speaker;
- cắt video theo câu nói;
- highlight từ khóa trong cuộc họp;
- kiểm chứng hallucination của summarizer.

Một transcript sai 2% nhưng không có timestamp đôi khi kém hữu ích hơn transcript sai 3% nhưng align rất tốt, tùy ứng dụng.

## Verbatim hay clean?

Hai chế độ transcript cũng đáng quan tâm. Verbatim giữ các từ đệm, lặp, ngập ngừng — hữu ích cho nghiên cứu ngôn ngữ, phân tích hội thoại hoặc transcript pháp lý. Clean loại bỏ nhiễu để dễ đọc hơn — phù hợp ghi chú, subtitle và tóm tắt.

Một hệ thống production tốt có thể cần cả hai. Nếu chỉ giữ clean transcript, ta mất thông tin về cách người nói thật sự diễn đạt. Nếu chỉ giữ verbatim, người đọc phải xử lý nhiều nhiễu.

## Tiếng Việt mới là bài test thật

Các benchmark ASR thường nghiêng về tiếng Anh và một số ngôn ngữ lớn. Với người dùng Việt Nam, câu hỏi quan trọng là:

- dấu tiếng Việt có chính xác không;
- tên riêng và địa danh có ổn không;
- code-switch Việt–Anh thế nào;
- số điện thoại, email, tiền tệ có đúng không;
- giọng vùng miền có làm WER tăng không;
- model có tách speaker tốt không nếu kết hợp diarization.

Nano hỗ trợ 14 ngôn ngữ, nhưng cần kiểm tra tiếng Việt nằm trong danh sách hay không và chất lượng thực tế ra sao. Nếu không hỗ trợ tốt, vẫn có thể dùng cho audio tiếng Anh nội bộ, nhưng chưa thay thế workflow tiếng Việt.

## Edge speech sẽ thay đổi nhiều sản phẩm

ASR local không chỉ là một model mới. Nó là nguyên liệu cho nhiều ứng dụng:

- recorder không cần cloud;
- meeting bot chạy trong nội bộ công ty;
- thiết bị y tế ghi chú offline;
- trợ lý giọng nói trên laptop;
- subtitle pipeline giá rẻ;
- call center analytics không gửi audio ra ngoài;
- accessibility tool realtime.

Cohere Transcribe Nano đáng xem vì nó nằm trong xu hướng rất rõ: AI không chỉ tiến về model khổng lồ, mà còn tiến về model vừa đủ nhỏ để chạy ở nơi dữ liệu sinh ra.

Nếu các phép đo cộng đồng được xác nhận, 450M có thể là mức tham số rất thú vị cho speech: nhỏ để triển khai, đủ mạnh để dùng thật, và mở để cộng đồng tối ưu tiếp.

<!-- lang:en -->

One of the most important but less dramatic releases on X this week is **Cohere Transcribe 2**, especially the **Nano** variant.

According to TechCrunch and community posts on December 7, 2026, Transcribe Nano has roughly **450M parameters**, uses the **Apache 2.0** license, supports **14 languages**, provides **word-level timestamps**, and offers verbatim or clean transcription modes. Cohere claims it leads open models on the Open ASR Leaderboard and beats ElevenLabs Scribe v3, but that remains a vendor claim pending broader verification.

The reason the release spread was not the leaderboard. Users immediately ported the model for local inference and measured very high speed on personal machines.

## Interesting community numbers

Early measurements include roughly **397× realtime** on Apple M5 Metal, around **1.77% WER** in one user measurement, **5.7% Japanese CER** on asr-ja-bench through `speech.cpp`, and RAM usage dropping from **12.9GB to 2.3GB** in an optimized implementation.

These are not complete independent benchmarks. Results depend on audio, quantization, implementation, and measurement methodology. But even with substantial discounting, a 450M model running many times faster than realtime is significant.

## Why local ASR matters

Speech is sensitive. Audio can contain internal meetings, customer data, medical information, personal voices, or unpublished material. If high-quality ASR requires an API, organizations must choose between convenience and control.

A strong local model changes the tradeoff. Audio stays local, costs are more predictable, batch processing becomes easier, offline operation is possible, edge deployment opens up, and rate limits matter less.

For individuals, this enables private meeting notes, local subtitles, cloud-free voice input, and offline podcast analysis.

## Word-level timestamps are practical

WER gets most attention, but word-level timestamps make transcripts usable. They enable accurate subtitles, audio seeking, speaker alignment, video cutting, keyword highlighting, and verification of summaries.

A slightly worse transcript with strong alignment can be more useful than a cleaner transcript without timestamps, depending on the application.

## Verbatim or clean?

Verbatim mode preserves fillers, repetitions, and hesitations, which is useful for linguistic analysis, legal transcripts, or conversation research. Clean mode removes noise and is better for notes, subtitles, and summaries. Production systems often need both.

## Vietnamese is the real test for local users

ASR benchmarks often emphasize English and a few major languages. Vietnamese users need to test tones, names, code-switching, numbers, emails, currencies, regional accents, and speaker separation.

Nano supports 14 languages, but Vietnamese support and quality need direct verification. If support is weak, it may still be useful for English audio while not replacing Vietnamese workflows.

## Edge speech changes product design

Local ASR enables cloud-free recorders, internal meeting bots, offline medical note devices, laptop voice assistants, cheap subtitle pipelines, privacy-preserving call analytics, and realtime accessibility tools.

Cohere Transcribe Nano matters because it reflects a broad trend: AI progress is not only about enormous models. It is also about models small enough to run where data is created.

If community measurements are confirmed, 450M may become a very interesting size for speech: small enough to deploy, strong enough for real use, and open enough for continued optimization.
