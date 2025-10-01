const express = require("express");
const scheduleController = require("../controllers/scheduleController");

const router = express.Router();

router.post("/", scheduleController.createSchedule);
router.get("/", scheduleController.getSchedules);
router.get("/:id", scheduleController.getScheduleById);
router.delete("/:id", scheduleController.deleteSchedule);

module.exports = router;