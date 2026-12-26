import perfil from "../models/perfil.js";

export const postPerfil = async (req, res) => {
    try {
        const datos = req.body;
        const nuevoPerfil = await perfil.create({
            ...datos,
            usuario: req.user.id,
        });

        res.status(201).json({
            mensaje: "perfil datos creados",
            nuevoPerfil,
        });
    } catch (error) {
        console.error(error, "no se conecto perfil");
        res.status(500).json({
            mensaje: "hay un error con post perfil",
            error: error.message,
        });
    }
};

export const putPerfil = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        const perfilActualizado = await perfil.findOneAndUpdate(
            {_id: id, 
            usuario: req.user.id,
            },
            {$set: datosActualizados},            
            { returnDocument: 'after', runValidators: true },
        );

        if (!perfilActualizado) {
            return res.status(404).json({ mensaje: "Perfil no encontrado" });
        }

        res.status(200).json({
            mensaje: "Perfil actualizado correctamente",
            perfilActualizado,
        });
    } catch (error) {
        console.error(error, "Error al actualizar el perfil");
        res.status(400).json({
            mensaje: "Hay un error con put perfil",
            error: error.message,
        });
    }
};

export const getPerfil = async (req, res) => {
    try {
        const perfiles = await perfil.find({
            usuario: req.user.id,
        });
        res.status(200).json({
            perfiles,
        });
    } catch (error) {
        console.error(error, "Error al obtener perfiles");
        res.status(500).json({
            mensaje: "Error al obtener perfiles",
            error: error.message,
        });
    }
};




