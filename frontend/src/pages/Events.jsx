import { useState } from "react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

export default function Events({ events, onAdd, onDelete }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filteredEvents = query
    ? events.filter((event) => event.title.toLowerCase().includes(query))
    : events;

  return (
    <>
      <div className="pagehead">
        <p className="eyebrow">EVENT MANAGEMENT</p>
        <h1>Manage Events</h1>
        <p>Create and maintain campus activities.</p>
      </div>
      <EventForm onAdd={onAdd} />
      <section>
        <div className="sectionhead">
          <h2 className="sectiontitle">
            Available events <span>{filteredEvents.length}</span>
          </h2>
          <input
            type="search"
            className="searchinput"
            placeholder="Search events by title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search events by title"
          />
        </div>
        <EventList
          events={filteredEvents}
          onDelete={onDelete}
          emptyMessage={
            query
              ? "No events match your search."
              : "No events yet. Add your first campus event."
          }
        />
      </section>
    </>
  );
}
