/**
 * Programme areas: subjects CareerJump is building with universities. These are
 * areas of interest, not programmes on sale. Real programme pages are added only
 * once a university has signed and approved the content.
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
	intro: string;
	suits: string[];
	roles: string[];
	topics: string[];
	/** Questions a professional should ask any provider in this area. */
	questions: string[];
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
		intro:
			"Most leaders do not need to build AI models. They need to decide where AI is worth using, what it will cost, what could go wrong and how their teams will work differently. This area covers those decisions, including generative and agentic AI.",
		suits: [
			"Business heads asked to set an AI direction for their function",
			"Transformation and operations leaders running change across teams",
			"Senior technology managers who work with business sponsors",
		],
		roles: ["Business unit head", "Transformation lead", "Operations director", "IT or product leader"],
		topics: [
			"Choosing use cases that solve a real business problem",
			"What generative and agentic AI can and cannot do reliably",
			"Building and testing a business case",
			"Data, privacy, security and human oversight",
			"Leading teams through changes in how work is done",
		],
		questions: [
			"Does the programme use business cases, or mainly teach tools?",
			"How recently was the material updated?",
			"Will I work on a problem from my own organisation?",
		],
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
		intro:
			"This area brings together data analytics, data science and business analytics. It is for professionals who use evidence to make decisions, whether they lead an analytics team or depend on one.",
		suits: [
			"Managers who want to question an analysis with confidence",
			"Analysts and engineers moving towards leadership",
			"Consultants who turn data into recommendations",
		],
		roles: ["Analytics manager", "Business analyst", "Data or engineering lead", "Consultant"],
		topics: [
			"Turning a business question into one that data can answer",
			"Statistics for decisions: samples, uncertainty and cause",
			"Forecasting and machine learning in plain terms",
			"Presenting findings so that people act on them",
			"Data quality, governance and responsible use",
		],
		questions: [
			"How much coding is expected before and during the programme?",
			"Is the focus on hands-on analysis or on managing analysts?",
			"Which tools are used, and will I keep access to my work?",
		],
	},
	{
		id: "strategic-leadership-general-management",
		title: "Strategic Leadership and General Management",
		category: "Leadership",
		image: {
			name: "senior-executive-boardroom",
			alt: "Senior executive speaking with colleagues in a boardroom",
		},
		seoTitle: "Leadership Executive Education for Senior Managers",
		short: "For professionals moving from running a function to leading a business.",
		summary:
			"Executive education in strategic leadership and general management for professionals moving from running a function to leading a business.",
		intro:
			"Moving from functional expert to general manager changes the job. You are judged on choices across finance, people, customers and operations, often outside your own specialism. This area supports that move.",
		suits: [
			"Functional heads preparing for wider responsibility",
			"Founders and family-business leaders building a management team",
			"Experienced managers who learned leadership on the job and want a framework",
		],
		roles: ["Senior manager", "Function head", "General manager", "Founder or director"],
		topics: [
			"Setting strategy and deciding what not to do",
			"Reading the whole business, including its finances",
			"Leading across cultures and time zones",
			"Making decisions with incomplete information",
			"Building, coaching and changing senior teams",
		],
		questions: [
			"What is the typical experience level of the group?",
			"Is there individual coaching or feedback?",
			"How much time is spent in discussion compared with lectures?",
		],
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
		intro:
			"Product leaders connect customer needs, technology and commercial goals. This area is for people who already ship products and want to make better choices about what to build, how to price it and how to grow it.",
		suits: [
			"Product managers stepping up to lead a portfolio or a team",
			"Engineers, designers and marketers moving into product",
			"Business owners launching a digital product",
		],
		roles: ["Product manager", "Head of product", "Growth lead", "Engineering manager"],
		topics: [
			"Customer discovery and testing demand early",
			"Prioritisation and roadmaps that teams can follow",
			"Pricing, business models and unit economics",
			"Measuring growth and retention honestly",
			"Leading product teams without direct authority",
		],
		questions: [
			"Are the examples relevant to my type of product?",
			"Do instructors have recent product experience?",
			"Is there a project I can apply at work?",
		],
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
		intro:
			"Strategy that ignores finance rarely survives a budget round, and finance without strategy only counts what has already happened. This area connects the two for professionals who influence investment decisions.",
		suits: [
			"Finance professionals moving into a business-partner role",
			"Non-finance leaders who own a budget or a profit and loss account",
			"Strategy and corporate development managers",
		],
		roles: ["Finance manager", "Financial controller", "Strategy manager", "Business owner"],
		topics: [
			"Reading financial statements as a decision-maker",
			"Valuing projects, investments and acquisitions",
			"Cash flow, funding and managing risk",
			"Competitive strategy and allocating capital",
			"Using analytics and AI in financial planning",
		],
		questions: [
			"Is the programme aimed at finance specialists or general managers?",
			"Which accounting standards and markets do the cases use?",
			"What preparation is expected if I have no finance background?",
		],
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
		intro:
			"Channels and tools change every year, but the leadership questions stay the same: who are we for, what should we spend, and is it working? This area looks at those questions with today's data and AI tools.",
		suits: [
			"Marketing managers preparing to lead a department",
			"Sales and business development leaders who share growth targets",
			"Founders who manage their own marketing",
		],
		roles: ["Marketing manager", "Brand lead", "Growth manager", "Agency lead"],
		topics: [
			"Positioning and customer research",
			"Budgeting across brand and performance activity",
			"Measuring what marketing really contributes",
			"Using AI for research, content and personalisation",
			"Privacy, consent and trust",
		],
		questions: [
			"Does the programme teach strategy, or only channel skills?",
			"Are the platforms covered the ones used in my market?",
			"How is AI covered, and how often is that updated?",
		],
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
		intro:
			"HR leaders are increasingly asked for evidence and commercial judgement as well as good process. This area is for people professionals, and for line leaders, who want to connect talent decisions to business results.",
		suits: [
			"HR business partners moving into senior roles",
			"Talent, learning and reward specialists widening their scope",
			"Line leaders responsible for large teams",
		],
		roles: ["HR business partner", "HR manager", "Talent lead", "Operations leader"],
		topics: [
			"Linking workforce plans to business strategy",
			"Performance, reward and retention",
			"Organisation design and culture change",
			"People analytics and what it can prove",
			"Fairness, privacy and AI in hiring",
		],
		questions: [
			"Do the cases reflect employment practice in my region?",
			"Is there peer learning with other HR leaders?",
			"Does the programme count towards any professional body's requirements?",
		],
	},
];

export const PROGRAMMES: Programme[] = RAW.map((p, i) => ({
	...p,
	number: String(i + 1).padStart(2, "0"),
}));
