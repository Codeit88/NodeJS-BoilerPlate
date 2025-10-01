const express = require("express");
const departmentController = require("../controllers/departmentController");

const router = express.Router();

router.post("/", departmentController.createDepartment);
router.get("/", departmentController.getDepartments);
router.get("/:id", departmentController.getDepartmentById);
router.delete("/:id", departmentController.deleteDepartment);

module.exports = router;