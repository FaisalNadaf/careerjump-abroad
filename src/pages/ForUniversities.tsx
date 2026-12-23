import type { PageProps } from "../App";
import { EnquiryForm } from "../components/EnquiryForm";
import { DemandSnapshot } from "../components/HomeSections";
import { Leaders } from "../components/Leaders";
import { LinkButton } from "../components/LinkButton";
import { Compare, Gains, Journey, Market, ReachBand, Stages, Targets } from "../components/Partnership";
import { Feature, MediaCards, PageHero, Section } from "../components/Page";
import { Photo, type PhotoName } from "../components/Photo";
import { DigitalTools, ScopeStory } from "../components/Scope";
import { Slider } from "../components/Slider";
import { asset } from "../config";
import { COUNTRY_PHOTOS } from "../data/destinations";
import { cx } from "../lib/cx";

type Part = "Leads" | "Approves" | "Reviews" | "Shared" | "Agreed per programme" | "";
const ROLES: Array<[string, Part, Part]> = [
	["Curriculum and faculty", "Leads", ""],
	["Admission decisions", "Leads", ""],
	["Live classes and recorded materials", "Leads", ""],
	["Assessment, certificate and alumni status", "Leads", ""],
	["Marketing and campaigns", "Approves", "Leads"],
	["Enquiries and counselling", "", "Leads"],
	["Collecting application documents", "Reviews", "Leads"],
	["Fee collection", "Agreed per programme", "Agreed per programme"],
	["Practical learner support", "Shared", "Shared"],
	["Reporting", "Reviews", "Leads"],
];

const Role = ({ part }: { part: Part }) => (
	<span className={cx("role", part === "Leads" && "role--lead", !part && "role--none")}>{part || "Not involved"}</span>
);

const FAQ: Array<[string, string]> = [
	["Who owns the learner data?", "We set this out in the agreement. Learners decide whether their details are shared with you, and data is used only for the purposes they agreed to."],
	["Who sets the fees?", "You do. Commercial terms, such as a revenue share, are agreed for each programme."],
	["How are leads qualified?", "We check experience, goals, budget, preferred format and start date against criteria agreed with you. Your team makes every admission decision."],
	["Which markets do you cover?", "We are based in India and start there. Other markets are agreed with each partner."],
	["What happens if targets are not met?", "We agree review points at the start. If results fall short, we look at the reasons together and decide whether to change the plan, pause or stop."],
	["Can we start small?", "Yes. We suggest a pilot: one programme and one intake of about 25 learners, over 24 weeks."],
];

const OPTIONS: Array<{ tag: string; title: string; text: string; points: string[]; photo: PhotoName }> = [
	{ tag: "Start small", title: "Pilot cohort", photo: "seminar-circle", text: "One programme and one intake, to test fit with limited risk.", points: ["About 25 learners over 24 weeks", "Review points agreed before launch"] },
	{ tag: "Build together", title: "Co-branded programme", photo: "team-planning-wall", text: "A programme shaped with you for a specific audience, under your academic control.", points: ["Your curriculum, faculty and certificate", "Your approval on every use of your brand"] },
	{ tag: "Grow further", title: "Multi-programme partnership", photo: "leaders-reviewing-charts", text: "Several programmes with a shared marketing calendar and regular reviews.", points: ["One plan across subjects", "Quarterly reporting and review"] },
];

