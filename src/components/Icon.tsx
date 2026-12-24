import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 20, children, ...rest }: IconProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.75}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			focusable="false"
			{...rest}>
			{children}
		</svg>
	);
}

export const ArrowRight = (p: IconProps) => (
	<Svg {...p}>
		<path d="M5 12h14M13 6l6 6-6 6" />
	</Svg>
);
export const ArrowUpRight = (p: IconProps) => (
	<Svg {...p}>
		<path d="M7 17 17 7M9 7h8v8" />
	</Svg>
);
export const Mail = (p: IconProps) => (
	<Svg {...p}>
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="m3 7 9 6 9-6" />
	</Svg>
);
export const ArrowDown = (p: IconProps) => (
	<Svg {...p}>
		<path d="M12 5v14M6 13l6 6 6-6" />
	</Svg>
);
export const ArrowUp = (p: IconProps) => (
	<Svg {...p}>
		<path d="M12 19V5M6 11l6-6 6 6" />
	</Svg>
);
export const ChevronLeft = (p: IconProps) => (
	<Svg {...p}>
		<path d="m15 18-6-6 6-6" />
	</Svg>
);
export const ChevronRight = (p: IconProps) => (
	<Svg {...p}>
		<path d="m9 18 6-6-6-6" />
	</Svg>
);
export const ChevronDown = (p: IconProps) => (
	<Svg {...p}>
		<path d="m6 9 6 6 6-6" />
	</Svg>
);
export const Menu = (p: IconProps) => (
	<Svg {...p}>
		<path d="M4 7h16M4 12h16M4 17h16" />
	</Svg>
);
export const Close = (p: IconProps) => (
	<Svg {...p}>
		<path d="M18 6 6 18M6 6l12 12" />
	</Svg>
);
export const Check = (p: IconProps) => (
	<Svg {...p}>
		<path d="M20 6 9 17l-5-5" />
	</Svg>
);
export const Pin = (p: IconProps) => (
	<Svg {...p}>
		<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
		<circle cx="12" cy="9.5" r="2.5" />
	</Svg>
);
export const Plane = (p: IconProps) => (
	<Svg {...p}>
		<path
			d="M21 15.5v-1.8l-8-5V3.6a1.6 1.6 0 0 0-3.2 0v5.1l-8 5v1.8l8-2.5v5l-2.4 1.8V21L12 20l4.6 1v-1.2L14.2 18v-5l6.8 2.5Z"
			fill="currentColor"
			stroke="none"
		/>
	</Svg>
);
export const TrendingUp = (p: IconProps) => (
	<Svg {...p}>
		<path d="m3 17 6-6 4 4 8-8" />
		<path d="M15 7h6v6" />
	</Svg>
);
export const Users = (p: IconProps) => (
	<Svg {...p}>
		<circle cx="9" cy="8" r="3.2" />
		<path d="M3 19.5c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5" />
		<path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.3c1.8.7 3 2.5 3 5.2" />
	</Svg>
);
export const Globe = (p: IconProps) => (
	<Svg {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
	</Svg>
);
export const Sparkles = (p: IconProps) => (
	<Svg {...p}>
		<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.2l-1.8-5.6-5.7-1.8L10.2 9 12 3.5Z" />
		<path d="M19 3v3.5M17.2 4.8h3.6" />
	</Svg>
);
export const Plus = (p: IconProps) => (
	<Svg {...p}>
		<path d="M12 5v14M5 12h14" />
	</Svg>
);
export const GraduationCap = (p: IconProps) => (
	<Svg {...p}>
		<path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" />
		<path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
		<path d="M22 9.5V15" />
	</Svg>
);
export const ShieldCheck = (p: IconProps) => (
	<Svg {...p}>
		<path d="M12 3 5 6v5.5c0 4.3 3 8.1 7 9.5 4-1.4 7-5.2 7-9.5V6l-7-3Z" />
		<path d="m9 12 2 2 4-4" />
	</Svg>
);
export const Info = (p: IconProps) => (
	<Svg {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 11v5M12 8h.01" />
	</Svg>
);
export const AlertCircle = (p: IconProps) => (
	<Svg {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7.5v5.5M12 16.5h.01" />
	</Svg>
);
export const Spinner = (p: IconProps) => (
	<Svg {...p} className="spinner">
		<path d="M12 3a9 9 0 1 0 9 9" />
	</Svg>
);
export const Building = (p: IconProps) => (
	<Svg {...p}>
		<path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18M9 7h3M9 11h3M9 15h3" />
	</Svg>
);
export const Calendar = (p: IconProps) => (
	<Svg {...p}>
		<rect x="3.5" y="5" width="17" height="16" rx="2" />
		<path d="M3.5 10h17M8 3v4M16 3v4" />
	</Svg>
);
export const Clock = (p: IconProps) => (
	<Svg {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3.2 2" />
	</Svg>
);
export const Phone = (p: IconProps) => (
	<Svg {...p}>
		<path d="M6.5 3.5h3l1.5 4-2 1.6a11.5 11.5 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
	</Svg>
);
export const Chat = (p: IconProps) => (
	<Svg {...p}>
		<path d="M4 20.5 5.4 16A8.5 8.5 0 1 1 8.6 19L4 20.5Z" />
		<path d="M8.5 10.5h7M8.5 13.5h4.5" />
	</Svg>
);
export const Linkedin = (p: IconProps) => (
	<Svg {...p}>
		<rect x="3.5" y="3.5" width="17" height="17" rx="3" />
		<path d="M8 10.5V16M8 7.8v.01M12 16v-5.5M12 13.2c0-1.6 1-2.7 2.2-2.7S16 11.4 16 13v3" />
	</Svg>
);

/** Full-colour logo tiles. The LinkedIn and WhatsApp shapes are the companies' own logos. */
function Tile({ size = 40, children }: { size?: number; children: ReactNode }) {
	return (
		<svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
			{children}
		</svg>
	);
}
const LINKEDIN_IN =
	"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z";
export const LinkedinLogo = ({ size }: { size?: number }) => (
	<Tile size={size}>
		<rect width="40" height="40" rx="9" fill="#0a66c2" />
		<path fill="#fff" transform="translate(4 4) scale(1.3333)" d={LINKEDIN_IN} />
	</Tile>
);
/** The LinkedIn logo in its own proportions, for use beside text. */
export const LinkedinMark = ({ size = 24 }: { size?: number }) => (
	<svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		<rect width="24" height="24" rx="1.75" fill="#0a66c2" />
		<path fill="#fff" d={LINKEDIN_IN} />
	</svg>
);
export const WhatsappLogo = ({ size }: { size?: number }) => (
	<Tile size={size}>
		<rect width="40" height="40" rx="9" fill="#25d366" />
		<path
			fill="#fff"
			transform="translate(7 7) scale(1.0833)"
			d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
		/>
	</Tile>
);
export const MailLogo = ({ size }: { size?: number }) => (
	<Tile size={size}>
		<rect width="40" height="40" rx="9" fill="#ea4335" />
		<rect x="7.5" y="11" width="25" height="18.5" rx="2.5" fill="#fff" />
		<path d="m8.5 13 11.5 9 11.5-9" fill="none" stroke="#ea4335" strokeWidth="2.4" strokeLinejoin="round" />
	</Tile>
);
