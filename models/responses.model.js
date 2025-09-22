// models/responses.model.js
const pool = require("../config/db");

class Responses {
  // Создать новую запись
  static async create({ user_id, target, answers }) {
    const query = `
      INSERT INTO user_responses (user_id, target, answers)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [user_id, target, answers];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // Получить все ответы пользователя
  static async getByUserId(user_id) {
    const query = `
      SELECT * FROM user_responses
      WHERE user_id = $1
      ORDER BY created_at DESC
    `;
    const { rows } = await pool.query(query, [user_id]);
    return rows;
  }

  // Получить все ответы всех пользователей
  static async getAll() {
    const query = `
      SELECT * FROM user_responses
      ORDER BY created_at DESC
    `;
    const { rows } = await pool.query(query);
    return rows;
  }

  // Получить ответы пользователя по target (кому адресованы)
  static async getByUserIdAndTarget(user_id, target) {
    const query = `
      SELECT * FROM user_responses
      WHERE user_id = $1 AND target = $2
    `;
    const { rows } = await pool.query(query, [user_id, target]);
    return rows[0];
  }

  // Обновить ответы
  static async update(id, answers) {
    const query = `
      UPDATE user_responses
      SET answers = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `;
    const { rows } = await pool.query(query, [answers, id]);
    return rows[0];
  }

  // Удалить запись
  static async delete(id) {
    const query = `
      DELETE FROM user_responses
      WHERE id = $1
      RETURNING *
    `;
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }
}

module.exports = Responses;
