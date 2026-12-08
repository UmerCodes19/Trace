<div align="center">
  <img src="assets/launcher_source/app_logo_jade.png" width="120" alt="Trace Logo" />

  # Trace

  **AI-powered Lost & Found ecosystem for Bahria University — uniting mobile reporting, Gemini item matching, and QR-verified handovers.**

  ![Flutter](https://img.shields.io/badge/Flutter-%E2%89%A53.11.5-0F766E?style=for-the-badge&logo=flutter&logoColor=white)
  ![Express](https://img.shields.io/badge/Express-5.x-134E4A?style=for-the-badge&logo=express&logoColor=white)
  ![Next.js](https://img.shields.io/badge/Next.js-16-0F172A?style=for-the-badge&logo=nextdotjs&logoColor=white)
  ![Gemini AI](https://img.shields.io/badge/Gemini-AI_Matching-0D9488?style=for-the-badge&logo=googlegemini&logoColor=white)

  <p>
    <a href="#the-campus-ecosystem">Ecosystem</a> &bull;
    <a href="#platform-capabilities">Capabilities</a> &bull;
    <a href="#system-architecture">Architecture</a> &bull;
    <a href="#running-each-service">Setup</a> &bull;
    <a href="https://trace-landing-omega.vercel.app">Live Portal</a>
  </p>
</div>

---

## The Campus Ecosystem

Trace replaces scattered Lost & Found group chats with a unified platform across mobile, web, and Discord. Students submit lost or found reports with photos and campus locations, an Express API runs Gemini-assisted matching, and in-person returns are confirmed through QR codes and one-time tokens.

<div align="center">
  <img src="docs/assets/trace-preview.png" alt="Trace App Preview" width="800" />
</div>

---

## Platform Capabilities

- **Flutter Mobile Client (`lib/`):** Riverpod state management, `go_router` navigation, Firebase Authentication, Lottie empty-state animations, and campus indoor floor maps (`assets/maps/liaquat/`).
- **Gemini Matchmaker (`backend/`):** `ai_service.js` and `matchmaker_service.js` use `@google/generative-ai` to surface likely matches between lost and found posts, with item media hosted on Cloudinary.
- **QR & OTP Handovers:** Generates `qrcode` handover passes and `otplib` verification tokens with claim audit trails (`claims` and `claim_logs`) stored in Supabase.
- **Web Portal (`website/`):** Next.js 16 + React 19 product portal with GSAP/Lenis motion and Vercel serverless Express routes.
- **Discord Bot (`discord_bot/`):** `discord.js` v14 companion bot for server notifications and Lost & Found updates.

---

## System Architecture

```mermaid
flowchart LR
    subgraph Clients["Clients"]
        Mobile["Flutter App (lib/)"]
        Web["Next.js Web Portal (website/)"]
        Discord["Discord Bot (discord_bot/)"]
    end

    subgraph Backend["Express 5 API (backend/)"]
        Routes["Routes (posts, claims, chats, users, admin)"]
        Match["ai_service & matchmaker_service"]
        Auth["Firebase Auth & JWT"]
    end

    subgraph Cloud["Cloud & AI Services"]
        Supa["Supabase"]
        Cloudy["Cloudinary"]
        Gemini["Google Gemini AI"]
    end

    Mobile --> Routes
    Web --> Routes
    Discord --> Routes
    Routes --> Auth
    Routes --> Match
    Match --> Gemini
    Routes --> Supa
    Routes --> Cloudy
```

| Service | Stack |
| :--- | :--- |
| **Mobile** | Flutter (Dart `^3.11.5`), Riverpod, `go_router`, Dio, Firebase Core & Auth |
| **Backend** | Node.js, Express 5, Supabase, Firebase Admin, Cloudinary, `@google/generative-ai`, `otplib`, `qrcode` |
| **Web Portal** | Next.js 16, React 19, Tailwind CSS v4, GSAP, Framer Motion, Lenis |
| **Discord Bot** | `discord.js` v14, Axios |

```text
Trace/
├── lib/                    # Flutter mobile application
├── assets/                 # App logos, Lottie animations, and campus floor maps
├── backend/                # Express 5 REST API, Gemini matching, QR/OTP verification, Dockerfile
├── website/                # Next.js 16 web portal and Vercel serverless API
├── discord_bot/            # Discord.js companion bot
└── pubspec.yaml            # Flutter dependencies
```

---

## Running Each Service

**Prerequisites:** [Flutter SDK](https://docs.flutter.dev/get-started/install) (`^3.11.5`) and [Node.js](https://nodejs.org/) (v18+).

### Mobile App (Flutter)
```bash
git clone https://github.com/UmerCodes19/Trace.git
cd Trace
flutter pub get
flutter run
```

### Backend API (`backend/`)
```bash
cd backend
npm install
cp .env.example .env
```
Set `PORT`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env` (see [backend/.env.example](backend/.env.example)), then run:
```bash
node index.js
# Optional matching check:
npm run test:match
```

### Web Portal (`website/`)
```bash
cd website
npm install
npm run dev
```

### Discord Bot (`discord_bot/`)
```bash
cd discord_bot
npm install
npm start
```
