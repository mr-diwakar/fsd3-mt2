function EventList({
  events,
  loading,
  error,
  searchTerm,
  onSearchChange,
  onDeleteEvent,
  deletingId
}) {
  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    return new Date(dateValue).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <section className="card">
      <div className="card-header card-header-row">
        <div>
          <h2>Available Events</h2>
          <p className="card-subtitle">
            {events.length} {events.length === 1 ? 'event' : 'events'} found
          </p>
        </div>

        <div className="search-box">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search events by title..."
            aria-label="Search events by title"
          />
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="state-box">Loading events...</div>
      ) : events.length === 0 ? (
        <div className="state-box">
          {searchTerm
            ? `No events matched "${searchTerm}".`
            : 'No campus events available yet. Add an event using the form above.'}
        </div>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <article key={event._id} className="event-card">
              <div className="event-card-top">
                <span className={`category-badge category-${event.category.toLowerCase()}`}>
                  {event.category}
                </span>
                <span className="event-date">{formatDate(event.eventDate)}</span>
              </div>

              <h3 className="event-title">{event.title}</h3>
              <p className="event-description">{event.description}</p>

              <div className="event-meta">
                <div>
                  <span className="meta-label">Venue:</span>
                  <span className="meta-value">{event.venue}</span>
                </div>
                <div>
                  <span className="meta-label">Capacity:</span>
                  <span className="meta-value">{event.maxParticipants} seats</span>
                </div>
              </div>

              <div className="event-card-actions">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => onDeleteEvent(event._id, event.title)}
                  disabled={deletingId === event._id}
                >
                  {deletingId === event._id ? 'Deleting...' : 'Delete Event'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default EventList;
