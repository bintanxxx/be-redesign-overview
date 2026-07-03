/**
 * Input Validation & Sanitization Utilities
 * Using Joi for schema validation
 */

const Joi = require('joi');

// Validation schemas
const schemas = {
  registerGame: Joi.object({
    title: Joi.string().trim().required().max(255).messages({
      'string.required': 'Game title is required',
      'string.max': 'Game title must not exceed 255 characters',
    }),
    developer: Joi.string().trim().required().max(255).messages({
      'string.required': 'Developer name is required',
    }),
    description: Joi.string().trim().allow('').max(1000),
    releaseDate: Joi.date().required().messages({
      'date.required': 'Release date is required',
    }),
    genres: Joi.array()
      .items(Joi.number().integer().positive())
      .required()
      .messages({
        'array.required': 'At least one genre must be selected',
      }),
    platforms: Joi.array()
      .items(Joi.number().integer().positive())
      .required()
      .messages({
        'array.required': 'At least one platform must be selected',
      }),
    contentDescriptors: Joi.array().items(Joi.number().integer().positive()),
    rating: Joi.number().integer().min(1).max(5),
  }),

  createBlog: Joi.object({
    title: Joi.string().trim().required().max(255).messages({
      'string.required': 'Blog title is required',
    }),
    content: Joi.string().trim().required().min(10).messages({
      'string.required': 'Blog content is required',
      'string.min': 'Content must be at least 10 characters',
    }),
    author: Joi.string().trim().required().max(255),
    category: Joi.string().trim().required(),
  }),

  updateBlog: Joi.object({
    title: Joi.string().trim().max(255),
    content: Joi.string().trim().min(10),
    author: Joi.string().trim().max(255),
    category: Joi.string().trim(),
  }).min(1),

  createMeta: Joi.object({
    metaKey: Joi.string().trim().required().max(100),
    metaValue: Joi.string().trim().required(),
  }),
};

/**
 * Validate request data against schema
 * @param {Object} data - Data to validate
 * @param {string} schemaName - Name of schema from schemas object
 * @returns {Object} { value, error }
 */
const validate = (data, schemaName) => {
  if (!schemas[schemaName]) {
    throw new Error(`Validation schema "${schemaName}" not found`);
  }
  return schemas[schemaName].validate(data, {
    abortEarly: false,
    stripUnknown: true,
  });
};

/**
 * Express middleware for validating request body
 * @param {string} schemaName - Name of schema to validate against
 * @returns {Function} Middleware function
 */
const validateRequest = (schemaName) => {
  return (req, res, next) => {
    const { error, value } = validate(req.body, schemaName);

    if (error) {
      const details = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      const customError = new Error('Validation failed');
      customError.statusCode = 400;
      customError.details = details;
      return next(customError);
    }

    req.validatedData = value;
    next();
  };
};

/**
 * Sanitize string input
 * @param {string} input - String to sanitize
 * @returns {string} Sanitized string
 */
const sanitizeString = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

/**
 * Sanitize object
 * @param {Object} obj - Object to sanitize
 * @returns {Object} Sanitized object
 */
const sanitizeObject = (obj) => {
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

module.exports = {
  validate,
  validateRequest,
  sanitizeString,
  sanitizeObject,
  schemas,
};
