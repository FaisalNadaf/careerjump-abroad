import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { PageHero } from "../components/Page";
import { asset } from "../config";

export default function NotFound({ route }: PageProps) {
	return (
		<PageHero
			route={route}
			photo="paris-panorama"
			title="We can’t find that page"
			lead="It may have moved, or the address may be mistyped. CareerJump no longer lists job openings; we now focus on international executive education.">
			<LinkButton variant="light" href={asset("")}>
				Go to the homepage
			</LinkButton>
		</PageHero>
	);
}
