import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'el emial es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true,
        maxlength: 254,
    },

    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        minlength: 3,
        maxlength: 20,
        match: /^[a-z0-9_]+$/,
    },

    password: {
        type: String,
        required: [true, "La contraseña es obligatoria"],
        minlength: 8,
        select: false,
    }
}, {
    // timestamps: true
});

const usuario = mongoose.model("usuario", usuarioSchema);

export default usuario;
