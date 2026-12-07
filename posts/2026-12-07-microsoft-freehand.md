---
title: "Microsoft Freehand: khi harness tối giản thắng cả harness chính chủ"
titleEn: "Microsoft Freehand: When a Minimal Harness Beats Official Agent Harnesses"
slug: microsoft-freehand
date: 2026-12-07
updated: 2026-12-07
tags: [ai, agents, microsoft, coding-tools, evaluation]
cover: /images/posts/microsoft-freehand/cover.jpg
excerpt: "Freehand của Microsoft Research chỉ cho model một shell, một file bộ nhớ tự sửa và đồng hồ đo token/chi phí/thời gian, nhưng trong paper lại thắng Codex, Claude Code và Gemini CLI ở cả 11 thiết lập với chi phí thấp hơn 49%. Kết quả này không có nghĩa agent framework đã chết — nó cho thấy ta đang chưa hiểu rõ harness ảnh hưởng thế nào tới reasoning."
excerptEn: "Microsoft Research's Freehand gives a model only a shell, a self-edited memory file, and a token/cost/time meter, yet reports wins over Codex, Claude Code, and Gemini CLI across all 11 setups at 49% lower cost. This does not mean agent frameworks are dead — it shows how poorly we understand the effect of harness design on reasoning."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Hôm nay (7/12/2026), một paper của Microsoft Research có tên **Freehand** bất ngờ bùng trên X trong giới làm agentic coding.

Lý do khiến nó lan nhanh nghe gần như phản trực giác: thay vì xây một harness công phu với nhiều tool, planner, retrieval, permission layer và system prompt dài, Freehand chỉ cho model ba thứ:

- một shell để thao tác;
- một file bộ nhớ mà model tự đọc và tự sửa;
- một đồng hồ hiển thị token, chi phí và thời gian còn lại.

Prompt runtime chỉ khoảng 200 từ. Vậy mà theo các tác giả, cấu hình tối giản này **thắng Codex, Claude Code và Gemini CLI trong cả 11 thiết lập**, trung bình tốt hơn 5,1 điểm, đồng thời chi phí thấp hơn tới 49%. Một số lần chạy kiểm soát cho thấy các harness chính chủ chậm hơn 17–62%.

Trên X, nhiều bài viết lập tức phóng đại thành “Microsoft vừa giết cả ngành agent framework”. Nhưng nếu đọc kỹ hơn, kết luận thú vị không nằm ở chỗ framework chết hay sống. Nó nằm ở một câu hỏi khó chịu hơn: **có phải rất nhiều thứ chúng ta thêm vào agent đang làm model kém đi?**

## Harness là gì, và vì sao nó quan trọng?

Trong agentic coding, model không chạy một mình. Nó nằm trong một vỏ bọc gọi là harness: phần mềm quyết định model nhìn thấy gì, được dùng tool nào, output được parse ra sao, bao nhiêu vòng lặp, khi nào dừng, error được phản hồi thế nào.

Hai agent dùng cùng một model có thể cho kết quả rất khác nhau chỉ vì harness khác nhau.

Một harness có thể giúp model bằng cách:

- cung cấp repo map và context đúng lúc;
- chặn command nguy hiểm;
- nhắc model kiểm tra lại diff;
- quản lý test và rollback;
- gom error thành dạng dễ hiểu.

Nhưng cũng chính harness có thể làm model kém đi nếu nó:

- nhồi quá nhiều instruction mâu thuẫn;
- ép một planner cứng nhắc lên mọi tác vụ;
- làm mất context quan trọng vì retrieval sai;
- chia nhỏ reasoning thành quá nhiều bước không cần thiết;
- khiến model tốn token vào việc tuân thủ format thay vì giải bài toán.

Freehand đánh vào đúng nghi ngờ này.

## Ba thành phần tối giản nhưng có chủ đích

### 1. Shell

Shell là interface rất mạnh vì nó không áp đặt cấu trúc. Model muốn đọc file, tìm symbol, chạy test, xem log, diff patch đều có thể tự quyết. Thay vì harness đoán model cần tool nào, shell để model tự chọn cách khảo sát.

Điều này chỉ hiệu quả với frontier model đủ mạnh. Paper cũng ghi nhận chiều ngược lại: với model yếu hơn, harness chính chủ vẫn tốt hơn Freehand khoảng 5–6,7 điểm. Nói cách khác, model càng mạnh thì càng ít cần bị dẫn tay; model yếu vẫn cần scaffolding.

