const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

const loginRoutes = require("./routes/loginRoute");
app.use("/", loginRoutes);

const registerRoute = require("./routes/registerRouter");
app.use("/", registerRoute);

const updateRoute = require("./routes/updateRouter");
app.use("/", updateRoute);

module.exports = app;
