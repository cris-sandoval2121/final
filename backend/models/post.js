import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    text: {
        type: String,
    },
    imagen: {
        type: String,
    },
    guardado: {
        type: Boolean
    },
    likes: {
        type: Boolean
    }
})

const Post = mongoose.model("Post", postSchema);
export default Post;




//    texto: texto,
//       imagen: imagen,
//       guardado: guardado,
//       likes:false,