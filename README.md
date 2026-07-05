# Lewis Bwisa Mutonyi — Personal Brand Website

**Stack:** React · TypeScript · Vite · Tailwind CSS · Framer Motion

---

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → /dist
npm run preview    # preview the production build
```

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav with mobile menu + theme toggle
│   │   ├── Footer.tsx          # Footer with socials & links
│   │   └── Layout.tsx          # Page wrapper
│   ├── sections/
│   │   ├── Hero.tsx            # Animated hero with TypeAnimation
│   │   ├── MetricsSection.tsx  # Animated CountUp metric cards
│   │   ├── ExpertiseSection.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ContactCTA.tsx
│   └── ui/
│       ├── SectionHeader.tsx   # Reusable animated section heading
│       ├── MetricCard.tsx      # Animated number card
│       └── ProjectCard.tsx     # Project display card
├── pages/
│   ├── Home.tsx
│   ├── About.tsx               # Skills dashboard
│   ├── Experience.tsx          # Timeline
│   ├── Portfolio.tsx           # Filterable project grid
│   ├── Services.tsx            # Service cards + process
│   ├── Entrepreneurship.tsx    # AgriTech ventures
│   └── Contact.tsx             # Form + contact methods
├── data/
│   └── index.ts                # ALL CONTENT IS HERE — edit this
├── hooks/
│   └── useTheme.ts             # Dark/light mode
└── App.tsx                     # Router
```

---

## Customization

### 1. Update Your Content
Everything lives in **`src/data/index.ts`**. Edit:
- `personalInfo` — name, email, LinkedIn, GitHub, WhatsApp, resume URL
- `metrics` — your achievement numbers
- `experiences` — job history
- `projects` — portfolio items (add GitHub/demo links)
- `services` — what you offer + pricing
- `certifications` — your certs
- `testimonials` — client quotes

### 2. Set Up the Contact Form (Formspree)
1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — you'll get an endpoint like `https://formspree.io/f/abcdefgh`
3. In `src/pages/Contact.tsx`, replace:
   ```ts
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
   ```

### 3. Add Your Profile Photo
Replace the gradient "L" avatar:
```tsx
// In src/pages/About.tsx, replace the avatar div with:
<img src="/profile.jpg" alt="Lewis Mutonyi" className="w-28 h-28 rounded-2xl object-cover mx-auto mb-6" />
```
Put `profile.jpg` in `/public/`.

### 4. Add Your Resume
Put your resume PDF at `/public/lewis-mutonyi-resume.pdf`

### 5. Add Real Project Screenshots
In `ProjectCard.tsx`, replace the placeholder div with:
```tsx
<img src={project.screenshot} alt={project.title} className="w-full h-36 object-cover" />
```
Add a `screenshot` field to each project in `data/index.ts`.

---

## Deployment

### Vercel (Recommended — free, fastest)
```bash
npm i -g vercel
vercel          # follow prompts, auto-detects Vite
```
Or connect your GitHub repo at [vercel.com](https://vercel.com) — it auto-deploys on every push.

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```
Or drag-drop the `/dist` folder at [app.netlify.com](https://app.netlify.com/drop).

### AWS Amplify
1. Push to GitHub
2. Go to AWS Amplify → New App → Connect repo
3. Build settings auto-detected; deploy

---

## SEO Checklist
- [ ] Update meta title/description in `index.html`
- [ ] Replace Open Graph image at `/public/og-image.jpg` (1200×630px)
- [ ] Update `og:url` with your real domain
- [ ] Submit sitemap to Google Search Console
- [ ] Update structured data `@Person` with real links

---

## Performance
Production build is ~385KB JS (120KB gzipped) — well within budget for a portfolio site.
All animations respect `prefers-reduced-motion` via Framer Motion defaults.
