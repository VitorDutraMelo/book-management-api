# 📚 Book Management API

A complete RESTful API built with **Node.js** and **Express.js** for managing a collection of books.

This project was developed as part of a backend challenge and demonstrates fundamental API development concepts, including:

* CRUD Operations
* REST Architecture
* Authentication
* External API Integration
* API Documentation
* Error Handling
* Express Middleware

The API also integrates with the **Open Library API**, allowing books to be imported dynamically into the collection.

---

# 🚀 Features

✅ Create Books

✅ Retrieve All Books

✅ Retrieve Books by ID

✅ Update Existing Books

✅ Delete Books

✅ Import Books from Open Library

✅ Basic Authentication

✅ Swagger Documentation

✅ JSON REST Responses

---

# 🛠️ Technologies Used

### Backend

* Node.js
* Express.js
* Axios
* Dotenv
* Swagger UI Express

### External Services

* Open Library API

### Development Tools

* Nodemon
* VS Code
* Thunder Client / Postman

---

# 📂 Project Structure

```text
book-management-api
│
├── images
│   ├── GET.png
│   ├── ID.png
│   ├── JSON.png
│   ├── OPEN.png
│   ├── POST.png
│   ├── PUT.png
│   └── TERMINAL.png
│
├── src
│   ├── controllers
│   ├── data
│   ├── docs
│   ├── middlewares
│   ├── routes
│   ├── services
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

# 🔐 Authentication

All endpoints are protected using Basic Authentication.

Example credentials:

```text
Username: admin
Password: 123456
```

In Postman or Thunder Client:

```text
Authorization
→ Basic Auth
```

---

# 🌐 Open Library Integration

This project integrates with the Open Library public API.

Books can be imported directly into the local collection through the endpoint:

```http
POST /api/books/import/open-library?query=harry potter
```

The imported data includes:

* Title
* Author
* Publication Year
* Genre

---

# 📡 API Endpoints

## Get All Books

```http
GET /api/books
```

## Get Book By ID

```http
GET /api/books/:id
```

## Create Book

```http
POST /api/books
```

## Update Book

```http
PUT /api/books/:id
```

## Delete Book

```http
DELETE /api/books/:id
```

## Import Books From Open Library

```http
POST /api/books/import/open-library?query=harry potter
```

---

# 📸 Project Preview

## 🚀 Application Running

![Terminal](./images/TERMINAL.png)

---

## 📚 Get All Books Endpoint

![Get All Books](./images/GET.png)

---

## 🔍 Get Book By ID Endpoint

![Get Book By ID](./images/ID.png)

---

## ➕ Create Book Endpoint

![Create Book](./images/POST.png)

---

## ✏️ Update Book Endpoint

![Update Book](./images/PUT.png)

---

## 🌐 Import Books From Open Library

![Open Library](./images/OPEN.png)

---

## 📄 JSON Response Example

![JSON Response](./images/JSON.png)

---

# 🧪 Example Request

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "publicationYear": 2018,
  "genre": "Self-development"
}
```

---

# 🧪 Example Response

```json
{
  "message": "Book created successfully",
  "book": {
    "id": 3,
    "title": "Atomic Habits",
    "author": "James Clear",
    "publicationYear": 2018,
    "genre": "Self-development"
  }
}
```

---

# 📖 Swagger Documentation

After starting the server, access:

```text
http://localhost:3000/api-docs
```

Swagger provides:

* Interactive API testing
* Endpoint descriptions
* Request examples
* Response examples
* Authentication information

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/book-management-api.git
```

Navigate into the project:

```bash
cd book-management-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000

BASIC_AUTH_USER=admin
BASIC_AUTH_PASSWORD=123456
```

Start the application:

```bash
npm run dev
```

---

# 🎯 Learning Objectives

This project was built to strengthen knowledge of:

* REST API Design
* Express.js
* Middleware
* Authentication
* External API Consumption
* API Documentation
* Error Handling
* Backend Development Best Practices

---

# 👨‍💻 Author

**Vitor Dutra Melo**

Backend Developer

Passionate about building scalable APIs, learning modern backend technologies, and continuously improving software engineering skills.

GitHub:
https://github.com/VitorDutraMelo
