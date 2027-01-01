# TODO: الحاجات المؤقتة والناقصة

> كل ما حاجة تخلص: علّمي عليها `[x]`، أو امسحيها.
> وكل ما حاجة مؤقتة جديدة تتعمل: تتضاف هنا.

---

## 🔴 بيانات وهمية (تتبدّل لما نوصل للداتابيز و`services`)

- [ ] `data/ApplicationsData.ts`: طلبات وهمية، تتبدّل بـ `getApplications()`
- [ ] `data/JobsData.ts` و`data/CandidateData.ts`: بيانات ثابتة، تتبدّل بالداتابيز
- [ ] `app/(client)/jobs/[id]/page.tsx`: `JobsData.find(...)`، يتبدّل بـ `getJob(id)` + `ServiceResult`
- [ ] `app/(admin)/dashboard/jobs/[jobId]/edit/page.tsx`: `JobsData.find(...)`، يتبدّل بـ `getJob(jobId)` من `services/jobs/jobs.service` (لسه مش موجود)
- [ ] `app/(admin)/dashboard/page.tsx`: `JobsData` و`ApplicationsData`، يتبدّلوا بـ `getJobs()` و`getApplications()`
- [ ] `app/(client)/jobs/page.tsx`: `jobs={JobsData}`، يتبدّل بـ `getJobs()`

## 🔴 حاجات شكل بس (مش شغّالة)

- [ ] `components/jobs/JobApplyForm.tsx`: الفورم مش بيبعت حاجة. محتاج:
  - [ ] `app/actions/applications/applications.action.ts` (`handleApplyToJob` + `ApplyToJobState`)
  - [ ] `"use client"` + `useActionState` + `useParams` (`jobId` في input hidden)
  - [ ] عرض الأخطاء تحت كل خانة (`text-destructive`)
  - [ ] الزرار يبقى `type="submit"`
- [ ] صندوق RESUME (رفع الملفات) في نفس الفورم
- [ ] أرقام الـ Hero ثابتة (13 و127 و7.8 و● ONLINE): `components/landing/HeroSection.tsx`
- [ ] صندوق AI MATCH SCORE ثابت (7.8): `components/jobs/JobDescription.tsx`
- [ ] زرار APPLY FILTERS مش بيعمل حاجة: `components/jobs/FilterSidebar.tsx`
- [ ] زرار DELETE في `components/job-management/JobManagementTable.tsx` شكل بس:
  - [x] EDIT يودّي على `/dashboard/jobs/[id]/edit` (اتربط بـ `useRouter`)
  - [x] `components/common/DeletePopup.tsx` اتعمل (من غير shadcn)
  - [x] DELETE بيفتح `DeletePopup` (`useState`: `jobToDelete`)
  - [ ] CONFIRM DELETE بيقفل البوب أب بس (`console.log`)، يتبدّل بـ `deleteJob(id)` من الداتابيز

## 🟡 حاجات مش مظبوطة مع البيانات

- [ ] اختيارات LOCATION في الفلاتر (New York وLondon...) مش في البيانات (Remote وCairo, Egypt)
- [ ] اختيارات JOB TYPE: CONTRACT وPART-TIME مالهمش وظايف
- [ ] `posted` في الوظايف مكتوبة ثابتة (`"16 DAYS AGO"`)، ومش بتتحسب من تاريخ
- [ ] `description` و`requirements` في `JobsData` متكتبين من عندنا
- [x] لينك USERS في `AdminSidebar`: صفحة `/dashboard/users` اتعملت
- [ ] اللينك المنوّر في `AdminSidebar` مش بينوّر في الصفحات اللي جوه (`/dashboard/jobs/5`)

## 🟡 صفحات لسه ما اتعملتش (كود قديم أو فاضية)

- [x] `/dashboard/jobs`: الهيدر والجدول اتعملوا (بيستخدموا `JobsData`، يتبدّل بـ `getJobs()`)
- [ ] `/dashboard/jobs/new`: الصفحة والفورم اتعملوا (`"use client"` + `useActionState` + عرض الأخطاء). ناقص:
  - [ ] `handleCreateJob` في `app/actions/jobs/jobs.action.ts` وهمي (بيرجع `undefined`)، يتبدل بالحقيقي (validation + حفظ + redirect)
- [ ] `/dashboard/jobs/[jobId]`
- [ ] `/dashboard/jobs/[jobId]/edit`: `EditJobForm` اتعمل (`"use client"` + `useState`)، بس `handleSubmit` بيرجع لصفحة الوظايف من غير ما يحفظ. ناقص:
  - [x] الصفحة بتعرض الفورم و`JobNotFound` لو الوظيفة مش موجودة
  - [ ] action للتعديل يتربط في `handleSubmit`
- [ ] `/dashboard/applications`: الصفحة كلها اتعملت (بتستخدم `JobsData` و`ApplicationsData` و`CandidateData`، يتبدّلوا بالـ services). ناقص:
  - [ ] زراير SHORTLIST و REJECT في `components/applications/ApplicationsTable.tsx` شكل بس (الـ Provider مفيهوش setter للـ status)
  - [x] زرار `VIEW ALL USERS →` بيودّي على `/dashboard/users` (الصفحة اتعملت)
- [ ] `/dashboard/users`: الصفحة كلها اتعملت (بتستخدم `JobsData` و`ApplicationsData` و`CandidateData`، يتبدّلوا بالـ services). ناقص:
  - [ ] `statusVariant` متكرر في 3 ملفات (`RecentApplications` و`ApplicationsTable` و`UsersList`)، ممكن يتنقل لمكان مشترك
  - [ ] زرار `+ CREATE USER` بيودّي على `/dashboard/users/new` (مش موجودة، 404)
- [ ] `/dashboard/applications/[applicationId]`
- [ ] `/dashboard/applications/[applicationId]/review`

## 🟢 تصميم وتنضيف (اختياري)

- [ ] `DESIGN-SYSTEM.md` قديم: ناقص Badge (و`neon` و`info` و`warning` و`muted`) وLabel وTextarea، وقرار `<select>` العادي
- [ ] حجم الزراير الكبيرة (`h-12 px-6 shadow-brutal-lg`) متكرر، ممكن يبقى `size="xl"` في `button.tsx`
- [ ] حجم الخانات (`h-12.5 px-4`) متكرر، ممكن يبقى الحجم الافتراضي في `input.tsx`
- [ ] `components/ui/select.tsx` (shadcn) موجود ومحدش بيستخدمه
- [ ] الـ Navbar على الموبايل
- [ ] Dark mode: كلام الـ footer على اليمين (`text-muted-foreground`) هيبقى باهت

## ⚪ Git

- [ ] عمل commit للشغل
