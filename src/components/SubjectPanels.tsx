import { useState } from "react";
import { DISCIPLINES } from "../data/profile";
import { cx } from "../lib/cx";
import { Photo } from "./Photo";

/** Photo panels, one open at a time. Pointing at, tabbing to and pressing, or tapping a panel opens it. */
export function SubjectPanels() {
	const [open, setOpen] = useState(0);
	return (
		<ul className="panels">
			{DISCIPLINES.map((d, i) => (
				<li
					key={d.title}
					className={cx("panel", i === open && "is-open")}
					onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}>
					<Photo name={d.photo} alt="" sizes="(min-width: 1024px) 640px, 100vw" />
					<div className="panel__body">
						<h3>
							<button type="button" aria-expanded={i === open} aria-controls={`panel-${i}`} onClick={() => setOpen(i)}>
								{d.title}
							</button>
						</h3>
						<ul id={`panel-${i}`} className="panel__subjects">
							{d.subjects.map((s) => (
								<li key={s}>{s}</li>
							))}
						</ul>
					</div>
				</li>
			))}
		</ul>
	);
}
