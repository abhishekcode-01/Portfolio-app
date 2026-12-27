import express from "express"
import { registerUser, testingApi } from "../Controllers/Authcontrollers.js"
const authrouter = express.Router()

authrouter.get("/test", testingApi)
authrouter.post("/register", registerUser)

export default authrouter