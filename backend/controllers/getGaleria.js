import galeria from "../models/galeria.js";
// import usuario from "../models/usuario.js";

export const getGaleria = async (req, res) => {
    try {
        const imagen = await galeria.find({
            usuario: req.user.id,
        }).populate("usuario", "username email" ).sort({ createdAt: -1 });

        res.status(200).json({
            imagen,
        });
    } catch (error) {
        console.error(error, "error al obtener galeria");
        res.status(500).json({
            mensaje: "Error al obtener galeria",
            error: error.message,
        });
    }
};



export const postGaleria = async (req, res) => {
    try {
        // const data = req.body;
        const nuevaGaleria = await galeria.create({
            imagenGaleria: req.body.imagenGaleria,
            usuario: req.user.id,
        });

        res.status(200).json({
            mensaje: "la imagen se subio correctamente",
            datos: nuevaGaleria,
        });
    } catch (error) {
        console.error(error, "error al subir galeria");
        res.status(500).json({
            mensaje: "Error al subir galeria",
            error: error.message,
        });
    }
};

export const deleteGaleria = async (req, res)=>{
    try {
        const {id} = req.params;
        const borrar = await galeria.findOneAndDelete({
            _id: id,
            usuario: req.user.id,
        });

        if(!borrar){
            return res.status(400).json({
                mensaje: 'elemento no encontrado',
            });
        }

        res.status(200).json({
            borrar,
            mensaje: 'objeto borrado desde la galeria',
        });

    } catch (error) {
        res.status(400).json({
            mensaje:`${error} error al eliminar imagen galeria`,
        })
        
    }
}