import mongoose from "mongoose";

const perfilSchema = new mongoose.Schema({
    nombre: {
        type: String, require: true
    },
    avatar:{
        type: String,  require: true
    },
    description:{
        type: String,  require: true
    },
    banner:{
        type: String,  require: true
    },
})

const perfil = mongoose.model("Perfil", perfilSchema );
export default perfil