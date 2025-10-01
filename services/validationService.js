
module.exports = {
  validateUser(data) {
    const errors = [];
    if (!data.name || typeof data.name !== 'string') errors.push('Name is required and must be a string.');
    if (!data.email || typeof data.email !== 'string') errors.push('Email is required and must be a string.');
    return {
      isValid: errors.length === 0,
      errors
    };
  }
};
