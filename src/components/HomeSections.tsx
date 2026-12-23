import { asset } from "../config";
import { DEMAND } from "../data/company";
import { REACH } from "../data/partnership";
import { LinkButton } from "./LinkButton";
import { GroupLogos } from "./GroupLogos";
import { Feature, Section } from "./Page";
import { Photo } from "./Photo";

export function TwoPaths() {
	return (
		<section className="section paths" aria-label="Choose your path">
			<div className="container paths__grid">
				<div className="path">
					<Photo name="typing-on-laptop" alt="" sizes="(min-width: 768px) 600px, 100vw" />
					<h2>I’m a professional</h2>
					<p>Tell us what you want to learn and where. We’ll contact you when programmes are announced.</p>
					<LinkButton href="#waitlist">Join the waitlist</LinkButton>
				</div>
				<div className="path path--dark">
					<Photo name="leaders-reviewing-charts" alt="" sizes="(min-width: 768px) 600px, 100vw" />
					<h2>I represent a university</h2>
					<p>Reach experienced working professionals while keeping full academic control.</p>
					<LinkButton variant="light" href={asset("for-universities/")}>
						See how we partner
					</LinkButton>
				</div>
			</div>
		</section>
	);
}

/** Hidden until real waitlist totals are added in data/company.ts. */
export function DemandSnapshot() {
	if (!DEMAND) return null;
	return (
		<Section id="demand" title="Who has joined so far" tint>
			<dl className="stats">
				<div>
					<dt>Professionals registered</dt>
					<dd>{DEMAND.professionals.toLocaleString("en-IN")}</dd>
				</div>
				<div>
					<dt>Countries</dt>
					<dd>{DEMAND.countries}</dd>
				</div>
			</dl>
			<div className="demand">
				{DEMAND.groups.map((g) => {
					const max = Math.max(...g.rows.map(([, n]) => n));
					return (
						<div key={g.title}>
							<h3>{g.title}</h3>
							<dl>
								{g.rows.map(([label, n]) => (
									<div key={label}>
										<dt>{label}</dt>
										<dd>{n.toLocaleString("en-IN")}</dd>
										<svg width="100%" height="8" aria-hidden="true">
											<rect width={`${(n / max) * 100}%`} height="8" rx="2" />
										</svg>
									</div>
								))}
							</dl>
						</div>
					);
				})}
			</div>
			<p className="note">Waitlist totals as of {DEMAND.asOf}. Answers given by fewer than five people are not shown.</p>
		</Section>
	);
}

/** The reach figures from For Universities, in short form for the homepage. */
export function Audience() {
	return (
		<Section id="audience" title="The audience behind CareerJump" tint>
			<div className="audience">
				<div className="audience__photo" data-reveal>
					<Photo name="leader-briefing-team" alt="" sizes="(min-width: 900px) 520px, 100vw" />
				</div>
				<div>
					<dl className="audience__figures">
						{REACH.items.map((r) => (
							<div key={r.label} data-reveal>
								<dt>{r.label}</dt>
								<dd>{r.value}</dd>
							</div>
						))}
					</dl>
					<p className="note">CareerJump figures, {REACH.asOf}.</p>
					<LinkButton variant="outline" href={asset("for-universities/#audience")}>
						What this means for universities
					</LinkButton>
				</div>
			</div>
		</Section>
	);
}

export function WhoWeAre() {
	return (
		<Section id="who-we-are" title="Who we are">
			<Feature photo="team-new-office" caption="The team and learners in the new Belagavi office">
				<p className="feature__lead">
					CareerJump is run by Cubiccode Digital Media LLP, a technology company founded in 2016 in Belagavi,
					India.
				</p>
				<p>
					The group also trains people in data, development and digital skills. CareerJump is our work with
					international universities.
				</p>
				<LinkButton variant="outline" href={asset("about/")}>
					Meet the team
				</LinkButton>
			</Feature>
			<GroupLogos />
		</Section>
	);
}
