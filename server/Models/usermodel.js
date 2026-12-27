import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({
    name: {
        type: "string",
        required: true,
        trim: true
    },
    email: {
        type: "string",
        required: true
    },
    password: {
        type: "string",
        unique: true
    }
})

export const usermodel = mongoose.model("User", UserSchema)
