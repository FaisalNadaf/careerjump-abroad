import { useEffect } from "react";
import type { PageProps } from "../App";
import { PageHero } from "../components/Page";
import { useWaitlist } from "../components/waitlist/WaitlistContext";
import { WaitlistSection } from "../components/waitlist/WaitlistSection";
import { PROGRAMME_OPTIONS, REGIONS } from "../data/waitlistOptions";

export default function JoinWaitlist({ route }: PageProps) {
	const { open } = useWaitlist();

	// Links from other pages can preselect an answer; only known options are accepted.
	useEffect(() => {
		const query = new URLSearchParams(window.location.search);
		const programme = PROGRAMME_OPTIONS.find((o) => o === query.get("programme"));
		const region = REGIONS.find((o) => o === query.get("region"));
		if (programme || region) open({ programme, region });
	}, [open]);

	return (
		<>
			<PageHero
				route={route}
				photo="taking-notes-video-class"
				title="Join the founding waitlist"
				lead="Three short steps. Your answers tell us which subjects and destinations to prioritise with universities."
			/>
			<WaitlistSection title="Your goals, subject and destination" />
		</>
	);
}
