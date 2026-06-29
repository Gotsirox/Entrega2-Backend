const express = require("express");
const app = express();
const handlebars = require("express-handlebars");
const path = require("path");
const routes = require("./routes/index.js");
const viewsRouter = require("./routes/views.router.js");
const { paths } = require("./config/config");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("hbs", handlebars.engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views", "layouts"),
}));
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views", "pages"));

app.use("/public", express.static(paths.public));
app.use("/api", routes);
app.use("/", viewsRouter);

module.exports = app;