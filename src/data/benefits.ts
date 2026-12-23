export interface Benefit {
	title: string;
	text: string;
	/** Self-explanatory label shown vertically on the collapsed panel. */
	label: string;
	image: { dir: "benefits" | "programmes"; name: string; alt: string };
}

export const BENEFITS: Benefit[] = [
	{
		title: "Learn from International Faculty",
		text: "See how other markets approach the problems you face, with teaching led by the university’s own faculty.",
		label: "International Faculty",
		image: {
			dir: "benefits",
			name: "leader-presenting-to-team",
			alt: "Presenter explaining a strategy to a small group",
		},
	},
	{
		title: "Build an International Perspective",
		text: "Develop the cross-cultural confidence to work with colleagues, clients and partners in other countries.",
		label: "International Perspective",
		image: {
			dir: "benefits",
			name: "business-traveller-airport",
			alt: "Business traveller with luggage checking the time at an airport",
		},
	},
	{
		title: "Strengthen Your Leadership",
		text: "Sharpen the strategic thinking and decision-making that senior roles demand.",
		label: "Leadership & Strategy",
		image: {
			dir: "programmes",
			name: "analysing-bar-charts",
			alt: "Colleagues reviewing business performance charts together",
		},
	},
	{
		title: "Designed Around Your Work Schedule",
		text: "We are focusing on live online programmes that working professionals can follow without leaving their jobs.",
		label: "Fits Your Work Schedule",
		image: {
			dir: "programmes",
			name: "professional-using-ai-tool",
			alt: "Professional working on a laptop",
		},
	},
	{
		title: "Build a Global Peer Network",
		text: "Exchange ideas with experienced professionals from other industries and countries.",
		label: "Global Peer Network",
		image: {
			dir: "benefits",
			name: "professionals-networking-event",
			alt: "Business professionals in conversation at a networking event",
		},
	},
	{
		title: "Apply AI and Data to Real Decisions",
		text: "Learn to use AI and data on the business questions already on your desk.",
		label: "AI & Data in Practice",
		image: {
			dir: "benefits",
			name: "executive-reviewing-data-screen",
			alt: "Executive reviewing analytics on a large screen",
		},
	},
];
