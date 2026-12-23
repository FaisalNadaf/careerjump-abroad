import type { PhotoName } from "./photos";

/**
 * Company facts shown on the site. Everything here is already published by the
 * company (cubiccode.in, belgauminstituteoffuturetechnologies.com), checked 23 Dec 2026.
 * Keep it that way: only add what is true and checkable today.
 */
export const COMPANY = {
	brand: "CareerJump",
	legalName: "Cubiccode Digital Media LLP",
	founded: "2016",
	phone: "+91 91081 01795",
	phoneHref: "tel:+919108101795",
	whatsappHref: "https://wa.me/919108101795",
	hours: "Monday to Friday, 10 am to 7 pm. Saturday, 10 am to 2 pm (India time).",
	/** From the ISO 9001:2015 certificate (QMS/B9F3/0125). Remove the claim if it is not renewed. */
	isoValidTo: "23 January 2028",
	registeredOffice: {
		street: "Plot No. 60, Saraf Colony, Opp. Saraf Residency, RPD Cross, Khanapur Road, Tilakwadi",
		city: "Belagavi",
		region: "Karnataka",
		postcode: "590006",
		country: "India",
	},
	workOffice: "75/1B, First Floor, Ashoka Heights, Deshmukh Road, Tilakwadi, Belagavi, Karnataka 590006, India",
	linkedin: "https://www.linkedin.com/company/careerjump-global/",
	parentLinkedin: "https://www.linkedin.com/company/cubiccode/",
} as const;

/** Same hours as COMPANY.hours, day by day. An empty time means closed. */
export const OPENING_HOURS: Array<[string, string]> = [
	["Monday", "10 am to 7 pm"],
	["Tuesday", "10 am to 7 pm"],
	["Wednesday", "10 am to 7 pm"],
	["Thursday", "10 am to 7 pm"],
	["Friday", "10 am to 7 pm"],
	["Saturday", "10 am to 2 pm"],
	["Sunday", ""],
];

export const REGISTERED_ADDRESS = [
	COMPANY.registeredOffice.street,
	COMPANY.registeredOffice.city,
	`${COMPANY.registeredOffice.region} ${COMPANY.registeredOffice.postcode}`,
	COMPANY.registeredOffice.country,
].join(", ");

export interface Leader {
	name: string;
	role: string;
	linkedin: string;
	photo: PhotoName;
	/** Published on the Cubiccode and BIFT websites. */
	facts: string[];
}

export const LEADERS: Leader[] = [
	{
		name: "Sarvesh Kakkeri",
		role: "Program Director, CareerJump, and Co-Founder, Cubiccode",
		linkedin: "https://www.linkedin.com/in/sarveshkakkeri/",
		photo: "sarvesh-kakkeri",
		facts: [
			"Leads university partnerships at CareerJump",
			"Has spent over 10 years building technology and education businesses",
			"Co-founded Cubiccode in Belagavi in 2016",
			"Completed an executive programme at IIM Calcutta",
			"Spoke at TEDxSJEC in 2020 on teaching in the digital age",
			"Organiser of the GDG Belgaum developer community, with 4,700+ members",
		],
	},
	{
		name: "Shivani Jadhav",
		role: "Co-Founder, Cubiccode Digital Media LLP",
		linkedin: "https://www.linkedin.com/in/shivani-jadhav14/",
		photo: "shivani-jadhav",
		facts: [
			"Co-founded Cubiccode in Belagavi in 2016",
			"Organiser of the GDG Belgaum developer community",
			"Women Techmakers Ambassador",
		],
	},
];

export const GROUP = [
	{
		name: "CareerJump",
		short: "CareerJump",
		logo: { file: "careerjump-mark.webp", w: 192, h: 192 },
		focus: "International executive education",
		text: "CareerJump connects experienced professionals with executive education from international universities. We find and support learners; the university teaches, decides on admission and awards the certificate. We are now establishing our first partnerships.",
		href: "",
	},
	{
		name: "Cubiccode",
		short: "Cubiccode",
		logo: { file: "cubiccode-mark.webp", w: 180, h: 192 },
		focus: "Technology and digital solutions",
		text: "Cubiccode is the technology company behind the group. It has designed and built digital products for businesses from Belagavi, Karnataka, since 2016.",
		href: "https://cubiccode.in/",
	},
	{
		name: "Belgaum Institute of Future Technologies",
		short: "Belgaum Institute of Future Technologies",
		logo: { file: "bift-mark.webp", w: 167, h: 192 },
		focus: "Education and skill development",
		text: "This is the group’s training institute in Belagavi. It runs practical, career-focused diplomas in data, development, marketing and enterprise software.",
		href: "https://belgauminstituteoffuturetechnologies.com/",
	},
];

export interface DemandSnapshot {
	professionals: number;
	countries: number;
	/** e.g. "15 January 2027" */
	asOf: string;
	/** One chart per group: answers and how many people gave each. */
	groups: Array<{ title: string; rows: Array<[string, number]> }>;
}

/**
 * Real waitlist totals. While this is null, the section is hidden everywhere.
 * To fill it in, run `waitlistSummary` in the waitlist sheet's script editor and
 * paste the result here (docs/waitlist-backend.md). Never estimate.
 */
export const DEMAND: DemandSnapshot | null = null as DemandSnapshot | null;
