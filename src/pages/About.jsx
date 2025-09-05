import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <section className="about-section animated-card">
        <div className="container">
          <h2>Acerca de Nosotros</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Somos una empresa dedicada a brindar soluciones innovadoras 
                y servicios de calidad.
              </p>
              <p>
                Nuestro equipo está compuesto por profesionales experimentados 
                comprometidos con la excelencia.
              </p>
              <h3>Misión</h3>
              <p>
                Transformar ideas en realidades digitales con soluciones 
                tecnológicas de vanguardia.
              </p>
              <h3>Visión</h3>
              <p>
                Ser líderes en desarrollo tecnológico, reconocidos por 
                nuestra innovación y calidad.
              </p>
            </div>
            <div className="about-image">
              <div className="placeholder-image">
                <span>Nuestro Equipo</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;