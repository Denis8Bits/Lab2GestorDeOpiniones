import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
  let token;

  // Revisar si viene el token en el header Authorization
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extraer el token
      token = req.headers.authorization.split(' ')[1];

      // Verificar y decodificar el token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = { id: decoded.id };

      next();
    } catch (error) {
      console.error('Error al verificar token:', error.message);
      return res.status(401).json({
        success: false,
        message: 'Token inválido o expirado',
      });
    }
  }

  // Si no hay token
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No autorizado - falta token',
    });
  }
};