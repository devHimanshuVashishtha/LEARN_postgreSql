const express = require("express");
const bodyParser = require("body-parser");
const updateRoute = require("./routes/updateRouter");
const loginRoutes = require("./routes/loginRoute");
const registerRoute = require("./routes/registerRouter");
const deleteRoute = require("./routes/deleteRouter");
const getallUserRouter = require("./routes/getuserRouter");

const app = express();

app.use(bodyParser.json());

app.use("/", loginRoutes);

app.use("/", registerRoute);

app.use("/", updateRoute);

app.use("/", deleteRoute);

app.use("/", getallUserRouter);

module.exports = app;
