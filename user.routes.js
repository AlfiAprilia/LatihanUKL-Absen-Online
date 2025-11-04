import express from 'express'

import {
    addUser,
    deleteUser,
    editUser,
    getAllUser,
    getUserById,
}from '../controllers/user.controller.js'

import { 
    authenticate 
} from '../controllers/auth.controller.js';

const app = express()

app.get("/", getAllUser)
app.get("/:User_id", getUserById)
app.post ("/add", addUser)
app.put("/edit/:User_id", editUser)
app.delete("/delete/:User_id", deleteUser)

app.post("/login", authenticate)

export default app