import { API_ENDPOINTS } from '../config/api';

export interface DealerOnboardingData {
	dealershipName: string;
	contactName: string;
	email: string;
	phone: string;
	locations?: string[];
	staffCapacity?: string;
	inventoryRange?: string;
	dbHost: string;
	dbPort: string;
	dbName: string;
	dbUser: string;
	dbPassword: string;
}

export interface OnboardingResponse {
	success: boolean;
	applicationId?: string;
	message: string;
	error?: string;
}

export const dealerService = {
	async onboard(data: DealerOnboardingData): Promise<OnboardingResponse> {
		try {
			const response = await fetch(API_ENDPOINTS.dealers.onboard, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(data),
			});

			const result = await response.json();

			if (!response.ok) {
				return {
					success: false,
					message: result.error || 'Failed to submit application',
					error: result.error,
				};
			}

			return result;
		} catch (error) {
			console.error('Error submitting dealer application:', error);
			return {
				success: false,
				message: 'Network error. Please check your connection and try again.',
				error: error instanceof Error ? error.message : 'Unknown error',
			};
		}
	},

	async sendContactEmail(data: {
		name: string;
		email: string;
		subject: string;
		message: string;
	}): Promise<{ success: boolean; message: string }> {
		try {
			const response = await fetch(API_ENDPOINTS.email.send, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(data),
			});

			const result = await response.json();

			if (!response.ok) {
				return {
					success: false,
					message: result.error || 'Failed to send message',
				};
			}

			return {
				success: true,
				message: 'Message sent successfully',
			};
		} catch (error) {
			console.error('Error sending contact email:', error);
			return {
				success: false,
				message: 'Network error. Please try again.',
			};
		}
	},
};
