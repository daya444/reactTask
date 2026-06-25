import { useState } from "react";
import "./App.css";

function App() {
  const [showMovies, setShowMovies] = useState(false);

  const movies = [
    {
      id: 1,
      title: "Interstellar",
      year: 2014,
      genre: "Sci-Fi",
      rating: 8.7,
      duration: "169 mins",
    },
    {
      id: 2,
      title: "Inception",
      year: 2010,
      genre: "Action",
      rating: 8.8,
      duration: "148 mins",
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      genre: "Drama",
      rating: 9.0,
      duration: "152 mins",
    },
    {
      id: 4,
      title: "Avatar",
      year: 2009,
      genre: "Fantasy",
      rating: 7.9,
      duration: "162 mins",
    },
    {
      id: 5,
      title: "Top Gun: Maverick",
      year: 2022,
      genre: "Adventure",
      rating: 8.3,
      duration: "130 mins",
    },
  ];

  return (
    <div className="container">
      <h1>🎬 Movie Night Planner</h1>

      <button onClick={() => setShowMovies(!showMovies)}>
        {showMovies ? "Hide Movies" : "Show Movies"}
      </button>

      {showMovies ? (
        <div className="movie-grid">
          {movies.map((movie) => (
            <div className="card" key={movie.id}>
              <h2>{movie.title}</h2>
              <p>📅 Year: {movie.year}</p>
              <p>🎭 Genre: {movie.genre}</p>
              <p>⭐ Rating: {movie.rating}</p>
              <p>⏱ Duration: {movie.duration}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="message">
          <h2>No Movies Displayed</h2>
          <p>Click "Show Movies" to explore tonight's picks.</p>
        </div>
      )}
    </div>
  );
}

export default App;