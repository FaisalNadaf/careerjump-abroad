import type { PhotoName } from "./photos";

/** From "CareerJump Company Profile 2026"; vision and mission from the later university strategy PDF. Aims stay worded as aims until partnerships are signed. */

export const VISION =
	"A future in which a working professional anywhere can learn from a leading university without leaving their job, and in which universities reach those learners without building a campus to do it.";

export const MISSION =
	"To help working professionals break career plateaus and gain global knowledge, credentials and networks without putting their careers on hold, by bringing them executive education from international universities.";

export const OBJECTIVES: Array<{ text: string; photo: PhotoName }> = [
	{ text: "Establish long-term partnerships with reputed international universities.", photo: "signing-across-table" },
	{ text: "Expand access to globally recognised academic programmes.", photo: "mortarboard-tassels" },
	{ text: "Support universities in reaching international learner markets.", photo: "aeroplane-wing-dusk" },
	{ text: "Facilitate flexible learning for working professionals.", photo: "parent-working-with-family" },
	{ text: "Develop sustainable academic and commercial partnerships.", photo: "handshake-over-plans" },
	{ text: "Promote continuous professional development and lifelong learning.", photo: "reading-in-library" },
];

export const FOCUS_AREAS: Array<{ text: string; photo?: PhotoName }> = [
	{ text: "International executive education", photo: "seminar-circle" },
	{ text: "University partnerships" },
	{ text: "Professional and leadership development", photo: "leader-briefing-team" },
	{ text: "Online and flexible learning" },
	{ text: "Global student outreach", photo: "learner-headphones-laptop" },
	{ text: "Career-oriented education" },
];

export const TARGET_COUNTRIES = [
	"United Kingdom",
	"United States",
	"Germany",
	"Ireland",
	"France",
	"Australia",
	"Canada",
	"Singapore",
	"Other markets",
];

export const MARKET_STEPS = [
	"Identify universities offering suitable executive education programmes.",
	"Understand international student demand.",
	"Develop country-specific partnership opportunities.",
	"Promote approved programmes to relevant professional audiences.",
	"Build long-term international academic relationships.",
];

export interface Item {
	title: string;
	text: string;
}

export const SCOPE: Array<Item & { photo: PhotoName }> = [
	{ title: "University brand association", photo: "agreement-handshake", text: "Approved CareerJump programme pages offered through the university’s official website." },
	{ title: "Dedicated programme page", photo: "laptop-and-coffee", text: "A university-approved page covering eligibility, curriculum, faculty, fees and how to apply." },
	{ title: "University faculty", photo: "lecture-hall-class", text: "Teaching and academic delivery led by qualified university faculty." },
	{ title: "Live and recorded classes", photo: "lecturer-on-camera", text: "Interactive live sessions and recorded materials, subject to university approval and programme design." },
	{ title: "University certification", photo: "diploma-in-hands", text: "University-issued certificates or credentials for learners who meet academic and assessment requirements." },
	{ title: "Alumni association", photo: "networking-by-window", text: "Eligibility for alumni status or benefits, subject to the university’s formal policies." },
	{ title: "Portal and technology integration", photo: "adviser-two-monitors", text: "An authorised arrangement for programme management, branding and learner services." },
];

export const DIGITAL_TOOLS = [
	"University-approved programme pages",
	"CRM and enquiry management",
	"Student application tracking",
	"Digital marketing platforms",
	"Learning management system integration",
	"Live class and recorded session access",
	"Student communication channels",
	"Reporting and performance dashboards",
];

export const UNIVERSITY_BENEFITS = [
	"Additional international market outreach",
	"Support in generating qualified programme enquiries",
	"Marketing and promotional assistance",
	"Access to working-professional audiences",
	"Dedicated partnership coordination",
	"Opportunities to expand executive education enrolments",
	"Potential for long-term international collaborations",
];

export const LEARNER_BENEFITS = [
	"Access to international university programmes",
	"Opportunity to learn from university faculty",
	"Flexible online learning",
	"Approved live and recorded learning sessions",
	"Professional development opportunities",
	"Potential university credentials and alumni benefits, where formally approved",
];

export const DISCIPLINES: Array<{ title: string; photo: PhotoName; subjects: string[] }> = [
	{ title: "Technology and AI", photo: "server-room-engineer", subjects: ["Artificial Intelligence", "Generative AI", "Data Science", "Data Analytics", "Business Analytics", "Cybersecurity"] },
	{ title: "Business and management", photo: "towers-from-below", subjects: ["General Management", "Business Administration", "Strategic Management", "Business Transformation", "Entrepreneurship"] },
	{ title: "Leadership and HR", photo: "executive-by-window", subjects: ["Executive Leadership", "Strategic Leadership", "Human Resource Management", "Organisational Development"] },
	{ title: "Marketing and product", photo: "campaign-wall-team", subjects: ["Digital Marketing", "Strategic Marketing", "Product Management", "Business Growth Strategy"] },
	{ title: "Finance and economics", photo: "market-lines-screen", subjects: ["Financial Management", "Corporate Finance", "Business Economics", "Financial Analytics"] },
];

export const AUDIENCES: Array<Item & { photo: PhotoName }> = [
	{ title: "Working professionals", text: "Improving their knowledge while continuing employment.", photo: "typing-on-laptop" },
	{ title: "Mid-career professionals", text: "Seeking career progression and leadership opportunities.", photo: "discussing-options" },
	{ title: "Senior executives", text: "Interested in executive education and strategic development.", photo: "meeting-handshake" },
	{ title: "Managers and team leaders", text: "Building stronger management and organisational capability.", photo: "team-planning-wall" },
	{ title: "Entrepreneurs and owners", text: "Focused on business growth, innovation and management.", photo: "video-call-office" },
	{ title: "Technology professionals", text: "Developing capability in AI, analytics and emerging technologies.", photo: "finance-review-board" },
];
