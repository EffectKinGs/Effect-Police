# F.B.I Portal — Cloudflare version

- `public/`  → الموقع (الملفات الثابتة فقط)
- `worker.js` → الـ API وقاعدة البيانات المشتركة (Cloudflare D1)
- `wrangler.jsonc` → إعدادات النشر

Deploy: `npx wrangler deploy` — Build command: فارغ.

## الجديد (نسخة FBI)
- صفحة رئيسية عامة (Hero + Command Center + Application Pipeline + تتبّع الطلب)
- نظام تقديم حقيقي: المتقدم يرسل طلب، والقيادة تغيّر الحالة (Pending / Interview / Training / Accepted / Rejected)
- Operator ID: بطاقة هوية رقمية لكل عميل
- Live Feed في الداشبورد
- تنقّل سفلي للجوال
- كل الإعدادات (الاسم، الأقسام، البريف) في `public/assets/js/config.js`

ملاحظة: حسابات `@ftd.gov` القديمة تبقى شغالة، والجديدة تكون `@fbi.gov`. غيّر باسورد الأدمن في config.js قبل النشر.
