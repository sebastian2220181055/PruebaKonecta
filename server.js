
require('dotenv').config();
const express = require('express');
const cors = require('cors');


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const ventaRoutes = require('./routes/ventaRoutes');

// Ruta base para autenticación
app.use('/auth', authRoutes);

// CRUD de usuarios (solo admin)
app.use('/users', userRoutes);

// CRUD de ventas (asesores y admin)
app.use('/ventas', ventaRoutes);


app.get('/', (req, res) => {
  res.json({
    message: '✅ API Node.js + MySQL + JWT funcionando correctamente',
    endpoints: {
      auth: '/auth',
      users: '/users',
      ventas: '/ventas',
    },
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
