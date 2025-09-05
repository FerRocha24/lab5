import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section particle-bg">
        <div className="hero-content">
          <h1 className="gradient-text">Bienvenido</h1>
          <p>Tu plataforma digital</p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">Conoce más</Link>
            <Link to="/perfil" className="btn btn-secondary">Mi Perfil</Link>
          </div>
        </div>
      </section>
      
      <section className="features-section">
        <div className="container">
          <h2>Servicios</h2>
          <div className="features-grid">
            <div className="feature-card card-3d">
              <h3>🚀 Innovación</h3>
              <p>Tecnología de vanguardia</p>
            </div>
            <div className="feature-card card-3d">
              <h3>💼 Profesional</h3>
              <p>Equipo experimentado</p>
            </div>
            <div className="feature-card card-3d">
              <h3>🎯 Resultados</h3>
              <p>Comprometidos contigo</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;