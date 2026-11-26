const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Traemos el modelo de Usuario y las rutas que acabamos de crear
const Usuario = require('./models/Usuario');
const authRoutes = require('./routes/auth');
const pacientesRoutes = require('./routes/pacientes');

const app = express();

// Permisos básicos
app.use(cors());
app.use(express.json());

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({ mensaje: '¡API de Cristina Gómez Nutrición funcionando perfecto!' });
});

// Conectamos las rutas principales al servidor
app.use('/api/auth', authRoutes);
app.use('/api/pacientes', pacientesRoutes);

// Función que crea la cuenta inicial de Cristina una sola vez (con clave encriptada)
async function crearAdminInicial() {
  const existe = await Usuario.findOne({ email: 'cris@nutricion.com' });
  if (!existe) {
    const passwordEncriptada = await bcrypt.hash('Cris2026', 10);
    await Usuario.create({
      nombre: 'Cristina Gómez',
      email: 'cris@nutricion.com',
      password: passwordEncriptada
    });
    console.log('👩‍⚕️ Cuenta de administradora creada: cris@nutricion.com / Cris2026');
  }
}

// Conexión a MongoDB Atlas y encendido del servidor
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ ¡Conectado exitosamente a MongoDB Atlas!');
    await crearAdminInicial();
    app.listen(PORT, () => {
      console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Error al conectar a MongoDB:', error.message);
  });