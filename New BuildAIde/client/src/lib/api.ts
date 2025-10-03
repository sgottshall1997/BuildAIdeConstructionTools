import { apiRequest } from "./queryClient";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
export const api = {
  estimates: {
    list: () => fetch(`${BASE_URL}/api/estimates`).then(res => res.json()),
    create: (data: any) => apiRequest("POST", "/api/estimates", data),
  },
  schedules: {
    list: () => fetch(`${BASE_URL}/api/schedules`).then(res => res.json()),
    create: (data: any) => apiRequest("POST", "/api/schedules", data),
  },
  stats: {
    get: () => fetch(`${BASE_URL}/api/stats`).then(res => res.json()),
  },
};
