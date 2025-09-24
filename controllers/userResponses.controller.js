const UserResponsesModel = require("../models/userResponses.model");

class UserResponsesController {
  // создать новый response
  static async create(req, res) {
    try {
      const { user_id, book_id, target, answers } = req.body;

      if (!user_id || !book_id || !target || !answers) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const response = await UserResponsesModel.create({
        user_id,
        book_id,
        target,
        answers,
      });

      res.status(201).json(response);
    } catch (error) {
      console.error("Error creating response:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // получить все ответы пользователя по книге
  static async getByUserAndBook(req, res) {
    try {
      const { user_id, book_id } = req.params;

      const responses = await UserResponsesModel.findByUserAndBook(
        user_id,
        book_id
      );

      res.json(responses);
    } catch (error) {
      console.error("Error fetching responses:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // получить один ответ
  static async getById(req, res) {
    try {
      const { id } = req.params;

      const response = await UserResponsesModel.findById(id);

      if (!response) {
        return res.status(404).json({ error: "Response not found" });
      }

      res.json(response);
    } catch (error) {
      console.error("Error fetching response:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // обновить response
  static async update(req, res) {
    try {
      const { id } = req.params;
      const { target, answers } = req.body;

      const response = await UserResponsesModel.update(id, { target, answers });

      if (!response) {
        return res.status(404).json({ error: "Response not found" });
      }

      res.json(response);
    } catch (error) {
      console.error("Error updating response:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // удалить response
  static async delete(req, res) {
    try {
      const { id } = req.params;

      const response = await UserResponsesModel.delete(id);

      if (!response) {
        return res.status(404).json({ error: "Response not found" });
      }

      res.json({ message: "Response deleted", response });
    } catch (error) {
      console.error("Error deleting response:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
}

module.exports = UserResponsesController;
