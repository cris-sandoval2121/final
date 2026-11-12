//seccion crear post
app.post("/publicaciones", async (req, res) => {
    try {
        const datos = req.body;
        const nuevoPost = await Post.create(datos);

        res.status(201).json({
            mensaje: "recibi los datos correctamente",
            nuevoPost,
        });
    } catch (error) {
        console.error(error, "no se conecvtottt");
        res.status(400).json({
            mensaje: "hay un error",
            error: error,
        });
    }
});
app.get("/publicaciones", async (req, res) => {
    try {
        const info = req.body;
        const datos = await Post.find(info);

        res.json({
            datos,
        });
    } catch (error) {
        console.error(error, "no se trajo nmada de mongo");
        res.status(400).json({
            mensaje: "error al hacer la petision",
            error: error,
        });
    }
});

app.delete("/publicaciones/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const objetoeliminar = await Post.findByIdAndDelete(id);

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

app.put("/publicaciones/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const publicacionLike = req.body;

        const publicacionlikeada = await Post.findByIdAndUpdate(
            id,
            publicacionLike,
            { new: true },
        );

        if (!publicacionlikeada) {
            res.status(404).json({ mensaje: "no se encontro el post a likear" });
        }

        res.status(200).json({
            publicacionlikeada,
        });
    } catch (error) {
        console.error("error al dar like en el servidor");
    }
});