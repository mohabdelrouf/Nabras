<div dir="rtl">

# تشغيل تِبراس ورفعه على جوجل بلاي

## 1) الغرف الأونلاين
1. اعمل مشروع على supabase.com.
2. انسخ Project URL والمفتاح العام (anon / publishable) وحطهم في ملف `config.js` مع إيميل البلاغات.
3. افتح التطبيق من جهازين: واحد ينشئ غرفة والتاني يدخل بالكود.

## 2) تحويله لتطبيق أندرويد (تحتاج Node.js و Android Studio)
```
mkdir tebras-app && cd tebras-app && mkdir www
# انسخ كل ملفات التطبيق داخل www
npm init -y
npm i @capacitor/core @capacitor/android
npm i -D @capacitor/cli
npx cap init Tebras com.yourname.tebras --web-dir www
npx cap add android
npx cap open android
```
في Android Studio: Build ثم Generate Signed Bundle (AAB). احتفظ بملف التوقيع.

## 3) جوجل بلاي
- حساب مطور (رسوم 25 دولار).
- الحساب الشخصي المنشأ بعد 13 نوفمبر 2023: اختبار مغلق بـ12 مختبر على الأقل لمدة 14 يوم متواصلة قبل النشر.
- جهز أيقونة، لقطات شاشة، وصفحة سياسة خصوصية.
- التطبيق فيه شات، فراجع سياسة المحتوى الذي ينشئه المستخدمون (الإبلاغ والحظر والشروط).
</div>