### 2. File bộ nhớ tự sửa

Thay vì một hệ thống memory phức tạp, Freehand cho model một file để tự ghi lại những gì quan trọng: giả thuyết, lệnh đã chạy, lỗi đã gặp, quyết định tiếp theo.

Đây là ý tưởng rất đáng chú ý. Nó biến memory thành một artifact có thể inspect, thay vì một hộp đen trong framework. Khi model tự quyết định cái gì đáng nhớ, memory gần với reasoning hơn — và con người vẫn đọc được để audit.

### 3. Đồng hồ token/chi phí/thời gian

Frontier model không tự biết nó đang đốt bao nhiêu token trừ khi harness cho biết. Việc hiển thị ngân sách còn lại giúp model cân bằng giữa khám phá và hoàn thành. Đây là một dạng “metacognition” rất đơn giản nhưng hiệu quả: biết mình còn bao nhiêu tài nguyên để quyết định có nên đào sâu thêm không.

## Vì sao harness chính chủ có thể thua?

Một giả thuyết hợp lý là harness phức tạp được thiết kế cho trường hợp trung bình, còn frontier model hoạt động tốt nhất khi được tự do chọn chiến lược theo tác vụ cụ thể.

Ví dụ trong một repo lớn:

- có lúc cần grep nhanh;
- có lúc cần đọc dependency graph;
- có lúc nên chạy test trước khi sửa;
- có lúc nên viết script phân tích log;
- có lúc nên bỏ một hướng sai sau 30 giây.

Một harness cứng có thể ép model đi qua pipeline cố định: analyze, plan, retrieve, edit, test, summarize. Pipeline đó an toàn và dễ bán, nhưng không chắc tối ưu cho từng bug.

Freehand cho thấy khi model đủ mạnh, ít ràng buộc hơn đôi khi lại là scaffolding tốt hơn.

## Nhưng đừng vội kết luận “framework đã chết”

Có ba lý do không nên đọc paper theo hướng cực đoan.

Thứ nhất, kết quả phụ thuộc vào model. Frontier model có thể tự tạo scaffolding trong đầu; model yếu không làm được. Một harness tốt vẫn rất cần cho model tầm trung, tác vụ có compliance, hoặc môi trường nhiều ràng buộc an toàn.

Thứ hai, shell tối giản không tự động an toàn. Trong production, permission layer, audit và sandbox không phải thứ “thêm cho bằng có”. Bỏ harness phức tạp không có nghĩa bỏ kiểm soát. Câu hỏi là kiểm soát nên nằm ở đâu mà không phá reasoning.

Thứ ba, benchmark coding không đại diện cho mọi loại agent. Một agent vận hành hệ thống trường học, duyệt dữ liệu sinh viên hoặc tương tác với người dùng không chuyên cần nhiều guardrail hơn một agent sửa bug trong repo test.

## Bài học thực tế cho người dùng Claude Code, Codex hay Gemini CLI

Mình thấy Freehand đáng xem vì nó nhắc một điều rất dễ quên: **agent framework cũng là code có chi phí reasoning**.

Khi tự xây workflow, đừng mặc định thêm tool là tốt hơn. Hãy đo:

- model hoàn thành task nhanh hơn không;
- chi phí giảm hay tăng;
- số vòng lặp lặng phí có giảm không;
- diff cuối cùng tốt hơn hay chỉ log đẹp hơn;
- memory có thật sự giúp hay chỉ làm prompt phình to.

Với các team dùng nhiều agent, có lẽ nên thử một bài test nhỏ: chọn 20 bug thật, chạy cùng một model qua harness hiện tại và một harness tối giản chỉ có shell + memory file + budget meter. Nếu harness hiện tại thắng, bạn có bằng chứng nó đáng giữ. Nếu thua, có thể framework đang làm nhiều hơn mức cần thiết.

Trong kỷ nguyên model ngày càng mạnh, thiết kế agent không còn là “cung cấp càng nhiều công cụ càng tốt”. Nó là nghệ thuật chọn đúng mức can thiệp: đủ để an toàn và định hướng, nhưng không nhiều đến mức bóp nghẹt khả năng tự suy luận của model.

