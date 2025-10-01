const departmentService = require("../services/departmentService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createDepartment = async (req, res, next) => {
  const { isValid, errors } = validationService.validateDepartment(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const department = await departmentService.createDepartment(req.body);
    return responseService.success(res, department, 201);
  } catch (err) {
    next(err);
  }
};

exports.getDepartments = async (req, res, next) => {
  try {
    const departments = await departmentService.getDepartments();
    return responseService.success(res, departments);
  } catch (err) {
    next(err);
  }
};

exports.getDepartmentById = async (req, res, next) => {
  try {
    const department = await departmentService.getDepartmentById(req.params.id);
    if (!department) return responseService.error(res, "Department not found", 404);
    return responseService.success(res, department);
  } catch (err) {
    next(err);
  }
};

exports.deleteDepartment = async (req, res, next) => {
  try {
    const deleted = await departmentService.deleteDepartment(req.params.id);
    if (!deleted) return responseService.error(res, "Department not found", 404);
    return responseService.success(res, { message: "Department deleted" });
  } catch (err) {
    next(err);
  }
};