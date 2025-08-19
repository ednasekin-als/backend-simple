import express from 'express'
import mongoose from 'mongoose';
import dotenv from "dotenv";
import router from './router.js';
import fileUpload from 'express-fileupload';

const PORT = 5001;

const app = express()
dotenv.config()

const DB_URL = process.env.DB_URL;

app.use(fileUpload({}))
app.use(express.json());
app.use('/api', router);

async function startApp() {
    try {
        await mongoose.connect(DB_URL)
        app.listen(PORT, () => console.log(PORT));
    } catch (e) {
        console.log(e)
    }
}

startApp()