export default function ForUniversities({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="london-westminster"
				title="Reach experienced working professionals for your executive programmes"
				lead="CareerJump handles international marketing, learner acquisition and enrolment support. You keep full academic control.">
				<LinkButton variant="light" href="#enquiry">
					Book a partnership call
				</LinkButton>
			</PageHero>
			<Section
				id="gains"
				title="Same faculty. New learners."
				intro="What your university gains from a partnership with CareerJump.">
				<Gains />
			</Section>
			<Section
				id="market"
				title="Why India, and why now"
				intro="A large workforce is under pressure to learn new skills, and fewer people are leaving the country to do it."
				tint>
				<Market />
			</Section>
			<ReachBand />
			<Section id="compare" title="Two ways to reach India" intro="Opening a campus is a long commitment. A partnership lets you test demand first.">
				<Compare />
			</Section>
			<Section id="model" title="Our partnership model" tint>
				<MediaCards
					items={[
						{ photo: "lecturer-recording-lesson", title: "The university", text: "Designs the programme, teaches live online, assesses, certifies and keeps all academic decisions." },
						{ photo: "counsellor-headset", title: "CareerJump", text: "Runs marketing, learner acquisition, enquiry handling, counselling and application coordination." },
						{ photo: "printed-charts", title: "Commercials", text: "A revenue share or other agreed terms, set for each programme." },
					]}
				/>
				<h3 className="block__sub">Who does what</h3>
				<table className="roles">
					<caption className="sr-only">Responsibilities of the university and CareerJump for each activity</caption>
					<thead>
						<tr>
							<th scope="col">Activity</th>
							<th scope="col">University</th>
							<th scope="col">CareerJump</th>
						</tr>
					</thead>
					<tbody>
						{ROLES.map(([activity, university, cj]) => (
							<tr key={activity}>
								<th scope="row">{activity}</th>
								<td>
									<Role part={university} />
								</td>
								<td>
									<Role part={cj} />
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</Section>
			<Section
				id="stages"
				title="You teach. We carry everything around it."
				intro="How a 24-week programme would run, and who does what at each stage."
				dark>
				<Stages />
			</Section>
			<DemandSnapshot />
			<Section id="options" title="Partnership options" intro="We tailor the arrangement to your institution." tint>
				<ul className="options">
					{OPTIONS.map((o) => (
						<li key={o.title} className="option" data-reveal>
							<div className="option__photo">
								<Photo name={o.photo} alt="" sizes="(min-width: 1024px) 400px, (min-width: 640px) 40vw, 100vw" />
							</div>
							<div className="option__body">
								<p className="option__tag">{o.tag}</p>
								<h3>{o.title}</h3>
								<p>{o.text}</p>
								<ul className="ticks">
									{o.points.map((p) => (
										<li key={p}>{p}</li>
									))}
								</ul>
								<LinkButton variant="outline" href="#enquiry" aria-label={`Discuss this option: ${o.title}`}>
									Discuss this option
								</LinkButton>
							</div>
						</li>
					))}
				</ul>
			</Section>
			<Section
				id="scope"
				title="What a partnership can cover"
				intro="We are interested in structured partnerships. These are the areas we would like to explore with you.">
				<ScopeStory />
				<DigitalTools />
				<p className="note">
					Branding, portal access, data sharing, academic privileges and institutional benefits all depend on formal
					approval, suitable security and a signed agreement.
				</p>
			</Section>
			<Section
				id="countries"
				title="Where professionals want to learn"
				intro="People who join our waitlist choose a preferred country or region. These are the options today."
				dark>
				<Slider
					label="Countries and regions on the waitlist"
					variant="wide"
					items={COUNTRY_PHOTOS.map((c) => ({
						key: c.name,
						content: (
							<figure className="place">
								<Photo name={c.photo} sizes="(min-width: 768px) 560px, 86vw" />
								<figcaption>{c.name}</figcaption>
							</figure>
						),
					}))}
				/>
			</Section>
			<Section id="brand" title="How we protect your brand" tint>
				<Feature photo="handshake-over-plans">
					<ul className="ticks">
						<li>You approve marketing material before it is used.</li>
						<li>We make no claims beyond what you have approved.</li>
						<li>Everyone who speaks to learners follows a written code of conduct.</li>
						<li>You see lead and enrolment reports, including what is not working.</li>
						<li>Personal data is handled with GDPR and India’s DPDP Act in mind.</li>
					</ul>
					<p className="note">
						Read our <a href={asset("quality-and-compliance/")}>quality and compliance standards</a>.
					</p>
				</Feature>
			</Section>
			<Section id="start" title="How a partnership starts">
				<Journey />
				<Targets />
			</Section>
			<Section id="team" title="Who you will work with" tint>
				<Leaders />
				<p className="note">
					<a href={asset("about/")}>More about the company</a>
				</p>
			</Section>
			<Section id="partner-pack" title="Take the details to your colleagues" dark>
				<div className="pack">
					<img
						src={asset("images/partner-pack-cover.webp")}
						alt="Cover of the CareerJump university partner pack"
						width={1123}
						height={794}
						loading="lazy"
						decoding="async"
						data-reveal
					/>
					<div>
						<p>The partner pack puts everything a university needs for a first discussion into 11 pages.</p>
						<ul className="ticks">
							<li>Who we are and who you will work with</li>
							<li>The market in India, with sources</li>
							<li>Who does what, before and during a programme</li>
							<li>Brand protection, partnership options and next steps</li>
						</ul>
						<LinkButton variant="light" href={asset("downloads/careerjump-partner-pack.pdf")} download>
							Download the partner pack
						</LinkButton>
						<p className="pack__size">PDF, 2 MB</p>
					</div>
				</div>
			</Section>
			<Section id="faq" title="Questions universities ask">
				<Feature photo="honest-conversation" flip>
					<div className="faq">
						{FAQ.map(([q, a], i) => (
							<details key={q} open={i === 0}>
								<summary>{q}</summary>
								<p>{a}</p>
							</details>
						))}
					</div>
				</Feature>
			</Section>
			<Section id="enquiry" title="Start a conversation" intro="Send a few details and we will arrange a call." tint>
				<EnquiryForm />
			</Section>
		</>
	);
}
