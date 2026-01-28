/// <reference types="vite/client" />


const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const API_ENDPOINTS = {
	dealers: {
		onboard: `${API_BASE_URL}/api/dealers/onboard`,
		applications: `${API_BASE_URL}/api/dealers/applications`,
	},
	email: {
		send: `${API_BASE_URL}/send-email`,
	},
} as const;

export { API_BASE_URL };
