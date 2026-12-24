const API = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

async function parseJson(response) {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) return null;
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function getEvents() {
  const r = await fetch(`${API}/events`);
  const d = await parseJson(r);
  if (!r.ok) throw new Error(d?.message || "Unable to load events");
  return d || [];
}

export async function createEvent(data) {
  const r = await fetch(`${API}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const d = await parseJson(r);
  if (!r.ok) throw new Error(d?.message || "Could not create event");
  return d;
}

export async function deleteEvent(id) {
  const r = await fetch(`${API}/events/${id}`, { method: "DELETE" });
  const d = await parseJson(r);
  if (!r.ok) throw new Error(d?.message || "Could not delete event");
  return d;
}
