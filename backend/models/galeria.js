import mongoose from "mongoose";

const galeriaSchema = new mongoose.Schema({
    imagenGaleria: {
        type: String, require: true,
    },
})

const galeria = mongoose.model("Galeria", galeriaSchema);
export default galeria;
