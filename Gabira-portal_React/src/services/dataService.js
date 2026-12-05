import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api";
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export function formatRWF(amount) {
  return "RWF " + Number(amount || 0).toLocaleString();
}

async function apiRequest(path, config = {}) {
  try {
    const response = await apiClient.request({ url: path, ...config });
    return response.status === 204 ? null : response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const data = error.response && error.response.data;
      const message =
        (data && typeof data === "object" && data.message) ||
        (typeof data === "string" && data) ||
        (error.response
          ? `Request failed with status ${error.response.status}`
          : error.message);
      throw new Error(message);
    }

    throw error;
  }
}

// ----------------- AUTH -----------------
export function loginUser({ role, email, password }) {
  return apiRequest("/auth/login", {
    method: "POST",
    data: { role, email, password }
  });
}

export function registerUser(payload) {
  return apiRequest("/auth/register", {
    method: "POST",
    data: payload
  });
}

// ----------------- CHARITIES & STATS -----------------
export function fetchCharities() {
  return apiRequest("/charities");
}

export function fetchPlatformStats() {
  return apiRequest("/stats");
}

// ----------------- DONATIONS -----------------
export function fetchAllDonations() {
  return apiRequest("/donations");
}

export function fetchDonorDonations(donorId) {
  return apiRequest(`/donations/donor/${donorId}`);
}

export function fetchCharityDonations(charityId) {
  return apiRequest(`/donations/charity/${charityId}`);
}

export function createDonation(payload) {
  return apiRequest("/donations", {
    method: "POST",
    data: payload
  });
}

export function updateDonation(id, payload) {
  return apiRequest(`/donations/${id}`, {
    method: "PUT",
    data: payload
  });
}

export function updateDonationStatus(id, status) {
  return apiRequest(`/donations/${id}/status`, {
    method: "PATCH",
    data: { status }
  });
}

export function deleteDonation(id) {
  return apiRequest(`/donations/${id}`, {
    method: "DELETE"
  });
}

// ----------------- CONTACT -----------------
export function submitContactMessage(payload) {
  return apiRequest("/contact", {
    method: "POST",
    data: payload
  });
}

export function fetchContactMessages() {
  return apiRequest("/contact");
}

// ----------------- ADMIN -----------------
export function fetchAdminUsers() {
  return apiRequest("/admin/users");
}

export function createAdminUser(payload) {
  return apiRequest("/admin/admins", {
    method: "POST",
    data: payload
  });
}

export function fetchAdminDashboard() {
  return apiRequest("/admin/dashboard");
}

export function fetchAdminReport(params = {}) {
  const queryParams = {};
  if (params.startDate) queryParams.startDate = params.startDate;
  if (params.endDate) queryParams.endDate = params.endDate;
  if (params.status) queryParams.status = params.status;
  if (params.category) queryParams.category = params.category;

  return apiRequest("/admin/reports", { params: queryParams });
}

export function getAdminExportUrl(resource) {
  return `${API_BASE_URL}/admin/export/${encodeURIComponent(resource)}`;
}

export async function downloadAdminCsv(resource) {
  const response = await apiClient.get(`/admin/export/${encodeURIComponent(resource)}`, {
    responseType: "blob"
  });
  const blob = response.data;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${resource}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
