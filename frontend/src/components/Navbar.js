// src/components/Navbar.js
import React from 'react';

function Navbar({ onNavigate }) {
  return (
    <nav style={{ backgroundColor: '#007bff', color: 'white', padding: '10px' }}>
      <button onClick={() => onNavigate('login')}>Login</button>
      <button onClick={() => onNavigate('lista')}>Lista de Usuarios</button>
      <button onClick={() => onNavigate('formulario')}>Agregar Usuario</button>
    </nav>
  );
}

export default Navbar;
