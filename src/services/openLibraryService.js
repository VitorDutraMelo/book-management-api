const axios = require("axios");

async function searchBooksFromOpenLibrary(query) {
  const response = await axios.get("https://openlibrary.org/search.json", {
    params: {
      q: query,
      limit: 5
    }
  });

  const books = response.data.docs.map((book, index) => {
    return {
      id: Date.now() + index,
      title: book.title || "Unknown title",
      author: book.author_name ? book.author_name.join(", ") : "Unknown author",
      publicationYear: book.first_publish_year || null,
      genre: book.subject ? book.subject[0] : "Unknown"
    };
  });

  return books;
}

module.exports = {
  searchBooksFromOpenLibrary
};