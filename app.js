require("./database");

const express = require("express");
const app = express();

app.use(express.json());

const {
    createEvent,
    getEvents,
    updateEvent,
    deleteEvent,
    isValidISODate
} = require("./events");

app.get("/api/events", (req, res) => {
    const { after } = req.query;

    if (after && !isValidISODate(after)) {
        return res.status(400).json({ error: "Некорректный формат даты" });
    }

    getEvents(after, (err, rows) => {
        res.json(rows);
    });
});

app.post("/api/events", (req, res) => {
    const { event_name, date, location } = req.body;

    if (!event_name || event_name.trim() === "") {
        return res.status(400).json({ error: "Поле event_name обязательно" });
    }
    if (!isValidISODate(date)) {
        return res.status(400).json({ error: "Некорректный формат даты" });
    }

    if (new Date(date).getTime() <= Date.now()) {
        return res.status(400).json({ error: "Дата события должна быть в будущем" });
    }

    createEvent({ event_name, date, location }, (err, newEvent) => {
        res.status(201).json(newEvent);
    });
});

app.put("/api/events/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Неверный формат ID" });
    }

    const { event_name, date, location } = req.body;

    if (!event_name || event_name.trim() === "") {
        return res.status(400).json({ error: "Поле event_name обязательно" });
    }
    if (!isValidISODate(date)) {
        return res.status(400).json({ error: "Некорректный формат даты" });
    }

    updateEvent(id, { event_name, date, location }, (err, updatedEvent) => {
        if (!updatedEvent) {
            return res.status(404).json({ error: "Событие не найдено" });
        }
        res.json(updatedEvent);
    });
});

app.delete('/api/events/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Неверный формат ID" });
    }

    deleteEvent(id, (err, deleted) => {
        if (!deleted) {
            return res.status(404).json({ error: "Событие не найдено" });
        }
        res.status(204).send();
    });
});

app.listen(3000, () => {
    console.log("Сервер запущен на порту 3000");
});