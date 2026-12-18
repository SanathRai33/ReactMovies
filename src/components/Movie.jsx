
import React from 'react';
import classes from './Movie.module.css';

const Movie = ({
  id,
  title,
  releaseDate,
  openingText,
  onDeleteMovie,
}) => {
  return (
    <li className={classes.movie}>
      <h2>{title}</h2>
      <h3>{releaseDate}</h3>
      <p>{openingText}</p>

      <button onClick={() => onDeleteMovie(id)}>
        Delete Movie
      </button>
    </li>
  );
};

export default React.memo(Movie);
