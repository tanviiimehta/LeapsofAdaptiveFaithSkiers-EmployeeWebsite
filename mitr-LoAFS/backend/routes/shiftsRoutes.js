const express = require('express');
const mongoose = require('mongoose');
const Shift = require('../models/shift');
const Employee = require('../models/employee');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  sanitizeEmployeeId,
  sanitizeWeekStartDate,
  sanitizeShiftDay,
  sanitizeShiftStartTime,
  sanitizeShiftEndTime,
  handleValidationErrors
} = require('../middleware/sqlInjection');

// Middleware to check if user is admin
const isAdmin = async (req, res, next) => {
  const userId = req.userId;
  const user = await Employee.findById(userId);
  if (!user || !user.isAdmin) {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};

// Utility function to get Sunday of the week
const getSundayOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
};

// Create a new shift
router.post('/', authMiddleware, [
  sanitizeEmployeeId,
  sanitizeWeekStartDate,
  sanitizeShiftDay,
  sanitizeShiftStartTime,
  sanitizeShiftEndTime,
  handleValidationErrors
], async (req, res) => {
  const { employeeId, weekStartDate, shifts } = req.body;

  try {
    const sundayOfWeek = getSundayOfWeek(weekStartDate);
    const existingShift = await Shift.findOne({ employeeId, weekStartDate: sundayOfWeek });
    if (existingShift) {
      return res.status(400).json({ message: 'Shift already exists for this employee and week' });
    }

    const newShift = new Shift({
      employeeId,
      weekStartDate: sundayOfWeek,
      shifts
    });

    await newShift.save();
    res.status(201).json({ message: 'Shift created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating shift', error });
  }
});

// Update a shift
router.put('/:id', authMiddleware, [
  sanitizeShiftDay,
  sanitizeShiftStartTime,
  sanitizeShiftEndTime,
  handleValidationErrors
], async (req, res) => {
  const { id } = req.params;
  const { shifts } = req.body;

  try {
    const updatedShift = await Shift.findByIdAndUpdate(id, { shifts }, { new: true });
    if (!updatedShift) {
      return res.status(404).json({ message: 'Shift not found' });
    }

    res.status(200).json({ message: 'Shift updated successfully', shift: updatedShift });
  } catch (error) {
    res.status(500).json({ message: 'Error updating shift', error });
  }
});

// Approve a shift
router.put('/:id/approve', authMiddleware, isAdmin, [
  sanitizeShiftDay,
  sanitizeShiftStartTime,
  sanitizeShiftEndTime,
  handleValidationErrors
], async (req, res) => {
  const { id } = req.params;
  const { approvedShifts } = req.body;

  try {
    const shift = await Shift.findById(id);
    if (!shift) {
      return res.status(404).json({ message: 'Shift not found' });
    }

    shift.shifts.approved = approvedShifts;
    await shift.save();

    res.status(200).json({ message: 'Shift approved successfully', shift });
  } catch (error) {
    res.status(500).json({ message: 'Error approving shift', error });
  }
});

module.exports = router;