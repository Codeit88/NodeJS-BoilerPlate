const Count = require("../models/Count");
const responseService = require("../services/responseService");

exports.createCount = async (req, res, next) => {
  try {
    // entity_type and entity_id are used for polymorphic relation
    const count = await Count.create(req.body);
    return responseService.success(res, count, 201);
  } catch (err) {
    next(err);
  }
};

exports.getCounts = async (req, res, next) => {
  try {
    const counts = await Count.find();
    return responseService.success(res, counts);
  } catch (err) {
    next(err);
  }
};

exports.getCountById = async (req, res, next) => {
  try {
    const count = await Count.findById(req.params.id);
    if (!count) return responseService.error(res, "Count not found", 404);
    return responseService.success(res, count);
  } catch (err) {
    next(err);
  }
};

exports.deleteCount = async (req, res, next) => {
  try {
    const deleted = await Count.findByIdAndDelete(req.params.id);
    if (!deleted) return responseService.error(res, "Count not found", 404);
    return responseService.success(res, { message: "Count deleted" });
  } catch (err) {
    next(err);
  }
};