Freehand không phải lời kết cho agent framework. Nó là một lời nhắc rằng phần vỏ bọc quanh model cũng cần được benchmark nghiêm túc như chính model.

<!-- lang:en -->

Today, December 7, 2026, a Microsoft Research paper called **Freehand** started spreading rapidly across X among people building agentic coding systems.

Its premise is counterintuitive. Instead of a sophisticated harness with planners, retrieval, permissions, many tools, and long system prompts, Freehand gives the model only three things:

- a shell;
- a memory file the model reads and edits itself;
- a meter showing token, cost, and time budget.

The runtime prompt is only around 200 words. Yet according to the authors, this minimal setup **beats Codex, Claude Code, and Gemini CLI across all 11 evaluated configurations**, improving average score by 5.1 points while reducing cost by 49%. Some controlled reruns show official harnesses taking 17–62% longer.

Viral posts quickly turned this into “Microsoft just killed agent frameworks.” The more interesting conclusion is different: **many things we add around models may actually make them worse**.

## Why harnesses matter

In agentic coding, the model never operates alone. It lives inside a harness: software that decides what the model sees, which tools it can use, how output is parsed, how many iterations it receives, when it stops, and how errors are fed back.

Two agents using the same model can behave very differently because their harnesses differ.

A good harness can supply repository context, block dangerous commands, encourage verification, manage tests, and structure rollback. A bad harness can overwhelm the model with conflicting instructions, impose rigid pipelines, retrieve irrelevant context, fragment reasoning, and consume budget on ceremony rather than problem solving.

Freehand attacks that second failure mode.

## Three deliberately minimal components

### 1. Shell

A shell is powerful because it does not impose a workflow. The model decides whether to inspect files, search symbols, run tests, analyze logs, or compare diffs. Instead of the harness guessing which tool is needed, the model chooses its own strategy.

This works best with frontier models. The paper also reports the opposite direction: weaker models still perform better with official harnesses. Stronger models need less hand-holding; weaker models still need scaffolding.

### 2. Self-edited memory file

Rather than a complex memory subsystem, Freehand gives the model a file in which it records hypotheses, commands, failures, and next decisions.

This makes memory inspectable rather than opaque. Because the model decides what is worth remembering, memory stays close to the reasoning process while remaining auditable by humans.

### 3. Token/cost/time meter

Frontier models do not inherently know how much budget they are burning. Exposing the remaining budget gives them a simple form of metacognition: whether to keep exploring or converge on a solution.

## Why official harnesses can lose

A plausible explanation is that complex harnesses are designed for the average case, while frontier models perform best when they can adapt strategy to the task.

Real debugging is nonlinear. Sometimes the right move is a quick grep; sometimes it is dependency analysis; sometimes a test should run before editing; sometimes a logging script is the fastest route; sometimes a wrong direction should be abandoned after thirty seconds.

A rigid pipeline — analyze, plan, retrieve, edit, test, summarize — is easy to productize, but it may not fit every bug. Freehand suggests that with sufficiently strong models, fewer constraints can sometimes become better scaffolding.

## Frameworks are not dead

There are three reasons not to overgeneralize the result.

First, outcomes depend on model strength. Frontier models may internalize scaffolding that weaker models cannot.

Second, a minimal shell is not automatically safe. Permissioning, audit, and sandboxing still matter in production. The design question is where control should live without damaging reasoning.

Third, coding benchmarks do not represent every agent workload. Agents operating school systems, handling sensitive records, or interacting with non-technical users need stronger guardrails than agents fixing repository bugs.

## Practical takeaway

Freehand is a reminder that **agent frameworks themselves consume reasoning budget**.

When designing workflows, do not assume more tools automatically produce better agents. Measure completion time, cost, wasted loops, final diff quality, and whether memory helps or merely inflates prompts.

A useful experiment is to select twenty real bugs and run the same model through the existing harness and a minimal shell-plus-memory setup. If the existing harness wins, there is evidence for keeping it. If it loses, the framework may be doing more than necessary.

As models become stronger, agent design is no longer about providing every possible tool. It is the art of choosing the right level of intervention: enough for safety and direction, but not so much that the model's own reasoning is squeezed out.

Freehand is not the end of agent frameworks. It is a warning that the wrapper around the model deserves benchmarking just as seriously as the model itself.
