const express = require("express")
const router = express.Router()
const jwt = require("jsonwebtoken");
const Book = require("../models/book");


router.post("/", async (req, res) => {
    const book = new Book(req.body)
    await book.save()
    res.status(201).json(book)
})

router.get("/", async (req, res) => {
    const books = await Book.find()
    res.json(books)
})
router.get("/:title",async (req,res)=>{
    const title=req.params.title;
    const books=await Book.find({title:new RegExp(title,"i")})
    res.json(books)

})

router.get("/:start/:limit", async (req, res) => {
    const start = parseInt(req.params.start);
    const limit = parseInt(req.params.limit);
    const books = await Book.find().skip(start).limit(limit);
    res.json(books);
});
router.get("/search", async (req, res) => {
    const q = req.query.q
    const books = await Book.find({ title: new RegExp(q, "i") })
    res.json(books)
})
router.post("/login", async (req, res) => {
    const id = req.body.id;       
    const title = req.body.title; 
    
    const book = await Book.findById(id);

    
    if (book.title === title) {
            const token = jwt.sign(
            { id: book._id, title: book.title },      
            process.env.JWT_SECRET,                 
            { expiresIn: "1h" }              
                );
        res.status(201).json({ book, token });
    } else {
        res.status(401).json({ message: "ID does not match any existing book" });
    }
});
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
