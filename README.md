# Nelius Ndung'u — Portfolio

A personal portfolio website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.  
Designed with a lilac colour scheme, inspired by bold editorial portfolio layouts.

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Deploy to Vercel

### Option 1 — Vercel CLI (fastest)
```bash
npm i -g vercel
vercel
```
Follow the prompts — it auto-detects Next.js.

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Next.js — just click **Deploy** ✅

---

## 🗂 Project Structure

```
src/
  app/
    globals.css       ← global styles + animations
    layout.tsx        ← root layout + metadata
    page.tsx          ← assembles all sections
  components/
    Navbar.tsx
    Hero.tsx
    About.tsx
    Experience.tsx
    Projects.tsx
    Hackathons.tsx
    Contact.tsx
    Footer.tsx
public/
  cv.pdf              ← add your CV here for the download button
```

---

## 🎨 Customisation

- **Colours**: Edit `tailwind.config.js` — the `lilac` palette and CSS variables in `globals.css`
- **Content**: Each component has a data array at the top — just edit the values
- **CV Download**: Drop your `cv.pdf` into the `/public` folder
- **Social links**: Update `href` values in `Hero.tsx` and `Footer.tsx` with real URLs
- **Profile photo**: In `Hero.tsx`, replace the `NN` initials blob with an `<Image>` tag pointing to your photo in `/public`

---

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Playfair Display + DM Sans](https://fonts.google.com/) via Google Fonts
