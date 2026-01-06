// import
import express from 'express';
import dotenv from 'dotenv';
import cookieParser from "cookie-parser";
import connectDB from './db/db.js';
import userRoute from './routes/user.route.js';


// configure
dotenv.config()
const app = express();
const port = process.env.PORT || 4000;

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// routes
app.use('/api/auth', userRoute);


// server
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`✅ server is listening on : http://localhost:${port}/api/auth`);
    })
})


