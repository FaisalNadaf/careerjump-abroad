import type { PhotoName } from "./photos";

/**
 * From the 2026 university brochure and strategy PDFs. Market figures were checked
 * against the linked sources on 23 December 2026. Fee shares and revenue
 * projections in the PDFs are commercial terms, so they are not published here.
 */

export interface Source {
	text: string;
	href: string;
}

/** Audience figures supplied by CareerJump. Update the date with the numbers. */
export const REACH = {
	asOf: "November 2026",
	items: [
		{ value: "1.5M+", label: "people reached by our content each month" },
		{ value: "54,000+", label: "enquiries generated" },
		{ value: "1,800+", label: "qualified enquiries, all organic" },
		{ value: "9,000+", label: "Instagram followers" },
	],
};

export const WORKFORCE = [
	{ value: "616 million", label: "people in work across India" },
	{ value: "145 million", label: "of them on a regular wage or salary" },
	{ value: "Nearly 6 million", label: "people in the technology industry" },
	{ value: "2.36 million", label: "people in the 2,117 global capability centres that international companies run in India" },
];

export interface Bar {
	label: string;
	value: number;
	display: string;
	forecast?: boolean;
}

export const MARKET: Bar[] = [
	{ label: "2025", value: 1.21, display: "$1.21bn" },
	{ label: "2026", value: 1.42, display: "$1.42bn", forecast: true },
	{ label: "2027", value: 1.69, display: "$1.69bn", forecast: true },
	{ label: "2028", value: 2.0, display: "$2.00bn", forecast: true },
	{ label: "2029", value: 2.38, display: "$2.38bn", forecast: true },
	{ label: "2030", value: 2.82, display: "$2.82bn", forecast: true },
	{ label: "2031", value: 3.35, display: "$3.35bn", forecast: true },
	{ label: "2032", value: 3.98, display: "$3.98bn", forecast: true },
];

export const LEAVING: Bar[] = [
	{ label: "2023", value: 908, display: "908,000" },
	{ label: "2024", value: 770, display: "770,000" },
	{ label: "2025", value: 626, display: "626,000" },
];

