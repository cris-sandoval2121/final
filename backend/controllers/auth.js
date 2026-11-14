import usuario from "../models/Usuario.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { email, password, passwordrepeat } = req.body;

        if (password != passwordrepeat) {
            return res.status(400).json({
                message: "contrasena no coincide",
            });
        }

        const duplicateUser = await usuario.findOne({ email });

        if (duplicateUser) {
            return res.status(400).json({
                message: "usuario o password invalidos",
            });
        }

        const encripterPassword = await bcrypt.hash(password, 10);
        const user = await usuario.create({
            email,
            password: encripterPassword,
        });

        if (!user) {
            return res.status(500).json({
                message: "error al crear",
            });
        }

        res.status(201).json({
            message: "usuariuo creado",
            user,
        });
    } catch (error) {
        res.status(400).json({
            message: " errro al enviar",
            error: error.message,
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuarioEncontrado = await usuario.findOne({ email });

        if (!usuarioEncontrado) {
            return res.status(404).json({
                message: "usuario no encontrado",
            });
        }

        const passwordCompare = await bcrypt.compare(password, usuarioEncontrado.password);
        if (!passwordCompare) {
            return res.status(404).json({
                message: "usuario no encontrado",
            });
        }

        const token = jwt.sign(
            {
                id: usuarioEncontrado._id,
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
