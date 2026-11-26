const express = require('express');
const router = express.Router();
const Paciente = require('../models/Paciente');
const auth = require('../middleware/auth'); // Traemos al vigilante

// 1. LEER todos los pacientes (GET /api/pacientes)
router.get('/', auth, async (req, res) => {
  try {
    // Los ordenamos para que el más reciente aparezca de primero
    const pacientes = await Paciente.find().sort({ updatedAt: -1 });
    res.json(pacientes);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener la lista de pacientes.' });
  }
});

// 2. CREAR un nuevo paciente con su dieta (POST /api/pacientes)
router.post('/', auth, async (req, res) => {
  try {
    const nuevoPaciente = new Paciente(req.body);
    const guardado = await nuevoPaciente.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Faltan datos obligatorios del paciente.', detalle: error.message });
  }
});

// 3. ACTUALIZAR historial o dieta de un paciente (PUT /api/pacientes/:id)
router.put('/:id', auth, async (req, res) => {
  try {
    const actualizado = await Paciente.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // Devuelve la ficha ya actualizada
    );
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Paciente no encontrado.' });
    }
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el paciente.' });
  }
});

// 4. ELIMINAR un paciente (DELETE /api/pacientes/:id)
router.delete('/:id', auth, async (req, res) => {
  try {
    const eliminado = await Paciente.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Paciente no encontrado.' });
    }
    res.json({ mensaje: 'Paciente eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el paciente.' });
  }
});

module.exports = router;