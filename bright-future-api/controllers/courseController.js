const courseService = require("../services/courseService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createCourse = async (req, res, next) => {
  const { isValid, errors } = validationService.validateCourse(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const course = await courseService.createCourse(req.body);
    return responseService.success(res, course, 201);
  } catch (err) {
    next(err);
  }
};

exports.getCourses = async (req, res, next) => {
  try {
    const courses = await courseService.getCourses();
    return responseService.success(res, courses);
  } catch (err) {
    next(err);
  }
};

exports.getCourseById = async (req, res, next) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) return responseService.error(res, "Course not found", 404);
    return responseService.success(res, course);
  } catch (err) {
    next(err);
  }
};

exports.deleteCourse = async (req, res, next) => {
  try {
    const deleted = await courseService.deleteCourse(req.params.id);
    if (!deleted) return responseService.error(res, "Course not found", 404);
    return responseService.success(res, { message: "Course deleted" });
  } catch (err) {
    next(err);
  }
};