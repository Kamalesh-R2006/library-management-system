require("dotenv").config()
const express = require("express")
const connectDb = require("./database/db")
const booksRouter = require("./routes/books")

const app = express()
app.use(express.json())
app.use("/books", booksRouter)

app.get("/", (req, res) => {
    res.send("Library API is running")
})

const  PORT = process.env.PORT 

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log("Server started at http://localhost:" + PORT)
    })
})
