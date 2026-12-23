import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { Feature, PageHero, Section } from "../components/Page";
import type { PhotoName } from "../components/Photo";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Slider } from "../components/Slider";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { PROGRAMMES } from "../data/programmes";

/** A second photo for each area, in the order of PROGRAMMES. */
const SECOND: PhotoName[] = [
	"leaders-reviewing-charts",
	"finance-review-board",
	"printed-charts",
	"team-planning-wall",
	"adviser-listening",
	"planning-whiteboard",
	"discussing-options",
];

/** Photos for "What this area usually covers", in the same order. */
const TOPICS: PhotoName[] = [
	"typing-on-laptop",
	"printed-charts",
	"seminar-circle",
	"planning-whiteboard",
	"reviewing-documents",
	"team-planning-wall",
	"adviser-listening",
];

const List = ({ items }: { items: string[] }) => (
	<ul className="ticks">
		{items.map((i) => (
			<li key={i}>{i}</li>
		))}
	</ul>
);

export default function ProgrammeArea({ route }: PageProps) {
	const index = PROGRAMMES.findIndex((p) => p.id === route.id);
	const area = PROGRAMMES[index];
	const others = [1, 2, 3, 4].map((n) => PROGRAMMES[(index + n) % PROGRAMMES.length]);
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
			<Section id="suits" title="Who it suits">
				<Feature photo={SECOND[index % SECOND.length]}>
					<List items={area.suits} />
					<h3 className="block__sub">Typical roles</h3>
					<ul className="chips">
						{area.roles.map((r) => (
							<li key={r}>{r}</li>
						))}
					</ul>
				</Feature>
			</Section>
			<Section
				id="topics"
				title="What this area usually covers"
				intro="Each university decides its own curriculum. These are the themes professionals can expect in this subject."
				tint>
				<Feature photo={TOPICS[index % TOPICS.length]} flip>
					<List items={area.topics} />
				</Feature>
			</Section>
			<Section
				id="questions"
				title="What to ask before you choose a programme"
				intro="Useful questions for any provider, including us.">
				<Feature photo="honest-conversation">
					<List items={area.questions} />
					<p className="note">
						Partner universities and programme details for this area will be announced here. Entry
						requirements, fees and certificates are set by each university.
					</p>
					<LinkButton href={join}>Register interest in this area</LinkButton>
				</Feature>
			</Section>
			<Section id="related" title="Related areas" tint>
				<Slider
					label="Related programme areas"
					items={others.map((o) => ({
						key: o.id,
						content: (
							<article className="media-card media-card--link">
								<div className="media-card__img">
									<ResponsiveImage
										dir="programmes"
										name={o.image.name}
										widths={[640, 960, 1280]}
										sizes="(min-width: 1024px) 400px, 84vw"
										alt=""
										width={1280}
										height={800}
									/>
								</div>
								<div className="media-card__body">
									<h3>
										<a href={asset(`programme-areas/${o.id}/`)}>{o.title}</a>
									</h3>
								</div>
							</article>
						),
					}))}
				/>
				<p className="note">
					<a href={asset("insights/live-online-or-self-paced/")}>Guide: live online or self-paced programmes</a>
				</p>
			</Section>
		</>
	);
}
