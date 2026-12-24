import { useCallback, useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingRegistrations, setLoadingRegistrations] = useState(true);
  const [error, setError] = useState('');

  const fetchAllData = useCallback(async () => {
    setLoadingEvents(true);
    setLoadingRegistrations(true);
    setError('');

    try {
      const [eventsData, registrationsData] = await Promise.all([
        getEvents(),
        getRegistrations()
      ]);
      setEvents(eventsData);
      setRegistrations(registrationsData);
    } catch (err) {
      setError(err.message || 'Failed to load registration data.');
    } finally {
      setLoadingEvents(false);
      setLoadingRegistrations(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    return new Date(dateValue).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Student Registrations</h1>
          <p className="page-subtitle">
            Enroll students into campus events and view all registered participants.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <RegistrationForm
        events={events}
        loadingEvents={loadingEvents}
        onRegistrationSuccess={fetchAllData}
      />

      <section className="card">
        <div className="card-header card-header-row">
          <div>
            <h2>Registered Students</h2>
            <p className="card-subtitle">
              {registrations.length}{' '}
              {registrations.length === 1 ? 'registration' : 'registrations'} recorded
            </p>
          </div>
        </div>

        {loadingRegistrations ? (
          <div className="state-box">Loading registrations...</div>
        ) : registrations.length === 0 ? (
          <div className="state-box">
            No student registrations found yet. Use the form above to register a student.
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Registered Event</th>
                  <th>Category</th>
                  <th>Venue</th>
                  <th>Event Date</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg._id}>
                    <td className="font-medium">{reg.studentName}</td>
                    <td>{reg.rollNumber}</td>
                    <td>{reg.email}</td>
                    <td>{reg.department}</td>
                    <td className="font-medium">
                      {reg.eventId ? reg.eventId.title : 'Event deleted'}
                    </td>
                    <td>
                      {reg.eventId ? (
                        <span
                          className={`category-badge category-${reg.eventId.category.toLowerCase()}`}
                        >
                          {reg.eventId.category}
                        </span>
                      ) : (
                        'N/A'
                      )}
                    </td>
                    <td>{reg.eventId ? reg.eventId.venue : 'N/A'}</td>
                    <td>{reg.eventId ? formatDate(reg.eventId.eventDate) : 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Registrations;
