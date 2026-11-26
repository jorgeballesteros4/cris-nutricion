const jwt = require('jsonwebtoken');

// Este es el "vigilante": se ejecuta antes de dejar entrar a las rutas privadas
module.exports = function (req, res, next) {
  // 1. Buscamos la "manilla VIP" (token) en el encabezado de la petición
  const header = req.header('Authorization');
  if (!header) {
    return res.status(401).json({ mensaje: 'Acceso denegado. Inicia sesión primero.' });
  }

  // El token suele llegar como "Bearer eyJhbGci..." -> nos quedamos solo con el código
  const token = header.replace('Bearer ', '');

  try {
    // 2. Verificamos que la firma secreta sea auténtica
    const verificado = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = verificado; // Guardamos quién entró
    next(); // ¡Todo en orden! Puede pasar a la siguiente función
  } catch (error) {
    res.status(401).json({ mensaje: 'Sesión vencida o inválida. Vuelve a iniciar sesión.' });
  }
};