import React from 'react'
import HandDrawn from './components/HandDrawn';
import { useState } from 'react';

const App = () => {
  const [mood, setMood] = useState("");
  const [selectedVibe, setSelectedVibe] = useState("");
  const [movies, setMovies] = useState([]);
  const [currentBatch, setCurrentBatch] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const sendRecommendation = async (payload) => {
    setShowResults(true);
    setLoading(true);
    try {
      const response = await fetch('https://what-to-watch-backend.vercel.app/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      console.log("Response received:", response.status);

      const data = await response.json();

      console.log("Status:", response.status);
      console.log("Response:", data);

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMovies(data.movies);
      setCurrentBatch(0);


    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      setLoading(false);
    }
  };

  const testInterpretation = async () => {
    try {
      const response = await fetch('https://what-to-watch-backend.vercel.app/api/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: "mood",
          value: "I've had a rough day. I want something emotional but with a happy ending."
        })
      });

      const data = await response.json();

      console.log(data);

    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = () => {
    console.log("Mood submitted:", mood);
    if (!mood.trim()) {
      alert("Tell us what's on your mind!");
      return;
    }

    sendRecommendation({
      mood: mood.trim()
    });
  };

  const handleVibeClick = (vibe) => {
    sendRecommendation({
      vibe: vibe
    });
  };

  const handleRetry = () => {
    if (currentBatch * 4 + 4 < movies.length) {
      setCurrentBatch(currentBatch + 1);
    } else {
      setCurrentBatch(0);
    }
  };

  const testGemini = async () => {
    try {
      const response = await fetch('https://what-to-watch-backend.vercel.app/api/gemini-test', {
        method: 'POST'
      });

      const data = await response.json();

      console.log(data);

    } catch (error) {
      console.error(error);
    }
  };

  const visibleMovies = movies.slice(
    currentBatch * 4,
    currentBatch * 4 + 4
  );

  const genreMap = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    18: "Drama",
    14: "Fantasy",
    27: "Horror",
    9648: "Mystery",
    10749: "Romance",
    878: "Sci-Fi",
    53: "Thriller",
    10751: "Family",
    99: "Documentary",
    36: "History",
    10402: "Music",
    10752: "War",
    37: "Western"
  };

  return (
    <>

      <img src="/bg.png" alt="" className='-z-10 fixed opacity-50 grayscale' />

      <div className='relative z-10 h-screen w-full overflow-auto bg-amber-100'>
        <nav className='flex justify-between items-center px-4 py-3 font-typewriter text-xs sm:text-sm md:text-base'>
          <span>WHAT TO WATCH</span>
          <span>FRAME 1/24</span>
        </nav>
        <div className='text-center my-6 px-3'>
          <p className='font-typewriter my-2'>NOT SURE WHAT TO WATCH?</p>
          <h1 className='font-handwritten text-3xl sm:text-4xl md:text-5xl'>Every mood has a movie</h1>
          <h1 className='font-handwritten text-3xl sm:text-4xl md:text-5xl'>and every night has a story..</h1>
        </div>

        <div
          style={{ backgroundImage: "url('/paper.png')" }}
          className='relative my-10  w-[90%] sm:w-[75%] md:w-1/2 lg:w-1/3 mx-auto h-48 sm:h-52 rounded-sm bg-cover bg-center drop-shadow-lg border border-dashed'>
          <textarea value={mood} onChange={(e) => {
            setMood(e.target.value);
            setSelectedVibe("");
          }}
            className="p-2 font-handwritten w-full border-none focus:outline-none focus:ring-0 text-lg resize-none bg-transparent text-black"
            placeholder="Tell us what's on your mind..."
            rows={3}
          />

          <span className='hidden md:block absolute -right-28 top-20 font-handwritten text-lg rotate-4'>psst... be honest.</span>
          <HandDrawn className="hidden md:block absolute top-25 -right-22" color='#000010' />
          <button onClick={handleSubmit} className='absolute bottom-4 right-4 font-typewriter bg-red-500 rounded-sm px-2  border border-dashed cursor-pointer  transition-all duration-200 ease-out hover:scale-110'>find my film</button>
        </div>
        <div className="w-full flex flex-col items-center gap-1">
          <span className="font-handwritten text-2xl">or pick a vibe</span>
          <HandDrawn type="down" color='#000000' />
          <div className='flex flex-wrap justify-center gap-3 sm:gap-5 my-5 px-4'>
            <button onClick={() => {
              handleVibeClick("Need a good cry")
            }
            } className='font-handwritten text-base sm:text-xl p-1 cursor-pointer rotate-2 border border-dashed transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-md hover:bg-amber-200 hover:rotate-0'>Need a good cry</button>
            <button onClick={() => handleVibeClick("Mind bending")}
              className='font-handwritten text-base sm:text-xl p-1 cursor-pointer -rotate-2 border border-dashed transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-md hover:bg-amber-200 hover:rotate-0'>Mind bending</button>
            <button onClick={() => handleVibeClick("Something romantic")}
              className='font-handwritten text-base sm:text-xl p-1 cursor-pointer rotate-2 border border-dashed transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-md hover:bg-amber-200 hover:rotate-0'>Something romantic</button>
            <button onClick={() => handleVibeClick("Surprise me")}
              className='font-handwritten text-base sm:text-xl p-1 cursor-pointer -rotate-2 border border-dashed transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-md hover:bg-red-600 bg-red-500 hover:rotate-0'>Surprise me</button>
          </div>

        </div>
        {showResults && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">

            <div className="relative bg-transparent w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-xl p-5 sm:p-8 shadow-2xl">

              {/* Close button */}
              <button
                onClick={() => setShowResults(false)}
                className="absolute top-4 right-5 text-3xl font-handwritten hover:scale-110 transition-transform"
              >
                ×
              </button>

              {/* <h2 className="font-handwritten text-3xl text-center mb-6">
                Your next movie night...
              </h2> */}

              {/* We'll move the loading animation and movie grid here */}
              {loading && (
                <div className="flex flex-col items-center justify-center my-12">
                  <p className="font-handwritten text-2xl mb-4">
                    Finding a film for you...
                  </p>

                  <div className="flex gap-2">
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-bounce"></span>
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-bounce [animation-delay:150ms]"></span>
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-bounce [animation-delay:300ms]"></span>
                  </div>
                </div>
              )}

              {!loading && visibleMovies.length > 0 && (
                <div className="w-[90%] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 my-10">
                  {visibleMovies.map((movie) => (
                    <div key={movie.id}>
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full rounded-lg"
                      />
                      <h2 className="font-typewriter text-xl mt-2">
                        {movie.title}
                      </h2>
                      <p className="font-typewriter text-xs mt-1">
                        {movie.release_date?.slice(0, 4) || "Year unavailable"}
                      </p>

                      <div className="flex flex-wrap gap-2 my-2">
                        {movie.genre_ids?.map((id) => (
                          <span key={id} className="text-xs border border-dashed px-2 py-1">
                            {genreMap[id] || "Other"}
                          </span>
                        ))}
                      </div>

                      <p className="text-sm line-clamp-3">
                        {movie.overview || "No description available."}
                      </p>
                    </div>
                  ))}
                  {movies.length > 0 && (
                    <div className='col-span-full flex justify-center my-3'>
                      <button className='bg-red-500 font-typewriter w-fit rounded-lg p-1 border border-dashed cursor-pointer  transition-all duration-200 ease-out hover:scale-110' onClick={handleRetry}>Show me more</button>
                    </div>
                  )}

                </div>


              )}

            </div>
          </div>
        )}
      </div>

    </>
  )

}

export default App
