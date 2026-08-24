# Tummy — Marketing & Legal Website

Production-ready landing website and public legal pages for **Tummy** (`tummy.health`), the simple baby-care tracking app for parents and caregivers.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18.x or later
- npm 9.x or later

### 2. Local Development
```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 Project Configuration

All central configuration settings (App Store link, support email, site domain, metadata) are stored in one central file:

👉 **[`src/lib/config.ts`](file:///src/lib/config.ts)**

```typescript
export const siteConfig = {
  name: 'Tummy',
  domain: 'tummy.health',
  url: 'https://tummy.health',
  appStoreUrl: 'https://apps.apple.com/us/app/tummy-baby-health-monitor/id6798495298', // Change App Store Link Here
  supportEmail: 'support@tummy.health',                                       // Change Support Email Here
  copyrightYear: 2026,
  // ...
};
```

---

## 🖼 Updating App Screenshots & Logo

All visual assets reside in the `public/` folder:

- **App Icon**: `public/app-icon.png` (1024x1024 PNG)
- **Primary Hero Screenshot**: `public/screenshots/home.png`
- **Sessions Showcase**: `public/screenshots/sessions.png`
- **Growth Showcase**: `public/screenshots/growth.png`
- **More Settings Showcase**: `public/screenshots/more.png`

To update screenshots, simply overwrite the `.png` files in `public/screenshots/` with high-resolution iOS screenshots (suggested aspect ratio ~9:19.5, e.g., 473x1024 or 1170x2532).

---

## 📄 Legal & Support Pages

You can update content for public/legal pages directly in these files:

- **Privacy Policy**: [`src/app/privacy/page.tsx`](file:///src/app/privacy/page.tsx)
- **Terms of Use**: [`src/app/terms/page.tsx`](file:///src/app/terms/page.tsx)
- **Support & FAQ**: [`src/app/support/page.tsx`](file:///src/app/support/page.tsx)
- **Account Deletion**: [`src/app/delete-account/page.tsx`](file:///src/app/delete-account/page.tsx)

---

## 📦 Production Build & Testing

To generate a static production build locally:

```bash
npm run build
```

This compiles static HTML, CSS, and JS assets into the `out/` directory.

---

## 🚢 Deployment with GitHub Actions

The repository includes an automated GitHub Actions deployment workflow:

👉 **[`.github/workflows/deploy.yml`](file:///.github/workflows/deploy.yml)**

### How it works:
1. Every push to the `main` or `master` branch triggers the GitHub Action.
2. The action automatically installs dependencies (`npm ci`), runs `npm run build`, and deploys the generated `out/` folder to **GitHub Pages**.

### Setting up GitHub Pages:
1. In your GitHub repository, go to **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. Push your code, and GitHub Actions will automatically deploy `tummy.health`!
