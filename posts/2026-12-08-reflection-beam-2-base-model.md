---
title: "Reflection Beam 2: khi base model mở quay lại tranh nhau bằng perplexity"
titleEn: "Reflection Beam 2: When Open Base Models Compete on Perplexity Again"
slug: reflection-beam-2-base-model
date: 2026-12-08
updated: 2026-12-08
tags: [ai, open-models, pretraining, reflection, llm]
cover: /images/posts/reflection-beam-2-base-model/cover.jpg
excerpt: "Reflection vừa thông báo pretrain xong Beam 2: MoE 839B tổng, 39B active, 30,7T token, hiệu suất tính toán được cho là gấp khoảng 2 lần Beam Base. Weight chưa phát hành, nhưng các chi tiết về MuonH, 4 residual stream và goodput 92,4% trên GB300 cho thấy cuộc đua base model mở vẫn còn rất gay cấn."
excerptEn: "Reflection has finished pretraining Beam 2: an 839B-total, 39B-active MoE trained on 30.7T tokens, with claimed compute efficiency roughly twice that of Beam Base. Weights are not public yet, but details around MuonH, four residual streams, and 92.4% GB300 goodput show that the open base-model race is still intense."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Trong khi phần lớn tin AI trên X xoay quanh agent, benchmark coding hoặc ứng dụng mới, thông báo **Reflection Beam 2** đi theo hướng “cũ” hơn nhưng cực kỳ quan trọng: chất lượng base model.

Ngày 7/12/2026, Reflection cho biết họ đã pretrain xong Beam 2 — một Mixture-of-Experts với khoảng **839B tham số tổng** và **39B active**, train trên **30,7 nghìn tỷ token**. Họ nói hiệu suất tính toán gấp khoảng hai lần Beam Base và tốt hơn các base model mở mà họ đo trên perplexity held-out.

Điểm cần nhấn: **weight chưa được phát hành**. Mid-training và post-training vẫn đang chạy. Vì vậy đây chưa phải model bạn có thể tải về thử. Nhưng các chi tiết kỹ thuật đi kèm đủ thú vị để xem xét nghiêm túc.

## Vì sao base model vẫn quan trọng?

Trong thời agentic coding, dễ có cảm giác harness và workflow là tất cả. Nhưng base model vẫn là nền móng. Nếu base yếu, post-training phải “che” nhiều hơn; reasoning dễ giòn, kiến thức dễ sai, instruction following kém ổn định.

Một base model tốt hơn có thể tạo lợi thế ở mọi tầng phía trên:

- fine-tuning ít tốn dữ liệu hơn;
- RL ổn định hơn;
- khả năng reasoning nổi lên tự nhiên hơn;
- model nhỏ distill tốt hơn;
- agent ít cần prompt vá víu.

Đó là lý do perplexity held-out vẫn có giá trị. Nó không phải benchmark hoàn hảo, nhưng là tín hiệu tương đối sạch về khả năng mô hình hóa văn bản trước khi các lớp post-training làm nhiễu so sánh.

## Những chi tiết kỹ thuật đáng xem

Theo các thành viên Reflection chia sẻ trên X, Beam 2 có một số lựa chọn thiết kế không tầm thường.

Thứ nhất là **4 residual stream**. Thay vì chỉ có một dòng residual chính, nhiều stream có thể giúp tách luồng thông tin và cải thiện khả năng lan truyền tín hiệu trong model rất lớn. Đây là kiểu thay đổi kiến trúc mà người dùng cuối không nhìn thấy trực tiếp, nhưng có thể ảnh hưởng lớn tới khả năng học.

Thứ hai là optimizer **MuonH**. Trong vài năm gần đây, optimizer không còn là phần ít được nhắc tới. Khi model lên hàng trăm tỷ tham số, một cải tiến nhỏ về update rule có thể tiết kiệm lượng compute rất lớn.

Thứ ba là **cân bằng expert theo quantile**. Với MoE, không phải cứ có nhiều expert là tốt. Nếu router chọn không đều, một số expert quá tải còn số khác học kém. Cân bằng tải tốt hơn giúp dùng compute hiệu quả hơn và giảm nghẽn training.

Cuối cùng, Reflection nói goodput trên GB300 tăng từ **76,9% lên 92,4%**. Đây là chi tiết rất thực tế. Với cụm GPU lớn, phần trăm goodput quyết định bao nhiêu tiền thật sự biến thành training hữu ích thay vì chờ communication, synchronization hoặc lỗi hạ tầng.

## Perplexity thấp hơn chưa đủ

Reflection cũng thừa nhận một điểm quan trọng: format dữ liệu và nhiễm trong tập đánh giá có thể làm đảo thứ hạng. Đây là lời nhắc cần thiết.

