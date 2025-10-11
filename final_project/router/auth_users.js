const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

// ✅ Register route
regd_users.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const userExists = users.some(user => user.username === username);
  if (userExists) {
    return res.status(409).json({ message: "Username already exists" });
  }

  users.push({ username, password });
  return res.status(201).json({ message: "User registered successfully" });
});

// ✅ Check if username is valid
const isValid = (username) => {
  return users.some(user => user.username === username);
};

// ✅ Check if username and password match
const authenticatedUser = (username, password) => {
  return users.some(user => user.username === username && user.password === password);
};

// ✅ Login route
regd_users.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Check if username and password are provided
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  // Check if user exists
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  // Create JWT token
  const accessToken = jwt.sign(
    { username: username },
    "access", // secret key
    { expiresIn: "1h" }
  );

  // Save token in session
  req.session.authorization = {
    accessToken
  };

  return res.status(200).json({ message: "User successfully logged in", accessToken });
});

// ✅ Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    book.reviews[username] = review;
    authenticated.post('/auth/review/:isbn', (req, res) => {
        const isbn = req.params.isbn;
        const review = req.query.review; // review text from query
        const username = req.session.authorization?.accessToken
            ? jwt.decode(req.session.authorization.accessToken).username
            : null;
    
        if (!username) {
            return res.status(401).json({ message: "User not logged in" });
        }
    
        const book = books[isbn];
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

    return res.status(200).json({ message: `Review for ISBN ${isbn} added/updated successfully`, reviews: book.reviews });
});

authenticated.delete('/auth/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const username = req.session.authorization?.accessToken
        ? jwt.decode(req.session.authorization.accessToken).username
        : null;

    if (!username) {
        return res.status(401).json({ message: "User not logged in" });
    }

    const book = books[isbn];
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    // Check if the user has a review
    if (!book.reviews[username]) {
        return res.status(404).json({ message: "No review found for this user" });
    }

    // Delete the review
    delete book.reviews[username];

    return res.status(200).json({ message: `Review by ${username} deleted successfully`, reviews: book.reviews });
});

.0
})
module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;