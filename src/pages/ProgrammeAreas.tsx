import type { PageProps } from "../App";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Calendar, Clock, Globe } from "../components/Icon";
import { LinkButton } from "../components/LinkButton";
import { MediaCards, PageHero, Section } from "../components/Page";
import { SubjectPanels } from "../components/SubjectPanels";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { AUDIENCES } from "../data/profile";
import { PLANNED_PROGRAMMES } from "../data/partnership";
import { PROGRAMMES } from "../data/programmes";

export default function ProgrammeAreas({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="singapore-marina-bay"
				title="Executive education programme areas"
				lead="Seven subject areas we are building with universities for working professionals.">
				<LinkButton variant="light" href={waitlistUrl()}>
					Register your interest
				</LinkButton>
			</PageHero>
			<Section
				id="areas"
				title="Choose an area to explore"
				intro="These are areas of interest, not programmes on sale. We are proposing the eight programmes below to partner universities. Each one opens only when a university has approved the curriculum.">
				<dl className="format">
					<div>
						<dt>
							<Calendar size={20} /> Length
						</dt>
						<dd>24 weeks</dd>
					</div>
					<div>
						<dt>
							<Clock size={20} /> Live classes
						</dt>
						<dd>3 hours a week</dd>
					</div>
					<div>
						<dt>
							<Globe size={20} /> Where
						</dt>
						<dd>Online, while you work</dd>
					</div>
				</dl>
				<ul className="areas">
					{PROGRAMMES.map((p) => {
						const proposed = PLANNED_PROGRAMMES.filter((x) => x.area === p.id);
						return (
							<li key={p.id} className="area">
								<ResponsiveImage
									dir="programmes"
									name={p.image.name}
									widths={[640, 960, 1280]}
									sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
									alt={p.image.alt}
									width={1280}
									height={800}
								/>
								<div className="area__body">
									<h3>
										<a href={asset(`programme-areas/${p.id}/`)}>{p.title}</a>
									</h3>
									<ul className="ticks">
										{p.topics.slice(0, 3).map((t) => (
											<li key={t}>{t}</li>
										))}
									</ul>
									{proposed.length > 0 && (
										<div className="area__proposed">
											<h4>{proposed.length > 1 ? "Programmes we propose" : "Programme we propose"}</h4>
											<ul>
												{proposed.map((x) => (
													<li key={x.title}>{x.title}</li>
												))}
											</ul>
										</div>
									)}
								</div>
							</li>
						);
					})}
				</ul>
				<p className="note">Planned format. The final length and timetable are set by the university.</p>
			</Section>
			<Section
				id="subjects"
				title="Subjects we want to bring you"
				intro="We aim to work with universities that teach career-focused programmes in five disciplines."
				tint>
				<SubjectPanels />
				<p className="note">
					Programmes are chosen according to university approval, academic suitability and demand.
				</p>
			</Section>
			<Section
				id="audience"
				title="Who it is for"
				intro="Professionals who want to upgrade their qualifications, build new capabilities and advance their careers.">
				<MediaCards items={AUDIENCES} />
			</Section>
		</>
	);
}
