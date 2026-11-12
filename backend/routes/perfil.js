//crear perfil
app.post("/perfil", async (req, res) => {
    try {
        const datos = req.body; // req.nbody contiene la solicutud osea lo que se envia nombre avatar description banner
        const nuevoPerfil = await perfil.create(datos); //ahora datos contiene esa informacion // ahora todo esta guardado en "nuevoPerfil"

        res.status(201).json({
            mensaje: "perfil datos creados",
            nuevoPerfil,
        });
    } catch (error) {
        console.error(error, "no se conecvtottt perfil");
        res.status(500).json({
            mensaje: "hay un error con post perfil",
            error: error,
        });
    }
});

app.put("/perfil/:id", async (req, res) => {
    //el/:id indica que es un dato dinamico osea esat diciendo /perfil/:12hdte3
    try {
        const { id } = req.params; //ahora req.params es ingual al id guardado desestructurado
        const datosActualizados = req.body; //datos actualizado es el req.body osea los datos que se envian la peticion solicutud put con laminfo

        const perfilActualizado = await perfil.findByIdAndUpdate(
            id, //id igual al id de el objeto
            datosActualizados, //los datos que se actualizaron enviando la peticion put en el req.body
            { new: true, runValidators: true }, //y esto devuelve el objeto completo ya actualizado osea datosactualizado ya actualizados:D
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
            error: error,
        });
    }
});

app.get("/perfil", async (req, res) => {
    try {
        // const data = req.body;
        const perfiles = await perfil.find();
        res.status(200).json({
            perfiles,
        });
    } catch (error) {
        console.error(error);
    }
});
