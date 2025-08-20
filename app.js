const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

const loginRoutes = require("./routes/loginRoute");
app.use("/", loginRoutes);

module.exports = app;
