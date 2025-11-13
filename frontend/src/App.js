// src/App.js
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import UserList from './components/userList';
import UserForm from './components/UserForm';
import Login from './components/Login';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [isLogged, setIsLogged] = useState(false);

  return (
    <div>
      <h1>Aplicación React + MySQL</h1>
      <Navbar onNavigate={setPage} />

      {!isLogged && page === 'login' && <Login onLogin={setIsLogged} />}
      {isLogged && page === 'lista' && <UserList />}
      {isLogged && page === 'formulario' && <UserForm />}
    </div>
  );
}

export default App;
