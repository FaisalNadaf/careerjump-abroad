import { asset } from "../config";
import { FOCUS_AREAS, MARKET_STEPS, MISSION, OBJECTIVES, VISION } from "../data/profile";
import { Pin } from "./Icon";
import { Photo } from "./Photo";
import { Slider } from "./Slider";

/** Vision and mission: large offset photos, each with a card laid over its edge. */
export const Statements = () => (
	<div className="duo">
		<article className="duo__row">
			<div className="duo__photo">
				<Photo name="commuter-with-laptop" alt="" sizes="(min-width: 900px) 760px, 100vw" />
			</div>
			<div className="duo__card duo__card--dark">
				<h3>Our vision</h3>
				<p>{VISION}</p>
			</div>
		</article>
		<article className="duo__row">
			<div className="duo__photo">
				<Photo name="evening-video-class" alt="" sizes="(min-width: 900px) 760px, 100vw" />
			</div>
			<div className="duo__card">
				<h3>Our mission</h3>
				<p>{MISSION}</p>
			</div>
		</article>
	</div>
);

/** Objectives: the centred card faces forward and its neighbours turn away. */
export const Objectives = () => (
	<Slider
		label="Our objectives"
		variant="focus"
		start={1}
		items={OBJECTIVES.map((o) => ({
			key: o.text,
			content: (
				<article className="objective">
					<Photo name={o.photo} alt="" sizes="(min-width: 700px) 560px, 80vw" />
					<p>{o.text}</p>
				</article>
			),
		}))}
	/>
);

/** Focus areas as one large centred line of type, with small photos set between the words. */
export const FocusAreas = () => (
	<div className="focus">
		<h3>Our focus areas</h3>
		<ul>
			{FOCUS_AREAS.map((f) => (
				<li key={f.text}>
					{f.photo && <Photo name={f.photo} alt="" sizes="160px" />}
					<span>{f.text}</span>
				</li>
			))}
		</ul>
	</div>
);

/** Positions on public/images/world-dots.svg (viewBox 1000 × 393), from each city's latitude and longitude. */
const HOME = [696.8, 187.1] as const;
const PINS: Array<{ name: string; x: number; y: number; dx: number; dy: number; end?: boolean }> = [
	{ name: "Canada", x: 254.6, y: 97.7, dx: -12, dy: -6, end: true },
	{ name: "United States", x: 270.1, y: 107.2, dx: -12, dy: 18, end: true },
	{ name: "Ireland", x: 464.8, y: 66.5, dx: -11, dy: 4, end: true },
	{ name: "United Kingdom", x: 482.4, y: 72.4, dx: -8, dy: -22, end: true },
	{ name: "France", x: 489.5, y: 80.9, dx: -10, dy: 20, end: true },
	{ name: "Germany", x: 521.3, y: 69.2, dx: 11, dy: -4 },
	{ name: "Singapore", x: 781, y: 233.8, dx: 12, dy: 5 },
	{ name: "Australia", x: 917.2, y: 347.2, dx: -13, dy: 5, end: true },
];

const arc = (x: number, y: number) => {
	const [hx, hy] = HOME;
	const lift = Math.abs(hx - x) * 0.24 + 14;
	return `M${hx} ${hy}Q${((hx + x) / 2).toFixed(1)} ${(Math.min(hy, y) - lift).toFixed(1)} ${x} ${y}`;
};

/** Countries we aim to work in, drawn as routes from Belagavi. The list below the map carries the same names. */
export const ReachMap = ({ countries }: { countries: string[] }) => (
	<div className="reachmap">
		<div className="reachmap__map" aria-hidden="true">
			<img src={asset("images/world-dots.svg")} alt="" width={1000} height={393} loading="lazy" decoding="async" />
			<svg viewBox="0 0 1000 393" focusable="false">
				{PINS.map((p) => (
					<path key={p.name} className="reachmap__route" d={arc(p.x, p.y)} pathLength={1} />
				))}
				{PINS.map((p) => (
					<g key={p.name} className="reachmap__pin">
						<circle cx={p.x} cy={p.y} r={4.5} />
						<text x={p.x + p.dx} y={p.y + p.dy} textAnchor={p.end ? "end" : "start"}>
							{p.name}
						</text>
					</g>
				))}
				<g className="reachmap__home">
					<circle className="reachmap__halo" cx={HOME[0]} cy={HOME[1]} r={13} />
					<circle cx={HOME[0]} cy={HOME[1]} r={6} />
					<text x={HOME[0] - 14} y={HOME[1] + 22} textAnchor="end">
						Belagavi
					</text>
				</g>
			</svg>
		</div>
		<ul className="reachmap__list">
			{countries.map((c) => (
				<li key={c}>
					<Pin size={16} /> {c}
				</li>
			))}
		</ul>
	</div>
);

/** Market development in order, as rising steps. */
export const MarketSteps = () => (
	<ol className="stairs">
		{MARKET_STEPS.map((text, i) => (
			<li key={text}>
				<span aria-hidden="true">{i + 1}</span>
				<p>{text}</p>
			</li>
		))}
	</ol>
);
