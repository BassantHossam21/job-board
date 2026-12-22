# رفع المشروع على MonsterASP

الموقع: `https://wazifa.runasp.net`

---

## الجزء الأول: الخطوات اللي عملناها أول مرة (بالترتيب)

### الخطوة 1: تفعيل `standalone` في `next.config.ts`

ضفنا السطر ده:

```ts
const nextConfig: NextConfig = {
  output: "standalone",
  // ... الباقي زي ما هو
};
```

السطر ده بيخلّي البيلد يطلّع فولدر جاهز للرفع اسمه `.next/standalone`.

### الخطوة 2: عملنا build

```
npm run build
```

طلع فولدر `.next/standalone` وجواه:

```
.next/
node_modules/
package.json
server.js
```

بس كان **ناقص** `public` و `static`.

### الخطوة 3: نسخنا الفولدرين الناقصين

```
Copy-Item -Recurse public .next\standalone\public
Copy-Item -Recurse .next\static .next\standalone\.next\static
```

- `public` ← فيه الصور والأيقونات
- `.next/static` ← فيه التنسيق (CSS) و JavaScript

### الخطوة 4: عملنا ملف `web.config`

عملناه في مكانين:

- `web.config` في فولدر المشروع (جنب `package.json`) ← نسخة احتياطية
- `.next\standalone\web.config` ← دي اللي هتترفع

الملف ده بيقول لسيرفر MonsterASP: "شغّل `node server.js`".

### الخطوة 5: اتأكدنا من محتوى `standalone`

لازم يبقى جواه الستة دول:

```
.next/
node_modules/
public/
package.json
server.js
web.config
```

> لو فولدر `.next` مش ظاهر: من الـ Explorer ← **View** ← علّمي على **Hidden items**.

### الخطوة 6: عملنا ZIP بإيدنا

- فتحنا `D:\Next_Projects\job-board\.next\standalone`
- `Ctrl + A` لتحديد **اللي جوه** الفولدر (مش الفولدر نفسه)
- كليك يمين ← **Send to** ← **Compressed (zipped) folder**

### الخطوة 7: الرفع على MonsterASP

1. ادخلي **File Manager** ← فولدر `wwwroot`
2. امسحي الملفات القديمة
3. ارفعي الـ ZIP
4. اعملي **Extract** جوه `wwwroot` على طول (مش جوه فولدر تاني)
5. افتحي `https://wazifa.runasp.net` وجربي

---

## الجزء التاني: إزاي منعنا تكرار الخطوات

### المشكلة

كل `npm run build` بيمسح فولدر `standalone` ويعمله من الأول
**من غير** `public` و `static` و `web.config`.
فكان لازم نعيد الخطوات 2 و 3 و 4 كل مرة.

### الحل: ضفنا أمر `deploy` في `package.json`

جوه `"scripts"` تحت سطر `build`:

```json
"deploy": "next build && node -e \"const fs=require('fs');fs.cpSync('public','.next/standalone/public',{recursive:true});fs.cpSync('.next/static','.next/standalone/.next/static',{recursive:true});fs.copyFileSync('web.config','.next/standalone/web.config')\"",
```

بيعمل 4 حاجات ورا بعض:

| | بيعمل إيه | بدل الخطوة |
|---|---|---|
| 1 | `next build` | الخطوة 2 |
| 2 | ينسخ `public` | الخطوة 3 |
| 3 | ينسخ `.next/static` | الخطوة 3 |
| 4 | ينسخ `web.config` | الخطوة 4 |

> `&&` معناها: لو اللي قبلي نجح كمّل. يعني لو البيلد فشل، النسخ مش هيحصل.
>
> `node -e` بيشغّل كود Node.js، و `fs` مكتبة جاية مع Node، فمش محتاجين ننزّل حاجة.

---

## الجزء التالت: الخطوات كل مرة تعدّلي الكود ✅

1. اكتبي في الـ Terminal:
   ```
   npm run deploy
   ```
2. افتحي `D:\Next_Projects\job-board\.next\standalone`
3. `Ctrl + A` ← كليك يمين ← **Send to** ← **Compressed (zipped) folder**
4. ادخلي **File Manager** في MonsterASP ← `wwwroot`
5. امسحي الملفات القديمة
6. ارفعي الـ ZIP واعملي **Extract**
7. افتحي `https://wazifa.runasp.net` وجربي

---

## `build` ولا `deploy`؟

| الأمر | بيعمل إيه | إمتى |
|---|---|---|
| `npm run build` | البيلد بس | تتأكدي إن الكود مفيهوش أخطاء |
| `npm run deploy` | البيلد + النسخ | قبل الرفع على السيرفر |

> ⚠️ **ما ترفعيش بعد `npm run build` لوحده.** الفولدر هيبقى ناقص
> والموقع هيفتح من غير تنسيق أو مش هيفتح خالص.

---

## لو الموقع ما فتحش

1. في `web.config` على السيرفر غيّري `stdoutLogEnabled="false"` لـ `"true"`
2. افتحي الموقع مرة
3. شوفي الملفات اللي في فولدر `logs` على السيرفر
