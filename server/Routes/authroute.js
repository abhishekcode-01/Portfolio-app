import express from "express"
import { testingApi } from "../Controllers/Authcontrollers.js"
const authrouter = express.Router()

authrouter.get("/test", testingApi)

export default authrouter