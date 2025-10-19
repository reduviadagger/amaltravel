# أمل للتشغيل الدولي - Amal Pro RTL

منصة التشغيل الدولي الموثوقة التي تربط بين المواهب العربية والفرص العالمية.

## المميزات

- 🌍 **RTL Support**: دعم كامل للغة العربية والاتجاه من اليمين لليسار
- 🎨 **Modern Design**: تصميم عصري وجذاب باستخدام TailwindCSS
- 🧩 **Component Library**: مكتبة مكونات شاملة باستخدام shadcn/ui
- 📱 **Responsive**: متجاوب مع جميع أحجام الشاشات
- ⚡ **Fast Performance**: أداء سريع ومحسن باستخدام Next.js 14

## التقنيات المستخدمة

- **Next.js 14** - إطار عمل React مع App Router
- **TypeScript** - للكتابة الآمنة للكود
- **TailwindCSS** - لتصميم واجهة المستخدم
- **shadcn/ui** - مكتبة مكونات UI
- **Radix UI** - مكونات UI أساسية
- **Lucide React** - مكتبة الأيقونات

## الصفحات المتاحة

- `/` - الصفحة الرئيسية
- `/apply` - صفحة تقديم الطلب
- `/thank-you` - صفحة شكر بعد التقديم
- `/faq` - الأسئلة الشائعة
- `/employers` - صفحة أصحاب العمل
- `/legal/terms` - شروط الاستخدام
- `/legal/privacy` - سياسة الخصوصية
- `/legal/refund` - سياسة الاسترداد

## التثبيت والتشغيل

### 1. تثبيت التبعيات
```bash
npm install
```

### 2. إعداد متغيرات البيئة
إنشاء ملف `.env.local` في المجلد الجذر:
```bash
MAKE_WEBHOOK_URL="https://hook.integromat.com/REPLACE_ME"
```

### 3. تشغيل المشروع في وضع التطوير
```bash
npm run dev
```

### 4. فتح المتصفح
```
http://localhost:3000
```

## النشر على Vercel

### 1. رفع المشروع إلى GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. ربط المشروع بـ Vercel
1. اذهب إلى [Vercel Dashboard](https://vercel.com/dashboard)
2. اضغط "New Project"
3. اختر المستودع من GitHub
4. اضغط "Deploy"

### 3. إعداد متغيرات البيئة في Vercel
1. اذهب إلى Project Settings → Environment Variables
2. أضف متغير جديد:
   - **Name**: `MAKE_WEBHOOK_URL`
   - **Value**: `https://hook.integromat.com/YOUR_ACTUAL_WEBHOOK_URL`
   - **Environment**: Production, Preview, Development

### 4. إعادة النشر
بعد إضافة متغيرات البيئة، اضغط "Redeploy" في Vercel Dashboard.

## اختبار النظام

### اختبار مع webhook فارغ (يجب أن يعطي خطأ 500)
```bash
# في .env.local
MAKE_WEBHOOK_URL=""
```

### اختبار مع webhook صحيح (يجب أن يعطي نجاح + إعادة توجيه)
```bash
# في .env.local
MAKE_WEBHOOK_URL="https://hook.integromat.com/YOUR_ACTUAL_WEBHOOK_URL"
```

## الميزات

- ✅ **نموذج طلب متعدد الخطوات** مع حفظ البيانات في localStorage
- ✅ **رفع الملفات** (JPG, PNG, PDF)
- ✅ **التحقق من صحة البيانات** مع رسائل خطأ واضحة
- ✅ **حماية من البريد العشوائي** (honeypot)
- ✅ **نظام التنبيهات** (Toast notifications)
- ✅ **تصميم متجاوب** محسن للهواتف المحمولة
- ✅ **دعم RTL كامل** للغة العربية
- ✅ **معدل الطلبات** (5 طلبات في الساعة لكل IP)
- ✅ **إعادة توجيه البيانات** إلى Make.com webhook

## البناء للإنتاج

```bash
npm run build
npm start
```

## المكونات المتاحة

- Button
- Input
- Textarea
- Select
- Card
- Badge
- Progress
- Accordion
- Alert
- Dialog
- Toast

## التخصيص

يمكنك تخصيص الألوان والخطوط من خلال ملف `tailwind.config.ts` و `src/app/globals.css`.

## الدعم

للدعم الفني أو الاستفسارات، يرجى التواصل معنا:
- البريد الإلكتروني: info@amal-pro.com
- الهاتف: +966 50 123 4567

## الترخيص

جميع الحقوق محفوظة © 2024 أمل للتشغيل الدولي
