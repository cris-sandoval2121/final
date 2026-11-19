import mongoose from "mongoose";

const perfilSchema = new mongoose.Schema({
    nombre: {
        type: String, required: true
    },
    avatar: {
        type: String, required: true
    },
    description: {
        type: String, required: true, default: "",
    },
    banner: {
        type: String, required: true
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "usuario",
        required: true,
        unique: true,
    },
})

const perfil = mongoose.model("Perfil", perfilSchema);
export default perfil