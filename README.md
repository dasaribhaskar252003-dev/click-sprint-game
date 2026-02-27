# 🚀 Click Sprint

A minimal full-stack browser game built with Next.js App Router.
Deployed-ready and designed to demonstrate both client-side interactivity and server-side API capabilities.

## 🎮 Game Overview

Click Sprint is a 30-second reaction game where players click a moving target as many times as possible before time runs out.

After the game ends:

* Final score is submitted to a backend API
* High score is calculated server-side
* Top 5 leaderboard is returned
* Timestamped response is displayed

---

## ✨ Features

### 🖥 Frontend

* Interactive 30-second click challenge
* Difficulty modes (Easy / Medium / Hard)
* Smooth target movement animations
* Responsive modern dark UI
* Loading state during score submission
* Error handling for API requests

### 🔧 Backend (API Route)

* `/api/score` endpoint
* In-memory score storage
* High score tracking
* Top 5 leaderboard (sorted descending)
* Timestamped score response

---

## 🏗 Tech Stack

* **Next.js (App Router)**
* React (Client & Server Components)
* TypeScript
* CSS / Tailwind (if used)
* Vercel-ready deployment

---

## 📁 Project Structure

```
app/
  page.tsx
  leaderboard/page.tsx
  api/score/route.ts

components/
  Game.tsx
  ScoreBoard.tsx
  Timer.tsx
  ButtonTarget.tsx

lib/
  gameUtils.ts
```

---

## 🚀 Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Run locally

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 🌐 Deployment

This project is optimized for **Vercel**.

1. Push to GitHub
2. Import repository into Vercel
3. Deploy

No environment variables required.

---

## 🧠 Architecture Notes

* Game logic runs entirely on the client.
* Score processing and leaderboard logic run on the server via Next.js API routes.
* Server uses in-memory storage (no database).
* Demonstrates separation of concerns between frontend and backend.

---

## 🎯 Why This Project?

This project showcases:

* Full-stack structure using Next.js
* API route handling
* Client/server component separation
* State management
* Async data handling
* Clean UI design
* Production-ready deployment workflow

---

## 📌 Future Improvements

* Persistent database (PostgreSQL / Prisma)
* Authentication
* Global leaderboard
* Sound effects & enhanced animations

---

## 📄 License

MIT

Tell me your target role.
