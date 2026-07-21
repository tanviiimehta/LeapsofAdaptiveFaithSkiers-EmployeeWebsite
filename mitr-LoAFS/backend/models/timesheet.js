const mongoose = require('mongoose');

// YYYY-MM-DDTHH:mm:ss.sssZ
const timesheetDaySchema = new mongoose.Schema({
  day: {
    type: String,
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  },
  startTime: {
    type: String, // Changed to String to store date-time in ISO 8601 format
    default: null
  },
  endTime: {
    type: String, // Changed to String to store date-time in ISO 8601 format
    default: null
  },
  lunchBreak: {
    type: Number,
    default: 0
  },
  totalTime: {
    type: Number,
    default: 0
  }
});

const timesheetSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  weekStartDate: {
    type: Date,
    required: true
  },
  timesheet: {
    waitingForApproval: {
      type: [timesheetDaySchema],
      default: [
        { day: 'Monday' },
        { day: 'Tuesday' },
        { day: 'Wednesday' },
        { day: 'Thursday' },
        { day: 'Friday' },
        { day: 'Saturday' },
        { day: 'Sunday' }
      ]
    },
    approved: {
      type: [timesheetDaySchema],
      default: [
        { day: 'Monday' },
        { day: 'Tuesday' },
        { day: 'Wednesday' },
        { day: 'Thursday' },
        { day: 'Friday' },
        { day: 'Saturday' },
        { day: 'Sunday' }
      ]
    }
  }
});

module.exports = mongoose.model('Timesheet', timesheetSchema);