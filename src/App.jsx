import { useState } from 'react';
import './App.css';

import MoviesList from './components/MoviesList';

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchMoviesHandler() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://swapi.info/api/films');

      if (!response.ok) {
        throw new Error('Something went wrong!');
      }

      const data = await response.json();

      const transformedMovies = data.map((movieData) => ({
        id: movieData.episode_id,
        title: movieData.title,
        openingText: movieData.opening_crawl,
        releaseDate: movieData.release_date,
      }));

      setMovies(transformedMovies);
    } catch (error) {
      setError(error.message);
    }

    setIsLoading(false);
  }

  return (
    <>
      <section>
        <button onClick={fetchMoviesHandler} disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Fetch Movies'}
        </button>
      </section>

      <section>
        {isLoading && <p className="loader">Loading movies...</p>}

        {!isLoading && error && (
          <p className="error">{error}</p>
        )}

        {!isLoading && !error && movies.length > 0 && (
          <MoviesList movies={movies} />
        )}

        {!isLoading && !error && movies.length === 0 && (
          <p>No movies found. Fetch movies to get started.</p>
        )}
      </section>
    </>
  );
}

export default App;