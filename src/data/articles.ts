import type { PhotoName } from "./photos";

/** Article metadata. Bodies live in src/pages/articles/<id>.tsx. */
export interface ArticleMeta {
	id: string;
	title: string;
	shortTitle: string;
	seoTitle: string;
	summary: string;
	photo: PhotoName;
	/** ISO date of first publication. */
	date: string;
	/** ISO date of the last real change to the text, if later. */
	updated?: string;
}

export const ARTICLES: ArticleMeta[] = [
	{
		id: "executive-education-or-mba",
		photo: "lecture-hall-class",
		title: "Executive education or an MBA: which one fits an experienced professional?",
		shortTitle: "Executive education or an MBA",
		seoTitle: "Executive Education vs MBA for Professionals",
		summary:
			"How an MBA, an executive MBA and an executive programme differ in award, length, entry and purpose, with five questions that help you choose.",
		date: "2026-12-24",
	},
	{
		id: "pay-foreign-university-from-india",
		photo: "adviser-two-monitors",
		title: "What an executive programme really costs, and how to pay a foreign university from India",
		shortTitle: "Fees and paying from India",
		seoTitle: "How to Pay a Foreign University From India",
		summary:
			"What to add to the advertised fee, the Reserve Bank’s rules for sending money abroad, how tax collected at source works, and how to pay safely.",
		date: "2026-12-24",
	},
	{
		id: "employer-sponsored-executive-education",
		photo: "one-to-one-conversation",
		title: "How to ask your employer to pay for an executive programme",
		shortTitle: "Ask your employer to pay",
		seoTitle: "Employer-Sponsored Executive Education",
		summary:
			"A one-page business case, a message you can adapt, what to offer if the answer is no, and what to check in the agreement before you sign.",
		date: "2026-12-24",
	},
	{
		id: "study-while-working-full-time",
		photo: "evening-video-class",
		title: "How to study while working full time, and still finish",
		shortTitle: "Study while working full time",
		seoTitle: "How to Study While Working Full Time",
		summary:
			"A sample study week, study methods with research behind them, and what to do when work or family pushes your course off track.",
		date: "2026-12-24",
	},
	{
		id: "study-abroad-or-learn-online",
		photo: "new-york-skyline",
		title: "How to study abroad from India as a working professional, and when learning online makes more sense",
		shortTitle: "Study abroad or learn online",
		seoTitle: "How to Study Abroad as a Working Professional",
		summary:
			"The steps to study abroad from India when you already have a career, what it really costs in time and income, and when an online programme fits better.",
		date: "2026-12-23",
		updated: "2026-12-24",
	},
	{
		id: "foreign-degree-or-executive-certificate",
		photo: "reading-paperwork",
		title: "Getting a degree from abroad or an executive certificate: what is the difference?",
		shortTitle: "Foreign degree or executive certificate",
		seoTitle: "Foreign Degree or Executive Certificate?",
		summary:
			"How a degree from abroad differs from an executive certificate, how foreign qualifications are recognised in India, and what to check before you pay.",
		date: "2026-12-23",
		updated: "2026-12-24",
	},
	{
		id: "live-online-or-self-paced",
		photo: "taking-notes-video-class",
		title: "Live online or self-paced: choosing an executive programme you will finish",
		shortTitle: "Live online or self-paced",
		seoTitle: "Live Online or Self-Paced Executive Programmes",
		summary:
			"A practical comparison of live online and self-paced executive programmes, with questions to ask about time zones, workload and feedback.",
		date: "2026-12-23",
		updated: "2026-12-24",
	},
];
