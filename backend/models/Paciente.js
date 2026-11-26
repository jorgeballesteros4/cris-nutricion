const mongoose = require('mongoose');

// Este es el "molde" de la ficha clínica y dieta de cada paciente
const pacienteSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  telefono: { type: String, default: '' },
  edad: { type: Number, required: true },
  peso: { type: Number, required: true },      // En kilogramos (ej: 68)
  estatura: { type: Number, required: true },  // En centímetros (ej: 165)
  objetivo: { type: String, required: true },  // Ej: Mejorar hábitos, ganar músculo
  alergias: { type: String, default: 'Ninguna' },
  notasClinicas: { type: String, default: '' },

  // Dieta guardada dentro de la misma ficha (¡la ventaja de MongoDB!)
  dieta: {
    desayuno: { type: String, default: '' },
    mediaManana: { type: String, default: '' },
    almuerzo: { type: String, default: '' },
    mediaTarde: { type: String, default: '' },
    cena: { type: String, default: '' },
    recomendaciones: { type: String, default: '' }
  }
}, {
  timestamps: true // Guarda automáticamente la fecha de creación y última consulta
});

module.exports = mongoose.model('Paciente', pacienteSchema);