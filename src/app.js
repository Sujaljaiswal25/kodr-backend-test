const express = require("express")
const userRoutes = require("./routes/user.routes")

const app = express()

app.use(express.json())


app.use("/api", userRoutes)

app.get("/api/health", (req, res) => {
    res.status(200).json({ message: "API is running smoothly" })
})


module.exports = app
