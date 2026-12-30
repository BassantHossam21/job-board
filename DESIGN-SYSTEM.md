# Neo-Brutalism Design System

ستايل أبيض وأسود، ومعاهم أخضر نيون. حدود سودا تقيلة، وظلال حادة من غير blur، وحواف حادة، وخط عريض.

مبني على **Next.js + Tailwind CSS v4 + shadcn/ui** (ستايل `base-nova`، يعني مكوّنات Base UI).

---

## الفكرة الأساسية

| المكان | فيه إيه |
|---|---|
| `app/globals.css` | **القيم:** الألوان والظلال والحواف والخطوط |
| `components/ui/*.tsx` | **الشكل:** كل مكوّن بيستخدم القيم دي في الـ variants بتاعته |
| الصفحات | بتختار المكوّن والـ variant بالاسم بس، **من غير أي ألوان** |

---

## تطبيقه على مشروع جديد (بالترتيب)

1. اعملي `npx shadcn@latest init`
2. نزّلي المكوّنات: `npx shadcn@latest add button card input`
3. طبّقي الملفات اللي تحت بالترتيب: `globals.css` ثم `layout.tsx` ثم ملفات `components/ui/`

---

## 1. `app/globals.css`

### أ. في `@theme inline`

**الخطوط:** غيّري السطور الموجودة:
```css
--font-sans: var(--font-space-grotesk);
--font-mono: var(--font-jetbrains-mono);
--font-heading: var(--font-space-grotesk);
```

**ضيفي في آخره:**
```css
/* ألوان جديدة */
--color-destructive-foreground: var(--destructive-foreground);
--color-warning: var(--warning);
--color-warning-foreground: var(--warning-foreground);
--color-info: var(--info);
--color-info-foreground: var(--info-foreground);
--color-neon: var(--neon);
--color-neon-foreground: var(--neon-foreground);

/* ظلال حادة من غير blur */
--shadow-brutal: 4px 4px 0 0 var(--foreground);        /* shadow-brutal */
--shadow-brutal-lg: 6px 6px 0 0 var(--foreground);     /* shadow-brutal-lg: وقت الـ hover */
--shadow-brutal-accent: 4px 4px 0 0 var(--accent);     /* shadow-brutal-accent: وقت الـ focus في الـ Input */
```

### ب. `:root` (الوضع الفاتح)

بدّلي القيم دي (وسيبي `chart-*` زي ما هي):
```css
:root {
  --background: oklch(1 0 0);                  /* أبيض */
  --foreground: oklch(0 0 0);                  /* أسود */
  --card: oklch(1 0 0);
  --card-foreground: oklch(0 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0 0 0);
  --primary: oklch(0 0 0);                     /* الزرار الأساسي: أسود */
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.97 0 0);                /* رمادي فاتح */
  --secondary-foreground: oklch(0 0 0);
  --muted: oklch(0.954 0 0);
  --muted-foreground: oklch(0.51 0 0);
  --accent: oklch(0.732 0.249 142.5);          /* أخضر #00CC00 */
  --accent-foreground: oklch(0 0 0);
  --destructive: oklch(0.628 0.258 29.2);      /* أحمر #FF0000 */
  --destructive-foreground: oklch(1 0 0);
  --border: oklch(0 0 0);                      /* الحدود: أسود */
  --input: oklch(0 0 0);
  --ring: oklch(0.732 0.249 142.5);            /* الـ focus: أخضر */
  --radius: 0rem;                              /* حواف حادة */

  /* ألوان جديدة */
  --warning: oklch(0.841 0.173 84.2);          /* أصفر #FFBF00 */
  --warning-foreground: oklch(0 0 0);
  --info: oklch(0.533 0.26 262.6);             /* أزرق #0055FF */
  --info-foreground: oklch(1 0 0);
  --neon: oklch(0.732 0.249 142.5);            /* أخضر */
  --neon-foreground: oklch(0 0 0);

  /* الـ sidebar: أسود، والعنصر المختار أخضر */
  --sidebar: oklch(0 0 0);
  --sidebar-foreground: oklch(1 0 0);
  --sidebar-primary: oklch(0.732 0.249 142.5);
  --sidebar-primary-foreground: oklch(0 0 0);
  --sidebar-accent: oklch(0.27 0 0);
  --sidebar-accent-foreground: oklch(1 0 0);
  --sidebar-border: oklch(0.371 0 0);
  --sidebar-ring: oklch(0.732 0.249 142.5);
}
```

### ج. `.dark` (الوضع الغامق)

بدّلي القيم دي، وشيلي علب `sidebar-*` من `.dark` عشان تفضل بقيم `:root`:
```css
.dark {
  --background: oklch(0.158 0 0);              /* رمادي غامق جداً */
  --foreground: oklch(1 0 0);                  /* أبيض */
  --card: oklch(0.193 0 0);
  --card-foreground: oklch(1 0 0);
  --popover: oklch(0.193 0 0);
  --popover-foreground: oklch(1 0 0);
  --primary: oklch(1 0 0);                     /* الزرار الأساسي: أبيض */
  --primary-foreground: oklch(0 0 0);
  --secondary: oklch(0.27 0 0);
  --secondary-foreground: oklch(1 0 0);
  --muted: oklch(0.27 0 0);
  --muted-foreground: oklch(0.683 0 0);
  --accent: oklch(0.732 0.249 142.5);
  --accent-foreground: oklch(0 0 0);
  --destructive: oklch(0.628 0.258 29.2);
  --border: oklch(1 0 0);                      /* الحدود: أبيض */
  --input: oklch(1 0 0);
  --ring: oklch(0.732 0.249 142.5);
}
```

