/** Build-time only: renders every route to HTML for scripts/prerender.mjs. */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App, { loadPage } from "./App";
import { CONTACT_EMAIL } from "./config";
import { ARTICLES } from "./data/articles";
import { COMPANY, LEADERS, OPENING_HOURS } from "./data/company";
import { PHOTOS } from "./data/photos";
import { NOT_FOUND, ROUTES, type Route } from "./routes";

export { NOT_FOUND, ROUTES };

/** Picture for social previews and structured data; articles use their header photo. */
export function shareImage(route: Route) {
	const article = route.page === "Article" && ARTICLES.find((a) => a.id === route.id);
	if (!article) return route.image;
	const p = PHOTOS[article.photo];
	return { path: `images/site/${article.photo}.jpg`, width: p.w, height: p.h, alt: p.alt };
}

const PAGE_TYPES: Record<string, string> = {
	About: "AboutPage",
	Contact: "ContactPage",
	Insights: "CollectionPage",
	ProgrammeAreas: "CollectionPage",
};

const to24h = (t: string) => {
	const [hour, half] = t.split(" ");
	return `${String((Number(hour) % 12) + (half === "pm" ? 12 : 0)).padStart(2, "0")}:00`;
};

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
			logo: { "@type": "ImageObject", url: `${site}/icon-192.png`, width: 192, height: 192 },
			image: `${site}/og-image.jpg`,
			email: CONTACT_EMAIL,
			telephone: COMPANY.phone,
			sameAs: [COMPANY.linkedin],
			parentOrganization: {
				"@type": "Organization",
				name: COMPANY.legalName,
				url: "https://cubiccode.in/",
				foundingDate: COMPANY.founded,
				sameAs: [COMPANY.parentLinkedin],
				...(route.path === "/about/" && {
					founder: LEADERS.map((l) => ({
						"@type": "Person",
						name: l.name,
						jobTitle: l.role,
						image: `${site}/images/site/${l.photo}.jpg`,
						sameAs: [l.linkedin],
					})),
				}),
			},
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "customer support",
				telephone: COMPANY.phone,
				email: CONTACT_EMAIL,
				availableLanguage: "en",
				hoursAvailable: OPENING_HOURS.filter(([, t]) => t).map(([day, t]) => {
					const [opens, closes] = t.split(" to ");
					return {
						"@type": "OpeningHoursSpecification",
						dayOfWeek: `https://schema.org/${day}`,
						opens: to24h(opens),
						closes: to24h(closes),
					};
				}),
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

	const picture = shareImage(route);
	const image = `${site}/${picture?.path ?? "og-image.jpg"}`;
	const url = `${site}${route.path}`;
	const article = route.page === "Article" && ARTICLES.find((a) => a.id === route.id);

	if (!route.noindex) {
		graph.push({
			"@type": PAGE_TYPES[route.page] ?? "WebPage",
			"@id": `${url}#webpage`,
			url,
			name: route.title,
			description: route.description,
			inLanguage: "en",
			dateModified: route.updated,
			primaryImageOfPage: image,
			isPartOf: { "@type": "WebSite", "@id": `${site}/#website`, name: COMPANY.brand, url: `${site}/` },
			...(route.path !== "/" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
		});
	}
	if (article) {
		graph.push({
			"@type": "Article",
			headline: article.title,
			description: article.summary,
			datePublished: article.date,
			dateModified: route.updated,
			inLanguage: "en",
			mainEntityOfPage: { "@id": `${url}#webpage` },
			image,
			author: { "@type": "Organization", name: COMPANY.brand, url: `${site}/about/` },
			publisher: { "@type": "Organization", name: COMPANY.brand, logo: `${site}/icon-192.png` },
		});
	}

	if (route.path !== "/" && !route.noindex) {
		const parent = ROUTES.find((r) => r.path === route.parent);
		const trail = [ROUTES[0], ...(parent ? [parent] : []), route];
		graph.push({
			"@type": "BreadcrumbList",
			"@id": `${url}#breadcrumb`,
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
