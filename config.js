/* =====================================================
   ✏️ همه‌ی تنظیمات سایت فقط توی همین فایله.
   فقط متن‌های داخل "" رو عوض کن و Ctrl+S بزن.
   ===================================================== */
const CONFIG = {
  // اسم‌ها
  name1: "رضا",
  name2: "وندا",

  // تاریخ و ساعت شروع (به میلادی!  فرمت: سال-ماه-روزTساعت:دقیقه:ثانیه)
  // ۱۲ مهر ۱۴۰۳ = ۳ اکتبر ۲۰۲۴
  startDate: "2024-10-03T00:00:00",

  // پس‌زمینه‌ی دلخواه (اختیاری). اگه خالی بذاری، همون پس‌زمینه‌ی مینیمال صورتی/یاسی میاد
  backgroundImage: "", // مثلا "images/background.jpg"

  // روزی که با هم آشنا شدید (به هر شکلی که خواستی بنویس، شمسی هم میشه)
  firstMeetDay: "۱۲ مهر ۱۴۰۳",
  firstMeetStory: "روزی که همدیگه رو دیدیم و همه‌چیز شروع شد.",
  firstMeetPhoto: "images/first-meet.jpg",

  // اولین جایی که با هم رفتید
  firstPlace: "۱۲ مهر ۱۴۰۳",
  firstPlaceStory: "همون روز اولین دیت ما هم بود؛ اولین باری که با هم بیرون رفتیم.",
  firstPlacePhoto: "images/first-place.jpg",

  // ===== آلبوم من =====
  // هر خط = یه صفحه. ترتیب خطوط همون ترتیب صفحه‌هاست.
  album: [
    { type: "photo", src: "images/photo1.jpg", caption: "دوست دارم" },
    { type: "photo", src: "images/photo2.jpg", caption: "از لحظه‌ای که دیدمت" },
    { type: "photo", src: "images/photo3.jpg", caption: "از وقتی که باهات حرف زدم" },
    { type: "photo", src: "images/photo4.jpg", caption: "از وقتی که منتظر پیام‌هات موندم" },
    { type: "photo", src: "images/photo5.jpg", caption: "از وقتی که بودنت آرومم کرد" },
    { type: "photo", src: "images/photo6.jpg", caption: "از وقتی که بهت فکر کردم" },
    { type: "photo", src: "images/photo7.jpg", caption: "از وقتی که دلم برات تنگ شد" },
    { type: "photo", src: "images/photo8.jpg", caption: "از وقتی که خنده‌هات برام قشنگ شد" },
    { type: "photo", src: "images/photo9.jpg", caption: "از وقتی که لبخندت حالمو خوب کرد" },
    { type: "photo", src: "images/photo10.jpg", caption: "از وقتی که حضورت برام مهم شد" },
    { type: "photo", src: "images/photo11.jpg", caption: "از وقتی که روزام با تو قشنگ‌تر شد" },
    { type: "photo", src: "images/photo12.jpg", caption: "و از وقتی که فهمیدم دوست داشتنت انتخاب دلم نیست، حس قلبمه. ❤️" }
  ]
};
