require('dotenv').config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});
console.log("Gemini API key loaded:", Boolean(process.env.GEMINI_API_KEY));

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Gemini API key is missing!");
}

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.post('/api/gemini-test', async (req, res) => {
  try {
    const { mood, vibe } = req.body;

    if ((!mood && !vibe) || (mood && vibe)) {
      return res.status(400).json({
        error: "Provide either a mood or a vibe."
      });
    }

    const userInput = mood || vibe;

    const prompt = `
      You are a movie recommendation assistant.

      Understand the user's preferences and return suitable
      movie recommendation criteria.

      User input: ${userInput}

      Return ONLY valid JSON with these fields:
      {
        "genres": [],
        "mood": "",
        "tone": "",
        "keywords": [],
        "endingPreference": ""
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text);

    res.json(result);

  } catch (error) {
    console.error("GEMINI ERROR:", error);

    res.status(500).json({
      error: error.message
    });
  }
});

const genreMap = {
  "Action": 28,
  "Adventure": 12,
  "Animation": 16,
  "Comedy": 35,
  "Crime": 80,
  "Documentary": 99,
  "Drama": 18,
  "Family": 10751,
  "Fantasy": 14,
  "History": 36,
  "Horror": 27,
  "Music": 10402,
  "Mystery": 9648,
  "Romance": 10749,
  "Science Fiction": 878,
  "TV Movie": 10770,
  "Thriller": 53,
  "War": 10752,
  "Western": 37
};

function getGenreIds(genres) {
  return genres
    .map(genre => genreMap[genre])
    .filter(id => id !== undefined);
}

app.post('/api/interpret', async (req, res) => {
  try {
    const { type, value } = req.body;

    if (!['mood', 'vibe'].includes(type) || !value?.trim()) {
      return res.status(400).json({
        error: "Invalid input"
      });
    }

    const prompt = `
      You are the movie mood interpreter for What-to-watch.

      The user has provided their ${type}: "${value}"

      Understand their preferences and return:
      - genres: 2-3 suitable movie genres
      - mood: the emotional experience they want
      - tone: the desired atmosphere
      - keywords: 3-5 relevant movie themes
      - endingPreference: happy, sad, hopeful, ambiguous, or no preference
    

      Do not recommend specific movies.
      Recommend classic movies based on the genre, not necessary the latest movies.
      Interpret the user's preferences accurately.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            genres: {
              type: "ARRAY",
              items: { type: "STRING" }
            },
            mood: { type: "STRING" },
            tone: { type: "STRING" },
            keywords: {
              type: "ARRAY",
              items: { type: "STRING" }
            },
            endingPreference: { type: "STRING" }
          },
          required: [
            "genres",
            "mood",
            "tone",
            "keywords",
            "endingPreference"
          ]
        }
      }
    });

    const preferences = JSON.parse(response.text);

    res.json(preferences);

  } catch (error) {
    console.error("Mood interpretation error:", error.message);

    res.status(500).json({
      error: "Failed to interpret mood"
    });
  }
});

app.get('/', (req, res) => {
  res.send('What-to-watch server is running!');
});

app.get('/api/test', (req, res) => {
  res.json({
    message: "Hello from What-to-watch backend!"
  });
});

app.get("/api/movies/test", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API_KEY}`
    );

    const data = await response.json();

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch movies" });
  }
});

app.post('/api/recommend', (req, res) => {
  const { type, value } = req.body;

  if (!['mood', 'vibe'].includes(type) || !value?.trim()) {
    return res.status(400).json({
      error: "Invalid input"
    });
  }

  res.json({
    message: "Input received successfully!",
    type,
    value
  });
});

app.get('/api/movies/discover-test', async (req, res) => {
  try {
    const genreIds = getGenreIds(["Drama", "Romance"]);

    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.TMDB_API_KEY}&with_genres=${genreIds.join(",")}&sort_by=popularity.desc`
    );

    const data = await response.json();

    res.json(data);

  } catch (error) {
    console.error("TMDB ERROR:", error);

    res.status(500).json({
      error: error.message
    });
  }
});

app.post('/api/recommendations', async (req, res) => {
  try {
    const { mood, vibe } = req.body;

    // Validate input
    if ((!mood && !vibe) || (mood && vibe)) {
      return res.status(400).json({
        error: "Provide either a mood or a vibe."
      });
    }

    const userInput = mood || vibe;

    // Step 1: Ask Gemini to analyse the user's preferences
    const prompt = `
      You are a movie recommendation assistant.

      Analyse the user's preferences and return suitable
      movie recommendation criteria.

      User input: ${userInput}

      Return ONLY valid JSON with these fields:
      {
        "genres": [],
        "mood": "",
        "tone": "",
        "keywords": [],
        "endingPreference": ""
      }
    `;

    let geminiResponse;
    let attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
      try {
        geminiResponse = await ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });

        break;

      } catch (error) {
        attempts++;

        if (error.status !== 503 || attempts >= maxAttempts) {
          throw error;
        }

        console.log(`Gemini busy. Retrying... Attempt ${attempts}`);

        await new Promise(resolve => setTimeout(resolve, 1500 * attempts));
      }
    }

    const preferences = JSON.parse(geminiResponse.text);

    // Step 2: Convert genre names into TMDB IDs
    const genreIds = getGenreIds(preferences.genres);

    if (genreIds.length === 0) {
      return res.status(400).json({
        error: "No valid genres found."
      });
    }

    // Step 3: Fetch matching movies from TMDB
    const params = new URLSearchParams({
      api_key: process.env.TMDB_API_KEY,
      with_genres: genreIds.join("|"),
      sort_by: "popularity.desc",
      include_adult: "false",
      page: "1"
    });

    const tmdbResponse = await fetch(
      `https://api.themoviedb.org/3/discover/movie?${params}`
    );

    if (!tmdbResponse.ok) {
      throw new Error("TMDB request failed.");
    }

    const movies = await tmdbResponse.json();

    // Step 4: Send everything to the frontend
    res.json({
      preferences,
      movies: movies.results
    });

  } catch (error) {
    console.error("RECOMMENDATION ERROR:", error);

    res.status(500).json({
      error: error.message
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});