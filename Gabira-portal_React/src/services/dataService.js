const API_BASE_URL = "http://localhost:8081/api";

export function formatRWF(amount) {
  return "RWF " + Number(amount || 0).toLocaleString();
}

async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  if (res.status === 204) {
    return null;
  }

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json().catch(() => null)
    : await res.text().catch(() => "");

  if (!res.ok) {
    const message =
      (data && typeof data === "object" && data.message) ||
      (typeof data === "string" && data) ||
      `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

// ----------------- AUTH -----------------
export function loginUser({ role, email, password }) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ role, email, password })
  });
}

export function registerUser(payload) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

// ----------------- CHARITIES & STATS -----------------
export function fetchCharities() {
  return apiFetch("/charities");
}

export function fetchPlatformStats() {
  return apiFetch("/stats");
}

// ----------------- DONATIONS -----------------
export function fetchAllDonations() {
  return apiFetch("/donations");
}

export function fetchDonorDonations(donorId) {
  return apiFetch(`/donations/donor/${donorId}`);
}

export function fetchCharityDonations(charityId) {
  return apiFetch(`/donations/charity/${charityId}`);
}

export function createDonation(payload) {
  return apiFetch("/donations", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateDonation(id, payload) {
  return apiFetch(`/donations/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function updateDonationStatus(id, status) {
  return apiFetch(`/donations/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}

export function deleteDonation(id) {
  return apiFetch(`/donations/${id}`, {
    method: "DELETE"
  });
}

// ----------------- CONTACT -----------------
export function submitContactMessage(payload) {
  return apiFetch("/contact", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function fetchContactMessages() {
  return apiFetch("/contact");
}

// ----------------- ADMIN -----------------
export function fetchAdminUsers() {
  return apiFetch("/admin/users");
}

export function createAdminUser(payload) {
  return apiFetch("/admin/admins", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function fetchAdminDashboard() {
  return apiFetch("/admin/dashboard");
}

export function fetchAdminReport(params = {}) {
  const query = new URLSearchParams();
  if (params.startDate) query.set("startDate", params.startDate);
  if (params.endDate) query.set("endDate", params.endDate);
  if (params.status) query.set("status", params.status);
  if (params.category) query.set("category", params.category);

  const qs = query.toString();
  return apiFetch(`/admin/reports${qs ? `?${qs}` : ""}`);
}

export function getAdminExportUrl(resource) {
  return `${API_BASE_URL}/admin/export/${encodeURIComponent(resource)}`;
}

export async function downloadAdminCsv(resource) {
  const res = await fetch(getAdminExportUrl(resource));
  if (!res.ok) {
    throw new Error(`Failed to export ${resource} CSV.`);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${resource}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
