---
title: "Nano Banana 3 ra mắt: khi ảnh AI bắt đầu giống file thiết kế hơn là một tấm ảnh phẳng"
titleEn: "Nano Banana 3 Launches: When AI Images Start Looking Like Design Files Rather Than Flat Pictures"
slug: nano-banana-3-ra-mat
date: 2026-12-08
updated: 2026-12-08
tags: [ai, google, image-generation, design-tools, gemini]
cover: /images/posts/nano-banana-3-ra-mat/cover.jpg
excerpt: "Google DeepMind vừa ra mắt Nano Banana 3 với API ID gemini-nano-banana-3: sửa từng vật thể, tách layer, nền trong suốt, SVG nhiều layer, mask nhị phân, màu hex và font theo brand. Nâng cấp lớn nhất không nằm ở việc tạo ảnh đẹp hơn, mà ở việc ảnh AI bắt đầu trở thành một artifact có cấu trúc để chỉnh sửa tiếp."
excerptEn: "Google DeepMind has launched Nano Banana 3 with API ID gemini-nano-banana-3: object-level editing, layer decomposition, transparency, multi-layer SVG, binary masks, hex colors, and brand fonts. The biggest upgrade is not merely prettier image generation; it is that AI images are becoming structured artifacts that can continue to be edited."
status: published
readingTimeOverride: null
series: null
canonicalUrl: null
ogImage: null
---

Hôm nay (8/12/2026), Google DeepMind chính thức ra mắt **Nano Banana 3**, model tạo và chỉnh sửa ảnh mới với API ID **`gemini-nano-banana-3`**. Chỉ trong khoảng một giờ sau khi các post chính thức xuất hiện, chủ đề đã lan rất nhanh trên X với hàng trăm nghìn lượt xem từ Google, Google AI Studio và Logan Kilpatrick.

Điều thú vị là Nano Banana 3 không được định vị đơn giản là “model tạo ảnh đẹp hơn”. Trọng tâm của bản này là **chỉnh sửa có cấu trúc**: tách layer, giữ nguyên phần còn lại của ảnh, xuất nền trong suốt, xử lý SVG nhiều layer, dùng mask nhị phân, chọn màu theo hex và font theo tên.

Nói cách khác, Google đang cố biến ảnh AI từ một tấm bitmap phẳng thành thứ gần giống **file thiết kế có thể mở ra và sửa tiếp**.

## Nano Banana 3 là model gì?

Theo model card tháng 12/2026, Nano Banana 3 thuộc nhóm Gemini 3 và được adapt từ **Gemini 3.6 Flash**. Một số khả năng mở rộng có thể chạy qua model khác trong hệ thống Google. Đây vẫn là model đóng, không phải open-weight.

Input hỗ trợ văn bản và ảnh. Output gồm ảnh và văn bản. Google nói context có thể lên tới 1M token ở phía input, còn output ảnh được tính theo token riêng trong hệ thống Gemini API.

Model được rollout ngay trong nhiều sản phẩm: Gemini app, Google Search, Google Flow, AI Studio, Gemini API trả phí, Google Antigravity, một số gói Workspace và các công cụ sáng tạo/enterprise khác. Tính năng cụ thể phụ thuộc vào gói; một số sản phẩm giới hạn 18+.

## Nâng cấp quan trọng nhất: layer, không phải prompt

Nếu chỉ nhìn các demo ảnh đẹp, Nano Banana 3 có thể trông giống một vòng lặp quen thuộc: model mới, ảnh sắc nét hơn, chữ tốt hơn. Nhưng điểm đáng chú ý thật sự nằm ở editing model.

### 1. Tách ảnh thành layer

Model có thể tách một ảnh phẳng thành các layer như nền, vật thể và chữ. Phần bị che phía sau vật thể được điền lại. Đây là khả năng rất quan trọng vì trong design thật, người dùng hiếm khi muốn “tạo lại toàn bộ ảnh”. Họ muốn tháo một phần ra, chỉnh phần đó, rồi ghép lại.

Nếu khả năng này hoạt động ổn định, workflow AI image sẽ thay đổi đáng kể: thay vì regenerate cả ảnh và cầu may model giữ đúng composition, ta có thể xin model tách cấu trúc rồi sửa cục bộ.

### 2. Mask nhị phân trong API

API hỗ trợ mask nhị phân: vùng trắng bị sửa, vùng đen giữ nguyên. Đây là kiểu control mà designer và engineer đều hiểu. Nó giảm sự mập mờ của prompt kiểu “chỉ đổi chai nước, đừng đụng phần còn lại”.

