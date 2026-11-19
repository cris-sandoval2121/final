import mongoose from "mongoose";

const guardadosSchema = new mongoose.Schema({
        usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "usuario",
        required: true
    },

    publicacion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true
    }
})


const guardados = mongoose.model("Guardados", guardadosSchema);
export default guardados
