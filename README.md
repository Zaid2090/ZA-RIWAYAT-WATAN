# رواية وطن | ZA Saudi Heritage Studio

استوديو مستقل مجاني للمحتوى الوطني السعودي، من إعداد **Zaid Alanazi**، احتفاءً بمرور 300 عام على تأسيس الدولة السعودية (1727–2027).

[فتح الاستوديو](https://zaid2090.github.io/ZA-RIWAYAT-WATAN/) · [تحميل المهارة](riwayat-watan-skill.zip) · [المراجع](skill/references/facts.md)

## ما الذي يقدمه؟
- أربعة موضوعات وطنية: 300 عام، التأسيس، الوطني، العلم.
- محلّ تصميم PNG بأربعة مقاسات وثلاثة أساليب أصلية، وست شرائح كاروسيل قابلة للتصدير في ZIP.
- قوالب عربية وإنجليزية، خطة نشر لمدة أسبوع، ومراجع رسمية مرتبطة بالمحتوى.
- فيديو موشن جرافيك WebM عمودي 16/24/32 ثانية، مع إمكانية رفع ملف تعليق صوتي محلي، وسيناريو وأمر توليد لأدوات الفيديو.
- فاحص قواعد أولي للتواريخ والادعاءات، و24 طلبًا جاهزًا.
- مهارة AI منفصلة (ملف SKILL.md + مراجع) للأدوات المتوافقة التي تدعم مهارات مخصصة.

## تشغيل
افتح index.html في متصفح حديث أو شغّل خادمًا محليًا: `python -m http.server 8000`. يعمل الموقع دون مفتاح API أو حساب. يُعالج الصور والصوت على الجهاز. لا توجد خدمة AI أو TTS مدمجة في الاستوديو؛ القوالب ثابتة وقابلة للتخصيص، والمهارة مستقلة. تصدير WebM يتطلب متصفحًا يدعم Canvas captureStream وMediaRecorder، مثل Chrome/Edge؛ لا يدعم كل المتصفحات هذه الوظيفة. PNG وZIP والنص والتخطيط لا تتطلب تسجيل الفيديو.

لتثبيت المهارة في أداة متوافقة، فك الحزمة وارفع مجلد riwayat-watan حسب تعليمات الأداة، أو استخدم SKILL.md وملفات references. دعم تثبيت مهارات مخصصة يعتمد على المنتج والخطة.

## اختبار
`node tests.cjs`

## ملاحظات
مبادرة شخصية غير رسمية ولا تمثّل أي جهة حكومية. التحقق قائم على قواعد محدودة ويستلزم الرجوع إلى المصادر. الصورة الافتراضية تصور فني مولّد، وليست صورة أرشيفية؛ الصور المرفوعة مسؤولية مستخدمها. لا تتضمن المنصة شعارًا أو علمًا رسميًا. الخط العربي Noto Kufi Arabic ([الترخيص](assets/FONT-LICENSE.txt)) والإنجليزي Manrope ([الترخيص](assets/MANROPE-LICENSE.txt)).

Built with vanilla HTML, CSS and JavaScript. No account, no API key, and no cloud upload required. Independent personal initiative; the deterministic content engine is not a generative AI model. The AI skill runs separately in compatible tools.

**Created by Zaid Alanazi.**
