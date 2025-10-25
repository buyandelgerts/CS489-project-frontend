import type { AuthResponse } from "../response/AuthResponse";
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const authService = {
  login: async (username: string, password?: string): Promise<AuthResponse> => {
    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        const response = await fetch(`${backendUrl}/api/auth/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        });
        if (response.ok) {
          const token = await response.json();
          localStorage.setItem("authToken", token.token);
          resolve(token);
        } else {
          const resp = await response.json();
          reject(new Error("HTTP error! status: " + resp.message));
        }
      }, 500);
    });
  },
  register: async (username: string, password?: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        const response = await fetch(`${backendUrl}/api/auth/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        });
        if (!response.ok) {
          reject(new Error("Username and password are required."));
          return;
        }
        resolve(response.statusText);
      }, 500);
    });
  },
  logout: (): void => {
    localStorage.removeItem("authToken");
  },
  getToken: (): string | null => {
    return localStorage.getItem("authToken");
  },
};

export default authService;
