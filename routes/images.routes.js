const express = require("express");
const router = express.Router();
const ImagesController = require("../controllers/images.controller");

// Получить все изображения
router.get("/", ImagesController.getImages);

// Добавить новое изображение
router.post("/", ImagesController.addImage);

// Обновить изображение по индексу
router.put("/:index", ImagesController.updateImage);

// Удалить изображение по индексу
router.delete("/:index", ImagesController.deleteImage);

module.exports = router;
