import { useCallback, useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { deleteEvent, getEvents } from '../services/event.service';

function Events() {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const fetchEvents = useCallback(async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const data = await getEvents(query);
      setEvents(data);
    } catch (err) {
      setError(err.message || 'Failed to load events.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEvents(searchTerm);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchTerm, fetchEvents]);

  const handleDeleteEvent = async (eventId, title) => {
    setDeletingId(eventId);
    setError('');
    setActionMessage('');

    try {
      const result = await deleteEvent(eventId);
      const removedCount = result.deletedRegistrationsCount || 0;
      setActionMessage(
        removedCount > 0
          ? `Deleted "${title}" and ${removedCount} associated ${removedCount === 1 ? 'registration' : 'registrations'}.`
          : result.message || `Deleted "${title}".`
      );
      await fetchEvents(searchTerm);
    } catch (err) {
      setError(err.message || 'Failed to delete event.');
    } finally {
      setDeletingId('');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Manage Campus Events</h1>
          <p className="page-subtitle">
            Create new events, search existing schedules, and remove outdated listings.
          </p>
        </div>
      </div>

      {actionMessage && <div className="alert alert-success">{actionMessage}</div>}

      <EventForm onEventCreated={() => fetchEvents(searchTerm)} />

      <EventList
        events={events}
        loading={loading}
        error={error}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onDeleteEvent={handleDeleteEvent}
        deletingId={deletingId}
      />
    </div>
  );
}

export default Events;
