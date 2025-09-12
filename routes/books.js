const express = require("express")
const router = express.Router()
const Book = require("../models/book")

router.post("/", async (req, res) => {
    const book = new Book(req.body)
    await book.save()
    res.json(book)
})

router.get("/", async (req, res) => {
    const books = await Book.find()
    res.json(books)
})

router.get("/search", async (req, res) => {
    const q = req.query.q
    const books = await Book.find({ title: new RegExp(q, "i") })
    res.json(books)
})

router.get("/:id", async (req, res) => {
    const book = await Book.findById(req.params.id)
    res.json(book)
})

router.put("/:id", async (req, res) => {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
})

router.delete("/:id", async (req, res) => {
    const deleted = await Book.findByIdAndDelete(req.params.id)
    res.json(deleted)
})

module.exports = router
