import React from 'react';
// შემოგვაქვს გამზადებული useMovies ჰუკი
import { useMovies } from '../assets/context/MovieContext'; 

const MovieCard = ({ movie }) => {
  // ვიძახებთ ჰუკს პირდაპირ
  const { bookmarks, toggleBookmark } = useMovies(); 
  const isBookmarked = bookmarks.includes(movie.title);

  return (
    <div className="movie-card">
      <img src={movie.thumbnail?.regular?.large} alt={movie.title} />
      <button onClick={() => toggleBookmark(movie.title)}>
        {isBookmarked ? '❤️' : '🤍'} 
      </button>
      <h3>{movie.title}</h3>
    </div>
  );
};

export default MovieCard;