const bearerMiddleware = (req, res, next) => {
  const authorization = req.headers?.authorization;
  const match =
    typeof authorization === "string"
      ? authorization.trim().match(/^Bearer\s+(\S+)$/i)
      : null;

  if (!match) {
    return res.status(401).json({
      message: "Falta un token Bearer válido en el encabezado Authorization",
    });
  }

  req.token = match[1];
  return next();
};

export default bearerMiddleware;
