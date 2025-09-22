const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

class UserController {
  // Регистрация
  static async create(req, res) {
    try {
      const { username, password, role, credit } = req.body;
      if (!username || !password)
        return res
          .status(400)
          .json({ message: "Username and password required" });

      const existingUser = await User.findByUsername(username);
      if (existingUser)
        return res.status(400).json({ message: "Username already exists" });

      const user = await User.create({ username, password, role, credit });

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.status(201).json({ user, token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  // Логин
  static async login(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password)
        return res
          .status(400)
          .json({ message: "Username and password required" });

      const user = await User.findByUsername(username);
      if (!user)
        return res.status(400).json({ message: "Invalid credentials" });

      const isMatch = await User.checkPassword(user, password);
      if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.json({
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          credit: user.credit,
        },
        token,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  // Остальные CRUD методы без изменений, можно использовать из твоего старого контроллера
  static async getAll(req, res) {
    try {
      const users = await User.findAll();
      res.json(users);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async getAllPublic(req, res) {
    try {
      const users = await User.findAllPublic();
      res.json({ users });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async getByIdPublic(req, res) {
    try {
      const { id } = req.params;
      const user = await User.getByIdPublic(id);
      if (!user) return res.status(404).json({ message: "User not found" });
      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findById(id);
      if (!user) return res.status(404).json({ message: "User not found" });
      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const { username, password, role, credit } = req.body;
      const updatedUser = await User.update(id, {
        username,
        password,
        role,
        credit,
      });
      if (!updatedUser)
        return res.status(404).json({ message: "User not found" });
      res.json(updatedUser);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  // Получить текущего пользователя
  static async getMe(req, res) {
    try {
      const userId = req.user.id; // authMiddleware кладет user в req
      const user = await User.findById(userId); // получаем объект из базы
      if (!user) return res.status(404).json({ message: "User not found" });

      // исключаем пароль
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async updatePublic(req, res) {
    try {
      const { id } = req.params;
      const { delta } = req.body;
      const updatedUser = await User.updateCredit(id, { delta });
      if (!updatedUser)
        return res.status(404).json({ message: "User not found" });
      res.json(updatedUser);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const deletedUser = await User.delete(id);
      if (!deletedUser)
        return res.status(404).json({ message: "User not found" });
      res.json({ message: "User deleted", id: deletedUser.id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }

  static async deletePublic(req, res) {
    try {
      const { id } = req.params;
      const deletedUser = await User.delete(id);
      if (!deletedUser)
        return res.status(404).json({ message: "User not found" });
      res.json({ message: "User deleted", id: deletedUser.id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
}

module.exports = UserController;
