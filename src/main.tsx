import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/pages.css";
import "./styles/partnership.css";
import "./styles/showpieces.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { loadPage } from "./App";
import { dismissLoader } from "./lib/loader";
import { findRoute } from "./routes";

const root = document.getElementById("root")!;
const route = findRoute(window.location.pathname);

loadPage(route).then((Page) => {
	const app = (
		<StrictMode>
			<App route={route} Page={Page} />
		</StrictMode>
	);
	// Production HTML is prerendered; the dev server starts from an empty root.
	if (root.firstElementChild) hydrateRoot(root, app);
	else createRoot(root).render(app);
	dismissLoader();
});
