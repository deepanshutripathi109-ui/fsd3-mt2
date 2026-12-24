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

export async function getRegistrations() {
  const r = await fetch(`${API}/registrations`);
  const d = await parseJson(r);
  if (!r.ok) throw new Error(d?.message || "Unable to load registrations");
  return d || [];
}

export async function createRegistration(data) {
  const r = await fetch(`${API}/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const d = await parseJson(r);
  if (!r.ok) throw new Error(d?.message || "Could not register");
  return d;
}