> **ليه `oklch` ومش HSL؟** مكوّنات shadcn الجديدة بتستخدم الألوان في حسابات زي `color-mix`، والحسابات دي محتاجة اللون مكتوب كامل.

---

## 2. `app/layout.tsx`

بدّلي خطوط Geist بالخطين دول:

```tsx
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// في <html>:
className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
```

> ما تستخدميش `@import url(...)` من Google في CSS. `next/font` أسرع، والكلام ما بينطّش وهو بيحمّل.

---

## 3. `components/ui/button.tsx`

**ضيفي فوق `buttonVariants`:**
```ts
// حد أسود تقيل + ظل حاد + حركة لما تقفي عليه وتدوسي
const brutal =
  "border-3 border-border font-bold shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
```

**وبدّلي الـ variants دي:**
```ts
default:     `${brutal} bg-primary text-primary-foreground`,
outline:     `${brutal} bg-background text-foreground`,
secondary:   `${brutal} bg-secondary text-secondary-foreground`,
neon:        `${brutal} bg-neon text-neon-foreground`,          // جديد
destructive: `${brutal} bg-destructive text-destructive-foreground`,
// ghost و link: زي ما هما
```

الاستخدام:
```tsx
<Button>Save</Button>                    {/* أسود */}
<Button variant="neon">Apply</Button>    {/* أخضر */}
<Button variant="outline">Cancel</Button>
<Button variant="destructive">Delete</Button>
```

---

## 4. `components/ui/card.tsx`

| الجزء | بدّلي | بـ |
|---|---|---|
| `Card` | `ring-1 ring-foreground/10` | `border-3 border-border shadow-brutal` |
| `CardTitle` | `font-medium` | `font-bold` |
| `CardFooter` | `border-t` | `border-t-3 border-border` |

---

## 5. `components/ui/input.tsx`

| بدّلي | بـ |
|---|---|
| `h-8` | `h-10` |
| `border` | `border-3` |
| `bg-transparent` | `bg-background` |
| `px-2.5` | `px-3` |
| `text-base` | `font-mono text-base` |
| `focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50` | `focus-visible:shadow-brutal-accent` |
| `dark:bg-input/30` | (شيليه) |

وقت الـ focus: الحد يفضل أسود، ويظهر ورا الخانة ظل أخضر حاد.

الـ Label فوق الخانة:
```tsx
<label htmlFor="search" className="text-xs font-bold uppercase">Search</label>
<Input id="search" />
```

---

## القواعد

### الحد والظل
| الحاجة | حد `border-3` | ظل `shadow-brutal` | حركة hover |
|---|---|---|---|
| Button | ✅ | ✅ | ✅ |
| Card, Dialog, Popover | ✅ | ✅ | ❌ |
| Input, Select, Textarea | ✅ | ❌ (الظل الأخضر وقت الـ focus بس) | ❌ |
| Badge | ✅ | ❌ | ❌ |

### الألوان
| اللون | العلبة | بيتستخدم في |
|---|---|---|
| ⚫ أسود | `primary` | الزرار الأساسي |
| 🟢 أخضر | `neon` و`accent` | الأكشن المهم، والتمييز، والـ focus |
| 🔴 أحمر | `destructive` | الحذف والأخطاء |
| 🟡 أصفر | `warning` | التحذيرات، وحالة "Under Review" |
| 🔵 أزرق | `info` | المعلومات، وحالة "Interview" |

### ممنوع
- ❌ الألوان المباشرة زي `bg-red-600` و`text-white`. استخدمي `bg-primary` و`text-primary-foreground`
- ❌ `rounded-full` و`rounded-xl`. الحواف بتيجي من `--radius`
- ❌ ظلال فيها blur زي `shadow-md` و`shadow-lg`
- ❌ كلاسات CSS بتتلزق على كل عنصر زي `.brutal-shadow`. الشكل بيتكتب مرة واحدة في ملف المكوّن

### الأسماء
- اسم اللون بيوصف **الاستخدام** مش اللون: `success` مش `green`
- كل لون ليه علبة `-foreground` معاه للكلام اللي عليه

---

## لما تنزّلي مكوّن جديد

1. `npx shadcn@latest add <name>`
2. ⚠️ لو سألك يكتب فوق `button.tsx` أو أي ملف عدّلتيه، جاوبي **No**
3. افتحي ملف المكوّن في `components/ui/`، واسألي نفسك:
   - **صندوق؟** بدّلي `border` بـ `border-3 border-border`، و`ring-*` أو `shadow-*` بـ `shadow-brutal`
   - **بيتداس؟** استخدمي `brutal` زي الزرار
   - **خانة كتابة؟** `border-3` و`focus-visible:shadow-brutal-accent`
4. المكوّن هياخد الألوان والحواف الحادة لوحده من `globals.css`

---

## لسه ما اتعملش

- [ ] العناوين `h1`–`h6` كابيتال وعريضة في `@layer base`
- [ ] مكوّن Label
- [ ] Badge وحالات الطلبات (submitted, review, shortlist, rejected, interview)
