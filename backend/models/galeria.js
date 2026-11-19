import mongoose from "mongoose";

const galeriaSchema = new mongoose.Schema({
    imagenGaleria: {
        type: String, required: true,
    },

    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "usuario",
        required: true,
    },



})

const galeria = mongoose.model("Galeria", galeriaSchema);
export default galeria;
