# ⚡ Study Snap — AI-Powered Flashcard Generator

A modern, full-stack educational platform built to optimize learning efficiency by instantly transforming unstructured lecture notes, articles, and textbooks into organized, interactive flashcard decks.

---

## 🛠️ Tech Stack & Badges

### Frontend

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Axios](https://img.shields.io/badge/axios-%23671ddf.svg?style=for-the-badge&logo=axios&logoColor=white)

### Backend & Database

![NodeJS](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)

### AI Core

![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75FF?style=for-the-badge&logo=googlegemini&logoColor=white)

---

## 🚀 Key Features

* **Intelligent Content Parsing:** Integrated with the **Google Gemini API** using advanced prompt engineering to convert raw text into predictable, structured JSON schemas.
* **Fluid 3D Animations:** Implements an interactive flip-card layout built with **Tailwind CSS 3D transforms** and custom perspective utilities for an engaging study experience.
* **Persistent Library Storage:** Securely saves generated study material dynamically across relational MongoDB collections via an **Express REST API**.
* **Modern Glassmorphic UI:** Features an immersive dark theme utilizing translucent overlays, smooth transitions, and glowing visual cues tailored for extended study sessions.

---

## 💻 Local Installation & Setup

### 1. Repository Initialization

```bash
git clone [https://github.com/YOUR_USERNAME/study-snap.git](https://github.com/YOUR_USERNAME/study-snap.git)
cd study-snap

```

### 2. Backend Environment Config

Navigate into the `server/` directory and configure your environmental variables:

```bash
cd server
npm install

```

Create a `.env` file in the `server` folder root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key

```

Start the backend microservice:

```bash
npm run dev

```

### 3. Frontend Compilation

Navigate into the `client/` directory, install system assets, and launch the Vite bundler:

```bash
cd ../client
npm install
npm run dev

```

---

## 📂 Architecture Overview

```text
study-snap/
├── client/                 # React Single Page Application (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI elements (Navbar, Flashcard)
│   │   ├── pages/          # Layout modules (Home, Dashboard)
│   │   └── index.css       # Core Tailwind configuration & global dark theme
├── server/                 # Express Server (Node.js REST API)
│   ├── controllers/        # Logical layer (AI parsing, database management)
│   ├── models/             # Mongoose database schemas
│   ├── routes/             # API routing endpoints
│   └── .env                # Protected local secrets (git ignored)
└── .gitignore              # Global repository ignore registry

```

---

## 🔮 Future Development Path

* [ ] Implement secure User Authentication (JWT cookie-based sessions).
* [ ] Add explicit CRUD capabilities to update or delete individual flashcards inside a deck.
* [ ] Integrate native deck exporting directly into standard formats like Anki (.apkg) or printable PDFs.
