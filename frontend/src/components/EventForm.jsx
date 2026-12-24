import { useState } from "react";

const initial = {
  title: "",
  description: "",
  category: "Workshop",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

const CATEGORIES = ["Workshop", "Seminar", "Hackathon", "Competition"];

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const ok = await onAdd({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        venue: form.venue.trim(),
        eventDate: new Date(form.eventDate).toISOString(),
        maxParticipants: Number(form.maxParticipants),
      });
      if (ok) {
        setForm(initial);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel form" onSubmit={submit}>
      <h2>Add an event</h2>
      <label>
        Title
        <input name="title" value={form.title} onChange={change} required />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={change}
          required
        />
      </label>
      <div className="two">
        <label>
          Category
          <select name="category" value={form.category} onChange={change}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          Venue
          <input name="venue" value={form.venue} onChange={change} required />
        </label>
      </div>
      <div className="two">
        <label>
          Date &amp; time
          <input
            type="datetime-local"
            name="eventDate"
            value={form.eventDate}
            onChange={change}
            required
          />
        </label>
        <label>
          Maximum participants
          <input
            type="number"
            name="maxParticipants"
            min="1"
            step="1"
            value={form.maxParticipants}
            onChange={change}
            required
          />
        </label>
      </div>
      <button className="primary" disabled={busy}>
        {busy ? "Adding…" : "Add Event"}
      </button>
    </form>
  );
}