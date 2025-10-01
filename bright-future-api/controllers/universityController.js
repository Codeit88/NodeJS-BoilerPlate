const universityService = require("../services/universityService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createUniversity = async (req, res, next) => {
  const { isValid, errors } = validationService.validateUniversity(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const university = await universityService.createUniversity(req.body);
    return responseService.success(res, university, 201);
  } catch (err) {
    next(err);
  }
};

exports.getUniversities = async (req, res, next) => {
  try {
    const universities = await universityService.getUniversities();
    return responseService.success(res, universities);
  } catch (err) {
    next(err);
  }
};

exports.getUniversityById = async (req, res, next) => {
  try {
    const university = await universityService.getUniversityById(req.params.id);
    if (!university) return responseService.error(res, "University not found", 404);
    return responseService.success(res, university);
  } catch (err) {
    next(err);
  }
};

exports.deleteUniversity = async (req, res, next) => {
  try {
    const deleted = await universityService.deleteUniversity(req.params.id);
    if (!deleted) return responseService.error(res, "University not found", 404);
    return responseService.success(res, { message: "University deleted" });
  } catch (err) {
    next(err);
  }
};