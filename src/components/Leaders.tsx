import { LEADERS } from "../data/company";
import { LinkedinMark } from "./Icon";
import { LinkButton } from "./LinkButton";
import { Photo } from "./Photo";

/** Founder portraits with published facts. */
export function Leaders() {
	return (
		<ul className="leaders">
			{LEADERS.map((l) => (
				<li key={l.name} className="leader" data-reveal>
					<Photo name={l.photo} sizes="(min-width: 900px) 300px, 100vw" />
					<div className="leader__body">
						<h3>{l.name}</h3>
						<p className="leader__role">{l.role}</p>
						<ul className="ticks">
							{l.facts.map((f) => (
								<li key={f}>{f}</li>
							))}
						</ul>
						<LinkButton variant="outline" href={l.linkedin} rel="noopener" icon={<LinkedinMark size={24} />}>
							Connect on LinkedIn<span className="sr-only"> with {l.name}</span>
						</LinkButton>
					</div>
				</li>
			))}
		</ul>
	);
}
