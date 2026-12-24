import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { Feature, PageHero, Points, Section } from "../components/Page";
import type { PhotoName } from "../components/Photo";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { PROGRAMMES } from "../data/programmes";

/** Photos for "Who it suits", "What this area usually covers" and "What to ask". None is used for two areas. */
const AREA_PHOTOS: Record<string, [PhotoName, PhotoName, PhotoName]> = {
	"ai-business-transformation": ["leaders-reviewing-charts", "server-room-engineer", "one-to-one-conversation"],
	"data-analytics-ai": ["finance-review-board", "printed-charts", "developer-at-desk"],
	"strategic-leadership-general-management": ["leader-briefing-team", "seminar-circle", "senior-team-meeting"],
	"product-management-growth": ["team-planning-wall", "planning-whiteboard", "team-table-discussion"],
	"finance-business-strategy": ["reviewing-documents", "market-lines-screen", "reading-paperwork"],
	"digital-marketing-ai": ["campaign-wall-team", "typing-on-laptop", "laptop-and-coffee"],
	"strategic-hr-people-leadership": ["discussing-options", "adviser-listening", "meeting-handshake"],
};

export default function ProgrammeArea({ route }: PageProps) {
	const area = PROGRAMMES.find((p) => p.id === route.id)!;
	const [suits, topics, questions] = AREA_PHOTOS[area.id];
	const join = waitlistUrl({ programme: area.title });

	return (
		<>
			<PageHero
				route={route}
				title={area.title}
				lead={area.intro}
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
				<Feature photo={topics}>
					<Points items={area.topics} />
				</Feature>
			</Section>
			<Section id="suits" title="Who it suits">
				<Feature photo={suits} flip>
					<Points items={area.suits} />
					<h3 className="block__sub">Typical roles</h3>
					<ul className="chips">
						{area.roles.map((r) => (
							<li key={r}>{r}</li>
						))}
					</ul>
				</Feature>
			</Section>
			<Section id="questions" title="What to ask before you choose a programme">
				<Feature photo={questions}>
					<Points size="lg" items={area.questions} />
					<LinkButton href={join}>Register interest in this area</LinkButton>
				</Feature>
			</Section>
			<Section id="related" title="Other programme areas">
				<ul className="chips chips--links">
					{PROGRAMMES.filter((p) => p !== area).map((p) => (
						<li key={p.id}>
							<a href={asset(`programme-areas/${p.id}/`)}>{p.title}</a>
						</li>
					))}
				</ul>
			</Section>
		</>
	);
}
