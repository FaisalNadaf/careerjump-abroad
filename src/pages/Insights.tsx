import type { PageProps } from "../App";
import { MediaCards, PageHero, Section } from "../components/Page";
import { asset } from "../config";
import { ARTICLES } from "../data/articles";

export default function Insights({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="aeroplane-wing-dusk"
				title="Insights for working professionals"
				lead="Plain guides to studying abroad, learning online and choosing the right kind of qualification."
			/>
			<Section id="articles" title="Latest guides">
				<MediaCards
					items={ARTICLES.map((a) => ({
						photo: a.photo,
						title: a.title,
						text: a.summary,
						href: asset(`insights/${a.id}/`),
					}))}
				/>
			</Section>
		</>
	);
}
