const express = require("express");

const basicAuth = require("../middlewares/basicAuth");

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  importBooksFromOpenLibrary
} = require("../controllers/bookController");

const router = express.Router();

router.use(basicAuth);

router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

router.post("/import/open-library", importBooksFromOpenLibrary);

module.exports = router;