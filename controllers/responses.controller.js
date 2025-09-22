// controllers/responses.controller.js
const Responses = require("../models/responses.model");

// Создать новую запись
exports.createResponse = async (req, res) => {
  try {
    const { user_id, target, answers } = req.body;
    if (!user_id || !target || !answers) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const response = await Responses.create({ user_id, target, answers });
    res.status(201).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Получить все ответы всех пользователей
exports.getAllResponses = async (req, res) => {
  try {
    const responses = await Responses.getAll();
    res.json(responses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// Получить все ответы пользователя
exports.getUserResponses = async (req, res) => {
  try {
    const { user_id } = req.query;
    if (!user_id) return res.status(400).json({ message: "Missing user_id" });

    const responses = await Responses.getByUserId(user_id);
    res.json(responses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Получить ответы пользователя по target
exports.getUserResponseByTarget = async (req, res) => {
  try {
    const { user_id, target } = req.query;
    if (!user_id || !target)
      return res.status(400).json({ message: "Missing parameters" });

    const response = await Responses.getByUserIdAndTarget(user_id, target);
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Обновить ответы
exports.updateResponse = async (req, res) => {
  try {
    const { id } = req.query;
    const { answers } = req.body;
    if (!id || !answers)
      return res.status(400).json({ message: "Missing data" });

    const response = await Responses.update(id, answers);
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Удалить запись
exports.deleteResponse = async (req, res) => {
  try {
    const { id } = req.query;
    if (!id) return res.status(400).json({ message: "Missing id" });

    const response = await Responses.delete(id);
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
