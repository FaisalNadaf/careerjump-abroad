/**
 * Programme areas: subjects CareerJump is building with universities. These are
 * areas of interest, not programmes on sale. Real programme pages are added only
 * once a university has signed and approved the content. The long text for each area’s page is in
 * programmeDetails.ts.
 */
export interface Programme {
	/** URL segment under /programme-areas/. */
	id: string;
	/** Two-digit display number, e.g. "01". */
	number: string;
	/** Area name; also the option saved by the waitlist form. */
	title: string;
	category: string;
	image: { name: string; alt: string };
	seoTitle: string;
	/** One line for the card on the Programme Areas page. */
	short: string;
	/** Meta description of the area’s own page. */
	summary: string;
}

const RAW: Array<Omit<Programme, "number">> = [
	{
		id: "ai-business-transformation",
		title: "AI and Business Transformation",
		category: "AI & Strategy",
		image: {
			name: "team-reviewing-ai-dashboard",
			alt: "Team reviewing a business dashboard on a large screen",
		},
		seoTitle: "AI Executive Education for Business Leaders",
		short: "Where generative and agentic AI fit, how to judge a business case, and how to manage risk and change.",
		summary:
			"Executive education in AI for leaders: where generative and agentic AI fit, how to judge a business case, and how to manage risk and change.",
	},
	{
		id: "data-analytics-ai",
		title: "Data, Analytics and AI",
		category: "Data & Analytics",
		image: { name: "analysts-discussing-charts", alt: "Analysts discussing trends on a chart" },
		seoTitle: "Data Analytics Executive Education for Managers",
		short: "Ask better questions, read evidence well and lead data teams.",
		summary:
			"Executive education in data, analytics and AI for working professionals: ask better questions, read evidence well and lead data teams.",
	},
	{
		id: "strategic-leadership-general-management",
		title: "Strategic Leadership and General Management",
		category: "Leadership",
		image: {
			name: "senior-executive-boardroom",
			alt: "Senior executive speaking with colleagues in a boardroom",
		},
		seoTitle: "Executive Education in Strategic Leadership",
		short: "For professionals moving from running a function to leading a business.",
		summary:
			"Executive education in strategic leadership and general management for professionals moving from running a function to leading a business.",
	},
	{
		id: "product-management-growth",
		title: "Product Management and Growth",
		category: "Product & Growth",
		image: {
			name: "product-roadmap-whiteboard",
			alt: "Product manager planning a roadmap on a whiteboard",
		},
		seoTitle: "Product Management Executive Education",
		short: "Customer discovery, prioritisation, pricing and leading product teams.",
		summary:
			"Executive education in product management and growth: customer discovery, prioritisation, pricing, and leading product teams.",
	},
	{
		id: "finance-business-strategy",
		title: "Finance and Business Strategy",
		category: "Finance & Strategy",
		image: {
			name: "financial-charts-analysis",
			alt: "Financial charts with a magnifying glass and calculator",
		},
		seoTitle: "Finance and Strategy Executive Education",
		short: "Read the numbers, value investments and link financial choices to long-term direction.",
		summary:
			"Executive education in finance and business strategy: read the numbers, value investments and link financial choices to long-term direction.",
	},
	{
		id: "digital-marketing-ai",
		title: "Digital Marketing and AI",
		category: "Marketing & Growth",
		image: { name: "social-media-marketing-plan", alt: "A social media marketing plan on a desk" },
		seoTitle: "Digital Marketing and AI Executive Education",
		short: "Strategy, measurement, customer data and responsible use of AI.",
		summary:
			"Executive education in digital marketing and AI for marketing leaders: strategy, measurement, customer data and responsible use of AI.",
	},
	{
		id: "strategic-hr-people-leadership",
		title: "Strategic HR and People Leadership",
		category: "People & HR",
		image: { name: "hiring-interview", alt: "HR manager interviewing a candidate" },
		seoTitle: "Strategic HR Executive Education",
		short: "Workforce planning, performance, culture, people analytics and fair use of AI.",
		summary:
			"Executive education in strategic HR and people leadership: workforce planning, performance, culture, people analytics and fair use of AI.",
	},
];

export const PROGRAMMES: Programme[] = RAW.map((p, i) => ({
	...p,
	number: String(i + 1).padStart(2, "0"),
}));
