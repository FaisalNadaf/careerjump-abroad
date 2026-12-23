import type { ReactNode } from "react";
import { asset } from "../config";
import {
	COMPARE,
	LEAVING,
	MARKET,
	REACH,
	SOURCES,
	STAGES,
	START,
	WORKFORCE,
	type Bar,
} from "../data/partnership";
import { cx } from "../lib/cx";
import { useReveal } from "../hooks/useReveal";
import { Photo, type PhotoName } from "./Photo";

/* Sections for the For Universities page. Scroll motion is CSS only (partnership.css). */

const GainPhoto = ({ name }: { name: PhotoName }) => (
	<div className="gain__photo">
		<Photo name={name} alt="" sizes="(min-width: 1024px) 800px, 100vw" />
	</div>
);

/** Mixed-size tiles: one photo tile, two figures, three short points. */
export const Gains = () => (
	<ul className="gains">
		<li className="gain gain--photo gain--lead">
			<GainPhoto name="parent-working-with-family" />
			<div>
				<h3>Working professionals, aged 21 to 58</h3>
				<p>From early career to senior leadership. They have teams, families and income to protect, so they need to learn without stepping away.</p>
			</div>
		</li>
		<li className="gain gain--navy">
			<h3>
				<span className="gain__figure">3 hours</span> of teaching a week
			</h3>
			<p>Your existing faculty teach live online. No relocation and no new hires.</p>
		</li>
		<li className="gain gain--blue">
			<h3>
				<span className="gain__figure">Nothing</span> to pay upfront
			</h3>
			<p>No set-up fee. CareerJump funds the marketing, counselling, technology and support.</p>
		</li>
		<li className="gain">
			<h3>New income</h3>
			<p>Each cohort brings learners you would not otherwise reach, taught by the same faculty.</p>
		</li>
		<li className="gain">
			<h3>A presence in India without a campus</h3>
			<p>Professionals here meet your university through its teaching, with a local team to answer them.</p>
		</li>
		<li className="gain">
			<h3>A larger alumni community</h3>
			<p>Learners who complete can join your alumni, if your university approves it.</p>
		</li>
	</ul>
);