export const SOURCES: Source[] = [
	{ text: "People in work and salaried share (23.6%): Periodic Labour Force Survey 2025, Government of India. The salaried total is our calculation.", href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2259797" },
	{ text: "Technology industry: Nasscom Annual Strategic Review 2026.", href: "https://yourstory.com/enterprise-story/2026/02/india-tech-industry-revenue-to-touch-315-billion-in-fy26-nasscom" },
	{ text: "Global capability centres: Nasscom and Zinnov, GCC Landscape in India 2026.", href: "https://zinnov.com/centers-of-excellence/zinnov-nasscom-india-gcc-landscape-2026-report/" },
	{ text: "Executive education market: MarkNtel Advisors, 2026. The values for 2027 to 2031 are worked out from its yearly growth rate of 18.7%. Other research firms forecast slower growth.", href: "https://www.marknteladvisors.com/research-library/india-executive-education-market-report.html" },
	{ text: "Students leaving India: Bureau of Immigration figures given to the Rajya Sabha, reported in February 2026.", href: "https://www.business-standard.com/immigration/indian-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten-126021200374_1.html" },
	{ text: "Hiring difficulty: ManpowerGroup Talent Shortage Survey 2026.", href: "https://manpowergroup.co.in/global-talent-shortage-survey-india-report-2026.html" },
	{ text: "AI skills: TeamLease Digital, September 2026.", href: "https://www.tribuneindia.com/news/business/indias-ai-talent-gap-reaches-53-while-only-16-of-it-professionals-have-ai-skills-report/" },
];

export const COMPARE: Array<[string, string, string]> = [
	["Upfront cost", "Land, buildings and local staff", "None"],
	["First learners", "A year or more of approvals", "About five months after set-up"],
	["Reach", "One city", "Professionals across India"],
	["Risk", "Fixed costs, whatever the demand", "Income begins when learners enrol"],
	["Leaving", "Hard to reverse", "Your decision after the pilot"],
];

/** The university decides admission throughout; the brochure's stage table is worded to match. */
export const STAGES: Array<{
	when: string;
	title: string;
	photo: PhotoName;
	/** First and last week of the 24 this stage covers. */
	weeks: [number, number] | null;
	careerjump: string[];
	university: string[];
}> = [
	{
		when: "Before the programme",
		title: "Attract and admit",
		photo: "reading-paperwork",
		weeks: null,
		careerjump: ["Marketing and enquiries", "Career counselling", "Application coordination"],
		university: ["Designs the curriculum and sets the eligibility rules", "Approves marketing material", "Makes every admission decision"],
	},
	{
		when: "Week 1",
		title: "Welcome learners",
		photo: "joining-online-class",
		weeks: [1, 1],
		careerjump: ["Welcome kit and programme calendar", "Access to the learning platform", "A community for the cohort"],
		university: ["Faculty orientation", "Programme introduction"],
	},
	{
		when: "Weeks 2 to 23",
		title: "Teach",
		photo: "taking-notes-video-class",
		weeks: [2, 23],
		careerjump: ["Class recordings and reminders", "Learner support", "Instalment follow-up"],
		university: ["Live online teaching", "Assessment and grading"],
	},
	{
		when: "Week 24",
		title: "Complete",
		photo: "meeting-handshake",
		weeks: [24, 24],
		careerjump: ["Ceremony arrangements", "Alumni community", "Guidance on what to study next"],
		university: ["The university certificate", "Alumni status and a university email address, if you approve them"],
	},
];

export const START: Array<{ title: string; time?: string; text: string; photo: PhotoName }> = [
	{ title: "Intro call", text: "Share your goals and questions. We can also walk through an illustrative revenue model.", photo: "video-call-office" },
	{ title: "Due diligence", text: "We send company documents and answer your checks.", photo: "reviewing-documents" },
	{ title: "Sign and set up", text: "Agree scope, territory, data, brand use and terms. Choose one programme, then approve its curriculum and calendar.", photo: "signing-document" },
	{ title: "Fill the pilot", time: "About five months", text: "We find and screen interested professionals. Your team reviews the applications.", photo: "adviser-listening" },
	{ title: "Teach", time: "24 weeks", text: "The cohort begins. We help learners with practical questions and send you reports.", photo: "learner-raising-hand" },
	{ title: "Review", time: "Your decision", text: "Look at the results against the targets, then expand, change the plan or stop.", photo: "finance-review-board" },
];

/** Shown on the card of the subject area each belongs to. */
export const PLANNED_PROGRAMMES: Array<{ title: string; area: string }> = [
	{ title: "AI and Business Transformation", area: "ai-business-transformation" },
	{ title: "Generative AI and Agentic AI for Leaders", area: "ai-business-transformation" },
	{ title: "Data Analytics and AI", area: "data-analytics-ai" },
	{ title: "Data Science and AI", area: "data-analytics-ai" },
	{ title: "Business Analytics and AI", area: "data-analytics-ai" },
	{ title: "Digital Marketing, AI and Growth Strategy", area: "digital-marketing-ai" },
	{ title: "Product Management, Leadership and Growth", area: "product-management-growth" },
	{ title: "Strategic Leadership and General Management", area: "strategic-leadership-general-management" },
];

/** Published on cubiccode.in and the institute's website; checked 23 December 2026. */
export const GROUP_FIGURES = [
	{ value: "2016", label: "the year Cubiccode was founded" },
	{ value: "700+", label: "projects delivered by Cubiccode" },
	{ value: "500+", label: "clients served" },
	{ value: "5,000+", label: "learners trained by the institute" },
	{ value: "4.8 / 5", label: "the institute’s Google rating" },
];

export const AWARDS = [
	{ year: "2026", title: "Silver, Web Application Development Company of the Year", org: "IAMAI India Digital Awards" },
	{ year: "2019", title: "5th of the 10 Best Web Development Start-ups in India", org: "Silicon India" },
];

/**
 * Company logos in public/images/logos, from the Cubiccode and institute websites.
 * `w` and `h` are display sizes, set so every logo carries a similar visual weight.
 * `showName` prints the name beside a logo that is only a symbol.
 */
export type Organisation = { name: string; logo: string; w: number; h: number; showName?: boolean };

export const CLIENTS: Organisation[] = [
	{ name: "Reliance", logo: "reliance.webp", w: 64, h: 46 },
	{ name: "Tata Sky", logo: "tata-sky.webp", w: 98, h: 34 },
	{ name: "Honda", logo: "honda.webp", w: 55, h: 44 },
	{ name: "Cognizant", logo: "cognizant.svg", w: 112, h: 20 },
	{ name: "Tech Mahindra", logo: "tech-mahindra.svg", w: 106, h: 30 },
	{ name: "Asian Paints", logo: "asian-paints.webp", w: 114, h: 21 },
	{ name: "Accenture", logo: "accenture.svg", w: 109, h: 30 },
];
export const ALUMNI_EMPLOYERS: Organisation[] = [
	{ name: "IBM", logo: "ibm.svg", w: 88, h: 33 },
	{ name: "Oracle", logo: "oracle.svg", w: 123, h: 16 },
	{ name: "PayPal", logo: "paypal.webp", w: 30, h: 30, showName: true },
	{ name: "KPMG India", logo: "kpmg.svg", w: 88, h: 35 },
	{ name: "JP Morgan Chase", logo: "jpmorganchase.svg", w: 134, h: 19 },
	{ name: "Capgemini", logo: "capgemini.svg", w: 120, h: 28 },
];
