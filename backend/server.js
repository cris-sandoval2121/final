import express from "express";
// import mongoose from "mongoose";
import Post from "../backend/models/post.js";
import perfil from '../backend/models/perfil.js';
import galeria from '../backend/models/galeria.js';
import connectDB from "./db.js";
// import perfil from "../backend/models/perfil.js";

import cors from "cors";




const app = express()
const PORT = 3110;


// Después de crear app y antes de las rutas:
app.use(cors());

connectDB();
app.use(express.json());

//crear perfil
app.post("/perfil", async (req, res) => {
    try {
        const datos = req.body;
        const nuevoPerfil = await perfil.create(datos);

        res.status(201).json({
            mensaje: "recibi los datos correctamente Perfil",
            datosRecibidos: nuevoPerfil,
        })
    } catch (error) {
        console.error(error, 'no se conecvtottt perfil')
        res.status(400).json({
            mensaje: 'hay un error con post perfil',
            error: error,
        })
    }
});

app.put("/perfil/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;

        const perfilActualizado = await perfil.findByIdAndUpdate(id, datosActualizados, { new: true });

        if (!perfilActualizado) {
            return res.status(404).json({ mensaje: "Perfil no encontrado" });
        }

        res.status(200).json({
            mensaje: "Perfil actualizado correctamente",
            perfilActualizado,
        });
    } catch (error) {
        console.error(error, 'Error al actualizar el perfil');
        res.status(400).json({
            mensaje: 'Hay un error con put perfil',
            error: error,
        });
    }
});


app.get('/perfil', async(req, res)=>{
    try {
        // const data = req.body;
        const perfiles = await perfil.find();
        res.status(200).json({
            perfiles,
        })
    } catch (error) {
        console.error(error);
        
    }
})

//seccion crear post
app.post("/post", async (req, res) => {
    try {
        const datos = req.body;
        const nuevoPost = await Post.create(datos);

        res.status(201).json({
            mensaje: "recibi los datos correctamente",
            datosRecibidos: nuevoPost,
        })
    } catch (error) {
        console.error(error, 'no se conecvtottt')
        res.status(400).json({
            mensaje: 'hay un error',
            error: error,
        })
    }
});
//obtener posts
app.get("/post", async (req, res) => {
    try {
        const info = req.body;
        const datos = await Post.find(info);

        res.json({
            nombre: datos,
        })
    } catch (error) {
        console.error(error, 'no se trajo nmada de mongo');
        res.status(400).json({
            mensaje: "error al hacer la petision",
            error: error,

        })

    }

})


app.post("/galeria", async (req, res)=>{

    try {
    const data = req.body;
    const nuevaGaleria = await galeria.create(data);

    res.status(200).json({
        mensaje: 'la imagen se subio correctamente',
        datos: nuevaGaleria,            //el post contienen esato datos es el post en si 
    })
    } catch (error) {
        console.error(error, 'error al subir galeria')
    }
})

app.get("/galeria", async(req, res)=>{
    try {
        const getGaleria = await galeria.find();

        res.json({
            imagen: getGaleria,   //aqui es donde obtiene la galeria imagenes
        })
    } catch (error) {
        console.error(error, 'get galeria correcto')
        
    }
})


app.listen(PORT, () => {
    console.log(`escuchando desde el puerto http://localhost:${PORT}`);
});



