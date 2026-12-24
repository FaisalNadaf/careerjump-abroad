import type { ReactNode } from "react";
import { asset } from "../config";
import { useReveal } from "../hooks/useReveal";
import { cx } from "../lib/cx";
import { ROUTES, type Route } from "../routes";
import { Check } from "./Icon";
import { Photo, type PhotoName } from "./Photo";

/** Photo header for every page except Home, with breadcrumbs. Its height is the same everywhere (--hero-h). */
export function PageHero({
	route,
	title,
	lead,
	photo,
	media,
	children,
}: {
	route: Route;
	title: ReactNode;
	lead?: ReactNode;
	photo?: PhotoName;
	/** Used instead of `photo` for images outside the site photo set. */
	media?: ReactNode;
	children?: ReactNode;
}) {
	const parent = ROUTES.find((r) => r.path === route.parent);
	return (
		<section className="page-hero" aria-labelledby="page-title">
			<div className="page-hero__media">
				{media ?? (photo && <Photo name={photo} alt="" sizes="100vw" eager />)}
			</div>
			<div className="container page-hero__content">
				{!route.noindex && (
					<nav className="crumbs" aria-label="Breadcrumb">
						<ol>
							<li>
								<a href={asset("")}>Home</a>
							</li>
							{parent && (
								<li>
									<a href={asset(parent.path)}>{parent.name}</a>
								</li>
							)}
							<li aria-current="page">{route.name}</li>
						</ol>
					</nav>
				)}
				<h1 id="page-title" className="page-hero__title">
					{title}
				</h1>
				{lead && <p className="page-hero__lead">{lead}</p>}
				{children && <div className="page-hero__actions">{children}</div>}
			</div>
		</section>
	);
}

/** A titled page section. The `tone` class gives it the next colour in the white, beige sequence. */
export function Section({
	id,
	title,
	intro,
	children,
}: {
	id: string;
	title: ReactNode;
	intro?: ReactNode;
	children: ReactNode;
}) {
	const ref = useReveal<HTMLElement>();
	return (
		<section
			id={id}
			ref={ref}
			className="section tone block"
			aria-labelledby={`${id}-title`}>
			<div className="container">
				<div className="block__head" data-reveal>
					<h2 id={`${id}-title`} className="block__title">
						{title}
					</h2>
					{intro && <p className="section-lede">{intro}</p>}
				</div>
				{children}
			</div>
		</section>
	);
}

/** Photo above a heading and text. The photo is never cropped below 3:2. */
export function MediaCard({
	photo,
	title,
	text,
	number,
	href,
	children,
}: {
	photo: PhotoName;
	title: ReactNode;
	text?: ReactNode;
	number?: number;
	href?: string;
	children?: ReactNode;
}) {
	return (
		<article className={cx("media-card", href && "media-card--link")}>
			<div className="media-card__img">
				<Photo name={photo} alt="" />
				{number !== undefined && <span className="media-card__num">{number}</span>}
			</div>
			<div className="media-card__body">
				<h3>{href ? <a href={href}>{title}</a> : title}</h3>
				{text && <p>{text}</p>}
				{children}
			</div>
		</article>
	);
}

export const MediaCards = ({
	items,
	columns = 3,
}: {
	items: Array<{ photo: PhotoName; title: string; text: ReactNode; href?: string }>;
	columns?: 2 | 3;
}) => (
	<ul className={cx("media-cards", columns === 2 && "media-cards--two")}>
		{items.map((c) => (
			<li key={c.title} data-reveal>
				<MediaCard {...c} />
			</li>
		))}
	</ul>
);

type Point = string | { title: string; text: string };

/** Ruled list for the text side of a Feature. It stretches to the height of the photo, so use a
    larger size for fewer items: "xl" for two, "lg" for three, "md" for more. */
export const Points = ({ items, size = "md" }: { items: Point[]; size?: "md" | "lg" | "xl" }) => (
	<ul className={cx("points", size !== "md" && `points--${size}`)}>
		{items.map((i) => (
			<li key={typeof i === "string" ? i : i.title}>
				<span className="points__tick" aria-hidden="true">
					<Check />
				</span>
				{typeof i === "string" ? (
					i
				) : (
					<div>
						<h3>{i.title}</h3>
						<p>{i.text}</p>
					</div>
				)}
			</li>
		))}
	</ul>
);

/** Questions with short answers, all visible. */
export const Answers = ({ items }: { items: Array<{ q: string; a: ReactNode }> }) => (
	<dl className="answers">
		{items.map(({ q, a }) => (
			<div key={q} data-reveal>
				<dt>{q}</dt>
				<dd>{a}</dd>
			</div>
		))}
	</dl>
);

/** Text beside a photo. The photo keeps its own proportions, and is cropped only when the text is
    taller. Set `keepRatio` when the text can change height, so the photo does not move with it. */
export const Feature = ({
	photo,
	flip,
	keepRatio,
	caption,
	children,
}: {
	photo: PhotoName;
	flip?: boolean;
	keepRatio?: boolean;
	caption?: string;
	children: ReactNode;
}) => (
	<div className={cx("feature", flip && "feature--flip", keepRatio && "feature--keep")}>
		<figure className="feature__media" data-reveal>
			<Photo name={photo} sizes="(min-width: 1240px) 640px, (min-width: 900px) 52vw, 100vw" />
			{caption && <figcaption>{caption}</figcaption>}
		</figure>
		<div className="feature__text" data-reveal>
			{children}
		</div>
	</div>
);

/** Long-form text (articles and policies). */
export const Prose = ({ children }: { children: ReactNode }) => (
	<div className="section">
		<div className="container">
			<div className="prose">{children}</div>
		</div>
	</div>
);
