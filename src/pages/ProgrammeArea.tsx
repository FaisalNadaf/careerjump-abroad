import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { Answers, Feature, PageHero, Points, Section } from "../components/Page";
import type { PhotoName } from "../components/Photo";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { PROGRAMME_DETAILS } from "../data/programmeDetails";
import { PROGRAMMES } from "../data/programmes";

/** Photos for "What this area usually covers", "Who it suits" and "What to ask". None is used for two areas. */
const AREA_PHOTOS: Record<string, { topics: PhotoName; suits: PhotoName; questions: PhotoName }> = {
	"ai-business-transformation": { topics: "server-room-engineer", suits: "leaders-reviewing-charts", questions: "one-to-one-conversation" },
	"data-analytics-ai": { topics: "printed-charts", suits: "finance-review-board", questions: "developer-at-desk" },
	"strategic-leadership-general-management": { topics: "seminar-circle", suits: "leader-briefing-team", questions: "senior-team-meeting" },
	"product-management-growth": { topics: "planning-whiteboard", suits: "team-planning-wall", questions: "team-table-discussion" },
	"finance-business-strategy": { topics: "market-lines-screen", suits: "reviewing-documents", questions: "reading-paperwork" },
	"digital-marketing-ai": { topics: "typing-on-laptop", suits: "campaign-wall-team", questions: "laptop-and-coffee" },
	"strategic-hr-people-leadership": { topics: "adviser-listening", suits: "discussing-options", questions: "meeting-handshake" },
};

export default function ProgrammeArea({ route }: PageProps) {
	const area = PROGRAMMES.find((p) => p.id === route.id)!;
	const detail = PROGRAMME_DETAILS[area.id];
	const other = PROGRAMMES.find((p) => p.id === detail.compare.otherId)!;
	const photos = AREA_PHOTOS[area.id];
	const join = waitlistUrl({ programme: area.title });

	return (
		<>
			<PageHero
				route={route}
				title={area.title}
				lead={detail.intro}
				media={
					<ResponsiveImage
						dir="programmes"
						name={area.image.name}
						widths={[640, 960, 1280]}
						sizes="100vw"
						alt=""
						width={1280}
						height={800}
						loading="eager"
						fetchPriority="high"
					/>
				}>
				<LinkButton variant="light" href={join}>
					Register interest
				</LinkButton>
			</PageHero>
			<Section
				id="topics"
				title="What this area usually covers"
				intro="Each university sets its own curriculum, entry requirements, fees and certificate.">
				<Feature photo={photos.topics}>
					<Points items={detail.topics} />
				</Feature>
			</Section>
			<Section id="suits" title="Who it suits">
				<Feature photo={photos.suits} flip>
					<Points items={detail.suits} />
					<h3 className="block__sub">Typical roles</h3>
					<ul className="chips">
						{detail.roles.map((r) => (
							<li key={r}>{r}</li>
						))}
					</ul>
				</Feature>
			</Section>
			<Section id="compare" title={detail.compare.title}>
				<div className="versus">
					<div className="versus__card versus__card--here" data-reveal>
						<h3>Stay with {area.title} if</h3>
						<ul className="ticks">
							{detail.compare.here.map((t) => (
								<li key={t}>{t}</li>
							))}
						</ul>
					</div>
					<div className="versus__card" data-reveal>
						<h3>Look at {other.title} if</h3>
						<ul className="ticks">
							{detail.compare.there.map((t) => (
								<li key={t}>{t}</li>
							))}
						</ul>
						<a href={asset(`programme-areas/${other.id}/`)}>Read about {other.title}</a>
					</div>
				</div>
			</Section>
			<Section id="questions" title="What to ask before you choose a programme">
				<Feature photo={photos.questions}>
					<Points size="lg" items={detail.questions} />
					<LinkButton href={join}>Register interest in this area</LinkButton>
				</Feature>
			</Section>
			<Section id="faq" title="Common questions">
				<Answers
					items={detail.faqs.map(({ q, a, guide }) => ({
						q,
						a: guide ? (
							<>
								{a} <a href={asset(`insights/${guide.id}/`)}>{guide.label}</a>.
							</>
						) : (
							a
						),
					}))}
				/>
			</Section>
			<Section id="related" title="Other programme areas">
				<ul className="chips chips--links">
					{PROGRAMMES.filter((p) => p !== area).map((p) => (
						<li key={p.id}>
							<a href={asset(`programme-areas/${p.id}/`)}>{p.title}</a>
						</li>
					))}
				</ul>
				<p className="note">
					Not sure how a programme would fit your week? See <a href={asset("how-it-works/")}>how it works</a> or{" "}
					<a href={asset("contact/")}>ask us a question</a>.
				</p>
			</Section>
		</>
	);
}
