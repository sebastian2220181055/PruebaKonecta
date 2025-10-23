module.exports = function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Token no válido o ausente' });
    }

    // Verifica si el rol del usuario está dentro de los roles permitidos
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Acceso denegado: permiso insuficiente' });
    }

    next();
  };
};