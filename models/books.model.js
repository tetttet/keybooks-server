const pool = require("../config/db");

const Books = {
  async create({ title, author, bookcover, user_id }) {
    const result = await pool.query(
      `INSERT INTO books (title, author, bookcover, user_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [title, author, bookcover, user_id]
    );
    return result.rows[0];
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT * FROM books WHERE id = $1`,
      [id]
    );
    return result.rows[0];
  },

  async findAllByUser(user_id) {
    const result = await pool.query(
      `SELECT * FROM books WHERE user_id = $1 ORDER BY created_at DESC`,
      [user_id]
    );
    return result.rows;
  },

  async update(id, { title, author, bookcover }) {
    const result = await pool.query(
      `UPDATE books
       SET title = $1, author = $2, bookcover = $3, updated_at = now()
       WHERE id = $4
       RETURNING *`,
      [title, author, bookcover, id]
    );
    return result.rows[0];
  },

  async delete(id) {
    const result = await pool.query(
      `DELETE FROM books WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
};

module.exports = Books;
