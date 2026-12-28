import express from "express"
import { registerUser, testingApi, userlogin } from "../Controllers/Authcontrollers.js"
const authrouter = express.Router()

authrouter.get("/test", testingApi)
authrouter.post("/register", registerUser)
authrouter.post('/login',userlogin)


export default authrouter