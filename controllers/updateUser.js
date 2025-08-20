const pool = require("../config/db");
const bcrypt = require("bcrypt");

exports.update = async (req, res) => {
  const userID = req.params.id;
  const { email, password, name, phone } = req.body;
  try {
    const user = await pool.query("SELECT * FROM users WHERE id = $1", [
      userID,
    ]);
    if (user.rows.length === 0) {
      res.status(402).json({ message: "User not Found" });
    }
    const existingUser = user.rows[0];
    const hashedPwd =
      typeof password === "string" && password.trim() !== ""
        ? await bcrypt.hash(password, 10)
        : existingUser.password;

    const updateName = name || existingUser.name;
    const updatePhone = phone || existingUser.phone;
    const updatePwd = hashedPwd || existingUser.password;
    const updateEmail = email || existingUser.email;

    const updateUser = await pool.query(
      `UPDATE users SET 
       name = $1, phone =$2, email = $3, password = $4 
       WHERE id = $5 
       RETURNING id, name, phone, email, password`,
      [updateName, updatePhone, updateEmail, updatePwd, userID]
    );
    res.status(200).json({
      message: "update successfully",
      user: updateUser.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
