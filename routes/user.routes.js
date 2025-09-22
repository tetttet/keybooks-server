const express = require("express");
const router = express.Router();
const UserController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Публичные роуты
router.get("/me", authMiddleware, UserController.getMe);
router.get("/all", UserController.getAllPublic);
router.get("/public/:id", UserController.getByIdPublic);
router.post("/", UserController.create); 
router.post("/login", UserController.login);
router.put("/:id/credit", UserController.updatePublic);
router.delete("/public/:id", UserController.deletePublic);

// Приватные роуты
router.get("/", authMiddleware, UserController.getAll);
router.get("/:id", authMiddleware, UserController.getById);
router.put("/:id", authMiddleware, UserController.update);
router.delete("/:id", authMiddleware, UserController.delete);

module.exports = router;
