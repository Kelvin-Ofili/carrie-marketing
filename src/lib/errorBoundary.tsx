import * as React from "react";

class ErrorBoundary extends React.Component<any, { hasError: boolean }> {
	constructor(props: any) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError(error: any) {
		// Update state so the next render will show the fallback UI.
		return { hasError: true };
	}

	componentDidCatch(error: any, errorInfo: any) {
		// You can also log the error to an error reporting service
		console.log(error, errorInfo);
	}

	render() {
		if (this.state.hasError) {
			// You can render any custom fallback UI
			return (
				<div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
					<div className="text-center">
						<h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">Oops!</h1>
						<p className="text-gray-600 dark:text-gray-400">Something went wrong.</p>
					</div>
				</div>
			);
		}

		return this.props.children;
	}
}

export { ErrorBoundary };
