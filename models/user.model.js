// models/user.model.js
const pool = require("../config/db");
const bcrypt = require("bcryptjs");

class User {
  // Создание нового пользователя
  static async create({ username, password, role = "user", credit = 0 }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO users (username, password, role, credit)
      VALUES ($1, $2, $3, $4)
      RETURNING id, username, role, credit, created_at, updated_at
    `;
    const values = [username, hashedPassword, role, credit];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // Получение всех пользователей
  static async findAll() {
    const { rows } = await pool.query(
      "SELECT id, username, role, credit, created_at, updated_at FROM users"
    );
    return rows;
  }

  static async findAllPublic() {
    const { rows } = await pool.query(
      "SELECT id, username, role, credit FROM users"
    );
    return rows;
  }

  // Получение пользователя по ID
  static async findById(id) {
    const { rows } = await pool.query(
      "SELECT id, username, role, credit, created_at, updated_at FROM users WHERE id = $1",
      [id]
    );
    return rows[0];
  }

  // Получение пользователя по username (для логина)
  static async findByUsername(username) {
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );
    return rows[0];
  }

  // Обновление пользователя
  static async update(id, { username, password, role, credit }) {
    const user = await this.findById(id);
    if (!user) return null;

    const hashedPassword = password
      ? await bcrypt.hash(password, 10)
      : user.password;

    const query = `
      UPDATE users
      SET username = $1, password = $2, role = $3, credit = $4
      WHERE id = $5
      RETURNING id, username, role, credit, created_at, updated_at
    `;
    const values = [
      username || user.username,
      hashedPassword,
      role || user.role,
      credit !== undefined ? credit : user.credit,
      id,
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // getByIdPublic
  static async getByIdPublic(id) {
    const { rows } = await pool.query(
      "SELECT id, username, role, credit FROM users WHERE id = $1",
      [id]
    );
    return rows[0];
  }

  static async updateCredit(id, { delta }) {
    if (typeof delta !== "number") throw new Error("Delta must be a number");

    const user = await this.findById(id);
    if (!user) return null;

    const newCredit = user.credit + delta;

    const query = `
    UPDATE users
    SET credit = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING id, username, role, credit, created_at, updated_at
  `;
    const values = [newCredit, id];

    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // Удаление пользователя
  static async delete(id) {
    const { rows } = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING id",
      [id]
    );
    return rows[0];
  }

  // Проверка пароля
  static async checkPassword(user, password) {
    return await bcrypt.compare(password, user.password);
  }
}

module.exports = User;
