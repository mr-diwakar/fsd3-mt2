const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const createRegistration = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body || {};

    const trimmedStudentName = typeof studentName === 'string' ? studentName.trim() : '';
    const trimmedRollNumber = typeof rollNumber === 'string' ? rollNumber.trim() : '';
    const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const trimmedDepartment = typeof department === 'string' ? department.trim() : '';
    const trimmedEventId = typeof eventId === 'string' ? eventId.trim() : '';

    if (
      !trimmedStudentName ||
      !trimmedRollNumber ||
      !trimmedEmail ||
      !trimmedDepartment ||
      !trimmedEventId
    ) {
      return res.status(400).json({
        success: false,
        message: 'All registration fields (studentName, rollNumber, email, department, eventId) are required.'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(trimmedEventId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid event ID format.'
      });
    }

    const event = await Event.findById(trimmedEventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Selected event does not exist or may have been deleted.'
      });
    }

    const existingRegistration = await Registration.findOne({
      rollNumber: trimmedRollNumber,
      eventId: trimmedEventId
    });

    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: 'This student (roll number) is already registered for the selected event.'
      });
    }

    const currentRegistrationsCount = await Registration.countDocuments({ eventId: trimmedEventId });
    if (currentRegistrationsCount >= event.maxParticipants) {
      return res.status(409).json({
        success: false,
        message: `Registration closed: "${event.title}" has reached its maximum capacity of ${event.maxParticipants} participants.`
      });
    }

    const registration = await Registration.create({
      studentName: trimmedStudentName,
      rollNumber: trimmedRollNumber,
      email: trimmedEmail,
      department: trimmedDepartment,
      eventId: trimmedEventId
    });

    const populatedRegistration = await Registration.findById(registration._id).populate(
      'eventId',
      'title category venue eventDate maxParticipants'
    );

    return res.status(201).json({
      success: true,
      message: 'Student registered successfully.',
      data: populatedRegistration
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'This student (roll number) is already registered for the selected event.'
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    return next(error);
  }
};

const getRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate('eventId', 'title category venue eventDate maxParticipants')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createRegistration,
  getRegistrations
};
