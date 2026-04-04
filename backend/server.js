const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/cloud_storage")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

// ⭐ VERY IMPORTANT (ADD THIS)
app.use(express.static(path.join(__dirname, "frontend")));

// uploads access
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/files", require("./routes/files"));
app.use("/auth", require("./routes/auth"));
app.use("/folders", require("./routes/folders"));

// test route
app.get("/", (req, res) => {
  res.send("Server Working ✅");
});

// start server
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});