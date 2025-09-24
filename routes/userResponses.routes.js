const express = require("express");
const UserResponsesController = require("../controllers/userResponses.controller");

const router = express.Router();

// создать новый response
router.post("/", UserResponsesController.create);

// получить все ответы пользователя по книге
router.get("/:user_id/:book_id", UserResponsesController.getByUserAndBook);

// получить один ответ
router.get("/:id", UserResponsesController.getById);

// обновить response
router.put("/:id", UserResponsesController.update);

// удалить response
router.delete("/:id", UserResponsesController.delete);

module.exports = router;
