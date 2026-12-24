export default function EventList({
  events,
  onDelete,
  emptyMessage = "No events yet. Add your first campus event.",
}) {
  if (!events.length) {
    return <div className="empty">{emptyMessage}</div>;
  }

  return (
    <div className="cards">
      {events.map((event) => (
        <article className="event card" key={event._id}>
          <div className="cardtop">
            <span className="tag">{event.category}</span>
            <button
              type="button"
              className="danger ghost"
              onClick={() => onDelete(event._id)}
            >
              Delete
            </button>
          </div>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <div className="meta">📍 {event.venue}</div>
          <div className="meta">
            📅 {new Date(event.eventDate).toLocaleString()}
          </div>
          <div className="meta">👥 Max {event.maxParticipants}</div>
        </article>
      ))}
    </div>
  );
}
