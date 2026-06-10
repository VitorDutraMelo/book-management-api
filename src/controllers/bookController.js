const books = require("../data/books");
const { searchBooksFromOpenLibrary } = require("../services/openLibraryService");

function getAllBooks(req, res) {
  return res.status(200).json({
    message: "Books retrieved successfully",
    total: books.length,
    books
  });
}

function getBookById(req, res) {
  const { id } = req.params;

  const book = books.find((book) => book.id === Number(id));

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  return res.status(200).json({
    message: "Book retrieved successfully",
    book
  });
}

function createBook(req, res) {
  const { title, author, publicationYear, genre } = req.body;

  if (!title || !author || !publicationYear || !genre) {
    return res.status(400).json({
      message: "Title, author, publicationYear and genre are required"
    });
  }

  const newBook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title,
    author,
    publicationYear,
    genre
  };

  books.push(newBook);

  return res.status(201).json({
    message: "Book created successfully",
    book: newBook
  });
}

function updateBook(req, res) {
  const { id } = req.params;
  const { title, author, publicationYear, genre } = req.body;

  const bookIndex = books.findIndex((book) => book.id === Number(id));

  if (bookIndex === -1) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  books[bookIndex] = {
    ...books[bookIndex],
    title: title ?? books[bookIndex].title,
    author: author ?? books[bookIndex].author,
    publicationYear: publicationYear ?? books[bookIndex].publicationYear,
    genre: genre ?? books[bookIndex].genre
  };

  return res.status(200).json({
    message: "Book updated successfully",
    book: books[bookIndex]
  });
}

function deleteBook(req, res) {
  const { id } = req.params;

  const bookIndex = books.findIndex((book) => book.id === Number(id));

  if (bookIndex === -1) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  return res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook[0]
  });
}

async function importBooksFromOpenLibrary(req, res) {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Query parameter is required"
      });
    }

    const importedBooks = await searchBooksFromOpenLibrary(query);

    books.push(...importedBooks);

    return res.status(201).json({
      message: "Books imported successfully from Open Library",
      totalImported: importedBooks.length,
      books: importedBooks
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error importing books from Open Library",
      error: error.message
    });
  }
}

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  importBooksFromOpenLibrary
};