const express = require("express");
const router = express.Router();
const getallUser = require("../controllers/getallUser");
router.get("/users", getallUser.allUsers);

module.exports = router;
