import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import RegistrationForm from "./components/RegistrationForm.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import {
  getEvents,
  createEvent,
  deleteEvent,
} from "./services/event.service.js";
import {
  getRegistrations,
  createRegistration,
} from "./services/registration.service.js";

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [ev, reg] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(ev);
      setRegistrations(reg);
      setError("");
    } catch (e) {
      setError(e.message + " — check backend and MongoDB connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  function navigate(nextPage) {
    setPage(nextPage);
    setSuccess("");
  }

  async function addEvent(data) {
    try {
      await createEvent(data);
      await refresh();
      setError("");
      setSuccess("Event added successfully.");
      return true;
    } catch (e) {
      setSuccess("");
      setError(e.message);
      return false;
    }
  }

  async function removeEvent(id) {
    if (!confirm("Delete this event and its registrations?")) return;
    try {
      await deleteEvent(id);
      await refresh();
      setError("");
      setSuccess("Event deleted.");
    } catch (e) {
      setSuccess("");
      setError(e.message);
    }
  }

  async function register(data) {
    try {
      await createRegistration(data);
      await refresh();
      setError("");
      setSuccess("Student registered successfully.");
      setPage("Registrations");
      return true;
    } catch (e) {
      setSuccess("");
      setError(e.message);
      return false;
    }
  }

  return (
    <div className="app">
      <Navbar page={page} setPage={navigate} />
      <main>
        {error && (
          <div className="alert" role="alert">
            <span>{error}</span>
            <button aria-label="Dismiss error" onClick={() => setError("")}>
              ×
            </button>
          </div>
        )}
        {success && (
          <div className="alert success" role="status">
            <span>{success}</span>
            <button aria-label="Dismiss message" onClick={() => setSuccess("")}>
              ×
            </button>
          </div>
        )}
        {loading ? (
          <div className="empty">Loading campus data…</div>
        ) : page === "Dashboard" ? (
          <Dashboard events={events} registrations={registrations} />
        ) : page === "Events" ? (
          <Events events={events} onAdd={addEvent} onDelete={removeEvent} />
        ) : page === "Register" ? (
          <>
            <div className="pagehead">
              <p className="eyebrow">JOIN THE COMMUNITY</p>
              <h1>Student Registration</h1>
              <p>Save your spot at a campus event.</p>
            </div>
            <RegistrationForm
              events={events}
              registrations={registrations}
              onRegister={register}
            />
          </>
        ) : (
          <Registrations registrations={registrations} />
        )}
      </main>
      <footer>
        Campus Event Registration System · Deepanshu Tripathi · Roll No:
        2500320100423
      </footer>
    </div>
  );
}
