const pool = require("../config/db");

exports.allUsers = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM users ORDER BY id ASC`);
    return res.status(200).json(result.rows);
  } catch (error) {
    console.log("erroe while fetching the details");
    return res.status(500).json({ message: "server Error" });
  }
};