Perplexity không đo trực tiếp khả năng làm việc. Một model có perplexity tốt vẫn có thể hallucinate, reasoning kém hoặc không tuân thủ instruction. Ngược lại, một model có perplexity kém hơn chút nhưng được train dữ liệu đúng có thể hữu ích hơn trong production.

Vì vậy khi weight ra mắt, điều cần kiểm tra không chỉ là bảng perplexity:

- chất lượng code và toán sau post-training;
- khả năng long context;
- độ ổn định khi dùng tool;
- chi phí serving thực tế;
- license và điều khoản redistribution;
- khả năng quantize/fine-tune trong cộng đồng.

## Cuộc đua open model đang có hai mặt trận

Mặt trận thứ nhất là model vừa đủ nhỏ để chạy local: 3B, 8B, 14B, 35B. Đây là nơi người dùng cá nhân quan tâm vì họ có thể tự host.

Mặt trận thứ hai là base model cực lớn như Beam 2. Nếu weight thật sự mở, chúng không dành cho máy cá nhân, nhưng có thể thay đổi hệ sinh thái qua distill, fine-tune và các dịch vụ inference giá rẻ hơn.

Reflection đang muốn nói rằng họ không chỉ fine-tune model người khác, mà có khả năng pretrain frontier-scale. Đây là tuyên bố lớn. Nó chỉ thật sự có ý nghĩa khi artifact được mở và cộng đồng đo lại.

Tạm thời, Beam 2 đáng xem như một tín hiệu: **cuộc cạnh tranh base model chưa kết thúc**. Agent và harness đang chiếm spotlight, nhưng bên dưới chúng vẫn là một cuộc chiến rất đắt đỏ về data, optimizer, kiến trúc, routing và goodput.

Nếu Reflection mở weight như kỳ vọng, đây có thể là một trong những base model đáng theo dõi nhất đầu 2027.

<!-- lang:en -->

While most AI discussion on X revolves around agents, coding benchmarks, or new applications, the **Reflection Beam 2** announcement takes a more old-fashioned but fundamentally important direction: base-model quality.

On December 7, 2026, Reflection said it had finished pretraining Beam 2, a Mixture-of-Experts model with roughly **839B total parameters**, **39B active parameters**, and **30.7T training tokens**. The company claims roughly twice the compute efficiency of Beam Base and better held-out perplexity than the open base models it evaluated.

The key caveat is that **weights are not public yet**. Mid-training and post-training are still running. This is not something users can download today. But the technical details are interesting enough to take seriously.

## Why base models still matter

In the agentic coding era, it is easy to think harnesses and workflows are everything. But the base model remains the foundation. A weak base requires post-training to compensate more heavily; reasoning is brittle, knowledge errors are more common, and instruction following is less stable.

A stronger base improves every layer above it: fine-tuning requires less data, RL becomes more stable, reasoning emerges more naturally, distillation improves, and agents need fewer prompt hacks.

That is why held-out perplexity still matters. It is not a perfect benchmark, but it is a relatively clean signal before post-training obscures comparisons.

## Interesting technical details

Reflection team members highlighted several design choices on X.

First is the use of **four residual streams**. Multiple residual pathways may improve information flow in very large models. Users never see this directly, but it can materially affect learning.

Second is the **MuonH** optimizer. At hundreds of billions of parameters, even small improvements in update rules can save enormous compute.

Third is **quantile-based expert balancing**. In MoE models, adding experts is not enough. If routing is uneven, some experts overload while others undertrain. Better balancing improves compute utilization.

Finally, Reflection says GB300 goodput rose from **76.9% to 92.4%**. At large scale, goodput determines how much money becomes useful training rather than communication overhead, synchronization delays, or infrastructure failures.

## Lower perplexity is not enough

Reflection also acknowledged that data format and evaluation noise can reorder rankings. That warning matters.

Perplexity does not directly measure useful work. A low-perplexity model can still hallucinate, reason poorly, or ignore instructions. Conversely, a slightly worse base may become more useful after better post-training.

When weights are released, evaluation should include code and math quality, long-context behavior, tool-use stability, serving cost, licensing, quantization, and community fine-tuning.

## The open-model race has two fronts

The first front is small local models: 3B, 8B, 14B, and 35B systems that individuals can run themselves. The second is frontier-scale bases like Beam 2. If truly open, these models will not run on personal machines, but they can affect the ecosystem through distillation, fine-tuning, and cheaper inference services.

Reflection is trying to show that it can pretrain at frontier scale rather than merely fine-tune other people's models. That claim will matter only if artifacts are released and independently measured.

For now, Beam 2 is a signal that **the base-model race is not over**. Agents and harnesses may dominate the spotlight, but beneath them remains an expensive war over data, optimizers, architectures, routing, and goodput.

If Reflection releases the weights as expected, Beam 2 could be one of the most important open base models to watch in early 2027.
