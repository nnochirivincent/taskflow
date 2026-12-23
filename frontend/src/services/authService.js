
import { apiRequest } from "./api";

// Register a new user.
export function registerUser(userData) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}

// Log in an existing user.
export function loginUser(credentials) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

// Check the currently logged-in user.
export function getCurrentUser() {
  return apiRequest("/auth/me");
}

// Log out the current user.
export function logoutUser() {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
}
