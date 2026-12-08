<div align="center">
  <img src="assets/launcher_source/app_logo_jade.png" alt="Trace" width="120" />
  <h1>Trace</h1>
  <p><strong>AI-powered Lost &amp; Found ecosystem for campus item reporting, matching, and verified handover.</strong></p>
  <p>Flutter &middot; Express 5 &middot; Next.js 16 &middot; Supabase &middot; Firebase &middot; Gemini AI &middot; <a href="https://trace-landing-omega.vercel.app">Live Portal</a></p>
</div>

---

## Overview

Trace streamlines campus Lost & Found recovery across mobile, web, and Discord. Users report lost or found items in the Flutter app or web portal, an Express backend runs Gemini-assisted item matching and notifications, and item handovers are verified with generated QR codes and OTPs.

---

## Key Features

- **Cross-Platform Mobile App**: Flutter client (`lib/`) with Riverpod state management, `go_router` navigation, Firebase Authentication, and campus indoor floor maps (`assets/maps/liaquat/`).
- **AI Item Matching**: Express backend (`backend/services/ai_service.js`, `matchmaker_service.js`) using `@google/generative-ai` to match lost and found reports.
- **QR & OTP Handover Verification**: Generates QR codes (`qrcode`) and time-based tokens (`otplib`) with claim audit logs (`claim_logs`).
- **Web Portal & Serverless API**: Next.js 16 web application (`website/`) with Vercel serverless Express routes.
- **Discord Bot Integration**: Companion `discord.js` bot (`discord_bot/bot.js`) for server notifications and Lost & Found updates.

---

## Architecture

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

### Repository Structure

```text
Trace/
├── lib/                    # Flutter mobile application (Riverpod, go_router, Firebase Auth)
├── assets/                 # App logos, Lottie animations, and campus floor maps
├── backend/                # Express 5 REST API, Gemini matching, QR/OTP verification, Dockerfile
├── website/                # Next.js 16 web portal and Vercel serverless API
├── discord_bot/            # Discord.js companion bot
└── pubspec.yaml            # Flutter dependencies
```

---

## Tech Stack

| Component | Technologies |
| :--- | :--- |
| **Mobile** | Flutter (Dart `^3.11.5`), Riverpod, `go_router`, Dio, Firebase Core & Auth |
| **Backend** | Node.js, Express 5, Supabase, Firebase Admin, Cloudinary, `@google/generative-ai`, `otplib`, `qrcode` |
| **Web Portal** | Next.js 16, React 19, Tailwind CSS v4, GSAP, Framer Motion, Lenis |
| **Bot** | `discord.js` v14, Axios |

---

## Getting Started

### Prerequisites

- **Flutter SDK** (Dart `^3.11.5`)
- **Node.js** (v18+ for `backend/`, `website/`, and `discord_bot/`)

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

Configure `PORT`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env` (see [backend/.env.example](backend/.env.example)), then run:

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
