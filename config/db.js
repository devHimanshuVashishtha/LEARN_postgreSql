const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: process.env.DB_HOST,
  database: process.env.DB_NAME || "testdb",
  password: "himanshu",
  port: process.env.DB_PORT,
  options: "-c search_path=public",
});

module.exports = pool;
