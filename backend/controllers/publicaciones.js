import Post from "../models/post.js";

export const postPublicaciones = async (req, res) => {
    try {
        const datos = req.body;
        const nuevoPost = await Post.create(datos);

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
    try {
        const info = req.body;
        const datos = await Post.find(info);

        res.json({
            datos: datos,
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
        const objetoeliminar = await Post.findByIdAndDelete(id);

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
        const publicacionLike = req.body;
        const publicacionlikeada = await Post.findByIdAndUpdate(
            id,
            publicacionLike,
            { new: true },
        );

        if (!publicacionlikeada) {
            return res.status(404).json({ mensaje: "no se encontro el post a likear" });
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
