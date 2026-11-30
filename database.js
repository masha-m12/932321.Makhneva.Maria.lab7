const sqlite3 = require('sqlite3').verbose();

const database = new sqlite3.Database("./events.database", (err) => {
  if (err) {
    console.error("Ошибка при подключении к базе данных:", err.message);
    process.exit(1);
  }
  console.log("Успешно подключено к базе данных SQLite (events.database)");
});

database.run(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_name TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT
  )
`, (err) => {
  if (err) {
    console.error("Ошибка при создании таблицы:", err.message);
  }
});

module.exports = database;