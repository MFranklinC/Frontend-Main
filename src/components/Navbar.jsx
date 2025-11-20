import React from "react";
import "../styles/Navbar.css"; // Ensure the correct path to Navbar.css

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Drip 'N Style</div>
      <ul className="nav-links">
        <li>Men</li>
        <li>Women</li>
        <li>Unisex</li>
        <li>New Arrivals</li>
        <li>Sale</li>
        <li>Mix & Match</li>
        <li>Community</li>
        <li>Profile</li>
        <li>Cart</li>
      </ul>
    </nav>
  );
}

export default Navbar;
