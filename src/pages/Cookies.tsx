import type { PageProps } from "../App";
import { PageHero, Prose } from "../components/Page";
import { asset } from "../config";

export default function Cookies({ route }: PageProps) {
	return (
		<>
			<PageHero photo="signing-folder"
				route={route}
				title="Cookie Policy"
				lead="We do not set advertising, tracking or analytics cookies. The map on our Contact page comes from Google, which may set its own."
			/>
			<Prose>
				<p className="prose__meta">Last updated 23 December 2026</p>
				<h2>What we store in your browser</h2>
				<p>
					When you open the homepage, we save one small entry called <code>cj-intro</code> in your browser’s
					session storage. It stops the opening animation from playing again on every visit to the homepage. It
					contains no personal data and is removed when you close the tab.
				</p>
				<h2>Other services</h2>
				<p>
					When you submit a form, your entry is sent to Google, which stores it for us. We send it without cookies.
					Our hosting provider may use strictly necessary technology to keep the site secure. Websites we link to
					have their own policies.
				</p>
				<p>
					The Contact page shows a Google map of our office. When the map loads, Google receives your IP address and
					browser details, and may set or read its own cookies. See{" "}
					<a href="https://policies.google.com/privacy" rel="noopener">
						Google’s Privacy Policy
					</a>
					.
				</p>
				<h2>Your control</h2>
				<p>
					You can clear or block browser storage in your browser settings. The site will still work. If we ever add
					analytics or advertising cookies, we will update this page and ask for your consent first where the law
					requires it.
				</p>
				<p>
					Read our <a href={asset("privacy-policy/")}>Privacy Policy</a> for how we use form details.
				</p>
			</Prose>
		</>
	);
}
