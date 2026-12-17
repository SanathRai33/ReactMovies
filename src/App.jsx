
import { useEffect, useState } from 'react';
import './App.css';

import MoviesList from './components/MoviesList';

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(false);

  async function fetchMoviesHandler() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://swapi.info/api/films');

      if (!response.ok) {
        throw new Error('Something went wrong');
      }

      const data = await response.json();

      const transformedMovies = data.map((movieData) => ({
        id: movieData.episode_id,
        title: movieData.title,
        openingText: movieData.opening_crawl,
        releaseDate: movieData.release_date,
      }));

      setMovies(transformedMovies);
      setRetry(false);

    } catch (error) {
      setError('Something went wrong....Retrying');
      setRetry(true);

    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!retry) return;

    const timer = setTimeout(() => {
      fetchMoviesHandler();
    }, 5000);

    return () => clearTimeout(timer);
  }, [retry]);

  function cancelRetryHandler() {
    setRetry(false);
    setError('Retry cancelled.');
  }

  return (
    <>
      <section>
        <button onClick={fetchMoviesHandler} disabled={isLoading || retry}>
          {isLoading ? 'Loading...' : 'Fetch Movies'}
        </button>

        {retry && (
          <button onClick={cancelRetryHandler}>
            Cancel Retry
          </button>
        )}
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
