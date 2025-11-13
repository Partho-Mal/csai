import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export async function connect() {

    if (process.env.DEMO_MODE === "true") {
        console.log("Demo mode enabled, skipping MongoDB connection");
        return;
    }

    try {
        await mongoose.connect(process.env.MONGO_URI!);
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log('MongoDB connected successfully');
        });

        connection.on('error', (err) => {
            console.log('MongoDB connection error. ' + err);
            process.exit(1);
        });

    } catch (error) {
        console.log('Something goes wrong!');
        console.log(error);
    }
}
