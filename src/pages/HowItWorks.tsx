import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { MediaCard, PageHero, Section } from "../components/Page";
import { Photo, type PhotoName } from "../components/Photo";
import { Showcase } from "../components/Showcase";
import { Slider } from "../components/Slider";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { LEARNER_BENEFITS, UNIVERSITY_BENEFITS } from "../data/profile";

const LEARNER: Array<{ title: string; text: string; photo: PhotoName }> = [
	{ title: "Register interest", text: "Tell us your goals, subject and preferred destination.", photo: "typing-on-laptop" },
	{ title: "Speak to a counsellor", text: "Talk through your experience, budget and schedule.", photo: "counsellor-headset" },
	{ title: "Choose a programme", text: "Compare what is available and whether it suits you.", photo: "discussing-options" },
	{ title: "Apply to the university", text: "We help you prepare. The university makes the decision.", photo: "reading-paperwork" },
	{ title: "Learn while working", text: "Join live online classes led by the university’s faculty.", photo: "taking-notes-video-class" },
	{ title: "Complete the programme", text: "Meet the requirements and receive the university’s certificate.", photo: "learner-raising-hand" },
];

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
				title="For professionals"
				intro="We are at the first step today. The later steps begin when partner universities are announced.">
				<Slider
					label="Steps for professionals"
					items={LEARNER.map((s, i) => ({ key: s.title, content: <MediaCard {...s} number={i + 1} /> }))}
				/>
				<LinkButton href={waitlistUrl()}>Join the waitlist</LinkButton>
			</Section>
			<Section id="universities" title="For universities" tint>
				<Showcase
					label="Steps for universities"
					numbered
					items={[
						{ title: "Partnership call", text: "Discuss your programmes, goals and any concerns.", photo: "video-call-office" },
						{ title: "Agreement", text: "Settle scope, territory, data, brand use and commercial terms.", photo: "signing-document" },
						{ title: "Joint marketing plan", text: "Agree the message and channels. You approve all material.", photo: "team-planning-wall" },
						{ title: "Outreach and qualification", text: "CareerJump finds and screens interested professionals.", photo: "adviser-listening" },
						{ title: "Admission", text: "Your team reviews applications and decides.", photo: "reviewing-documents" },
						{ title: "Cohort starts", text: "You teach and assess. We support learners with practical questions.", photo: "lecturer-recording-lesson" },
						{ title: "Reporting and review", text: "We review results together and agree what to change.", photo: "finance-review-board" },
					]}
				/>
				<LinkButton href={asset("for-universities/")}>More for universities</LinkButton>
			</Section>
			<Section id="benefits" title="What each side gains" intro="A partnership designed to benefit both learners and universities.">
				<ul className="options options--two">
					<li className="option" data-reveal>
						<div className="option__photo">
							<Photo name="honest-conversation" alt="" sizes="(min-width: 1024px) 600px, (min-width: 640px) 40vw, 100vw" />
						</div>
						<div className="option__body">
							<h3>Benefits for learners</h3>
							<ul className="ticks">
								{LEARNER_BENEFITS.map((b) => (
									<li key={b}>{b}</li>
								))}
							</ul>
						</div>
					</li>
					<li className="option" data-reveal>
						<div className="option__photo">
							<Photo name="meeting-handshake" alt="" sizes="(min-width: 1024px) 600px, (min-width: 640px) 40vw, 100vw" />
						</div>
						<div className="option__body">
							<h3>Benefits for universities</h3>
							<ul className="ticks">
								{UNIVERSITY_BENEFITS.map((b) => (
									<li key={b}>{b}</li>
								))}
							</ul>
						</div>
					</li>
				</ul>
			</Section>
		</>
	);
}
