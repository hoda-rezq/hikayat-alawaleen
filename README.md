# حكايات الأولين

موقع سلسلة «حكايات الأولين» — قصص من مصر القديمة.

- `docs/index.html` — الصفحة الرئيسية: المقدمة وقائمة الحلقات.
- `docs/hatshepsut.html` — صفحة الحلقة الأولى (موضع مشغّل الفيديو).
- `docs/style.css` — التنسيق.
- `wrangler.jsonc` — نشر الموقع على Cloudflare Workers من المجلد `docs`.

## إضافة فيديو الحلقة الأولى

ضع الملف في `docs/media/hatshepsut.mp4` (وصورة الغلاف اختياريًا في `docs/media/hatshepsut-poster.jpg`)،
ثم استبدل كتلة `<div class="stage">…</div>` في صفحة الحلقة بعنصر `<video class="stage" controls>`
كما هو مكتوب في تعليق داخل الصفحة.
