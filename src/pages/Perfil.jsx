import React, { useState } from 'react';

const Perfil = () => {
  const [usuario] = useState({
    nombre: 'Fernando Rocha',
    email: 'fernand.rcha@email.com',
    telefono: '+52 123 456 7890',
    empresa: 'Mi Empresa S.A.',
    ubicacion: 'Monterrey'
  });

  const [editMode, setEditMode] = useState(false);

  return (
    <div className="page-container">
      <section className="perfil-section">
        <div className="container">
          <h2>Mi Perfil</h2>
          <div className="perfil-card">
            <div className="perfil-avatar">
              <div className="avatar-placeholder">
                <span>{usuario.nombre.charAt(0)}</span>
              </div>
              <h3>{usuario.nombre}</h3>
            </div>
            <div className="perfil-info">
              <div className="info-group">
                <label>Email:</label>
                <span>{usuario.email}</span>
              </div>
              <div className="info-group">
                <label>Teléfono:</label>
                <span>{usuario.telefono}</span>
              </div>
              <div className="info-group">
                <label>Empresa:</label>
                <span>{usuario.empresa}</span>
              </div>
              <div className="info-group">
                <label>Ubicación:</label>
                <span>{usuario.ubicacion}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Perfil;