Tất nhiên model card vẫn cảnh báo mask/nét vẽ đôi khi còn sót hoặc model làm theo chỉ dẫn chưa trọn vẹn. Nhưng về mặt interface, đây là hướng đúng: càng ít phải mô tả vùng sửa bằng ngôn ngữ tự nhiên, càng dễ đưa vào production.

### 3. Nền trong suốt, sticker, SVG nhiều layer

Nano Banana 3 hỗ trợ nền trong suốt PNG, cắt sticker/icon và SVG nhiều layer. Riêng SVG có thể là điểm thay đổi lớn nếu chất lượng đủ tốt, vì output không còn chỉ là raster. Nó có thể trở thành asset chỉnh sửa được trong design tool hoặc frontend.

Google cũng nói chữ trong SVG có thể sửa trực tiếp, còn bóng, phản chiếu và nhãn trên bề mặt cong được cập nhật theo cảnh. Đây là những khả năng rất “design production”, không chỉ là demo mạng xã hội.

## Giữ composition qua nhiều lượt sửa

Một trong những vấn đề khó chịu nhất của image model là drift: sửa một chi tiết nhỏ nhưng toàn bộ bố cục, ánh sáng, khuôn mặt hoặc sản phẩm thay đổi theo.

Google nói Nano Banana 3 cải thiện khả năng sửa nhiều lượt mà bố cục không trôi, đồng thời nhân vật và sản phẩm nhất quán hơn giữa các cảnh. Trong Google Flow, model có thể dùng tối đa **14 ảnh tham chiếu** để giữ style.

Đây là điểm có giá trị thực tế cao với:

- product photo cần giữ packaging;
- nhân vật xuất hiện trong nhiều cảnh;
- brand campaign cần cùng visual system;
- storyboard/comic cần nhân vật ổn định;
- thumbnail hoặc cover cần sửa dần qua nhiều vòng feedback.

Tuy nhiên model card cũng thừa nhận nhân vật không phải lúc nào cũng khớp ảnh gốc và model hiếm khi giữ nguyên hoàn toàn tư thế chủ thể. Vì vậy “nhất quán hơn” không đồng nghĩa “đủ tin cậy để bỏ review”.

## Benchmark: mạnh ở editing, nhưng chưa phải áp đảo mọi mặt

Benchmark hiện tại chủ yếu là số liệu nội bộ Google trong model card, so với Nano Banana 2.1 và GPT-Image-2.5 Sunburst ở chế độ Thinking. Chưa có bảng public độc lập trong ngày ra mắt.

Một số điểm đáng chú ý:

- **Layer decomposition:** Nano Banana 3 đạt khoảng 1109 Elo, cao hơn rõ so với Sunburst 997.
- **Precise edit:** Nano Banana 3 đạt 0,824, cao hơn Nano Banana 2.1 ở 0,701 và Sunburst ở 0,794.
- **Transparency:** Nano Banana 3 đạt khoảng 0,93, gần Sunburst 0,922 và vượt xa bản 2.1.
- **Character/product consistency:** Nano Banana 3 dẫn trong bảng nội bộ.
- **Visual design:** Nano Banana 3 gần như ngang Sunburst nếu tính sai số.
- **Color control:** Sunburst vẫn cao hơn rõ.
- **Stylization:** Nano Banana 2.1 lại cao hơn Nano Banana 3.

Điều này cho thấy cách đọc hợp lý: Nano Banana 3 không nhất thiết là model “đẹp nhất mọi prompt”. Nó đang mạnh hơn rõ ở **editing chính xác và cấu trúc layer**. Đó là hướng cạnh tranh khác với cuộc đua text-to-image thuần túy.

## Giá và availability

Google Cloud nói giá API bằng Nano Banana 2.1, trong đó mức được nhắc nhiều là **0,034 USD cho ảnh 1K**. Tuy nhiên tại thời điểm kiểm tra, bảng giá Cloud vẫn chưa có dòng riêng rõ ràng cho Nano Banana 3 và chưa thấy giá 8K. Vì vậy nếu muốn dùng production, cần kiểm tra lại billing trong project thật thay vì chỉ dựa vào post ra mắt.

Model hỗ trợ native 1K và 2K, upscale tới 4K và 8K tùy sản phẩm. Một số quote đối tác do Google đăng nói ảnh 8K có thể tạo trong khoảng một phút hoặc render 4K nhanh hơn đáng kể, nhưng đây chưa phải benchmark độc lập.

Mọi ảnh tạo hoặc sửa đều có **SynthID** và **C2PA**. Đây là điều tốt cho provenance, nhưng cũng cần nhớ nếu workflow của bạn yêu cầu kiểm soát metadata/output ở mức thấp.

