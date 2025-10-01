const scheduleService = require("../services/scheduleService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createSchedule = async (req, res, next) => {
  const { isValid, errors } = validationService.validateSchedule(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const schedule = await scheduleService.createSchedule(req.body);
    return responseService.success(res, schedule, 201);
  } catch (err) {
    next(err);
  }
};

exports.getSchedules = async (req, res, next) => {
  try {
    const schedules = await scheduleService.getSchedules();
    return responseService.success(res, schedules);
  } catch (err) {
    next(err);
  }
};

exports.getScheduleById = async (req, res, next) => {
  try {
    const schedule = await scheduleService.getScheduleById(req.params.id);
    if (!schedule) return responseService.error(res, "Schedule not found", 404);
    return responseService.success(res, schedule);
  } catch (err) {
    next(err);
  }
};

exports.deleteSchedule = async (req, res, next) => {
  try {
    const deleted = await scheduleService.deleteSchedule(req.params.id);
    if (!deleted) return responseService.error(res, "Schedule not found", 404);
    return responseService.success(res, { message: "Schedule deleted" });
  } catch (err) {
    next(err);
  }
};