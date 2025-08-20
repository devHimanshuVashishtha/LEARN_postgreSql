const pool = require("../config/db");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
  const { email, password, name, phone } = req.body;
  if (!email || !password || !name || !phone) {
    res.status(401).json({ message: "Please provide all the field" });
  }
  try {
    const hashepassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO users(email,password,name,phone) VALUES($1, $2, $3 ,$4) RETURNING *",
      [email, hashepassword, name, phone]
    );
    return res
      .status(200)
      .json({ message: "Register successfully", user: result.rows[0] });
  } catch (error) {
    console.log("Error while register", error);
    res.status(500).json({ message: "server Error" });
  }
};
