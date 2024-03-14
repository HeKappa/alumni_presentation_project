import React from 'react';
import logo from './logo.png'; // Adjust the path to where your logo is stored
//import headerImage from './header.jpg'; // Adjust the path to where your header image is stored
import './Header.css';
// <img src={headerImage} alt="Header" className="header-image" />
const Header = () => {
  return (
    <header className="header-container bg-white">
      <img src={logo} alt="Logo" className="logo ml-4" />
    </header>
  );
};

export default Header;