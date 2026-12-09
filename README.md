# Livpure Pin-Code Health

Mobile-first lead-generation web app demo for **Livpure** that lets Indian households check indicative water TDS (ppm), 12-month seasonal AQI trends, and the right Livpure purifier or Livpure Smart rental plan for their pin code.

> **Demo built by Lakshay Papneja**

## Features

- **Instant Pin-Code Lookup:** Uses the public India Post API (`api.postalpincode.in`) with a built-in prefix fallback so it never breaks offline.
- **Indicative Water TDS & Colour Band:** Shows ppm reading across **Good (<300)**, **Hard (300–600)**, and **Unsafe (600+)** bands with a visual meter.
- **12-Month Seasonal AQI Chart:** Interactive SVG trend chart across Jan–Dec. Supports live AQI enrichment via **WAQI** when `NEXT_PUBLIC_WAQI_TOKEN` is configured, gracefully falling back to `src/data/cities.json`.
- **Smart Product Matching:** Recommends a specific **Livpure Smart Rental Plan** and **Buy Purifier** option per TDS band, plus a HEPA Air Purifier add-on for high-AQI cities.
- **Lead-Gen Modal + WhatsApp Fallback:** "Book a free water test" form (Name, Phone, Pin Code, Society Name) with pre-filled WhatsApp click-to-chat fallback.
- **Shareable Image Card:** Client-side HTML5 Canvas generator creates a 1080×1080 PNG area score card with Web Share API + PNG download.
- **30 Static SEO City Pages:** Pre-rendered pages at `/water-quality/[city]` (e.g. `/water-quality/gurgaon`, `/water-quality/bengaluru`, `/water-quality/mumbai`) plus a `/water-quality` directory.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional Live AQI Key

Copy `.env.example` to `.env.local` and add a free token from [aqicn.org/data-platform/token](https://aqicn.org/data-platform/token/):

```bash
cp .env.example .env.local
```

## Deploy to GitHub Pages

1. Push this folder as a GitHub repository (`main` branch).
2. In your GitHub repo settings, go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically builds the static export (`out/`) with the correct `basePath` and deploys it live.
4. *(Optional)* Add `NEXT_PUBLIC_WAQI_TOKEN` and `NEXT_PUBLIC_WHATSAPP_NUMBER` in **Settings → Secrets and variables → Actions**.