## Giới hạn không nên bỏ qua

Model card khá thẳng khi liệt kê hạn chế:

- chữ nhỏ vẫn có thể mờ ở output 1K;
- đoạn chữ dài hoặc cả trang vẫn yếu;
- nhân vật không phải lúc nào cũng khớp ảnh gốc;
- mask/nét vẽ đôi khi còn sót;
- model có thể nhầm trái/phải và định vị không gian;
- reasoning 3D và factuality vẫn hạn chế;
- có thể hallucinate;
- đôi khi chậm hoặc timeout;
- knowledge cutoff của Gemini 3.6 Flash là tháng 3/2026, một số lĩnh vực chỉ tới tháng 1/2025.

Ngoài ra demo chỉnh sửa trên trang DeepMind là ảnh dựng sẵn mang tính minh họa. Như mọi launch AI khác, demo tốt không thay thế test trên asset thật.

## Ý nghĩa lớn hơn: ảnh AI đang trở thành artifact có cấu trúc

Mình nghĩ Nano Banana 3 đáng chú ý không phải vì cái tên dễ nhớ hay vì feed X đầy demo. Nó đáng chú ý vì cho thấy image model đang đi theo hướng giống coding model: không chỉ sinh output, mà tham gia vào vòng lặp chỉnh sửa có kiểm soát.

Một ảnh production không kết thúc ở prompt đầu tiên. Nó đi qua feedback: đổi màu brand, sửa typography, tách sản phẩm, thay nền, export PNG trong suốt, cắt icon, đổi tỉ lệ khung, rồi làm lại một chi tiết nhỏ mà không được phá phần còn lại.

Nếu Nano Banana 3 làm tốt thật, đối thủ của nó không chỉ là GPT-Image hay Midjourney. Nó bắt đầu chạm vào một phần công việc của Photoshop, Figma, design system và creative automation pipeline.

Nhưng cũng cần giữ sự tỉnh táo: model đóng, benchmark độc lập chưa có, bảng giá chưa đầy đủ cho mọi resolution, và model card vẫn thừa nhận nhiều lỗi spatial/text/consistency. Với designer và developer, cách tốt nhất là thử trên một pipeline nhỏ thật: một ảnh sản phẩm, một mask edit, một export PNG trong suốt, một SVG nhiều layer và một chuỗi 3–4 lượt sửa liên tiếp. Nếu composition vẫn không trôi, lúc đó mới có thể nói Nano Banana 3 thay đổi workflow.

<!-- lang:en -->

Today, December 8, 2026, Google DeepMind officially launched **Nano Banana 3**, a new image generation and editing model with API ID **`gemini-nano-banana-3`**. Within roughly an hour of the official posts, the launch had already spread widely on X through Google, Google AI Studio, and Logan Kilpatrick.

The interesting part is that Nano Banana 3 is not positioned simply as “a better image generator.” Its focus is **structured editing**: layer decomposition, preserving the rest of an image, transparent backgrounds, multi-layer SVG, binary masks, hex color control, and font control.

In other words, Google is trying to move AI images from flat bitmaps toward something closer to **design files that can be reopened and edited**.

## What is Nano Banana 3?

According to the December 2026 model card, Nano Banana 3 belongs to the Gemini 3 family and is adapted from **Gemini 3.6 Flash**. Some extended capabilities may run through other models in Google's system. It remains a closed model, not open-weight.

The model accepts text and images as input and produces images and text as output. Google says input context can reach 1M tokens, while image output is metered separately through the Gemini API.

It is rolling out across the Gemini app, Google Search, Google Flow, AI Studio, the paid Gemini API, Google Antigravity, some Workspace tiers, and other creative or enterprise products. Exact capabilities depend on the plan, and some products are 18+.

## The biggest upgrade is layers, not prompts

At first glance, Nano Banana 3 may look like another familiar launch cycle: sharper images, better text, prettier demos. The important change is in the editing model.

### 1. Image-to-layer decomposition

The model can decompose a flat image into layers such as background, objects, and text. Occluded regions behind objects are filled in. This matters because real design work rarely means “regenerate the whole image.” Designers want to remove one part, edit it, and compose everything back together.

If this works reliably, AI image workflows change materially. Instead of regenerating an entire image and hoping the model preserves composition, users can ask for structure and edit locally.

### 2. Binary masks in the API

The API supports binary masks: white regions are edited, black regions are preserved. This is a control primitive both designers and engineers understand. It reduces the ambiguity of prompts such as “change only the bottle and do not touch anything else.”

