app.post("/guardados", async (req, res) => {
    try {
        const data = req.body;
        const guardadodata = await guardados.create(data);

        if (!guardadodata) {
            res.status(404).json({ mensaje: "guardado no excitoso" });
        }
        res.status(200).json({
            mensaje: "se guardo correctamente",
            guardadodata,
        });
    } catch (error) {
        console.error("error servidor guardados");
    }
});

app.get("/guardados", async (req, res) => {
    try {
        const obtenerGuardado = await guardados.find();

        return res.status(200).json({
            obtenerGuardado,
        });
    } catch (error) {
        console.error("Error al obtener guardados:", error);

        return res.status(500).json({
            mensaje: "Error al obtener los guardados",
            error: error.message,
        });
    }
});

app.delete("/guardados/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const objetoeliminar = await guardados.findByIdAndDelete(id);

        if (!objetoeliminar) {
            return res.status(404.0).json({ mensaje: "documento no encontrado" });
        }

        return res.status(200.0).json({
            mensaje: "Documento eliminado correctamente",
            objetoeliminar,
        });
    } catch (error) {
        return res.status(500.0).json({
            mensaje: "Error al eliminar el documento",
            error: error.message,
        });
    }
});