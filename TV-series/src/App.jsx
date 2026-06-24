import React, { useState } from 'react';
import { useMovies } from './assets/context/MovieContext';
import Sidebar from './components/Sidebar';
import SearchBar from './components/Searchbar';
import MovieCard from './components/MovieCard';
import './App.css'; 

function App() {
  const { movies } = useMovies();
  const [searchTerm, setSearchTerm] = useState('');

  // ფილმების გაფილტვრა საძიებო სიტყვის მიხედვით
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <h2 className="section-title">
          {searchTerm ? `Found ${filteredMovies.length} results for '${searchTerm}'` : 'Recommended for you'}
        </h2>

        <div className="movies-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.title} movie={movie} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;