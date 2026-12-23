import { asset } from "../config";
import { GROUP } from "../data/company";

/** The three company logos with their names. */
export function GroupLogos() {
	return (
		<ul className="logos">
			{GROUP.map((g) => (
				<li key={g.name}>
					<img src={asset(`brand/${g.logo.file}`)} alt="" width={g.logo.w} height={g.logo.h} loading="lazy" decoding="async" />
					<div>
						<p className="logos__name">{g.short}</p>
						<p className="logos__focus">{g.focus}</p>
					</div>
				</li>
			))}
		</ul>
	);
}
