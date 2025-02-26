const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async ()=> {
    try {
        const db = process.env.MONGO_URI || 'mongodb://localhost:27017/dental-care';
        await mongoose.connect(db, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected');
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }

}

module.exports = connectDB;