
const express = require('express');
const application = express();
const PORT = 4000; 

// middleware to parse JSON
application.use(express.json());

// sample in-memory data
let library = [
  { bookId: 101, name: 'Atomic Habits', writer: 'James Clear' },
  { bookId: 102, name: 'Sapiens', writer: 'Yuval Noah Harari' }
];
let nextBookId = 103;

// GET all books
application.get('/books', (req, res) => {
  res.status(200).json(library);
});

// GET single book by id
application.get('/books/:bookId', (req, res) => {
  const id = parseInt(req.params.bookId);
  const found = library.find(item => item.bookId === id);
  if (!found) return res.status(404).json({ message: 'Book not found' });
  res.json(found);
});

// POST add new book
application.post('/books', (req, res) => {
  const { name, writer } = req.body;
  if (!name || !writer) {
    return res.status(400).json({ message: 'Name and writer are required' });
  }
  const newBook = { bookId: nextBookId++, name, writer };
  library.push(newBook);
  res.status(201).json(newBook);
});

// PUT update existing book
application.put('/books/:bookId', (req, res) => {
  const id = parseInt(req.params.bookId);
  const { name, writer } = req.body;
  const index = library.findIndex(item => item.bookId === id);
  if (index === -1) return res.status(404).json({ message: 'Book not found' });

  library[index] = {
    bookId: id,
    name: name || library[index].name,
    writer: writer || library[index].writer
  };
  res.json(library[index]);
});

// DELETE a book
application.delete('/books/:bookId', (req, res) => {
  const id = parseInt(req.params.bookId);
  const index = library.findIndex(item => item.bookId === id);
  if (index === -1) return res.status(404).json({ message: 'Book not found' });
  const removed = library.splice(index, 1)[0];
  res.json(removed);
});

// error handler
application.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

// start server
application.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});