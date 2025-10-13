import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">TimeBanking</div>
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        {/* Link to scroll to the Features section in About.jsx */}
        <li>
          <a href="#features">About</a>
        </li>
        <li>  
          <Link to="/Services">Services</Link>
        </li>
        <li>
          <Link to="/profile">Profile</Link>
        </li>
        {!isAuthenticated ? (
          <li>
            <Link to="/login" className="login-link">
              Login / Sign Up
            </Link>
          </li>
        ) : (
          <li>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
