const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || "mysql",
  user: process.env.DB_USER || "admin",
  password: process.env.DB_PASS || "dfP05KbyZIqfBZF32uIh",
  database: process.env.DB_NAME || "testdb"
});

db.connect(err => {
  if (err) {
    console.error("DB Connection Failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

app.get("/api", (req, res) => {
  db.query("SELECT NOW() as time", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("Backend running on 5000");
});
