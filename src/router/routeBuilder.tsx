import type React from "react";
import type { PathRouteProps } from "react-router-dom";
import { Routes } from "./routes";
import { HomePage, OnboardingPage } from "pages";

// Route Builder Item Props
export interface RouteBuilderItem extends PathRouteProps {
	Element: React.FC;
	Layout?: React.FC<any>; // If you wish to add a layout to the page
	props?: any;
	isProtected?: boolean;
}

/**
 * ROUTE BUILDER
 *
 * ===============================================
 *
 * This is a list of all our application routes.
 *
 * A single item on this list contains the necessary Route props needed by React Router to do it's job.
 *
 * If you wish to add a new route to the application,
 * just fulfill all the necessary props needed by the RouteBuilder item. Ciao!
 *
 */

export const RouteBuilder: RouteBuilderItem[] = [
	{
		path: Routes.home,
		Element: HomePage,
	},
	{
		path: Routes.onboarding,
		Element: OnboardingPage,
	},
];
