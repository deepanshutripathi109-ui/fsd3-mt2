import { useMemo, useState } from "react";

const initial = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "",
  eventId: "",
};

export default function RegistrationForm({
  events,
  registrations = [],
  onRegister,
}) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);

  const countsByEvent = useMemo(() => {
    const counts = {};
    for (const reg of registrations) {
      const id =
        typeof reg.eventId === "object" && reg.eventId !== null
          ? reg.eventId._id
          : reg.eventId;
      if (id) counts[id] = (counts[id] || 0) + 1;
    }
    return counts;
  }, [registrations]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const ok = await onRegister({
        studentName: form.studentName.trim(),
        rollNumber: form.rollNumber.trim().toUpperCase(),
        email: form.email.trim(),
        department: form.department.trim(),
        eventId: form.eventId,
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
      <h2>Student registration</h2>
      <label>
        Student name
        <input
          name="studentName"
          value={form.studentName}
          onChange={change}
          required
        />
      </label>
      <div className="two">
        <label>
          Roll number
          <input
            name="rollNumber"
            value={form.rollNumber}
            onChange={change}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={change}
            required
          />
        </label>
      </div>
      <label>
        Department
        <input
          name="department"
          value={form.department}
          onChange={change}
          required
        />
      </label>
      <label>
        Select event
        <select
          name="eventId"
          value={form.eventId}
          onChange={change}
          required
        >
          <option value="">Choose an event</option>
          {events.map((event) => {
            const count = countsByEvent[event._id] || 0;
            const full = count >= event.maxParticipants;
            return (
              <option value={event._id} key={event._id} disabled={full}>
                {event.title} — {event.venue} ({count}/{event.maxParticipants}
                {full ? ", Full" : ""})
              </option>
            );
          })}
        </select>
      </label>
      <button className="primary" disabled={busy || !events.length}>
        {busy ? "Registering…" : "Register Student"}
      </button>
      {!events.length && (
        <small className="hint">Add an event before registering students.</small>
      )}
    </form>
  );
}