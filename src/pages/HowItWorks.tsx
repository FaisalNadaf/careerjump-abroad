import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { Answers, MediaCard, MediaCards, PageHero, Section } from "../components/Page";
import type { PhotoName } from "../components/Photo";
import { Slider } from "../components/Slider";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { AUDIENCES } from "../data/profile";

const STEPS: Array<{ title: string; text: string; photo: PhotoName }> = [
	{ title: "Register interest", text: "Tell us your goals, subject and preferred destination.", photo: "typing-on-laptop" },
	{ title: "Speak to a counsellor", text: "Talk through your experience, budget and schedule.", photo: "counsellor-headset" },
	{ title: "Choose a programme", text: "Compare what is available and whether it suits you.", photo: "discussing-options" },
	{ title: "Apply to the university", text: "We help you prepare. The university makes the decision.", photo: "reading-paperwork" },
	{ title: "Learn while working", text: "Join live online classes led by the university’s faculty, with recordings where the university approves them.", photo: "taking-notes-video-class" },
	{ title: "Complete the programme", text: "Meet the requirements and receive the university’s certificate. Alumni benefits depend on the university.", photo: "learner-raising-hand" },
];

const guide = (id: string, label: string) => <a href={asset(`insights/${id}/`)}>{label}</a>;

const QUESTIONS = [
	{
		q: "Can I enrol today?",
		a: "Not yet. No programme is open, because we are still agreeing terms with universities. The waitlist tells us which subjects and countries to work on first, and we contact you when there is something to compare.",
	},
	{
		q: "Does joining the waitlist commit me to anything?",
		a: "No. You pay nothing and you do not reserve a place. You can ask us to delete your details at any time.",
	},
	{
		q: "Will I receive a degree?",
		a: (
			<>
				No. We are planning executive programmes that end in a certificate from the university. Our guide explains{" "}
				{guide("foreign-degree-or-executive-certificate", "how a certificate differs from a foreign degree")}.
			</>
		),
	},
	{
		q: "What will a programme cost?",
		a: (
			<>
				The university sets the fee, so we cannot give a figure yet. You can already work out{" "}
				{guide("pay-foreign-university-from-india", "what to add to the fee and how to pay from India")}.
			</>
		),
	},
	{
		q: "How much time should I set aside each week?",
		a: (
			<>
				Plan for reading and assignments as well as live classes. We have put together{" "}
				{guide("study-while-working-full-time", "a sample study week for people with a full-time job")}.
			</>
		),
	},
	{
		q: "Can my employer pay?",
		a: (
			<>
				Some employers pay all or part of the fee. Use {guide("employer-sponsored-executive-education", "our one-page request and checklist")}{" "}
				to make your case.
			</>
		),
	},
];

/** The professional’s route. The university’s route is on For Universities (#start). */
export default function HowItWorks({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="joining-online-class"
				title="How it works"
				lead="CareerJump finds and supports learners. The university teaches, decides on admission and awards the certificate."
			/>
			<Section
				id="professionals"
				title="Six steps, from first question to certificate"
				intro="We are at the first step today. The later steps begin when partner universities are announced.">
				<Slider
					label="Steps for professionals"
					items={STEPS.map((s, i) => ({ key: s.title, content: <MediaCard {...s} number={i + 1} /> }))}
				/>
				<LinkButton href={waitlistUrl()}>Join the waitlist</LinkButton>
			</Section>
			<Section
				id="who"
				title="Who it is for"
				intro="Professionals who want to upgrade their qualifications, build new capabilities and advance their careers.">
				<MediaCards items={AUDIENCES} />
				<p className="note">
					From a university? See <a href={asset("for-universities/#start")}>how a partnership starts</a>.
				</p>
			</Section>
			<Section id="faq" title="Questions professionals ask">
				<Answers items={QUESTIONS} />
			</Section>
		</>
	);
}
