import type { PhotoName } from "./photos";

/** Article metadata. Bodies live in src/pages/articles/<id>.tsx. */
export interface ArticleMeta {
	id: string;
	title: string;
	shortTitle: string;
	seoTitle: string;
	summary: string;
	photo: PhotoName;
	/** ISO date of publication or last real update. */
	date: string;
}

export const ARTICLES: ArticleMeta[] = [
	{
		id: "study-abroad-or-learn-online",
		photo: "new-york-skyline",
		title: "How to study abroad from India as a working professional, and when learning online makes more sense",
		shortTitle: "Study abroad or learn online",
		seoTitle: "How to Study Abroad as a Working Professional",
		summary:
			"The steps to study abroad from India when you already have a career, what it really costs in time and income, and when an online programme fits better.",
		date: "2026-12-23",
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
	},
];
