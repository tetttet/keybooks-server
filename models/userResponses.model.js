const pool = require("../config/db");

class UserResponsesModel {
  // создать запись ответа
  static async create({ user_id, book_id, target, answers }) {
    const query = `
      INSERT INTO responses (user_id, book_id, target, answers)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [user_id, book_id, target, answers];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // получить все ответы пользователя по книге
  static async findByUserAndBook(user_id, book_id) {
    const query = `
      SELECT * FROM responses
      WHERE user_id = $1 AND book_id = $2;
    `;
    const { rows } = await pool.query(query, [user_id, book_id]);
    return rows;
  }

  // получить один ответ по id
  static async findById(id) {
    const query = `SELECT * FROM responses WHERE id = $1;`;
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }

  // обновить answers или target
  static async update(id, { target, answers }) {
    const query = `
      UPDATE responses
      SET target = COALESCE($2, target),
          answers = COALESCE($3, answers),
          updated_at = NOW()
      WHERE id = $1
      RETURNING *;
    `;
    const values = [id, target, answers];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // удалить ответ
  static async delete(id) {
    const query = `DELETE FROM responses WHERE id = $1 RETURNING *;`;
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }
}

module.exports = UserResponsesModel;
