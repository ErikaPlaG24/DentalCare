const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // Obtén la URI de conexión de MongoDB desde las variables de entorno
        const db = process.env.MONGO_URI || 'mongodb://localhost:27017/dental-care';
        
        // Conexión a la base de datos
        await mongoose.connect(db);
        console.log('✅ MongoDB connected');
    } catch (error) {
        // Si ocurre un error, imprímelo y termina el proceso
        console.error('❌ Error conectando a MongoDB:', error.message);
        process.exit(1); // Termina la aplicación con un código de error
    }
};

module.exports = connectDB;