const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event selection is required']
    }
  },
  {
    timestamps: true,
    collection: 'registrations'
  }
);

registrationSchema.index({ rollNumber: 1, eventId: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);
