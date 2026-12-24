import { ARTICLES } from "./data/articles";
import { PROGRAMMES } from "./data/programmes";

/** Change the date of a page (here or in data/articles.ts) whenever its text really changes. */
const DEC_23 = "2026-12-23";
const DEC_24 = "2026-12-24";

/** One entry per page. The build writes real HTML, metadata and a sitemap entry for each. */
export interface Route {
	/** Always starts and ends with "/". */
	path: string;
	/** File in src/pages (without .tsx). */
	page: string;
	/** <title>. */
	title: string;
	/** Meta description. */
	description: string;
	/** Short name for breadcrumbs. */
	name: string;
	parent?: string;
	/** Programme or article id for template pages. */
	id?: string;
	/** ISO date of the last real change to the page. Written to the sitemap, so keep it true. */
	updated: string;
	/** Picture shown when the page is shared, if not the general one. */
	image?: { path: string; width: number; height: number; alt: string };
	/** Keep out of search results and the sitemap. */
	noindex?: boolean;
}

export const ROUTES: Route[] = [
	{
		path: "/",
		updated: DEC_24,
		page: "Home",
		name: "Home",
		title: "International Executive Education Online | CareerJump",
		description:
			"CareerJump is building live online executive programmes with international universities for working professionals. Join the founding waitlist.",
	},
	{
		path: "/for-universities/",
		updated: DEC_24,
		page: "ForUniversities",
		name: "For Universities",
		title: "University Partnerships for Executive Education | CareerJump",
		description:
			"Reach experienced working professionals for your executive programmes. CareerJump handles outreach and enrolment support; you keep full academic control.",
	},
	{
		path: "/programme-areas/",
		updated: DEC_24,
		page: "ProgrammeAreas",
		name: "Programme Areas",
		title: "Executive Education Programme Areas | CareerJump",
		description:
			"Seven executive education areas for working professionals: AI, data, leadership, product, finance, digital marketing and HR. Register your interest.",
	},
	...PROGRAMMES.map((p) => ({
		path: `/programme-areas/${p.id}/`,
		page: "ProgrammeArea",
		id: p.id,
		name: p.title,
		parent: "/programme-areas/",
		title: `${p.seoTitle} | CareerJump`,
		description: p.summary,
		updated: DEC_24,
		image: { path: `images/programmes/${p.image.name}.jpg`, width: 1280, height: 800, alt: p.image.alt },
	})),
	{
		path: "/how-it-works/",
		updated: DEC_24,
		page: "HowItWorks",
		name: "How It Works",
		title: "How It Works for Working Professionals | CareerJump",
		description:
			"Each step from registering interest to the university’s certificate, who our executive programmes are for, and answers on cost, time and enrolment.",
	},
	{
		path: "/about/",
		updated: DEC_24,
		page: "About",
		name: "About",
		title: "About CareerJump and the Cubiccode Group",
		description:
			"CareerJump is run by Cubiccode Digital Media LLP, founded in 2016 in Belagavi, India. Meet the founders and the group companies, and see our vision and aims.",
	},
	{
		path: "/quality-and-compliance/",
		updated: DEC_24,
		page: "Quality",
		name: "Quality and Compliance",
		title: "Quality, Compliance and Data Protection | CareerJump",
		description:
			"Our recruitment code of conduct, rules for using university names, how we protect personal data, and how to raise a complaint.",
	},
	{
		path: "/insights/",
		updated: DEC_24,
		page: "Insights",
		name: "Insights",
		title: "Guides to Executive Education and Study Abroad | CareerJump",
		description:
			"Plain guides for working professionals: executive education or an MBA, fees and paying from India, employer support, study plans and foreign degrees.",
	},
	...ARTICLES.map((a) => ({
		path: `/insights/${a.id}/`,
		page: "Article",
		id: a.id,
		name: a.shortTitle,
		parent: "/insights/",
		title: `${a.seoTitle} | CareerJump`,
		description: a.summary,
		updated: a.updated ?? a.date,
	})),
	{
		path: "/contact/",
		updated: DEC_24,
		page: "Contact",
		name: "Contact",
		title: "Contact CareerJump | Professionals and Universities",
		description:
			"Speak to CareerJump by phone, WhatsApp or email, find the right form, or visit our offices in Belagavi, Karnataka, India.",
	},
	{
		path: "/join-the-waitlist/",
		updated: DEC_24,
		page: "JoinWaitlist",
		name: "Join the Waitlist",
		title: "Join the Founding Waitlist | CareerJump",
		description:
			"Register your interest in international executive education. Tell us your goals, preferred subject and destination. It takes about two minutes.",
	},
	{
		path: "/privacy-policy/",
		updated: DEC_23,
		page: "Privacy",
		name: "Privacy Policy",
		title: "Privacy Policy | CareerJump",
		description:
			"What personal data CareerJump collects, why, where it is stored, who it is shared with, and how to access, correct or delete it.",
	},
	{
		path: "/terms/",
		updated: DEC_23,
		page: "Terms",
		name: "Terms of Use",
		title: "Terms of Use | CareerJump",
		description: "The terms that apply when you use the CareerJump website or join the founding waitlist.",
	},
	{
		path: "/cookie-policy/",
		updated: DEC_23,
		page: "Cookies",
		name: "Cookie Policy",
		title: "Cookie Policy | CareerJump",
		description:
			"CareerJump sets no advertising or analytics cookies. See the one item we keep in your browser and how to clear it.",
	},
];

export const NOT_FOUND: Route = {
	path: "/404/",
	page: "NotFound",
	name: "Page not found",
	title: "Page Not Found | CareerJump",
	description: "This page does not exist or has moved.",
	updated: DEC_24,
	noindex: true,
};

const normalise = (path: string) => {
	const clean = path.replace(/index\.html$/, "").replace(/\/+$/, "");
	return `${clean}/`;
};

export const findRoute = (path: string): Route =>
	ROUTES.find((r) => r.path === normalise(path)) ?? NOT_FOUND;
