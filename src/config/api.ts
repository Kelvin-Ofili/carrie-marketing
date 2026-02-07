/// <reference types="vite/client" />

// Backend routes: /dealers/onboard, /dealers/test-connection, /send-email (no /api prefix)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const API_ENDPOINTS = {
	dealers: {
		onboard: `${API_BASE_URL}/dealers/onboard`,
		applications: `${API_BASE_URL}/dealers/applications`,
		testConnection: `${API_BASE_URL}/dealers/test-connection`,
	},
	email: {
		send: `${API_BASE_URL}/send-email`,
	},
} as const;

export { API_BASE_URL };
