const pool = require("../config/db");

exports.delete = async (req, res) => {
  const userId = req.params.id;
  if (!userId) {
    return res.status(402).json({
      message: "Please Provide me the userID",
    });
  }
  try {
    const user = await pool.query(`DELETE FROM users WHERE id=$1 RETURNING *`, [
      userId,
    ]);
    if (user.rowCount === 0) {
      res.status(402).json({ message: "No User Found" });
    }
    return res
      .status(202)
      .json({ message: "User deleted", users: user.rows[0] });
  } catch (error) {
    console.log("there is error occur", error);
    return res.status(500).json({ message: "server error" });
  }
};
