const axios = require('axios');
const express = require('express');
let books = require("./booksdb.js");
let public_users = express.Router();

// ---------------- Task 6: Register user (placeholder for completeness) ----------------
public_users.post("/register", (req, res) => {
  return res.status(300).json({ message: "Yet to be implemented" });
});

// ---------------- Task 1: Get all books ----------------
public_users.get('/', function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// ---------------- Task 2: Get book details by ISBN ----------------
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) res.send(JSON.stringify(book, null, 4));
  else res.status(404).json({ message: "Book not found" });
});

// ---------------- Task 3: Get books by Author ----------------
public_users.get('/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  let results = [];
  for (let key in books) {
    if (books[key].author.toLowerCase() === author) results.push(books[key]);
  }
  res.send(JSON.stringify(results, null, 4));
});

// ---------------- Task 4: Get books by Title ----------------
public_users.get('/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  let results = [];
  for (let key in books) {
    if (books[key].title.toLowerCase() === title) results.push(books[key]);
  }
  res.send(JSON.stringify(results, null, 4));
});

// ---------------- Task 5: Get book reviews ----------------
public_users.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) res.send(JSON.stringify(book.reviews, null, 4));
  else res.status(404).json({ message: "Book not found" });
});

// ---------------- Task 10: Async - Get all books ----------------
public_users.get('/async/books', async (req, res) => {
  try {
    const response = await axios.get('http://localhost:5000/');
    res.status(200).send(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching books", error: error.message });
  }
});

// ---------------- Task 11: Async - Get book details by ISBN ----------------
public_users.get('/async/isbn/:isbn', async (req, res) => {
  try {
    const isbn = req.params.isbn;
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    res.status(200).send(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching book details by ISBN", error: error.message });
  }
});

// ---------------- Task 12: Async - Get books by Author ----------------
public_users.get('/async/author/:author', async (req, res) => {
  try {
    const author = req.params.author;
    const response = await axios.get('http://localhost:5000/');
    const booksData = response.data;
    const results = [];
    for (let key in booksData) {
      if (booksData[key].author.toLowerCase() === author.toLowerCase()) results.push(booksData[key]);
    }
    if (results.length > 0) res.status(200).json(results);
    else res.status(404).json({ message: `No books found for author ${author}` });
  } catch (error) {
    res.status(500).json({ message: "Error fetching books by author", error: error.message });
  }
});

// ---------------- Task 13: Async - Get books by Title ----------------
public_users.get('/async/title/:title', async (req, res) => {
  try {
    const title = req.params.title;
    const response = await axios.get('http://localhost:5000/');
    const booksData = response.data;
    const results = [];
    for (let key in booksData) {
      if (booksData[key].title.toLowerCase() === title.toLowerCase()) results.push(booksData[key]);
    }
    if (results.length > 0) res.status(200).json(results);
    else res.status(404).json({ message: `No books found with title "${title}"` });
  } catch (error) {
    res.status(500).json({ message: "Error fetching books by title", error: error.message });
  }
});

module.exports.general = public_users;