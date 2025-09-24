const Book = require("../models/books.model");

const BooksController = {
  // Создать книгу
  async create(req, res) {
    try {
      const { title, author, bookcover } = req.body;
      const user_id = req.user?.id || req.body.user_id; // берём из токена или из body

      if (!title || !author || !user_id) {
        return res
          .status(400)
          .json({ error: "Title, author и user_id обязательны" });
      }

      const book = await Book.create({ title, author, bookcover, user_id });

      // ⚡ возвращаем только id
      res.status(201).json({ id: book.id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Ошибка при создании книги" });
    }
  },

  // Получить все книги пользователя
  async getAllByUser(req, res) {
    try {
      const user_id = req.user?.id || req.params.userId;
      const books = await Book.findAllByUser(user_id);
      res.json(books);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Ошибка при получении списка книг" });
    }
  },

  // Получить книгу по ID
  async getOne(req, res) {
    try {
      const { id } = req.params;
      const book = await Book.findById(id);

      if (!book) {
        return res.status(404).json({ error: "Книга не найдена" });
      }

      res.json(book);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Ошибка при получении книги" });
    }
  },

  // Обновить книгу
  async update(req, res) {
    try {
      const { id } = req.params;
      const { title, author, bookcover } = req.body;

      const book = await Book.update(id, { title, author, bookcover });

      if (!book) {
        return res.status(404).json({ error: "Книга не найдена" });
      }

      res.json(book);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Ошибка при обновлении книги" });
    }
  },

  // Удалить книгу
  async remove(req, res) {
    try {
      const { id } = req.params;
      const book = await Book.delete(id);

      if (!book) {
        return res.status(404).json({ error: "Книга не найдена" });
      }

      res.json({ message: "Книга удалена", book });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Ошибка при удалении книги" });
    }
  },
};

module.exports = BooksController;
