import Post from "../models/post.js";
import usuario from "../models/usuario.js";

export const postPublicaciones = async (req, res) => {
    try {
        const { text, imagen, guardado } = req.body;
        const nuevoPost = await Post.create({
            text,
            imagen,
            guardado,

            //el propietario viene del token
            usuario: req.user.id,
        });

        res.status(201).json({
            mensaje: "recibi los datos correctamente",
            nuevoPost,
        });
    } catch (error) {
        console.error(error, "error al crear publicacion");
        res.status(400).json({
            mensaje: "hay un error",
            error: error.message,
        });
    }
};

export const getPublicaciones = async (req, res) => {
    const pagina = Number(req.query.pagina) || 1;
    const limite = Number(req.query.limite) || 10;
    const saltar = (pagina - 1) * limite;
    try {
        // const info = req.body;
        const resultado = await Post.find({
            usuario: req.user.id,
        })
            .populate("usuario", "username")
            .sort({ createdAt: -1 })
            .skip(saltar)
            .limit(limite + 1);

        const hayMas = resultado.length > limite;
        const datos = resultado.slice(0, limite);

        const totalPublicaciones = await Post.countDocuments({
            usuario: req.user.id,
        });

        res.json({
            totalPublicaciones,
            datos,
            hayMas,
        });
    } catch (error) {
        console.error(error, "error al obtener publicaciones");
        res.status(400).json({
            mensaje: "error al hacer la petision",
            error: error.message,
        });
    }
};

export const deletePublicacion = async (req, res) => {
    try {
        const { id } = req.params;
        const objetoeliminar = await Post.findOneAndDelete({
            _id: id,
            usuario: req.user.id,
        });

        if (!objetoeliminar) {
            return res.status(404).json({ mensaje: "documento no encontrado" });
        }

        res.status(200).json({
            mensaje: "Documento eliminado correctamente",
            objetoeliminar,
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar el documento",
            error: error.message,
        });
    }
};

export const putPublicacion = async (req, res) => {
    try {
        const { id } = req.params;
        const { text, imagen } = req.body;

        if (
            (text !== undefined && typeof text !== "string") ||
            (imagen !== undefined && typeof imagen !== "string")
        ) {
            return res.status(400).json({
                mensaje: "Datos de publicación inválidos",
            });
        }

        if (text === undefined && imagen === undefined) {
            return res.status(400).json({
                mensaje: "No hay datos para actualizar",
            });
        }

        const datosActualizados = {};

        if (text !== undefined) {
            datosActualizados.text = text;
        }

        if (imagen !== undefined) {
            datosActualizados.imagen = imagen;
        }

        const publicacionlikeada = await Post.findOneAndUpdate(
            {
                _id: id,
                usuario: req.user.id,
            },
            {
                $set: datosActualizados,
            },
            {
                returnDocument: 'after',
                runValidators: true,
            },
        );

        if (!publicacionlikeada) {
            return res
                .status(404)
                .json({ mensaje: "no se encontro el post a likear" });
        }

        res.status(200).json({
            publicacionlikeada,
        });
    } catch (error) {
        console.error(error, "error al actualizar publicacion");
        res.status(500).json({
            mensaje: "error al actualizar publicacion",
            error: error.message,
        });
    }
};
