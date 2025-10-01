const entityCountService = require("../services/entityCountService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createEntityCount = async (req, res, next) => {
  const { isValid, errors } = validationService.validateEntityCount(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const entityCount = await entityCountService.createEntityCount(req.body);
    return responseService.success(res, entityCount, 201);
  } catch (err) {
    next(err);
  }
};

exports.getEntityCounts = async (req, res, next) => {
  try {
    const entityCounts = await entityCountService.getEntityCounts();
    return responseService.success(res, entityCounts);
  } catch (err) {
    next(err);
  }
};

exports.getEntityCountById = async (req, res, next) => {
  try {
    const entityCount = await entityCountService.getEntityCountById(req.params.id);
    if (!entityCount) return responseService.error(res, "Entity count not found", 404);
    return responseService.success(res, entityCount);
  } catch (err) {
    next(err);
  }
};

exports.deleteEntityCount = async (req, res, next) => {
  try {
    const deleted = await entityCountService.deleteEntityCount(req.params.id);
    if (!deleted) return responseService.error(res, "Entity count not found", 404);
    return responseService.success(res, { message: "Entity count deleted" });
  } catch (err) {
    next(err);
  }
};