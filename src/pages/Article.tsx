import type { ComponentType } from "react";
import type { PageProps } from "../App";
import { PageHero, Prose } from "../components/Page";
import { asset } from "../config";
import { ARTICLES } from "../data/articles";
import EmployerPays from "./articles/employer-sponsored-executive-education";
import ExecEdOrMba from "./articles/executive-education-or-mba";
import DegreeOrCertificate from "./articles/foreign-degree-or-executive-certificate";
import LiveOrSelfPaced from "./articles/live-online-or-self-paced";
import PayFromIndia from "./articles/pay-foreign-university-from-india";
import AbroadOrOnline from "./articles/study-abroad-or-learn-online";
import StudyWhileWorking from "./articles/study-while-working-full-time";

const BODIES: Record<string, ComponentType> = {
	"study-abroad-or-learn-online": AbroadOrOnline,
	"foreign-degree-or-executive-certificate": DegreeOrCertificate,
	"live-online-or-self-paced": LiveOrSelfPaced,
	"executive-education-or-mba": ExecEdOrMba,
	"pay-foreign-university-from-india": PayFromIndia,
	"employer-sponsored-executive-education": EmployerPays,
	"study-while-working-full-time": StudyWhileWorking,
};

const formatDate = (iso: string) =>
	new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export default function Article({ route }: PageProps) {
	const article = ARTICLES.find((a) => a.id === route.id)!;
	const Body = BODIES[article.id];
	const updated = article.updated ?? article.date;
	return (
		<article>
			<PageHero route={route} title={article.title} lead={article.summary} photo={article.photo} />
			<Prose>
				<p className="prose__meta">
					By CareerJump. Updated <time dateTime={updated}>{formatDate(updated)}</time>
				</p>
				<Body />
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
