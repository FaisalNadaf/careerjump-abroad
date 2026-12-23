import type { ComponentType } from "react";
import type { PageProps } from "../App";
import { LinkButton } from "../components/LinkButton";
import { PageHero, Prose } from "../components/Page";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { asset } from "../config";
import { ARTICLES } from "../data/articles";
import DegreeOrCertificate from "./articles/foreign-degree-or-executive-certificate";
import LiveOrSelfPaced from "./articles/live-online-or-self-paced";
import AbroadOrOnline from "./articles/study-abroad-or-learn-online";

const BODIES: Record<string, ComponentType> = {
	"study-abroad-or-learn-online": AbroadOrOnline,
	"foreign-degree-or-executive-certificate": DegreeOrCertificate,
	"live-online-or-self-paced": LiveOrSelfPaced,
};

const formatDate = (iso: string) =>
	new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export default function Article({ route }: PageProps) {
	const article = ARTICLES.find((a) => a.id === route.id)!;
	const Body = BODIES[article.id];
	return (
		<article>
			<PageHero route={route} title={article.title} lead={article.summary} photo={article.photo} />
			<Prose>
				<p className="prose__meta">
					By CareerJump. Updated <time dateTime={article.date}>{formatDate(article.date)}</time>
				</p>
				<Body />
				<aside className="prose__cta" aria-label="Join the waitlist">
					<p>
						CareerJump is building live online executive programmes with international universities. Join
						the waitlist to hear when they are announced.
					</p>
					<LinkButton href={waitlistUrl()}>Join the waitlist</LinkButton>
				</aside>
				<h2>More guides</h2>
				<ul>
					{ARTICLES.filter((a) => a.id !== article.id).map((a) => (
						<li key={a.id}>
							<a href={asset(`insights/${a.id}/`)}>{a.title}</a>
						</li>
					))}
				</ul>
			</Prose>
		</article>
	);
}
