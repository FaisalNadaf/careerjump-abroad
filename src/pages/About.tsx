import type { PageProps } from "../App";
import { Objectives, ReachMap, Statements } from "../components/AboutSections";
import { GroupRecord } from "../components/GroupRecord";
import { Leaders } from "../components/Leaders";
import { Feature, PageHero, Section } from "../components/Page";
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
				<Feature photo="team-new-office" caption="The team and learners in the new Belagavi office">
					<p className="feature__lead">
						Many professionals want to learn from an international university but cannot leave a job, a team or a
						family to do it.
					</p>
					<p>
						Universities want to reach those same people and often lack a trusted local partner. CareerJump was
						started to bring the two together.
					</p>
					<p>
						We are at an early stage: we are establishing our first university partnerships and building a founding
						waitlist of interested professionals. How we treat learners and universities is set out in our{" "}
						<a href={asset("quality-and-compliance/")}>quality and compliance standards</a>.
					</p>
				</Feature>
			</Section>
			<Section id="vision" title="Our vision and mission">
				<Statements />
			</Section>
			<Section id="leadership" title="Co-founders">
				<Leaders />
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
			<Section id="objectives" title="Our objectives">
				<Objectives />
			</Section>
			<Section
				id="reach"
				title="Building international academic connections"
				intro="We aim to work with universities in these countries, and bring their programmes to professionals who want an international credential.">
				<ReachMap countries={TARGET_COUNTRIES} />
				<p className="note">
					We are also open to other markets. Expansion depends on university agreements, programme eligibility and
					local regulations.
				</p>
			</Section>
		</>
	);
}
