import { PHOTOS, type PhotoName } from "../data/photos";
import { ResponsiveImage } from "./ResponsiveImage";

export type { PhotoName };

interface Props {
	name: PhotoName;
	/** Rendered width, as in the HTML `sizes` attribute. */
	sizes?: string;
	/** Overrides the default description; pass "" when nearby text already says it. */
	alt?: string;
	className?: string;
	eager?: boolean;
}

/** A photo from public/images/site, shown at its own proportions unless CSS says otherwise. */
export function Photo({ name, sizes = "(min-width: 1024px) 400px, 100vw", alt, className, eager }: Props) {
	const p = PHOTOS[name];
	return (
		<ResponsiveImage
			dir="site"
			name={name}
			widths={p.widths}
			sizes={sizes}
			alt={alt ?? p.alt}
			width={p.w}
			height={p.h}
			className={className}
			loading={eager ? "eager" : "lazy"}
			fetchPriority={eager ? "high" : undefined}
		/>
	);
}
