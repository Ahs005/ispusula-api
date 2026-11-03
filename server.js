const express = require("express");
const logger = require("./middleware/logger");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = 3000;

// JSON verilerini okuyabilmek için
app.use(express.json());

// Logger middleware
app.use(logger);

// Ana sayfa
app.get("/", (req, res) => {
    res.send("İşPusula API başarıyla çalışıyor!");
});

// Görev rotaları
app.use("/tasks", taskRoutes);

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`İşPusula API http://localhost:${PORT} adresinde çalışıyor.`);
});