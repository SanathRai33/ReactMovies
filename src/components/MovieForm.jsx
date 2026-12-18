
import React, { useCallback, useState } from 'react';
import classes from './MovieForm.module.css';

const MovieForm = () => {
  const [enteredMovie, setEnteredMovie] = useState({
    title: '',
    openingText: '',
    releaseDate: '',
  });

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;

    setEnteredMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback((event) => {
    event.preventDefault();

    const NewMovieObj = {
      title: enteredMovie.title,
      openingText: enteredMovie.openingText,
      releaseDate: enteredMovie.releaseDate,
    };

    console.log(NewMovieObj);

    setEnteredMovie({
      title: '',
      openingText: '',
      releaseDate: '',
    });
  }, [enteredMovie]);

  return (
    <form className={classes.form} onSubmit={handleSubmit}>
      <div className={classes.control}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={enteredMovie.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className={classes.control}>
        <label htmlFor="openingText">Opening Text</label>
        <textarea
          id="openingText"
          name="openingText"
          rows="5"
          value={enteredMovie.openingText}
          onChange={handleChange}
          required
        />
      </div>

      <div className={classes.control}>
        <label htmlFor="releaseDate">Release Date</label>
        <input
          id="releaseDate"
          name="releaseDate"
          type="date"
          value={enteredMovie.releaseDate}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit">Add Movie</button>
    </form>
  );
};

export default React.memo(MovieForm);
