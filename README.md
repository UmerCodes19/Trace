<div align="center">
  <img src="assets/launcher_source/app_logo_jade.png" width="120" alt="Trace Logo" />

  # 🔍 Trace — Campus Lost & Found Ecosystem

  **An AI-powered Lost & Found platform built for Bahria University, connecting mobile reporting, smart item matching, and QR-verified handovers.**

  ![Flutter](https://img.shields.io/badge/Flutter-%E2%89%A53.11.5-0F766E?style=for-the-badge&logo=flutter&logoColor=white)
  ![Express](https://img.shields.io/badge/Express-5.x-134E4A?style=for-the-badge&logo=express&logoColor=white)
  ![Next.js](https://img.shields.io/badge/Next.js-16-0F172A?style=for-the-badge&logo=nextdotjs&logoColor=white)
  ![Gemini AI](https://img.shields.io/badge/Gemini-AI_Matching-0D9488?style=for-the-badge&logo=googlegemini&logoColor=white)

  <p>
    <a href="#-what-is-trace">Overview</a> &bull;
    <a href="#-core-pillars--features">Features</a> &bull;
    <a href="#%EF%B8%8F-architecture--tech-stack">Architecture</a> &bull;
    <a href="#-getting-started">Getting Started</a> &bull;
    <a href="https://trace-landing-omega.vercel.app">Live Portal</a>
  </p>
</div>

---

## 📖 What is Trace?

**Trace** streamlines the recovery of lost and found items on campus. Instead of scattered WhatsApp messages or notice boards, students report lost or found belongings through a Flutter mobile app or Next.js web portal, an Express backend runs Gemini-assisted matching, and verified handovers are completed with QR codes and OTPs.

---

## ✨ Core Pillars & Features

### 1. Cross-Platform Mobile App & Campus Maps
- **Flutter Client (`lib/`):** Built with Riverpod state management, `go_router` navigation, Firebase Authentication, and Lottie empty-state animations.
- **Indoor Floor Maps:** Includes campus map data (`assets/maps/liaquat/`) to pinpoint where items were lost or found.

### 2. Smart AI Item Matching
- **Gemini-Powered Matchmaker:** `backend/services/ai_service.js` and `matchmaker_service.js` use `@google/generative-ai` to compare lost and found item descriptions and surface likely matches.
- **Media Storage:** Item photos are uploaded and served through Cloudinary.

### 3. Secure QR & OTP Handovers
- **Verified Recovery:** Generates QR codes (`qrcode`) and one-time tokens (`otplib`) for in-person item returns.
- **Claim Audit Trail:** Tracks claim requests and handover logs via `claims` and `claim_logs` routes backed by Supabase.

### 4. Web Portal & Discord Bot
- **Web Portal (`website/`):** Next.js 16 + React 19 product portal with GSAP/Lenis animations and Vercel serverless Express routes.
- **Discord Integration (`discord_bot/`):** Companion `discord.js` v14 bot for server notifications and Lost & Found updates.

---

## 🏗️ Architecture & Tech Stack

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

### Tech Stack
- **Mobile:** Flutter (Dart `^3.11.5`), Riverpod, `go_router`, Dio, Firebase Core & Auth
- **Backend:** Node.js, Express 5, Supabase, Firebase Admin, Cloudinary, `@google/generative-ai`, `otplib`, `qrcode`
- **Web Portal:** Next.js 16, React 19, Tailwind CSS v4, GSAP, Framer Motion, Lenis
- **Discord Bot:** `discord.js` v14, Axios

### Repository Structure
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

## 🚀 Getting Started

### Prerequisites
- [Flutter SDK](https://docs.flutter.dev/get-started/install) (`^3.11.5`)
- [Node.js](https://nodejs.org/) (v18+ for `backend/`, `website/`, and `discord_bot/`)

### 1. Mobile App (Flutter)
```bash
git clone https://github.com/UmerCodes19/Trace.git
cd Trace
flutter pub get
flutter run
```

### 2. Backend API (`backend/`)
```bash
cd backend
npm install
cp .env.example .env
```
Configure `PORT`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env` (see [backend/.env.example](backend/.env.example)), then start the server:
```bash
node index.js
```
To run the matching check script:
```bash
npm run test:match
```

### 3. Web Portal (`website/`)
```bash
cd website
npm install
npm run dev
```

### 4. Discord Bot (`discord_bot/`)
```bash
cd discord_bot
npm install
npm start
```
