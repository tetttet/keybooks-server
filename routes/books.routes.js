const express = require("express");
const router = express.Router();
const BooksController = require("../controllers/books.controller");

// CRUD роуты
router.post("/", BooksController.create); // Создать книгу
router.get("/user/:userId", BooksController.getAllByUser); // Все книги пользователя
router.get("/:id", BooksController.getOne); // Одна книга
router.put("/:id", BooksController.update); // Обновить
router.delete("/:id", BooksController.remove); // Удалить

module.exports = router;
