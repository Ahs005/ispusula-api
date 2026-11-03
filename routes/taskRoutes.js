const express = require("express");
const router = express.Router();

// Görevleri geçici olarak bellekte tutacağız
let tasks = [];
let nextId = 1;

// 1. Yeni görev oluşturma (POST)
router.post("/", (req, res) => {
    const { title, description } = req.body;

    const newTask = {
        id: nextId++,
        title,
        description
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Görev başarıyla oluşturuldu.",
        task: newTask
    });
});

// 2. Tüm görevleri listeleme (GET)
router.get("/", (req, res) => {
    res.json(tasks);
});

// 3. ID'ye göre görev getirme (GET)
router.get("/:id", (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    res.json(task);
});

// 4. Görev güncelleme (PUT)
router.put("/:id", (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    const { title, description } = req.body;

    task.title = title ?? task.title;
    task.description = description ?? task.description;

    res.json({
        message: "Görev başarıyla güncellendi.",
        task
    });
});

// 5. Görev silme (DELETE)
router.delete("/:id", (req, res) => {
    const index = tasks.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    const deletedTask = tasks.splice(index, 1);

    res.json({
        message: "Görev başarıyla silindi.",
        task: deletedTask[0]
    });
});

module.exports = router;