The model card still warns that masks and sketches may leave residue or be followed imperfectly. But as an interface direction, this is correct: the less spatial control depends on natural language, the easier production integration becomes.

### 3. Transparency, stickers, and multi-layer SVG

Nano Banana 3 supports transparent PNG backgrounds, sticker/icon extraction, and multi-layer SVG. SVG may be the most consequential feature if quality holds, because output is no longer only raster. It can become an editable asset for design tools or frontend workflows.

Google also says SVG text can be edited directly, while shadows, reflections, and labels on curved surfaces update with the scene. These are production-design capabilities, not just social-media demos.

## Preserving composition across edits

One of the most frustrating problems in image models is drift: changing one detail causes the whole composition, lighting, face, or product to shift.

Google says Nano Banana 3 better preserves composition across multiple edits and improves character and product consistency across scenes. In Google Flow, the model can use up to **14 reference images** to preserve style.

That matters for product photography, recurring characters, brand campaigns, storyboards, comics, thumbnails, and any asset that goes through several feedback rounds.

However, the model card still admits that characters do not always match the source image and that subject poses are rarely preserved perfectly. “More consistent” does not mean reliable enough to remove review.

## Benchmarks: stronger editing, not universal dominance

Current benchmarks are primarily internal Google numbers from the model card, compared against Nano Banana 2.1 and GPT-Image-2.5 Sunburst in Thinking mode. No independent public leaderboard was available on launch day.

Key points:

- **Layer decomposition:** Nano Banana 3 reaches around 1109 Elo, clearly ahead of Sunburst at 997.
- **Precise edit:** Nano Banana 3 reaches 0.824 versus 0.701 for Nano Banana 2.1 and 0.794 for Sunburst.
- **Transparency:** Nano Banana 3 reaches around 0.93, close to Sunburst at 0.922 and far ahead of 2.1.
- **Character/product consistency:** Nano Banana 3 leads the internal table.
- **Visual design:** Nano Banana 3 is roughly tied with Sunburst within error margins.
- **Color control:** Sunburst remains clearly stronger.
- **Stylization:** Nano Banana 2.1 remains stronger than Nano Banana 3.

The reasonable reading is that Nano Banana 3 is not necessarily the best model for every text-to-image prompt. Its strength is **precise editing and structured layers**, a different competitive direction from pure image generation.

## Pricing and availability

Google Cloud says API pricing matches Nano Banana 2.1, with the widely quoted figure of **$0.034 per 1K image**. However, at the time of research, the Cloud pricing page did not yet show a clear separate row for Nano Banana 3 or 8K pricing. Production users should verify billing in a real project rather than relying only on launch posts.

The model supports native 1K and 2K output, with upscaling to 4K and 8K depending on the product. Partner quotes published by Google claim roughly one-minute 8K generation or significantly faster 4K rendering, but these are not independent benchmarks.

All generated or edited images include **SynthID** and **C2PA**. This is good for provenance, but teams that require low-level control over metadata or output pipelines should keep it in mind.

## Limitations that matter

The model card is unusually direct about limitations:

- small text can remain blurry at 1K;
- long passages and full-page text remain weak;
- characters do not always match source images;
- masks and sketches may leave residue;
- left/right and spatial positioning can be wrong;
- 3D reasoning and factuality remain limited;
- hallucination is possible;
- latency or timeouts can occur;
- Gemini 3.6 Flash has a March 2026 knowledge cutoff, with some domains only reaching January 2025.

The editing demos on the DeepMind page are also pre-produced illustrations. As with every AI launch, good demos do not replace tests on real assets.

## The larger significance: AI images are becoming structured artifacts

Nano Banana 3 matters not because of its memorable name or because X is full of demos. It matters because image models are moving in the same direction as coding models: not merely generating output, but participating in controlled editing loops.

A production image does not end with the first prompt. It goes through feedback: change brand colors, fix typography, isolate a product, replace the background, export transparent PNGs, cut icons, adjust aspect ratio, and revise small details without destroying everything else.

If Nano Banana 3 performs well in real usage, its competitors are not only GPT-Image or Midjourney. It begins to touch parts of Photoshop, Figma, design systems, and creative automation pipelines.

But skepticism is still necessary: the model is closed, independent benchmarks are not yet available, pricing is incomplete for some resolutions, and the model card admits significant spatial, text, and consistency limitations. The right evaluation is a small real pipeline: one product image, one mask edit, one transparent PNG export, one multi-layer SVG, and three or four consecutive edit rounds. If the composition still does not drift, then Nano Banana 3 may genuinely change the workflow.
