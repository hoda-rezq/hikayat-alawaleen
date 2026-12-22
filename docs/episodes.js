/* المصدر الوحيد لبيانات الحلقات.
   لإضافة حلقة جديدة: أضف عنصرًا واحدًا إلى list هنا، وضع صفحتها بنفس اسم href.
   كل ما يعرضه الموقع من الحلقات (الرئيسية، وصفحة الحلقة نفسها) يُقرأ من هنا. */
window.EPISODES = {
  series: { name: "حكايات الأولين", tagline: "قصص من مصر القديمة" },
  upcoming: 2,           /* عدد بطاقات «قريبًا» في الصفحة الرئيسية */
  list: [
    {
      id: "hatshepsut",
      num: "الحلقة الأولى",
      title: "حتشبسوت",
      subtitle: "الملكة التي حكمت مصر فرعونًا",
      duration: "5:55",
      href: "hatshepsut.html",
      video: null,          /* مسار الملف بعد إضافته، مثل media/hatshepsut.mp4 */
      poster: null          /* صورة الغلاف، مثل media/hatshepsut-poster.jpg */
    }
  ]
};
