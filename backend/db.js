import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('conectado al cervidor de mongo db ');
    } catch (error) {
        console.error( 'error al conectar a mongo', error.message);
        process.exit(1);
    }

}

export default connectDB;