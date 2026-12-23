/** Build-time only: renders every route to HTML for scripts/prerender.mjs. */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App, { loadPage } from "./App";
import { CONTACT_EMAIL } from "./config";
import { ARTICLES } from "./data/articles";
import { COMPANY } from "./data/company";
import { NOT_FOUND, ROUTES, type Route } from "./routes";

export { NOT_FOUND, ROUTES };

export async function render(route: Route) {
	const Page = await loadPage(route);
	return renderToString(
		<StrictMode>
			<App route={route} Page={Page} />
		</StrictMode>,
	);
}

/** schema.org data for one page. `site` is the origin without a trailing slash. */
export function structuredData(route: Route, site: string) {
	const org = `${site}/#organization`;
	const graph: object[] = [];

	if (route.path === "/" || route.path === "/about/" || route.path === "/contact/") {
		graph.push({
			"@type": "Organization",
			"@id": org,
			name: COMPANY.brand,
			url: `${site}/`,
			logo: `${site}/icon-192.png`,
			email: CONTACT_EMAIL,
			telephone: COMPANY.phone,
			sameAs: [COMPANY.linkedin],
			parentOrganization: {
				"@type": "Organization",
				name: COMPANY.legalName,
				url: "https://cubiccode.in/",
				foundingDate: COMPANY.founded,
				sameAs: [COMPANY.parentLinkedin],
			},
			address: {
				"@type": "PostalAddress",
				streetAddress: COMPANY.registeredOffice.street,
				addressLocality: COMPANY.registeredOffice.city,
				addressRegion: COMPANY.registeredOffice.region,
				postalCode: COMPANY.registeredOffice.postcode,
				addressCountry: "IN",
			},
		});
	}
	if (route.path === "/") {
		graph.push({
			"@type": "WebSite",
			"@id": `${site}/#website`,
			name: COMPANY.brand,
			url: `${site}/`,
			publisher: { "@id": org },
			inLanguage: "en",
		});
	}

	const article = route.page === "Article" && ARTICLES.find((a) => a.id === route.id);
	if (article) {
		graph.push({
			"@type": "Article",
			headline: article.title,
			description: article.summary,
			datePublished: article.date,
			dateModified: article.date,
			mainEntityOfPage: `${site}${route.path}`,
			image: `${site}/og-image.jpg`,
			author: { "@type": "Organization", name: COMPANY.brand, url: `${site}/about/` },
			publisher: { "@type": "Organization", name: COMPANY.brand, logo: `${site}/icon-192.png` },
		});
	}

	if (route.path !== "/" && !route.noindex) {
		const parent = ROUTES.find((r) => r.path === route.parent);
		const trail = [ROUTES[0], ...(parent ? [parent] : []), route];
		graph.push({
			"@type": "BreadcrumbList",
			itemListElement: trail.map((r, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: r.name,
				item: `${site}${r.path}`,
			})),
		});
	}
	return graph.length ? { "@context": "https://schema.org", "@graph": graph } : null;
}
