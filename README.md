# Madhu Sri R — Personal Developer Portfolio

A clean, modern, glassmorphic single-page developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **React Icons**, and **React Scroll**.

## Color System

- **Pale Aqua**: `#B9D9DC`
- **Muted Teal**: `#94B9C1`
- **Dusty Teal**: `#6795A0`
- **Deep Slate Blue**: `#3B5C6B`
- **Dusty Lavender**: `#88799F`
- **Soft Lavender**: `#BBA9D7`
- **Off White**: `#F7F8FA`
- **Dark Slate Footer**: `#101820`

## Required Assets Before Deploying

1. **Original Resume PDF**: Place your exact original resume file at `public/resume.pdf`.
   The Download Resume button triggers `<a href="/resume.pdf" download="Madhu_Sri_Resume.pdf">` directly without modifying or regenerating your PDF.
2. **Profile & Project Screenshots** (located in `public/images/`):
   - `public/images/profile.jpg` (replace anytime with your photograph)
   - `public/images/medianalyze.png`
   - `public/images/heal.png`
   - `public/images/studysnap.png`
   - `public/images/crop-analysis.png`

## Run Locally

```bash
npm install
npm run dev
```

## Contact Form (Resend Serverless API)

The contact form submits to [`/api/contact`](api/contact.js) (a Vercel Serverless Function powered by [Resend](https://resend.com/)).

Create `.env` from `.env.example` (for local testing) and add these **Environment Variables** in **Vercel Project Settings → Environment Variables**:

- `RESEND_API_KEY`: Your private Resend API key (`re_...`)
- `CONTACT_EMAIL`: `madhusriranganathan@gmail.com`
- `FROM_EMAIL`: `Portfolio Contact <onboarding@resend.dev>` (or your verified domain sender)

## Build & Deploy

```bash
npm run build
```

Deploy the `dist/` folder directly to **Vercel** or **Netlify**.
