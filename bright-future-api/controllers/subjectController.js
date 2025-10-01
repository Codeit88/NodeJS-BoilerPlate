const subjectService = require("../services/subjectService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createSubject = async (req, res, next) => {
  const { isValid, errors } = validationService.validateSubject(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const subject = await subjectService.createSubject(req.body);
    return responseService.success(res, subject, 201);
  } catch (err) {
    next(err);
  }
};

exports.getSubjects = async (req, res, next) => {
  try {
    const subjects = await subjectService.getSubjects();
    return responseService.success(res, subjects);
  } catch (err) {
    next(err);
  }
};

exports.getSubjectById = async (req, res, next) => {
  try {
    const subject = await subjectService.getSubjectById(req.params.id);
    if (!subject) return responseService.error(res, "Subject not found", 404);
    return responseService.success(res, subject);
  } catch (err) {
    next(err);
  }
};

exports.deleteSubject = async (req, res, next) => {
  try {
    const deleted = await subjectService.deleteSubject(req.params.id);
    if (!deleted) return responseService.error(res, "Subject not found", 404);
    return responseService.success(res, { message: "Subject deleted" });
  } catch (err) {
    next(err);
  }
};