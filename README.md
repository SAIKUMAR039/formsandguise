# Forms & Guise — Official Luxury Website (TanStack Start SSR)

> **Public Website for Forms & Guise (Dubai, UAE)**  
> **URL:** [https://formsandguise.com](https://formsandguise.com) | [https://formsandguise.vercel.app](https://formsandguise.vercel.app)  
> **Tech Stack:** TanStack Start (SSR), Nitro, React 19, TypeScript, Tailwind CSS, Lucide Icons, Nodemailer SMTP.

---

## 🌟 Overview

The `formsandguise` directory contains the full public-facing web platform for Forms & Guise. It showcases ultra-luxury architectural door systems and Italian handcrafted hardware across 9 official divisions:
1. **Concealed Doors (1.0)**: Filomuro wooden flush doors, pivot systems, and acoustic flush doors up to 3400mm ceiling height.
2. **Sliding Systems (2.0)**: Minimalist slimline sliding, synchronized sliding, and pocket door configurations.
3. **Shower Partitions (3.0)**: Frameless architectural shower enclosures with high-tolerance PVD hinges.
4. **Glass Doors (4.0)**: Acoustic glass swing doors, pivot systems, and framed glass partitions.
5. **Modular Systems (5.0)**: Modular fluted glass wall partitions and room dividers.
6. **Armadio Wardrobe Systems (6.0)**: Luxury walk-in wardrobe systems with integrated LED extrusions and leather accents.
7. **Door Hardware (7.0)**: Solid forged Italian brass lever handles (EXA, SAGEV, SLY, PLANA, HEX, PENTAGONO), neoclassical handcrafted levers (VENEZIA, ANGELICA), architectural pull handles (TORINO), and 3D concealed invisible hinges (ANS-3D).
8. **Glass Hardware (8.0)**: Hydraulic patch fittings, shower hinges, floor springs, and architectural glass locks.
9. **Special Applications (9.0)**: Acoustic glass pods, security partitions, and bespoke architectural solutions.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js v18+ (tested on Node v20/v24)
- npm v10+

### 2. Install Dependencies
```bash
cd formsandguise
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Configure your SMTP settings for contact form submissions:
```ini
PORT=3000
NODE_ENV=production

# Admin Portal Master Authentication
ADMIN_PASSWORD=formsandguise2026
DATABASE_DIR=./data

# Nodemailer SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@formsandguise.com
SMTP_PASS=your-google-app-password
SMTP_FROM="Forms & Guise" <info@formsandguise.com>
NOTIFICATION_EMAIL=info@formsandguise.com
```

### 4. Running Locally
```bash
# Start development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Build & Deployment

```bash
# Build the production SSR bundle via Vite and Nitro
npm run build

# Start the production SSR server
npm run start
```

### Deploying with PM2
```bash
pm2 start .output/server/index.mjs --name "fg-website" --env PORT=3000
```

---

## 🔗 Route Structure & Query Resolution

All product pages use file-based routing with dynamic subcategory and model query parameter support:
- `/products`: Main Catalogue Overview with interactive category filters.
- `/products/:category/:subId`: Subcategory overview (e.g. `/products/door-hardware/7.1`).
- `/products/:category/:subId?model=:modelId`: Specific hardware model focus (e.g. `/products/door-hardware/7.1?model=sagev`, `/products/door-hardware/7.3?model=torino`).
- `/contact`: Interactive Contact Hub with Nodemailer form submission and showroom appointment booking.
- `/admin`: Administrative management portal for inquiries and settings.
