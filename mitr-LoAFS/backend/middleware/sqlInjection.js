const { body, validationResult } = require('express-validator');

// Sanitize and validate employeeId
const sanitizeEmployeeId = body('employeeId')
  .isMongoId().withMessage('Invalid employee ID')
  .trim()
  .escape();

// Sanitize and validate weekStartDate
const sanitizeWeekStartDate = body('weekStartDate')
  .isISO8601().toDate().withMessage('Invalid date format')
  .trim()
  .escape();

// Sanitize and validate shift day
const sanitizeShiftDay = body('day')
  .isIn(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']).withMessage('Invalid day')
  .trim()
  .escape();

// Sanitize and validate shift startTime
const sanitizeShiftStartTime = body('startTime')
  .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid start time')
  .trim()
  .escape();

// Sanitize and validate shift endTime
const sanitizeShiftEndTime = body('endTime')
  .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid end time')
  .trim()
  .escape();

// Middleware to handle validation results
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  sanitizeEmployeeId,
  sanitizeWeekStartDate,
  sanitizeShiftDay,
  sanitizeShiftStartTime,
  sanitizeShiftEndTime,
  handleValidationErrors
};