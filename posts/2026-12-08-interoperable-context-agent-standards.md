---
title: "Interoperable Context: khi OpenAI, Microsoft, NVIDIA và Notion muốn agent dùng chung context"
titleEn: "Interoperable Context: OpenAI, Microsoft, NVIDIA, and Notion Want Agents to Share Context"
slug: interoperable-context-agent-standards
date: 2026-12-08
updated: 2026-12-08
tags: [ai, agents, standards, mcp, interoperability]
cover: /images/posts/interoperable-context-agent-standards/cover.jpg
excerpt: "OpenAI, Microsoft, NVIDIA và Notion vừa ký thư chung về Interoperable Context, lấy MCP, AGENTS.md, Agent Skills và Agent Plugins làm điểm khởi đầu. Chưa có spec mới, nhưng đây là tín hiệu rõ ràng: cuộc chiến agent tiếp theo không chỉ là model mạnh hơn, mà là ai kiểm soát chuẩn context và phân phối tool."
excerptEn: "OpenAI, Microsoft, NVIDIA, and Notion have signed a joint letter on Interoperable Context, using MCP, AGENTS.md, Agent Skills, and Agent Plugins as starting points. There is no new specification yet, but the signal is clear: the next agent war is not only about stronger models, but about who controls context standards and tool distribution."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Ngày 7/12/2026, OpenAI, Microsoft, NVIDIA và Notion cùng ký một thư chung về **Interoperable Context**. Thông điệp ngắn gọn: skill, plugin, instruction và knowledge base nên có thể dùng lại giữa các agent thay vì bị khóa trong từng nền tảng.

Thư này chưa tạo ra một spec mới. Nó chỉ nêu các điểm khởi đầu hiện có như **MCP**, **AGENTS.md**, **Agent Skills** và **Agent Plugins**. Anthropic — một trong những bên đẩy MCP mạnh nhất — lại không nằm trong nhóm khởi xướng. Chi tiết này khiến thông cáo vừa đáng mừng, vừa đáng nghi.

## Context là gì trong hệ thống agent?

Khi nói context, nhiều người nghĩ ngay tới prompt. Nhưng trong agentic workflow, context rộng hơn nhiều:

- instruction dự án;
- quy ước codebase;
- danh sách tool và quyền dùng;
- tài liệu nội bộ;
- memory người dùng;
- credential và scope truy cập;
- mô tả API;
- workflow được phép tự động hóa;
- artifact trung gian như test log, diff, trace.

Một agent có model rất mạnh vẫn vô dụng nếu không biết repo của bạn dùng lệnh test nào, service nào không được động vào, database nào là production, hay output cần format gì.

Vì vậy context chính là “hệ điều hành mềm” của agent. Ai kiểm soát chuẩn context sẽ ảnh hưởng rất lớn tới cách agent được xây dựng và phân phối.

## Vì sao interoperability cần thiết?

Hiện nay mỗi nền tảng agent có cách riêng để mô tả tool, memory và instruction. Một team có thể viết quy ước cho Claude Code trong `CLAUDE.md`, cho Codex trong `AGENTS.md`, cấu hình MCP server cho một client, rồi lại phải chuyển đổi khi đổi IDE hoặc agent runtime.

Kết quả là tri thức vận hành bị phân mảnh. Team không chỉ maintain code, mà còn maintain nhiều phiên bản “hướng dẫn cho AI”.

Nếu có chuẩn tương thích tốt, một số thứ có thể trở nên portable:

- skill review security;
- quy trình release nội bộ;
- schema database và quyền truy cập;
- playbook xử lý incident;
- coding convention;
- mô tả API và test command.

Điều này giảm lock-in và giúp team chọn agent theo chất lượng thay vì theo chi phí migration.

## Nhưng đây là chuẩn mở hay liên minh phân phối?

Câu hỏi khó là động cơ.

MCP đã tồn tại và có hệ sinh thái đang phát triển. AGENTS.md cũng đang được nhiều tool đọc. Nếu các công ty chỉ muốn interoperability, họ có thể đóng góp vào các chuẩn hiện có. Việc tạo một sáng kiến chung có thể là cách phối hợp tốt hơn — nhưng cũng có thể là cách chiếm vị trí trung tâm trong việc định nghĩa “context chuẩn”.

Không có Anthropic trong nhóm khởi xướng càng làm câu chuyện thú vị hơn. Nếu một chuẩn agent context mà thiếu một trong những bên có hệ sinh thái agent mạnh nhất, khả năng phân mảnh vẫn còn.

Mình nghĩ cần nhìn vào ba dấu hiệu trong vài tháng tới:

1. Có spec mở với governance độc lập không, hay chỉ là trang tuyên bố?
2. Có reference implementation và conformance test không?
3. Các bên có chịu hỗ trợ chuẩn ngay cả khi nó làm giảm lợi thế lock-in của mình không?

Nếu câu trả lời là không, đây chỉ là marketing liên minh. Nếu có, nó có thể là bước đầu cho một lớp interoperability thật.

## Rủi ro bảo mật của context portable

