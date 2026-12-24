import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

const EVENT_CATEGORIES = ['Workshop', 'Seminar', 'Hackathon', 'Competition'];

function Dashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError('');
      try {
        const [eventsData, registrationsData] = await Promise.all([
          getEvents(),
          getRegistrations()
        ]);
        setEvents(eventsData);
        setRegistrations(registrationsData);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const activeCategories = Array.from(new Set(events.map((event) => event.category)));
  const recentEvents = events.slice(0, 5);
  const recentRegistrations = registrations.slice(0, 5);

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
          <h1>Campus Event Dashboard</h1>
          <p className="page-subtitle">
            Real-time overview of university events, categories, and student registrations.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/events" className="btn btn-primary">
            Manage Events
          </Link>
          <Link to="/registrations" className="btn btn-secondary">
            Register Student
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card state-box">Loading dashboard metrics...</div>
      ) : (
        <>
          <section className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Events</span>
              <strong className="stat-value">{events.length}</strong>
              <span className="stat-note">Published in CampusEventDB</span>
            </div>

            <div className="stat-card">
              <span className="stat-label">Total Registrations</span>
              <strong className="stat-value">{registrations.length}</strong>
              <span className="stat-note">Confirmed student entries</span>
            </div>

            <div className="stat-card">
              <span className="stat-label">Event Categories</span>
              <strong className="stat-value">{EVENT_CATEGORIES.length}</strong>
              <span className="stat-note">
                {activeCategories.length} active ({activeCategories.join(', ') || 'None yet'})
              </span>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2>Available Event Categories</h2>
              <p className="card-subtitle">Event count breakdown across supported categories.</p>
            </div>
            <div className="category-summary-grid">
              {EVENT_CATEGORIES.map((category) => {
                const count = events.filter((event) => event.category === category).length;
                return (
                  <div key={category} className="category-summary-item">
                    <span className={`category-badge category-${category.toLowerCase()}`}>
                      {category}
                    </span>
                    <span className="category-count">
                      {count} {count === 1 ? 'event' : 'events'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="dashboard-columns">
            <section className="card">
              <div className="card-header card-header-row">
                <div>
                  <h2>Recently Created Events</h2>
                  <p className="card-subtitle">Latest campus events added to the system.</p>
                </div>
                <Link to="/events" className="text-link">
                  View all
                </Link>
              </div>

              {recentEvents.length === 0 ? (
                <div className="state-box">No events created yet.</div>
              ) : (
                <div className="compact-list">
                  {recentEvents.map((event) => (
                    <div key={event._id} className="compact-list-item">
                      <div>
                        <strong>{event.title}</strong>
                        <div className="item-meta">
                          {event.venue} • {formatDate(event.eventDate)}
                        </div>
                      </div>
                      <span className={`category-badge category-${event.category.toLowerCase()}`}>
                        {event.category}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="card">
              <div className="card-header card-header-row">
                <div>
                  <h2>Recent Student Registrations</h2>
                  <p className="card-subtitle">Latest students enrolled in campus events.</p>
                </div>
                <Link to="/registrations" className="text-link">
                  View all
                </Link>
              </div>

              {recentRegistrations.length === 0 ? (
                <div className="state-box">No student registrations yet.</div>
              ) : (
                <div className="compact-list">
                  {recentRegistrations.map((reg) => (
                    <div key={reg._id} className="compact-list-item">
                      <div>
                        <strong>{reg.studentName}</strong>
                        <div className="item-meta">
                          {reg.rollNumber} • {reg.department}
                        </div>
                      </div>
                      <span className="event-pill">
                        {reg.eventId ? reg.eventId.title : 'Event unavailable'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
