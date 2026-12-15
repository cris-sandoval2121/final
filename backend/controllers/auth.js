import usuario from "../models/usuario.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { email, username, password, passwordrepeat } = req.body;

        if (
            typeof email !== "string" ||
            typeof username !== "string" ||
            typeof password !== "string" ||
            typeof passwordrepeat !== "string" ||
            !email.trim() ||
            !username.trim() ||
            !password ||
            !passwordrepeat
        ) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios",
            });
        }


        // 2. Normalizar email
        const emailNormalizado = email.trim().toLowerCase();
        const usernameNormalizado = username.trim().toLowerCase();
        // 3. Validar formato del email
        if (!/^[a-z0-9_]{3,20}$/.test(usernameNormalizado)) {
            return res.status(400).json({
                message: "El username debe tener 3-20 caracteres: letras, números o _",
            });
        }
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado);

        if (!emailValido || emailNormalizado.length > 254) {
            return res.status(400).json({
                message: "El email no es válido",
            });
        }

        if (password !== passwordrepeat) {
            return res.status(400).json({
                message: "contrasena no coincide",
            });
        }

        const duplicateUser = await usuario.findOne({
      //or es com,o el if
            $or: [
                { email: emailNormalizado },     // va a buscar esta 
                { username: usernameNormalizado }, // o va a buscar esta 
            ],
        });

        if (duplicateUser) {
            return res.status(409).json({
                message: "el email u sername ya e uso",
            });
        }

        const encripterPassword = await bcrypt.hash(password, 12);

        ////
        const user = await usuario.create({
            email: emailNormalizado,
            username: usernameNormalizado,
            password: encripterPassword,
        });

        if (!user) {
            return res.status(500).json({
                message: "error al crear",
            });
        }

        res.status(201).json({
            message: "usuariuo creado fff",
            id: user._id,
            email: user.email,
        });
    } catch (error) {
        //maneja el error en mongo
        if (error.code === 11000) {
            return res.status(409).json({
                message: "El email o username ya está en uso",
            });
        }

        console.error("Error al registrar usuario:", error);
        return res.status(500).json({
            message: "Error interno al registrar usuario",
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        

        const emailNormalizado =
            typeof email === "string" ? email.trim().toLowerCase() : "";

        const usuarioEncontrado = await usuario.findOne({ email: emailNormalizado }).select("+password");


        //muestra el mismo mensaje para los dos 
        if (!usuarioEncontrado) {
            return res.status(404).json({
                message: "email o usuario no encontrado",
            });
        }

        const passwordCompare = await bcrypt.compare(password, usuarioEncontrado.password);
        if (!passwordCompare) {
            return res.status(401).json({
                message: "usuario no encontrado, icorrecto password",
            });
        }



        //token jwt 
        const token = jwt.sign(
            {
                id: usuarioEncontrado._id.toString(),  //revuelve el jwt__secret con esto
                email: usuarioEncontrado.email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
            },
        );

        res.status(200).json({
            message: "usuario logeado",
            token,
            user: {
                usuario: usuarioEncontrado._id,
                email: usuarioEncontrado.email,
            },
        });


    } catch (error) {
        res.status(500).json({
            message: "error al login",
            error: error.message,
        });
    }
};
