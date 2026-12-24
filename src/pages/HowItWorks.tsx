import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { MediaCard, MediaCards, PageHero, Section } from "../components/Page";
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
		</>
	);
}
