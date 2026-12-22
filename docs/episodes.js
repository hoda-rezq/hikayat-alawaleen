/* المصدر الوحيد لبيانات الحلقات.
   لإضافة حلقة جديدة: أضف عنصرًا واحدًا إلى list هنا، وضع صفحتها بنفس اسم href.
   كل ما يعرضه الموقع من الحلقات (الرئيسية، وصفحة الحلقة نفسها) يُقرأ من هنا.

   الترقيم:
   - n هو رقم الحلقة في السلسلة. أول رقم في السلسلة هو 1.
   - الحلقة التي n لها null تبقى خارج الترقيم، ويُكتب مكان الرقم النص الموجود في label.
   - status: "available" (تُشاهد الآن، ولها صفحة) أو "upcoming" (قريبًا، ولا صفحة لها بعد). */
window.EPISODES = {
  series: { name: "حكايات الأولين", tagline: "قصص من مصر القديمة" },
  upcoming: 2,           /* عدد بطاقات «قريبًا» الفارغة بعد آخر رقم في السلسلة */
  list: [
    {
      id: "merer",
      n: 1,
      title: "مِرِر",
      subtitle: "مفتّش كتب يوميات بناء الهرم الأكبر",
      duration: null,
      href: null,          /* لا صفحة لها بعد */
      status: "upcoming",
      video: null,         /* مسار الملف بعد إضافته، مثل media/merer.mp4 */
      poster: null
    },
    {
      id: "hatshepsut",
      n: null,             /* خارج الترقيم مؤقتًا */
      label: "حلقة تجريبية",
      title: "حتشبسوت",
      subtitle: "الملكة التي حكمت مصر فرعونًا",
      duration: "5:55",
      href: "hatshepsut.html",
      status: "available",
      video: null,         /* مسار الملف بعد إضافته، مثل media/hatshepsut.mp4 */
      poster: null
    }
  ]
};
