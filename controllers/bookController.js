const Book = require("../models/Book");

// ADD BOOK
exports.addBook = async (req,res)=>{
try{
const book = await Book.create(req.body);
res.status(201).json(book);
}catch(err){
res.status(400).json({message: err.message});
}
};

// GET ALL
exports.getBooks = async (req,res)=>{
try{
const books = await Book.find();
res.status(200).json(books);
}catch(err){
res.status(500).json({message: err.message});
}
};

// GET BY ID
exports.getBookById = async (req,res)=>{
try{
const book = await Book.findById(req.params.id);
if(!book) return res.status(404).json({msg:"Not Found"});
res.json(book);
}catch(err){
res.status(500).json({message: err.message});
}
};

// UPDATE
exports.updateBook = async (req,res)=>{
try{
const book = await Book.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);
res.json(book);
}catch(err){
res.status(400).json({message: err.message});
}
};

// DELETE
exports.deleteBook = async (req,res)=>{
try{
await Book.findByIdAndDelete(req.params.id);
res.json({msg:"Deleted"});
}catch(err){
res.status(500).json({message: err.message});
}
};

// SEARCH
exports.searchBook = async (req,res)=>{
try{
const books = await Book.find({
title: new RegExp(req.query.title,"i")
});
res.json(books);
}catch(err){
res.status(500).json({message: err.message});
}
};