require("dotenv").config();

const express = require("express");
const swaggerUi = require("swagger-ui-express");

const bookRoutes = require("./routes/bookRoutes");
const swaggerDocument = require("./docs/swagger");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Book Management API is running",
    docs: "/api-docs"
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/api/books", bookRoutes);

app.use((req, res) => {
  return res.status(404).json({
    message: "Route not found"
  });
});

module.exports = app;