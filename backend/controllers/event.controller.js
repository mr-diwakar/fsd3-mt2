const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const ALLOWED_CATEGORIES = ['Workshop', 'Seminar', 'Hackathon', 'Competition'];

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const createEvent = async (req, res, next) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body || {};

    const trimmedTitle = typeof title === 'string' ? title.trim() : '';
    const trimmedDescription = typeof description === 'string' ? description.trim() : '';
    const trimmedCategory = typeof category === 'string' ? category.trim() : '';
    const trimmedVenue = typeof venue === 'string' ? venue.trim() : '';

    if (
      !trimmedTitle ||
      !trimmedDescription ||
      !trimmedCategory ||
      !trimmedVenue ||
      !eventDate ||
      maxParticipants === undefined ||
      maxParticipants === null ||
      maxParticipants === ''
    ) {
      return res.status(400).json({
        success: false,
        message: 'All event fields (title, description, category, venue, eventDate, maxParticipants) are required.'
      });
    }

    if (!ALLOWED_CATEGORIES.includes(trimmedCategory)) {
      return res.status(400).json({
        success: false,
        message: `Invalid category. Allowed categories are: ${ALLOWED_CATEGORIES.join(', ')}.`
      });
    }

    const parsedDate = new Date(eventDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid event date.'
      });
    }

    const parsedMax = Number(maxParticipants);
    if (!Number.isInteger(parsedMax) || parsedMax < 1) {
      return res.status(400).json({
        success: false,
        message: 'Maximum participants must be a positive whole number.'
      });
    }

    const event = await Event.create({
      title: trimmedTitle,
      description: trimmedDescription,
      category: trimmedCategory,
      venue: trimmedVenue,
      eventDate: parsedDate,
      maxParticipants: parsedMax
    });

    return res.status(201).json({
      success: true,
      message: 'Event created successfully.',
      data: event
    });
  } catch (error) {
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

const getEvents = async (req, res, next) => {
  try {
    const searchQuery = (req.query.search || req.query.title || '').trim();
    const filter = {};

    if (searchQuery) {
      filter.title = { $regex: escapeRegex(searchQuery), $options: 'i' };
    }

    const events = await Event.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    return next(error);
  }
};

const deleteEvent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid event ID format.'
      });
    }

    const deletedEvent = await Event.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.'
      });
    }

    const deletedRegistrations = await Registration.deleteMany({ eventId: id });

    return res.status(200).json({
      success: true,
      message: 'Event deleted successfully.',
      deletedRegistrationsCount: deletedRegistrations.deletedCount
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createEvent,
  getEvents,
  deleteEvent
};
