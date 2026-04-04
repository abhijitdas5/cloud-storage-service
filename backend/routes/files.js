const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const File = require("../models/File");

// storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// upload
router.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) return res.send("No file");

  const newFile = new File({
    filename: req.file.filename,
    path: req.file.path,
    folder: req.body.folder || "root"
  });

  await newFile.save();
  res.send("Uploaded ✅");
});

// get files
router.get("/", async (req, res) => {
  const files = await File.find();
  res.json(files);
});

// delete
router.delete("/:id", async (req, res) => {
  const file = await File.findById(req.params.id);

  if (file) {
    fs.unlinkSync(file.path);
    await file.deleteOne();
  }

  res.send("Deleted");
});

module.exports = router;