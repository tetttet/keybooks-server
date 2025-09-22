const ImagesModel = require("../models/images.model");

// Получить все изображения пользователя
async function getImages(req, res) {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ message: "userId is required" });

    const images = await ImagesModel.getUserImages(userId);
    res.json({ images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// Добавить новое изображение
async function addImage(req, res) {
  try {
    const { userId, url, description } = req.body;
    if (!userId || !url)
      return res.status(400).json({ message: "userId and URL are required" });

    const newImage = { url, description };
    const images = await ImagesModel.addImage(userId, newImage);

    res.json({ images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// Обновить изображение по индексу
async function updateImage(req, res) {
  try {
    const { userId } = req.body;
    const { index } = req.params;
    const { url, description } = req.body;

    if (!userId || !url)
      return res.status(400).json({ message: "userId and URL are required" });

    const updatedImage = { url, description };
    const images = await ImagesModel.updateImage(
      userId,
      Number(index),
      updatedImage
    );

    res.json({ images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// Удалить изображение по индексу
async function deleteImage(req, res) {
  try {
    const { userId } = req.query;
    const { index } = req.params;

    if (!userId) return res.status(400).json({ message: "userId is required" });

    const images = await ImagesModel.deleteImage(userId, Number(index));
    res.json({ images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getImages,
  addImage,
  updateImage,
  deleteImage,
};