/** Horizontal bars in a real table, so every value is readable without the chart. */
function BarChart({ title, bars, valueHead, max, children }: { title: string; bars: Bar[]; valueHead: string; max: number; children?: ReactNode }) {
	const forecast = bars.some((b) => b.forecast);
	return (
		<figure className="chart">
			<figcaption>
				<h3>{title}</h3>
				{children}
			</figcaption>
			{forecast && (
				<ul className="chart__key">
					<li>Estimate</li>
					<li className="is-forecast">Forecast</li>
				</ul>
			)}
			<table>
				<caption className="sr-only">{title}</caption>
				<thead className="sr-only">
					<tr>
						<th scope="col">Year</th>
						<th scope="col">{valueHead}</th>
					</tr>
				</thead>
				<tbody>
					{bars.map((b) => (
						<tr key={b.label}>
							<th scope="row">{b.label}</th>
							<td>
								<svg className={cx("chart__bar", b.forecast && "is-forecast")} aria-hidden="true" focusable="false">
									<rect x="-4" y="0" width={`${((b.value / max) * 100).toFixed(1)}%`} height="100%" rx="4" />
								</svg>
								<span>
									{b.display}
									{b.forecast && <span className="sr-only"> (forecast)</span>}
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</figure>
	);
}

const HUNDRED = Array.from({ length: 100 }, (_, i) => i);

/** One hundred dots, with the first `value` filled. */
const Hundred = ({ value, children }: { value: number; children: ReactNode }) => (
	<div className="hundred">
		<svg viewBox="0 0 200 100" aria-hidden="true" focusable="false">
			{HUNDRED.map((i) => (
				<circle key={i} cx={(i % 20) * 10 + 5} cy={Math.floor(i / 20) * 20 + 10} r="3.6" className={i < value ? "is-on" : undefined} />
			))}
		</svg>
		<p>
			<strong>{value} in 100</strong> {children}
		</p>
	</div>
);

export const Market = () => (
	<>
		<div className="workforce">
			<div className="workforce__side">
				<Photo name="typing-on-laptop" alt="" sizes="(min-width: 1024px) 460px, 100vw" />
				<p>
					A first-year intake of 200 learners would be about <strong>1 in every 11,800</strong> people who work in
					global capability centres.
				</p>
			</div>
			<ul className="workforce__list">
				{WORKFORCE.map((w) => (
					<li key={w.value}>
						<strong className="lit">{w.value}</strong>
						<span>{w.label}</span>
					</li>
				))}
			</ul>
		</div>
		<div className="charts">
			<BarChart title="Executive education in India is growing" bars={MARKET} valueHead="Market size in US dollars" max={3.98}>
				<p>One estimate of the market’s value, in US dollars.</p>
			</BarChart>
			<div className="charts__stack">
				<BarChart title="Fewer students are leaving India to study" bars={LEAVING} valueHead="Students leaving India" max={908}>
					<p>Down 31% in two years, so universities need other ways to reach them.</p>
				</BarChart>
				<div className="hundreds">
					<Hundred value={82}>employers in India struggle to find the skilled people they need. The global figure is 72.</Hundred>
					<Hundred value={16}>IT professionals in India have AI skills.</Hundred>
				</div>
			</div>
		</div>
		<details className="sources">
			<summary>Sources and notes</summary>
			<ul>
				{SOURCES.map((s) => (
					<li key={s.href}>
						{s.text}{" "}
						<a href={s.href} rel="noopener">
							View source<span className="sr-only">: {s.text.split(":")[0]}</span>
						</a>
					</li>
				))}
			</ul>
		</details>
	</>
);

/** A photo that opens to the full width of the screen as it is scrolled into view. */
export function ReachBand() {
	const ref = useReveal<HTMLElement>();
	return (
		<section id="audience" ref={ref} className="reach" aria-labelledby="audience-title">
			<div className="reach__frame">
				<Photo name="discussing-options" alt="" sizes="100vw" />
				<div className="container reach__body">
					<h2 id="audience-title">We already have their attention</h2>
					<dl>
						{REACH.items.map((r) => (
							<div key={r.label}>
								<dt>{r.label}</dt>
								<dd>{r.value}</dd>
							</div>
						))}
					</dl>
					<p>
						A 25-seat pilot would need one in every 72 of those qualified enquiries. CareerJump figures, {REACH.asOf}.
					</p>
				</div>
			</div>
		</section>
	);
}

/* Roles are explicit because the phone layout turns the rows into grids. */
export const Compare = () => (
	<table className="faceoff" role="table">
		<caption className="sr-only">Building a campus in India compared with partnering with CareerJump</caption>
		<thead role="rowgroup">
			<tr role="row">
				<th role="columnheader" scope="col">
					<Photo name="building-site-cranes" alt="" sizes="(min-width: 768px) 520px, 50vw" />
					<span>Build a campus</span>
				</th>
				<td role="cell">or</td>
				<th role="columnheader" scope="col">
					<Photo name="online-class-laptop" alt="" sizes="(min-width: 768px) 520px, 50vw" />
					<span>Partner with CareerJump</span>
				</th>
			</tr>
		</thead>
		<tbody role="rowgroup">
			{COMPARE.map(([what, build, partner]) => (
				<tr key={what} role="row">
					<td role="cell">
						<span>{build}</span>
					</td>
					<th role="rowheader" scope="row">
						<span>{what}</span>
					</th>
					<td role="cell">
						<span>{partner}</span>
					</td>
				</tr>
			))}
		</tbody>
	</table>
);

const WEEKS = Array.from({ length: 24 }, (_, i) => i + 1);

/** Full-width cards that stack on top of each other while scrolling. */
export const Stages = () => (
	<ol className="stages">
		{STAGES.map((s) => (
			<li key={s.title} className="stage">
				<div className="stage__photo">
					<Photo name={s.photo} alt="" sizes="(min-width: 900px) 460px, 100vw" />
				</div>
				<div className="stage__body">
					<p className="stage__when">{s.when}</p>
					<h3>{s.title}</h3>
					<svg className="stage__weeks" viewBox="0 0 240 10" aria-hidden="true" focusable="false">
						{WEEKS.map((w) => (
							<rect key={w} x={(w - 1) * 10} y="0" width="8" height="10" rx="2" className={s.weeks && w >= s.weeks[0] && w <= s.weeks[1] ? "is-on" : undefined} />
						))}
					</svg>
					<div className="stage__roles">
						<div>
							<h4>CareerJump</h4>
							<ul>
								{s.careerjump.map((t) => (
									<li key={t}>{t}</li>
								))}
							</ul>
						</div>
						<div>
							<h4>Your university</h4>
							<ul>
								{s.university.map((t) => (
									<li key={t}>{t}</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</li>
		))}
	</ol>
);

/** Steps on alternating sides of a line that fills with scrolling. */
export const Journey = () => (
	<div className="journey">
		<span className="journey__light" aria-hidden="true" />
		<ol>
			{START.map((s, i) => (
				<li key={s.title}>
					<span className="journey__n" aria-hidden="true">
						{i + 1}
					</span>
					<div className="journey__card">
						<div className="journey__photo">
							<Photo name={s.photo} alt="" sizes="(min-width: 900px) 260px, 100vw" />
						</div>
						<div className="journey__text">
							<h3>{s.title}</h3>
							{s.time && <p className="journey__time">{s.time}</p>}
							<p>{s.text}</p>
						</div>
					</div>
				</li>
			))}
		</ol>
	</div>
);

/** Pilot targets, each with its own small figure. Targets only: there are no results yet. */
export const Targets = () => (
	<div className="targets">
		<div className="targets__head">
			<h3>What a successful pilot looks like</h3>
			<p>We agree these targets with you before launch. They are goals, not past results.</p>
			<p>
				<a href={asset("programme-areas/#areas")}>See the programmes we propose</a>
			</p>
		</div>
		<ul>
			<li>
				<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">
					{HUNDRED.slice(0, 25).map((i) => (
						<circle key={i} cx={(i % 5) * 16 + 8} cy={Math.floor(i / 5) * 16 + 8} r="5" />
					))}
				</svg>
				<strong>25</strong> learners enrolled
			</li>
			<li>
				<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">
					<circle cx="40" cy="40" r="34" className="ring" />
					<circle cx="40" cy="40" r="34" className="ring ring--on" pathLength="100" strokeDasharray="75 100" transform="rotate(-90 40 40)" />
				</svg>
				<strong>75%</strong> attendance and completion
			</li>
			<li>
				<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">
					{[0, 1, 2, 3, 4].map((i) => (
						<rect key={i} x={i * 16.5} y={56 - i * 11} width="12" height={24 + i * 11} rx="3" className={i === 4 ? "is-half" : undefined} />
					))}
				</svg>
				<strong>4.5 out of 5</strong> average learner rating
			</li>
			<li>
				<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">
					<circle cx="40" cy="40" r="34" className="ring ring--on" />
					<path d="M25 41l11 11 20-23" className="ring ring--on" />
				</svg>
				<strong>On time</strong> every payment to your university
			</li>
		</ul>
	</div>
);
