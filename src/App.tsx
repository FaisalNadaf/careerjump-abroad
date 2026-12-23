import type { ComponentType } from "react";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { WaitlistProvider } from "./components/waitlist/WaitlistContext";
import type { Route } from "./routes";

export interface PageProps {
	route: Route;
}

type PageModule = { default: ComponentType<PageProps> };

const PAGES = import.meta.glob<PageModule>("./pages/*.tsx");

/** Each page is its own chunk; load it before the first render so hydration matches. */
export const loadPage = async (route: Route) => (await PAGES[`./pages/${route.page}.tsx`]()).default;

export default function App({ route, Page }: PageProps & { Page: ComponentType<PageProps> }) {
	return (
		<WaitlistProvider>
			<a className="skip-link" href="#main">
				Skip to main content
			</a>
			<Navbar path={route.path} />
			<main id="main" tabIndex={-1}>
				<Page route={route} />
			</main>
			<Footer cta={route.path !== "/" && route.page !== "JoinWaitlist"} />
		</WaitlistProvider>
	);
}
