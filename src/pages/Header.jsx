import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ onLogout }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link to="/">
              <h1>Mi Sitio Web</h1>
            </Link>
          </div>
          <nav className="nav">
            <ul className="nav-list">
              <li><Link to="/about">Acerca de</Link></li>
              <li><Link to="/perfil">Perfil</Link></li>
              <li>
                <button onClick={onLogout} className="logout-btn">
                  Cerrar Sesión
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;