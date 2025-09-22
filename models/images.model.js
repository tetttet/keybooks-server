const pool = require("../config/db");

// Получить массив изображений пользователя
async function getUserImages(userId) {
  const query = `
        SELECT images
        FROM user_images
        WHERE user_id = $1
    `;
  const { rows } = await pool.query(query, [userId]);
  return rows[0]?.images || [];
}

// Добавить одно изображение к массиву
async function addImage(userId, image) {
  // Если записи нет — создаём пустую
  const query = `
        INSERT INTO user_images (user_id, images)
        VALUES ($1, $2)
        ON CONFLICT (user_id)
        DO UPDATE SET images = user_images.images || EXCLUDED.images, updated_at = now()
        RETURNING images
    `;
  const { rows } = await pool.query(query, [userId, JSON.stringify([image])]);
  return rows[0].images;
}

// Обновить конкретное изображение по индексу
async function updateImage(userId, index, newImage) {
  const images = await getUserImages(userId);
  if (index < 0 || index >= images.length) throw new Error("Invalid index");

  images[index] = newImage;

  const query = `
        UPDATE user_images
        SET images = $1, updated_at = now()
        WHERE user_id = $2
        RETURNING images
    `;
  const { rows } = await pool.query(query, [JSON.stringify(images), userId]);
  return rows[0].images;
}

// Удалить изображение по индексу
async function deleteImage(userId, index) {
  const images = await getUserImages(userId);
  if (index < 0 || index >= images.length) throw new Error("Invalid index");

  images.splice(index, 1);

  const query = `
        UPDATE user_images
        SET images = $1, updated_at = now()
        WHERE user_id = $2
        RETURNING images
    `;
  const { rows } = await pool.query(query, [JSON.stringify(images), userId]);
  return rows[0].images;
}

module.exports = {
  getUserImages,
  addImage,
  updateImage,
  deleteImage,
};
