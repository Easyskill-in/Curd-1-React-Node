const express = require("express")
const app = express()
const cors = require("cors")
const mongoose = require("mongoose")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

mongoose.connect("mongodb://localhost:27017/Xman").then(() => {
    console.log("database connected successfully....")
}).catch((err) => {
    console.log("Error : ", err.message)
})

const Schema = new mongoose.Schema({
    Task: String
})

const TaskModel = mongoose.model("MONGOS_USER", Schema)

// mongodb://localhost:27017/


app.get("/", (req, res) => {
    res.json({ data: "Hello" })
})


app.get("/task", async (req, res) => {
    try {

        const allTask = await TaskModel.find()
        res.json({
            success: true,
            data: allTask
        })
    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
})

app.post("/addTask", async (req, res) => {
    const { UserTask } = req.body;
    try {
        const newTask = new TaskModel({
            Task: UserTask
        })

        const data = await newTask.save()

        res.json({
            success: true,
            data
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
})


app.delete("/task/:id", async (req, res) => {
    const id = req.params.id;
    try {

        const data = await TaskModel.findByIdAndDelete(id)
        // const data = await newTask.save()

        res.json({
            success: true,
            data
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
})
// app.post("/task/:id")
// app.get("/task/:id")
// app.put("/task/:id")

app.listen(3000, () => {
    console.log("Server is running on PORT 3000")
})