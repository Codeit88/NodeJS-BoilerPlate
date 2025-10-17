const Media = require("../models/Media");
const responseService = require("../services/responseService");

exports.createMedia = async (req, res, next) => {
  try {
    const media = await Media.create(req.body);
    return responseService.success(res, media, 201);
  } catch (err) {
    next(err);
  }
};

exports.getMedia = async (req, res, next) => {
  try {
    const media = await Media.find();
    return responseService.success(res, media);
  } catch (err) {
    next(err);
  }
};

exports.getMediaById = async (req, res, next) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return responseService.error(res, "Media not found", 404);
    return responseService.success(res, media);
  } catch (err) {
    next(err);
  }
};

exports.deleteMedia = async (req, res, next) => {
  try {
    const deleted = await Media.findByIdAndDelete(req.params.id);
    if (!deleted) return responseService.error(res, "Media not found", 404);
    return responseService.success(res, { message: "Media deleted" });
  } catch (err) {
    next(err);
  }
};
