const express = require("express");
const mediaController = require("../controllers/mediaController");

const router = express.Router();

router.post("/", mediaController.createMedia);
router.get("/", mediaController.getMedia);
router.get("/:id", mediaController.getMediaById);
router.delete("/:id", mediaController.deleteMedia);

module.exports = router;
