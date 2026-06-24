import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarkedMovies');
    return saved ? JSON.parse(saved) : [];
  });

  // API-დან მონაცემების წამოღება
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get('https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json');
        setMovies(response.data);
      } catch (error) {
        console.error("მონაცემების წამოღებისას დაფიქსირდა შეცდომა:", error);
      }
    };
    fetchMovies();
  }, []);

  useEffect(() => {
    localStorage.setItem('bookmarkedMovies', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // ტოგლის ფუნქცია სეივისთვის
  const toggleBookmark = (title) => {
  if (bookmarks.includes(title)) {
    setBookmarks(bookmarks.filter(favTitle => favTitle !== title));
  } else {
    setBookmarks([...bookmarks, title]);
  }
};

  return (
    <MovieContext.Provider value={{ movies, bookmarks, toggleBookmark }}>
      {children}
    </MovieContext.Provider>
  );
};


export const useMovies = () => useContext(MovieContext);