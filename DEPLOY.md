# Vercel'ga Deploy Qilish Qo'llanmasi

## Usul 1: GitHub orqali (Tavsiya etiladi) 🚀

### 1-qadam: GitHub'ga kodni yuklash

```bash
# Git repository'ni boshlash (agar hali qilmagan bo'lsangiz)
git init

# Barcha fayllarni qo'shish
git add .

# Commit qilish
git commit -m "Initial commit: Siberian Wellness landing page"

# GitHub'da yangi repository yaratish va remote qo'shish
git remote add origin https://github.com/YOUR_USERNAME/birthday-landing.git
git branch -M main
git push -u origin main
```

### 2-qadam: Vercel'ga kirish

1. [vercel.com](https://vercel.com) ga kiring
2. "Sign Up" tugmasini bosing
3. GitHub akkauntingiz orqali ro'yxatdan o'ting
4. GitHub'ni Vercel'ga ulang (agar kerak bo'lsa)

### 3-qadam: Yangi loyiha yaratish

1. Vercel dashboard'da "Add New..." → "Project" ni tanlang
2. GitHub repository'ni tanlang: `birthday-landing`
3. "Import" tugmasini bosing

### 4-qadam: Konfiguratsiya

Vercel avtomatik ravishda Next.js loyihasini aniqlaydi:
- **Framework Preset**: Next.js
- **Root Directory**: `./` (default)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)

### 5-qadam: Environment Variables (Agar kerak bo'lsa)

Agar environment variables kerak bo'lsa, ularni qo'shing:
- Environment Variables bo'limiga o'ting
- Key va Value ni kiriting
- "Deploy" tugmasini bosing

### 6-qadam: Deploy qilish

1. "Deploy" tugmasini bosing
2. Vercel loyihani build qiladi va deploy qiladi
3. Bir necha daqiqadan keyin loyiha muvaffaqiyatli deploy qilinadi
4. Sizga berilgan URL orqali loyihani ko'rishingiz mumkin

---

## Usul 2: Vercel CLI orqali (Terminal) 💻

### 1-qadam: Vercel CLI'ni o'rnatish

```bash
npm i -g vercel
```

### 2-qadam: Vercel'ga login qilish

```bash
vercel login
```

### 3-qadam: Deploy qilish

```bash
# Production'ga deploy qilish
vercel --prod

# Yoki faqat preview deploy qilish
vercel
```

### 4-qadam: Environment Variables qo'shish (Agar kerak bo'lsa)

```bash
vercel env add VARIABLE_NAME
```

---

## Muhim Eslatmalar ⚠️

### Video fayl hajmi

Vercel'da video fayllar uchun cheklovlar bor:
- **Free plan**: 100MB gacha fayllar
- **Pro plan**: 4.5MB gacha fayllar (lekin CDN orqali)

Agar `vid.MP4` fayli katta bo'lsa:
1. Video'ni optimize qiling yoki siqilgan versiyasini ishlating
2. Yoki video'ni Cloudinary, AWS S3, yoki boshqa CDN'ga yuklang
3. Video URL'ni kodda o'zgartiring

### Build xatolari

Agar build paytida xatolar bo'lsa:
1. `next.config.mjs` da `ignoreDuringBuilds: true` qo'shilgan
2. TypeScript xatolari e'tiborga olinmaydi
3. Build log'larni tekshiring

### Image optimizatsiyasi

`next.config.mjs` da `images: { unoptimized: true }` qo'shilgan, bu Vercel'da ishlashi uchun.

---

## Tekshirish ✅

Deploy qilingandan keyin:

1. ✅ Sayt ishlayotganini tekshiring
2. ✅ Video o'ynayotganini tekshiring
3. ✅ Rasmlar yuklanayotganini tekshiring
4. ✅ Countdown timer ishlayotganini tekshiring
5. ✅ Responsive dizayn ishlayotganini tekshiring (mobil, planshet, desktop)

---

## Custom Domain qo'shish 🌐

1. Vercel dashboard'da loyihani oching
2. "Settings" → "Domains" ga o'ting
3. Domain nomini kiriting
4. DNS sozlamalarini qiling (Vercel ko'rsatmalari bo'yicha)

---

## Qo'shimcha Ma'lumot 📚

- [Vercel Dokumentatsiyasi](https://vercel.com/docs)
- [Next.js Deploy Qo'llanmasi](https://nextjs.org/docs/deployment)
- [Vercel CLI Dokumentatsiyasi](https://vercel.com/docs/cli)

---

## Muammo yuz berganda 🔧

1. **Build xatosi**: `npm run build` ni local'da ishga tushiring va xatolarni tekshiring
2. **Video ishlamaydi**: Video fayl hajmini tekshiring va optimize qiling
3. **Rasmlar yuklanmaydi**: `public` papkasida fayllar borligini tekshiring
4. **404 xatosi**: `next.config.mjs` sozlamalarini tekshiring

---

**Omad! 🎉**

