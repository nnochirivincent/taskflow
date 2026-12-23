import { apiRequest } from "./api";

// Get the latest activity history
export function getActivities() {
  return apiRequest("/activities");
}