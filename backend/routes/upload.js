// routes/upload.js

const express = require("express");
const multer = require("multer");
const { handleUpload, handleRepoUpload } = require("../controllers/uploadController");

const router = express.Router();
const upload = multer({ dest: "/tmp/uploads/" });

router.post("/upload", upload.single("file"), handleUpload);
router.post("/from-repo", handleRepoUpload);

module.exports = router;
