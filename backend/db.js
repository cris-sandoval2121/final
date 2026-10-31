import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/post")
        console.log('conectado al cervidor de mongo db ');
    } catch (error) {
        console.error(error, 'error al conectar a mongo');
    }

}

export default connectDB;