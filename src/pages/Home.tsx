import { Benefits } from "../components/Benefits";
import { Destinations } from "../components/Destinations";
import { FinalCta } from "../components/FinalCta";
import { Hero } from "../components/Hero";
import { TwoPaths, WhoWeAre } from "../components/HomeSections";
import { Programmes } from "../components/Programmes";
import { WaitlistSection } from "../components/waitlist/WaitlistSection";

export default function Home() {
	return (
		<>
			<Hero />
			<TwoPaths />
			<Benefits />
			<Programmes />
			<Destinations />
			<WaitlistSection />
			<WhoWeAre />
			<FinalCta />
		</>
	);
}
