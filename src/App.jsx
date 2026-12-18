
import { useCallback, useEffect, useState } from 'react';
import './App.css';
import MoviesList from './components/MoviesList';
import MovieForm from './components/MovieForm';

const FIREBASE_URL = 'https://react-movies-72cc0-default-rtdb.asia-southeast1.firebasedatabase.app/movies';

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMoviesHandler = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${FIREBASE_URL}.json`);

      if (!response.ok) {
        throw new Error('Something went wrong!');
      }

      const data = await response.json();

      const loadedMovies = [];

      for (const key in data || {}) {
        loadedMovies.push({
          id: key,
          title: data[key].title,
          openingText: data[key].openingText,
          releaseDate: data[key].releaseDate,
        });
      }

      setMovies(loadedMovies);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMoviesHandler();
  }, [fetchMoviesHandler]);

  const addMovieHandler = useCallback(async (movie) => {
    try {
      const response = await fetch(`${FIREBASE_URL}.json`, {
        method: 'POST',
        body: JSON.stringify(movie),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Could not add movie!');
      }

      const data = await response.json();

      const newMovie = {
        id: data.name,
        ...movie,
      };

      setMovies((prevMovies) => [...prevMovies, newMovie]);
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }, []);

  const deleteMovieHandler = useCallback(async (movieId) => {
    try {
      const response = await fetch(
        `${FIREBASE_URL}/${movieId}.json`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error('Could not delete movie!');
      }

      setMovies((prevMovies) =>
        prevMovies.filter((movie) => movie.id !== movieId)
      );
    } catch (error) {
      setError(error.message);
    }
  }, []);

  return (
    <div className="App">
      <section>
        <MovieForm onAddMovie={addMovieHandler} />
      </section>

      <section>
        <button onClick={fetchMoviesHandler}>
          Fetch Movies
        </button>

        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        {!isLoading && (
          <MoviesList
            movies={movies}
            onDeleteMovie={deleteMovieHandler}
          />
        )}
      </section>
    </div>
  );
}

export default App;
