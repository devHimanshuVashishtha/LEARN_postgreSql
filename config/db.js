const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "testdb",
  password: "himanshu",
  port: 5432,
  options: "-c search_path=public",
});

module.exports = pool;
