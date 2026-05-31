require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const routes = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use("/uploads", express.static(path.join(__dirname, "..", "public", "uploads")));
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`my-blog backend running at http://localhost:${port}`);
});
