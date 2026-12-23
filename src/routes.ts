import { ARTICLES } from "./data/articles";
import { PROGRAMMES } from "./data/programmes";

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
	/** Keep out of search results and the sitemap. */
	noindex?: boolean;
}

export const ROUTES: Route[] = [
	{
		path: "/",
		page: "Home",
		name: "Home",
		title: "International Executive Education for Professionals | CareerJump",
		description:
			"CareerJump is building live online executive programmes with international universities for professionals who can’t step away from work. Join the founding waitlist.",
	},
	{
		path: "/for-universities/",
		page: "ForUniversities",
		name: "For Universities",
		title: "University Partnerships for Executive Education | CareerJump",
		description:
			"Reach experienced working professionals for your executive programmes. CareerJump handles outreach and enrolment support; you keep full academic control.",
	},
	{
		path: "/programme-areas/",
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
	})),
	{
		path: "/how-it-works/",
		page: "HowItWorks",
		name: "How It Works",
		title: "How It Works for Professionals and Universities | CareerJump",
		description:
			"See each step from registering interest to receiving the university’s certificate, and how universities work with CareerJump from first call to review.",
	},
	{
		path: "/about/",
		page: "About",
		name: "About",
		title: "About CareerJump and the Cubiccode Group",
		description:
			"CareerJump is run by Cubiccode Digital Media LLP, founded in 2016 in Belagavi, India. Meet the founders, the group companies and our values.",
	},
	{
		path: "/quality-and-compliance/",
		page: "Quality",
		name: "Quality and Compliance",
		title: "Quality, Compliance and Data Protection | CareerJump",
		description:
			"Our recruitment code of conduct, rules for using university names, how we protect personal data, and how to raise a complaint.",
	},
	{
		path: "/insights/",
		page: "Insights",
		name: "Insights",
		title: "Insights on Studying Abroad and Executive Education | CareerJump",
		description:
			"Plain guides for working professionals: studying abroad or learning online, degrees and certificates, and choosing a programme format.",
	},
	...ARTICLES.map((a) => ({
		path: `/insights/${a.id}/`,
		page: "Article",
		id: a.id,
		name: a.shortTitle,
		parent: "/insights/",
		title: `${a.seoTitle} | CareerJump`,
		description: a.summary,
	})),
	{
		path: "/contact/",
		page: "Contact",
		name: "Contact",
		title: "Contact CareerJump | Professionals and Universities",
		description:
			"Speak to CareerJump by phone, WhatsApp or email, or send a university partnership enquiry. Offices in Belagavi, Karnataka, India.",
	},
	{
		path: "/join-the-waitlist/",
		page: "JoinWaitlist",
		name: "Join the Waitlist",
		title: "Join the Founding Waitlist | CareerJump",
		description:
			"Register your interest in international executive education. Tell us your goals, preferred subject and destination. It takes about two minutes.",
	},
	{
		path: "/privacy-policy/",
		page: "Privacy",
		name: "Privacy Policy",
		title: "Privacy Policy | CareerJump",
		description:
			"What personal data CareerJump collects, why, where it is stored, who it is shared with, and how to access, correct or delete it.",
	},
	{
		path: "/terms/",
		page: "Terms",
		name: "Terms of Use",
		title: "Terms of Use | CareerJump",
		description: "The terms that apply when you use the CareerJump website or join the founding waitlist.",
	},
	{
		path: "/cookie-policy/",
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
	noindex: true,
};

const normalise = (path: string) => {
	const clean = path.replace(/index\.html$/, "").replace(/\/+$/, "");
	return `${clean}/`;
};

export const findRoute = (path: string): Route =>
	ROUTES.find((r) => r.path === normalise(path)) ?? NOT_FOUND;
