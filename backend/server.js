import express from "express";
// import mongoose from "mongoose";
import Post from "../backend/models/post.js";
import perfil from "../backend/models/perfil.js";
import galeria from "../backend/models/galeria.js";
import guardados from "../backend/models/guardados.js";
import connectDB from "./db.js";
import cors from "cors";
import usuario from "./models/Usuario.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const Router = express.Router();
const app = express();
const PORT = 3110;
app.use(cors());
dotenv.config();
connectDB();
app.use(express.json());

Router.post("/register", async (req, res) => {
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
        });
    }
});

Router.post("/login", async (req, res) => {

    try {
        const { email, password } = req.body;

        const usuarioEncontrado = await usuario.findOne({ email });
        if (!usuarioEncontrado) {
            return res.status(404).json({
                message: 'usuario no encontrado',
            });
        }

        const passwordCompare = await  bcrypt.compare(password, usuarioEncontrado.password);
        if (!passwordCompare) {
            return res.status(404).json({
                message: "usuario no encontrado",
            });
        }

      


        const token = jwt.sign({
            id: usuarioEncontrado._id,
            email: usuarioEncontrado.email,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h",
        },
    )

    
        res.status(200).json({
            message: "usuario logeado",
            token,
            user: {
                 usuario: usuarioEncontrado._id, // esto no se haceeeeeeee
            email: usuarioEncontrado.email,
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "error al login",
        })

    }

})

// Router.post("/register", async (req, res) => {
//     try {
//         const { email, password, passwordrepeat } = req.body;

//         const emailDuplicated = await usuario.findOne({ email });
//           if (emailDuplicated) {
//             return res.status(500).json({
//                 mensaje: 'campos invalidos',
//             })
//         }

//         if (!crearUsuario) {
//             res.status(500).json({
//                 message: 'usuario no creado en mongoose',
//             });
//         }

//          if (password != passwordrepeat) {
//             return res.status(500).json({
//                 message: "el password no coincide",
//             })
//         }

//         const encryptedPassword = await bcrypt.hash(password, 10);

//         const crearUsuario = await usuario.create({
//             email,
//             password: encryptedPassword,
//         });

//         res.status(201).json({
//             message: 'Usuario creado en mongoose',
//             crearUsuario
//         });
//     } catch (error) {
//         res.status(500).json({
//             message: "Error al reguistrar el usuario" + error.message(),
//         })
//     }
// })

// Router.post("/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         const buscarEmail = await usuario.findOne({ email });
//         if (!buscarEmail) {
//             return res.status(400).json({
//             message: 'usuario o password no encontrado', })
//         }

//         const isPasswordValid = await bcrypt.compare(password, buscarEmail.password);

//         if (!isPasswordValid) {
//             return res.status(500).json({
//                 message: 'usuario o password no encontrado',
//             })
//         }

//         const token = jwt.sign(
//             {
//             id: buscarEmail._id,
//             email: buscarEmail.email,
//         },

//         process.env.JWT_secret,
//         {
//             expiresIn: "1h"
//         },
//         );

//         res.status(200).json({
//             message: 'login encontrado',
//             token,
//             user:{
//                 email: buscarEmail.email,
//                 id: buscarEmail._id,
//             }
//         })

//     } catch (error) {
//         res.status(500).json({
//             message: 'error al login',
//         })

//     }
// })

app.use("/", Router);





app.listen(PORT, () => {
    console.log(`escuchando desde el puerto http://localhost:${PORT}`);
});
