import { useState } from 'react';
import { createRegistration } from '../services/registration.service';

const initialFormState = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  eventId: ''
};

function RegistrationForm({ events, loadingEvents, onRegistrationSuccess }) {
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
      !formData.studentName.trim() ||
      !formData.rollNumber.trim() ||
      !formData.email.trim() ||
      !formData.department.trim() ||
      !formData.eventId
    ) {
      return 'All registration fields including event selection are mandatory.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return 'Please enter a valid student email address.';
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
      const response = await createRegistration({
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        email: formData.email.trim(),
        department: formData.department.trim(),
        eventId: formData.eventId
      });

      setSuccess(response.message || 'Student registered successfully.');
      setFormData(initialFormState);
      if (onRegistrationSuccess) {
        await onRegistrationSuccess();
      }
    } catch (err) {
      setError(err.message || 'Failed to register student.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Student Event Registration</h2>
        <p className="card-subtitle">
          Register a student for an available campus event. Duplicate registrations for the same event are prevented.
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g., Diwakar Jha"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g., 250320100483"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., student@university.edu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department *</label>
          <input
            id="department"
            name="department"
            type="text"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g., Computer Science"
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="eventId">Select Event *</label>
          <select
            id="eventId"
            name="eventId"
            value={formData.eventId}
            onChange={handleChange}
            disabled={loadingEvents || events.length === 0}
            required
          >
            <option value="">
              {loadingEvents
                ? 'Loading events...'
                : events.length === 0
                ? 'No events available'
                : '-- Choose a campus event --'}
            </option>
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.title} ({event.category} - {event.venue})
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions form-group-full">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting || loadingEvents || events.length === 0}
          >
            {submitting ? 'Registering...' : 'Register Student'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default RegistrationForm;
