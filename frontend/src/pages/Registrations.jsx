export default function Registrations({ registrations }) {
  return (
    <>
      <div className="pagehead">
        <p className="eyebrow">STUDENT DIRECTORY</p>
        <h1>View Registrations</h1>
        <p>Registered students and their selected events.</p>
      </div>
      {!registrations.length ? (
        <div className="empty">No registrations have been submitted yet.</div>
      ) : (
        <div className="panel tablewrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll number</th>
                <th>Email</th>
                <th>Department</th>
                <th>Event</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r) => (
                <tr key={r._id}>
                  <td>{r.studentName}</td>
                  <td>{r.rollNumber}</td>
                  <td>{r.email}</td>
                  <td>{r.department}</td>
                  <td>
                    <strong>{r.eventId?.title || "Event unavailable"}</strong>
                    {r.eventId && (
                      <small className="tablemeta">
                        {r.eventId.category} · {r.eventId.venue}
                        {r.eventId.eventDate
                          ? ` · ${new Date(r.eventId.eventDate).toLocaleDateString()}`
                          : ""}
                      </small>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
