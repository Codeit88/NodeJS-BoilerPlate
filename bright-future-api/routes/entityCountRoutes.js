const express = require("express");
const entityCountController = require("../controllers/entityCountController");

const router = express.Router();

router.post("/", entityCountController.createEntityCount);
router.get("/", entityCountController.getEntityCounts);
router.get("/:id", entityCountController.getEntityCountById);
router.delete("/:id", entityCountController.deleteEntityCount);

module.exports = router;