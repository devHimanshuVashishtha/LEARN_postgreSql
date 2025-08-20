const pool = require("../config/db");

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query(
      "SELECT * FROM public.users WHERE email = $1",
      [email]
    );
    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid Psswaord or Email" });
    }
    const user = result.rows[0];
    if (password === user.password) {
      return res.status(401).json({ message: "Invalid Email or Password" });
    }
    return res.status(200).json({ message: "Login Successfully" });
  } catch (error) {
    console.log("login error", error);
    res.status(500).json({ message: "server error" });
  }
};
