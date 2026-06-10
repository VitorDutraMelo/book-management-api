const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Book Management API",
    version: "1.0.0",
    description:
      "REST API for managing books with CRUD operations, Basic Auth and Open Library integration."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local server"
    }
  ],
  components: {
    securitySchemes: {
      basicAuth: {
        type: "http",
        scheme: "basic"
      }
    },
    schemas: {
      Book: {
        type: "object",
        properties: {
          id: {
            type: "integer",
            example: 1
          },
          title: {
            type: "string",
            example: "Clean Code"
          },
          author: {
            type: "string",
            example: "Robert C. Martin"
          },
          publicationYear: {
            type: "integer",
            example: 2008
          },
          genre: {
            type: "string",
            example: "Programming"
          }
        }
      }
    }
  },
  security: [
    {
      basicAuth: []
    }
  ],
  paths: {
    "/api/books": {
      get: {
        summary: "Get all books",
        tags: ["Books"],
        responses: {
          200: {
            description: "Books retrieved successfully"
          },
          401: {
            description: "Authentication required"
          }
        }
      },
      post: {
        summary: "Create a new book",
        tags: ["Books"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["title", "author", "publicationYear", "genre"],
                properties: {
                  title: {
                    type: "string",
                    example: "Atomic Habits"
                  },
                  author: {
                    type: "string",
                    example: "James Clear"
                  },
                  publicationYear: {
                    type: "integer",
                    example: 2018
                  },
                  genre: {
                    type: "string",
                    example: "Self-development"
                  }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Book created successfully"
          },
          400: {
            description: "Validation error"
          },
          401: {
            description: "Authentication required"
          }
        }
      }
    },
    "/api/books/{id}": {
      get: {
        summary: "Get book by ID",
        tags: ["Books"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer"
            }
          }
        ],
        responses: {
          200: {
            description: "Book retrieved successfully"
          },
          404: {
            description: "Book not found"
          }
        }
      },
      put: {
        summary: "Update book by ID",
        tags: ["Books"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer"
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: {
                    type: "string",
                    example: "Clean Architecture"
                  },
                  author: {
                    type: "string",
                    example: "Robert C. Martin"
                  },
                  publicationYear: {
                    type: "integer",
                    example: 2017
                  },
                  genre: {
                    type: "string",
                    example: "Software Engineering"
                  }
                }
              }
            }
          }
        },
        responses: {
          200: {
            description: "Book updated successfully"
          },
          404: {
            description: "Book not found"
          }
        }
      },
      delete: {
        summary: "Delete book by ID",
        tags: ["Books"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer"
            }
          }
        ],
        responses: {
          200: {
            description: "Book deleted successfully"
          },
          404: {
            description: "Book not found"
          }
        }
      }
    },
    "/api/books/import/open-library": {
      post: {
        summary: "Import books from Open Library",
        tags: ["Open Library"],
        parameters: [
          {
            name: "query",
            in: "query",
            required: true,
            schema: {
              type: "string"
            },
            example: "harry potter"
          }
        ],
        responses: {
          201: {
            description: "Books imported successfully from Open Library"
          },
          400: {
            description: "Query parameter is required"
          },
          500: {
            description: "Error importing books from Open Library"
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;