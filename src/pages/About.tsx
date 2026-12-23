import type { PageProps } from "../App";
import { FocusAreas, MarketSteps, Objectives, ReachMap, Statements } from "../components/AboutSections";
import { GroupRecord } from "../components/GroupRecord";
import { Leaders } from "../components/Leaders";
import { Feature, MediaCards, PageHero, Section } from "../components/Page";
import { asset } from "../config";
import { GROUP } from "../data/company";
import { TARGET_COUNTRIES } from "../data/profile";

export default function About({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="new-york-skyline"
				title="About CareerJump"
				lead="We connect experienced professionals with international executive education, and help universities reach them."
			/>
			<Section id="story" title="Why CareerJump exists">
				<Feature photo="team-cubiccode-wall" caption="The Cubiccode team in Belagavi">
					<p className="feature__lead">
						CareerJump is an education and career advancement platform that connects working professionals with
						international executive education.
					</p>
					<p>
						Many professionals want to learn from an international university but cannot leave a job, a team or a
						family to do it. Universities want to reach those same people and often lack a trusted local partner.
						CareerJump was started to bring the two together.
					</p>
					<p>
						We are at an early stage: we are establishing our first university partnerships and building a founding
						waitlist of interested professionals.
					</p>
				</Feature>
			</Section>
			<Section id="vision" title="Our vision and mission" tint>
				<Statements />
			</Section>
			<Section id="objectives" title="Our objectives">
				<Objectives />
				<FocusAreas />
			</Section>
			<Section id="values" title="What we stand for" tint>
				<MediaCards
					items={[
						{ photo: "honest-conversation", title: "Honest recruitment", text: "We do not promise admission, visas, jobs or credentials. Those are not ours to give." },
						{ photo: "joining-online-class", title: "Learner first", text: "If a programme does not suit someone’s goals, budget or schedule, we should say so." },
						{ photo: "lecturer-recording-lesson", title: "Respect for academic standards", text: "Curriculum, admission, assessment and certificates belong to the university." },
					]}
				/>
			</Section>
			<Section id="group" title="One group, three brands">
				<ul className="brands">
					{GROUP.map((g) => (
						<li key={g.name} className="brand" data-reveal>
							<div>
								<div className="brand-id">
									<img src={asset(`brand/${g.logo.file}`)} alt="" width={g.logo.w} height={g.logo.h} loading="lazy" decoding="async" />
									<h3>{g.name}</h3>
								</div>
							</div>
							<div>
								<p className="brand-focus">{g.focus}</p>
								<p>{g.text}</p>
								{g.href && (
									<a className="brand__link" href={g.href} rel="noopener">
										Visit the {g.short === "Cubiccode" ? "Cubiccode" : "institute’s"} website
									</a>
								)}
							</div>
						</li>
					))}
				</ul>
				<GroupRecord />
			</Section>
			<Section id="leadership" title="Co-founders" tint>
				<Leaders />
			</Section>
			<Section
				id="reach"
				title="Building international academic connections"
				intro="We aim to work with universities in these countries, and bring their programmes to professionals who want an international credential."
				dark>
				<ReachMap countries={TARGET_COUNTRIES} />
				<h3 className="block__sub">How we develop each market</h3>
				<MarketSteps />
				<p className="note">
					Expansion depends on university agreements, programme eligibility and local regulations.
				</p>
			</Section>
		</>
	);
}
