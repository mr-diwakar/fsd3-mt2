import { useState } from 'react';
import { createEvent } from '../services/event.service';

const CATEGORIES = ['Workshop', 'Seminar', 'Hackathon', 'Competition'];

const initialFormState = {
  title: '',
  description: '',
  category: 'Workshop',
  venue: '',
  eventDate: '',
  maxParticipants: ''
};

function EventForm({ onEventCreated }) {
  const [formData, setFormData] = useState(initialFormState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const validateForm = () => {
    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.venue.trim() ||
      !formData.eventDate ||
      !formData.maxParticipants
    ) {
      return 'Please fill in all required event fields.';
    }

    const parsedDate = new Date(formData.eventDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return 'Please select a valid event date.';
    }

    const maxCount = Number(formData.maxParticipants);
    if (!Number.isInteger(maxCount) || maxCount < 1) {
      return 'Maximum participants must be a positive whole number.';
    }

    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await createEvent({
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        venue: formData.venue.trim(),
        eventDate: formData.eventDate,
        maxParticipants: Number(formData.maxParticipants)
      });

      setSuccess(response.message || 'Event created successfully.');
      setFormData(initialFormState);
      if (onEventCreated) {
        await onEventCreated();
      }
    } catch (err) {
      setError(err.message || 'Failed to create event.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Add New Event</h2>
        <p className="card-subtitle">Create a campus event and publish it for student registrations.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <div className="form-group">
          <label htmlFor="title">Event Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Full Stack Web Workshop"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="venue">Venue *</label>
          <input
            id="venue"
            name="venue"
            type="text"
            value={formData.venue}
            onChange={handleChange}
            placeholder="e.g., Main Auditorium, Block B"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="eventDate">Event Date *</label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="maxParticipants">Maximum Participants *</label>
          <input
            id="maxParticipants"
            name="maxParticipants"
            type="number"
            min="1"
            step="1"
            value={formData.maxParticipants}
            onChange={handleChange}
            placeholder="e.g., 100"
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide event details, schedule, or prerequisites..."
            required
          />
        </div>

        <div className="form-actions form-group-full">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Creating Event...' : 'Create Event'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EventForm;
