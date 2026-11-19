import jwt from "jsonwebtoken";

const checkToke = (req, res, next) => {
    try {

              // 1. Comprobar configuración
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET no está configurado");

            return res.status(500).json({
                message: "Error de configuración del servidor",
            });
        }


        const autorization = req.headers.authorization;

        if (!autorization) {
            return res.status(401).json({
                mesnaje: "forbiden, acceso no autorizado",
                // data: autorization,
            });
        }
            // esta linia es generica todo la debe de tenmer para chequear un token

            const token = autorization.split(" ")[1];
            if (!token) {
                return res.status(401).json({
                    mesnaje: "forbiden, acceso no autorizado tkm",
                    // data: autorization,
                });
            }

            const decodeedToken = jwt.verify(token, process.env.JWT_SECRET);

            req.user = decodeedToken;
            next();

    } catch (error) {
        return res.status(400).json({
            mensaje: 'no tienes nada que hacer, men?????? fack',
            error: error,
        })

    }
}

export default checkToke;