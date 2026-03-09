const express = require("express");
const app = express();

const PORT = 3000;

// middleware to read JSON
app.use(express.json());

// temporary database
let books = [];

/*
CREATE
*/
app.post("/books", (req, res) => {

  const { id, title, author } = req.body;

  const newBook = {
    id,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

/*
READ ALL
*/
app.get("/books", (req, res) => {
  res.json(books);
});

/*
READ SINGLE
*/
app.get("/books/:id", (req, res, next) => {

  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    const error = new Error("Book not found");
    error.status = 404;
    return next(error);
  }

  res.json(book);
});

/*
UPDATE
*/
app.put("/books/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  const { title, author } = req.body;

  if (title) book.title = title;
  if (author) book.author = author;

  res.json({
    message: "Book updated successfully",
    book
  });

});

/*
DELETE
*/
app.delete("/books/:id", (req, res) => {

  const id = parseInt(req.params.id);

  books = books.filter(b => b.id !== id);

  res.json({
    message: "Book deleted successfully"
  });

});

/*
404 ROUTE
*/
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

/*
ERROR HANDLER
*/
app.use((err, req, res, next) => {

  console.error(err.message);

  res.status(err.status || 500).json({
    error: err.message
  });

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});