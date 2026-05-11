const express = require("express");
const path = require("path");

const app = express();

const webRoutes = require("./routes/web");

const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

app.use("/", webRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
