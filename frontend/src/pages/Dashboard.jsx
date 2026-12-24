export default function Dashboard({ events, registrations }) {
  return (
    <>
      <div className="welcome">
        <div>
          <p className="eyebrow">CAMPUS EVENT PORTAL</p>
          <h1>
            Make campus life
            <br />
            <span>happen.</span>
          </h1>
          <p>Manage events and student registrations in one place.</p>
        </div>
        <div className="welcomeicon">🎪</div>
      </div>
      <div className="stats">
        <div className="stat">
          <span>Available events</span>
          <strong>{events.length}</strong>
          <small>Campus activities</small>
        </div>
        <div className="stat">
          <span>Total registrations</span>
          <strong>{registrations.length}</strong>
          <small>Student sign-ups</small>
        </div>
      </div>
      <div className="panel">
        <h2>Quick overview</h2>
        <p>
          Use Manage Events to publish workshops, seminars, hackathons, and
          competitions. Students can register for an event, and you can review
          registrations in the registrations section.
        </p>
      </div>
    </>
  );
}
