# 🎬 What to Watch

### Every mood has a movie, and every night has a story.

**What to Watch** is a mood-based movie recommendation web application that helps you discover films based on how you feel.

Not sure what to watch tonight? Describe your mood or pick a vibe, and let AI find your next movie.

---
## Live demo- https://what-to-watch-frontend.vercel.app/

## Screenshots
![homepage](/public/ss1.png)
![recommendation page](/public/ss2.png)

## ✨ Features

- **Mood-based recommendations:** Describe how you're feeling in your own words.
- **Vibe selection:** Choose from predefined moods like *Need a Good Cry*, *Mind Bending*, *Something Romantic*, or *Surprise Me*.
- **AI-powered interpretation:** Google Gemini understands your mood and translates it into movie preferences.
- **Movie discovery:** Fetches relevant movies using the TMDB API.
- **Movie details:** Explore posters, release years, genres, and descriptions.
- **Discover more:** Browse recommendations four movies at a time.
- **Interactive UI:** A scrapbook-inspired interface with paper textures, handwritten typography, and subtle animations.

---

## 🛠️ Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**APIs**
- Google Gemini API
- The Movie Database (TMDB) API

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/what-to-watch.git
cd what-to-watch
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory.

Add your API keys:

```env
GEMINI_API_KEY=your_gemini_api_key
TMDB_API_KEY=your_tmdb_api_key
```

Never commit your actual API keys to GitHub.

### 5. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a separate terminal from the project root:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 🎞️ How It Works

1. Enter your mood or select a predefined vibe.
2. Google Gemini interprets your input.
3. The backend converts the interpreted preferences into TMDB genre filters.
4. TMDB returns matching movies.
5. Explore four recommendations at a time and discover more.

---

## 🔑 API References

- [Google Gemini API](https://ai.google.dev/)
- [TMDB API](https://developer.themoviedb.org/)

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

## 🌱 Future Improvements

- More advanced recommendation filtering.
- Improved movie discovery and pagination.
- Movie details and ratings.
- Watchlist functionality.
- Enhanced animations and transitions.

---

## 👨‍💻 Author

Built with curiosity, creativity, and a love for cinema.

**What to Watch** — Find your next favourite film.
