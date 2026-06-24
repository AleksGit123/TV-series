import React from "react";
import "./sidebar.css";
const Sidebar = () => {
  return (
    <nav className="sidebar">

      <ul className="nav-links">
        <li className="active">
          <i className="fa-brands fa-microsoft"></i>
        </li>
        <li>
          <i className="fa-solid fa-film"></i>
        </li>
        <li>
          <i className="fa-solid fa-tv"></i>
        </li>
        <li>
          <i className="fa-solid fa-bookmark"></i>
        </li>
      </ul>

    
    </nav>
  );
};

export default Sidebar;
