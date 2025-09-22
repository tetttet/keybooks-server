// routes/responses.routes.js
const express = require("express");
const router = express.Router();
const responsesController = require("../controllers/responses.controller");

// POST /api/responses - создать новую запись
router.post("/", responsesController.createResponse);

router.get("/all", responsesController.getAllResponses);

// GET /api/responses?user_id=xxx - получить все ответы пользователя
router.get("/", responsesController.getUserResponses);

// GET /api/responses/target?user_id=xxx&target=yyy - получить ответы по target
router.get("/target", responsesController.getUserResponseByTarget);

// PUT /api/responses?id=xxx - обновить запись
router.put("/", responsesController.updateResponse);

// DELETE /api/responses?id=xxx - удалить запись
router.delete("/", responsesController.deleteResponse);

module.exports = router;
