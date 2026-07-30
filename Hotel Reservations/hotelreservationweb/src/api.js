const API_URL = "http://localhost:5000/api";

function token() {
  return localStorage.getItem("token");
}

async function request(path, options = {}) {
  const url = `${API_URL}${path}`;

  try {
    const res = await fetch(url, options);

    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch { data = { raw: text }; }

    if (!res.ok) {
      throw new Error(data.message || `HTTP ${res.status} στο ${url}`);
    }

    return data;
  } catch (e) {
    console.log("FETCH ERROR URL:", url);
    console.log("FETCH ERROR:", e);

    // Αυτό θα εμφανίσει μήνυμα πιο χρήσιμο από "Failed to fetch"
    throw new Error(
      e.message === "Failed to fetch"
        ? `Δεν έγινε σύνδεση με το backend στο ${url}. Πιθανό CORS ή λάθος port/URL.`
        : e.message
    );
  }
}


async function authRequest(path, options = {}) {
  return request(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token()}`,
      ...(options.headers || {}),
    },
  });
}

export function registerUser(payload) {
  return request("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload) {
  return request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function getMe() {
  return authRequest("/users/me", { method: "GET" });
}

export function updateMe(payload) {
  return authRequest("/users/me", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function changePassword(payload) {
  return authRequest("/users/change-password", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
export function getAvailableRooms(checkIn, checkOut) {
  const params = new URLSearchParams({ checkIn, checkOut });
  return authRequest(`/rooms/available?${params.toString()}`, { method: "GET" });
}

export function createReservation(payload) {
  return authRequest("/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}


