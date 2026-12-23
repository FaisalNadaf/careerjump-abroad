import type { AnchorHTMLAttributes } from "react";
import { cx } from "../lib/cx";
import { ArrowRight } from "./Icon";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
	variant?: "primary" | "light" | "outline" | "ghost";
	size?: "sm" | "md" | "lg";
};

/** A link styled like Button, for navigation between pages. */
export function LinkButton({ variant = "primary", size = "md", className, children, ...rest }: Props) {
	return (
		<a className={cx("btn", `btn--${variant}`, `btn--${size}`, className)} {...rest}>
			<span className="btn__label">{children}</span>
			<span className="btn__icon" aria-hidden="true">
				<ArrowRight size={18} />
			</span>
		</a>
	);
}
