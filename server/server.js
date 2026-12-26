import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import connectDB from "./config.js/Mongodb.js";
import authrouter from "./Routes/authroute.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000

app.use(express.json());
connectDB();

// authroutes
app.use('/api/auth', authrouter)


if(process.env.NODE_ENV='developemnt'){
    app.listen(port, () => {
        console.log(`server is running on ${port}`)
    })
}
export default app