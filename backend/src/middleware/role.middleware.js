module.exports = (...allowedRoles) => {
  console.log('allowedRoles: ', allowedRoles);
  return (req, res, next) => {
    console.log('req: ', req);
    if (!req.user || !req.user.role) {
      return res.status(403).json({
        message: 'Forbidden - No roles found'
      });
    }

    const hasRole = allowedRoles.some(role =>
      req.user.role.includes(role)
    );

    if (!hasRole) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    next();
  };
};
