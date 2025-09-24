require("dotenv").config();
require("./config/db");

const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 8080;

//
const userRoutes = require("./routes/user.routes");
const responsesRoutes = require("./routes/responses.routes");
const imagesRoutes = require("./routes/images.routes");
const booksRoutes = require("./routes/books.routes");
const userResponsesRoutes = require("./routes/userResponses.routes");

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Подключаем роуты
app.use("/api/users", userRoutes);
app.use("/api/responses", responsesRoutes);
app.use("/api/images", imagesRoutes);
app.use("/api/books", booksRoutes);
app.use("/api/user-responses", userResponsesRoutes);

app.listen(PORT, () => {
  console.log(`🚀🚀🚀 Сервер работает на http://localhost:${PORT}`);
});
