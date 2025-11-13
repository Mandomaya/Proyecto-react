// backend/routes/usuarios.js
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// ✅ Ruta para obtener todos los usuarios
router.get('/', (req, res) => {
  const query = 'SELECT * FROM usuarios ORDER BY id DESC';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ✅ Nueva ruta para login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM usuarios WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });

    if (results.length > 0) {
      // Usuario encontrado
      res.json({ success: true, message: 'Login exitoso', user: results[0] });
    } else {
      // Usuario no encontrado
      res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
    }
  });
});

module.exports = router;
