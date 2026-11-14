import mongoose from "mongoose";

const guardadosSchema = new mongoose.Schema({
    publicacionId:{
        type: String, require: true,
    }
})


const guardados = mongoose.model("Guardados", guardadosSchema);
export default guardados