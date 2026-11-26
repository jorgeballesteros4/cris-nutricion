const mongoose = require('mongoose');

// Este es el "molde" para la cuenta de la nutricionista (Login)
const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true // Obligatorio
  },
  email: {
    type: String,
    required: true,
    unique: true // No pueden existir dos cuentas con el mismo correo
  },
  password: {
    type: String,
    required: true // Aquí guardaremos la contraseña triturada (encriptada)
  }
});

module.exports = mongoose.model('Usuario', usuarioSchema);