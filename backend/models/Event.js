const mongoose = require('mongoose');

const ALLOWED_CATEGORIES = ['Workshop', 'Seminar', 'Hackathon', 'Competition'];

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Event category is required'],
      enum: {
        values: ALLOWED_CATEGORIES,
        message: 'Category must be Workshop, Seminar, Hackathon, or Competition'
      }
    },
    venue: {
      type: String,
      required: [true, 'Event venue is required'],
      trim: true
    },
    eventDate: {
      type: Date,
      required: [true, 'Event date is required']
    },
    maxParticipants: {
      type: Number,
      required: [true, 'Maximum participants is required'],
      min: [1, 'Maximum participants must be at least 1'],
      validate: {
        validator: Number.isInteger,
        message: 'Maximum participants must be a whole number'
      }
    }
  },
  {
    timestamps: true,
    collection: 'events'
  }
);

module.exports = mongoose.model('Event', eventSchema);
