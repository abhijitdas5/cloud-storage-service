const express = require("express");
const router = express.Router();

let folders = [];

// create folder
router.post("/create", (req, res) => {
  const { name } = req.body;
  folders.push(name);
  res.send("Folder Created");
});

// get folders
router.get("/", (req, res) => {
  res.json(folders);
});

module.exports = router;