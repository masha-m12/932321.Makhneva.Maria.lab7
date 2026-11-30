const database = require("./database");

function isValidISODate(dateString) {
  if (typeof dateString !== "string") {
    return false;
  }
  const regex = /^\d{4}-\d{2}-\d{2}/; 
  if (!regex.test(dateString)) {
    return false;
  }
  return !isNaN(Date.parse(dateString));
}

function createEvent(eventData, callback) {
  const { event_name, date, location } = eventData;
  const sql = `INSERT INTO events (event_name, date, location) VALUES (?, ?, ?)`;
  
  database.run(sql, [event_name, date, location || null], function(err) {
    if (err) {
        return callback(err);
    }
    database.get(`SELECT * FROM events WHERE id = ?`, [this.lastID], callback);
  });
}

function getEvents(afterDate, callback) {
  let sql = `SELECT * FROM events`;
  let params = [];

  if (afterDate) {
    sql += ` WHERE date > ?`;
    params.push(afterDate);
  }
  
  sql += ` ORDER BY date ASC`;
  database.all(sql, params, callback);
}

function getEventById(id, callback) {
  database.get(`SELECT * FROM events WHERE id = ?`, [id], callback);
}

function updateEvent(id, eventData, callback) {
  const { event_name, date, location } = eventData;
  const sql = `UPDATE events SET event_name = ?, date = ?, location = ? WHERE id = ?`;
  
  database.run(sql, [event_name, date, location || null, id], function(err) {
    if (err) {
        return callback(err);
    }
    if (this.changes === 0) {
        return callback(null, null);
    } 
    
    database.get(`SELECT * FROM events WHERE id = ?`, [id], callback);
  });
}

function deleteEvent(id, callback) {
  database.run(`DELETE FROM events WHERE id = ?`, [id], function(err) {
    if (err) {
        return callback(err);
    }
    callback(null, this.changes > 0);
  });
}

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  isValidISODate
};