Context càng portable thì càng cần kiểm soát. Không phải mọi instruction nên được chạy bởi mọi agent. Một file quy ước có thể vô tình chứa thông tin nhạy cảm, endpoint nội bộ hoặc quyền truy cập quá rộng.

Ví dụ một “skill” có thể nói: hãy đọc database production để debug. Nếu skill này được import vào một agent không có guardrail tương đương, portability trở thành kênh lan truyền rủi ro.

Vì vậy chuẩn context tương lai không chỉ cần mô tả dữ liệu. Nó cần mô tả cả:

- scope;
- trust level;
- permission;
- provenance;
- cách revoke;
- cách audit việc sử dụng.

Một chuẩn chỉ giúp copy instruction từ nền tảng này sang nền tảng khác là chưa đủ.

## Người dùng và team nên làm gì bây giờ?

Dù chưa có spec mới, bạn vẫn có thể chuẩn bị theo hướng ít lock-in:

- giữ instruction dự án ở định dạng rõ ràng, có cấu trúc;
- tách quy ước chung khỏi cấu hình riêng của từng agent;
- dùng MCP cho tool integration nếu phù hợp;
- không ghi secret vào file agent context;
- version-control mọi thay đổi của instruction;
- test agent sau khi đổi context như test code.

Interoperable Context đáng theo dõi vì nó thừa nhận một sự thật lớn: model mạnh không đủ. Muốn agent làm việc thật, ta cần cách mô tả môi trường làm việc, quyền hạn và tri thức một cách nhất quán.

Nếu làm đúng, đây có thể giống HTTP hoặc SQL ở mức rất sơ khai: một lớp chung giúp hệ sinh thái bớt phân mảnh. Nếu làm sai, nó chỉ là một cuộc chiến tiêu chuẩn mới, nơi mỗi công ty nói về mở nhưng vẫn muốn giữ chìa khóa phân phối.

<!-- lang:en -->

On December 7, 2026, OpenAI, Microsoft, NVIDIA, and Notion signed a joint letter on **Interoperable Context**. The message is simple: skills, plugins, instructions, and knowledge bases should be reusable across agents instead of being locked inside individual platforms.

The letter does not introduce a new specification. It names existing starting points such as **MCP**, **AGENTS.md**, **Agent Skills**, and **Agent Plugins**. Anthropic, one of the strongest backers of MCP, is notably absent from the initial group. That makes the announcement both promising and suspicious.

## What is context in an agent system?

Context is more than a prompt. In agentic workflows, it includes project instructions, codebase conventions, tool permissions, internal documents, user memory, credential scopes, API descriptions, automation workflows, and intermediate artifacts such as logs, diffs, and traces.

A powerful model is useless if it does not know how to run tests, which service must not be touched, which database is production, or what output format is required. Context is therefore the soft operating system of agents. Whoever controls its standard influences how agents are built and distributed.

## Why interoperability matters

Every agent platform currently describes tools, memory, and instructions differently. Teams may write rules for Claude Code in `CLAUDE.md`, for Codex in `AGENTS.md`, configure MCP servers for one client, and redo everything when changing IDEs or runtimes.

Operational knowledge becomes fragmented. Teams maintain not only code, but multiple versions of “instructions for AI.”

A good interoperability layer could make security review skills, release workflows, database schemas, incident playbooks, coding conventions, and API descriptions portable. That reduces lock-in and lets teams choose agents based on quality rather than migration cost.

## Open standard or distribution alliance?

The difficult question is motivation.

MCP already exists. AGENTS.md is already used. If these companies merely want interoperability, they can contribute to existing standards. A joint initiative may improve coordination — or it may be an attempt to occupy the center of the future context standard.

Anthropic's absence makes fragmentation more likely. An agent-context standard without one of the strongest agent ecosystems is incomplete.

Three signals will matter over the next few months:

1. Is there an independently governed open specification?
2. Are there reference implementations and conformance tests?
3. Will participants support the standard even when it reduces their lock-in advantage?

If not, this is alliance marketing. If yes, it may become real interoperability.

## Security risks of portable context

Portable context requires stronger controls. Not every instruction should run in every agent. A project file may contain sensitive endpoints, internal infrastructure details, or overly broad permissions.

For example, a skill that says “read the production database to debug” becomes dangerous when imported into an agent without equivalent guardrails. Portability can propagate risk.

Future context standards must describe scope, trust level, permissions, provenance, revocation, and auditing — not just data formats.

## What teams should do now

Even before a specification exists, teams can reduce lock-in:

- keep project instructions structured and readable;
- separate shared conventions from agent-specific configuration;
- use MCP where appropriate;
- never store secrets in agent context files;
- version-control instruction changes;
- test agents after context changes just as they test code.

Interoperable Context matters because it admits a major truth: stronger models are not enough. Real agents need consistent descriptions of environments, permissions, and knowledge.

Done well, this could become an early HTTP-like layer for agent ecosystems. Done poorly, it becomes another standards war in which every company speaks about openness while trying to keep control of distribution.
