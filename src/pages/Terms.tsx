import type { PageProps } from "../App";
import { PageHero, Prose } from "../components/Page";
import { CONTACT_EMAIL, asset } from "../config";
import { COMPANY, REGISTERED_ADDRESS } from "../data/company";

export default function Terms({ route }: PageProps) {
	return (
		<>
			<PageHero photo="signing-folder" route={route} title="Terms of Use" lead="The terms that apply when you use this website or join the waitlist." />
			<Prose>
				<p className="prose__meta">Last updated 23 December 2026</p>
				<h2>About us</h2>
				<p>
					This website is operated by {COMPANY.legalName}, {REGISTERED_ADDRESS}. By using it, you agree to these
					terms.
				</p>
				<h2>What this website offers</h2>
				<p>
					CareerJump provides information about international executive education and a waitlist for people who
					are interested. CareerJump is not a university and does not award degrees, diplomas or certificates.
				</p>
				<h2>The waitlist</h2>
				<ul>
					<li>Joining is free and does not commit you to anything.</li>
					<li>It does not guarantee admission, a seat, a price, a credential or alumni status.</li>
					<li>Please give accurate details, and register another person only with their permission.</li>
					<li>You can leave at any time by emailing us.</li>
				</ul>
				<h2>Universities and programmes</h2>
				<p>
					Programme areas on this site describe subjects of interest, not programmes on sale. Each partner
					university sets its own programmes, entry requirements, fees, certificates and alumni benefits. Any
					enrolment will have its own terms.
				</p>
				<h2>Information on this site</h2>
				<p>
					Our guides are general information, not legal, immigration, financial or academic advice. We try to keep
					them correct, but rules change. Please check important facts with the official source.
				</p>
				<h2>Using the site fairly</h2>
				<p>
					Do not misuse the site, send false or automated entries, or try to disrupt it. The CareerJump name, logo
					and original content belong to us or our licensors and may not be reused without permission.
				</p>
				<h2>Other websites</h2>
				<p>We link to other websites for convenience and are not responsible for their content.</p>
				<h2>Our responsibility</h2>
				<p>
					To the extent the law allows, we are not liable for losses that come from relying on general
					information on this site. Nothing here limits rights that cannot be limited by law.
				</p>
				<h2>Law</h2>
				<p>
					These terms are governed by the laws of India. Consumer rights in your own country still apply where the
					law gives them to you.
				</p>
				<h2>Contact</h2>
				<p>
					Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our{" "}
					<a href={asset("privacy-policy/")}>Privacy Policy</a>.
				</p>
			</Prose>
		</>
	);
}
