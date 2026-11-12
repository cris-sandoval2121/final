//galeria
app.post("/galeria", async (req, res) => {
    try {
        const data = req.body;
        const nuevaGaleria = await galeria.create(data);

        res.status(200).json({
            mensaje: "la imagen se subio correctamente",
            datos: nuevaGaleria, //el post contienen esato datos es el post en si
        });
    } catch (error) {
        console.error(error, "error al subir galeria");
    }
});

app.get("/galeria", async (req, res) => {
    try {
        const getGaleria = await galeria.find();

        res.json({
            imagen: getGaleria, //aqui es donde obtiene la galeria imagenes
        });
    } catch (error) {
        console.error(error, "get galeria correcto");
    }
});

