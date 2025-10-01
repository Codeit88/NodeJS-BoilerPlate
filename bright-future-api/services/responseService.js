const responseService = {
  success: (res, data, statusCode = 200) => {
    return res.status(statusCode).json({
      success: true,
      data,
    });
  },

  error: (res, message, statusCode = 500) => {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  },
};

module.exports = responseService;