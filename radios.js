/* إذاعات ختمة العمر — كل سطر: الاسم|رابط أساسي|رابط احتياطي (الروابط اختيارية: يُكمَل الباقي من mp3quran) */
var Q='https://backup.qurango.net/radio/', M='https://radio.mp3islam.com/listen/';
var RADIO = {
  api: 'https://mp3quran.net/api/v3/radios?language=ar',
  cats: [
    {t:'حفص', r:'hafs', items:[
      'محمد صديق المنشاوي|'+Q+'mohammed_siddiq_alminshawi|'+M+'minshawi/radio.mp3',
      'محمود خليل الحصري','عبد الباسط عبد الصمد|'+M+'abdulbasit/radio.mp3',
      'محمود علي البنا|'+Q+'mahmoud_ali__albanna','مصطفى إسماعيل','محمد رفعت','محمد الطبلاوي','محمد أيوب',
      'سعود الشريم|'+M+'alshuraim/radio.mp3','عبد الرحمن السديس|'+Q+'abdulrahman_alsudaes|'+M+'sudais/radio.mp3',
      'ماهر المعيقلي|'+Q+'maher','ياسر الدوسري|'+Q+'yasser_aldosari','عبد الله الجهني','علي الحذيفي','بندر بليلة',
      'مشاري العفاسي|'+Q+'mishary_alafasi','سعد الغامدي','أبو بكر الشاطري','فارس عباد|https://qurango.net/radio/fares_abbad',
      'ناصر القطامي','أحمد العجمي|'+Q+'ahmad_alajmy','إدريس أبكر|'+Q+'idrees_abkr','هاني الرفاعي',
      'خالد الجليل|'+Q+'khalid_aljileel','عبد العزيز سحيم','رعد الكردي']},
    {t:'ورش', r:'warsh', items:['عبد الباسط عبد الصمد|'+Q+'abdulbasit_abdulsamad_warsh','ياسين الجزائري','عمر القزابري','العيون الكوشي','هشام الهراز','رشيد بلعالية','عبد المجيب بنكيران','مصطفى غربي']},
    {t:'إذاعات', r:'gen', items:[
      'إذاعة القرآن الكريم - القاهرة|https://stream.radiojar.com/8s5u5tpdtwzuv',
      'إذاعة القرآن الكريم - السعودية|https://stream.radiojar.com/0tpy1h0kxtzuv',
      'تلاوات خاشعة|'+Q+'tarateel','آيات السكينة|https://qurango.net/radio/sakeenah']}
  ]
};
