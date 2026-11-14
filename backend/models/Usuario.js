import mongoose from "mongoose";

const usuarioSchema  = new mongoose.Schema({
    email: {
        type: String, require: true, unitque: true},

    password: { type: String, require: true,}

});

const usuario = mongoose.model("usuario", usuarioSchema);

export default usuario