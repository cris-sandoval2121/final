import guardados from "../models/guardados.js";

export const postGuardado = async (req, res) => {
    try {
        const {publicacion }= req.body;
        const guardadodata = await guardados.findOneAndUpdate(
            {
            publicacion,
            usuario: req.user.id,
        }
        ,
        {
            $setOnInsert:{
                publicacion,
                usuario: req.user.id
            }
        },
        {
            upsert: true,
            returnDocument: 'after',
            runValidators: true
        }
    );


        if (!guardadodata) {
            return res.status(404).json({ mensaje: "guardado no excitoso" });
        }

        res.status(200).json({
            mensaje: "se guardo correctamente",
            guardadodata,
        });
    } catch (error) {

          if(error.code === 11000){
            return res.status(409).json({
                mensaje: "error de duplicacion",
            })
        }
        console.error(error, "error servidor guardadossss");
        res.status(500).json({
            mensaje: "Error al guardar",
            error: error.message,
        });
    }
};

export const getGuardados = async (req, res) => {
    try {
        const obtenerGuardado = await guardados.find(
            {usuario: req.user.id}
        ).populate("publicacion");

        if(!obtenerGuardado){
            return res.status(400).json({
                mensaje: 'guardados no encontrados',
            })
        }

        res.status(200).json({
            obtenerGuardado,
        });
    } catch (error) {
        console.error("Error al obtener guardados:", error);
        res.status(500).json({
            mensaje: "Error al obtener los guardados",
            error: error.message,
        });
    }
};

export const deleteGuardado = async (req, res) => {
    try {
        const { id } = req.params;
        const objetoeliminar = await guardados.findOneAndDelete({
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
