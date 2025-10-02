const express = require("express")
const app = express()
const PORT = 3000
const itemRoutes = require('./routes/itemRoutes')
app.use(express.json())

app.use((req, res, next) => {
    console.log(`Request method: ${req.method}, URL: ${req.url}`)
    next()
})

app.get("/", (req, res) => {
    res.send("Inventory API is Running")
})

app.get("/health", (req, res) => {
    res.json({ status: "Server is healthy and running fine!" })
})

app.use('/items', itemRoutes)

app.use((req, res) => {
    res.status(404).json({ message: "Roue not found" })
})

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})