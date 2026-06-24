import React from 'react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-bar">
      <span className="search-icon">
        <i className="fa-solid fa-magnifying-glass" style={{ color: "rgb(255, 255, 255)" }}></i>
      </span>
      <input
        type="text"
        placeholder="Search for movies or TV series"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;