const dotenv = require("dotenv");
const app = require("./app");
dotenv.config();
const pool = require("./config/db");
const PORT = process.env.PORT;

app.listen(PORT, async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log(`Connected to DB at: ${res.rows[0].now}`);
    console.log(`Server running on http://localhost:${PORT}`);
  } catch (err) {
    console.error("Failed to connect to DB", err);
  }
});
