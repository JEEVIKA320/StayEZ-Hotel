const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "stayez",        // your MySQL username
  password: "mypassword",// your MySQL password
  database: "stayez_db"  // database name
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database stayez_db");
  }
});

module.exports = db;
