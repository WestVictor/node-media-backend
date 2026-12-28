const express = require("express");
const router = express.Router();
const { uploadMedia } = require("../controllers/mediaController");
const multer = require("multer");

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), uploadMedia);

module.exports = router;