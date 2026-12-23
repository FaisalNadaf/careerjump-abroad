import type { PageProps } from "../App";
import { PageHero, Prose } from "../components/Page";
import { CONTACT_EMAIL, asset } from "../config";
import { COMPANY, REGISTERED_ADDRESS } from "../data/company";

export default function Privacy({ route }: PageProps) {
	const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
	return (
		<>
			<PageHero photo="signing-folder"
				route={route}
				title="Privacy Policy"
				lead="We collect what you give us in our forms, use it to contact you about executive education, and do not sell it."
			/>
			<Prose>
				<p className="prose__meta">Last updated 23 December 2026</p>
				<h2>Who we are</h2>
				<p>
					CareerJump is a product of {COMPANY.legalName}, {REGISTERED_ADDRESS}. We decide how and why your
					personal data is used. For any privacy question or complaint, email {mail}.
				</p>
				<h2>What we collect</h2>
				<ul>
					<li>
						<strong>Waitlist form:</strong> name, email, phone or WhatsApp number, location and job title. You may
						also give your employer, industry, experience, career goal, preferred subject, destination, learning
						format, budget, start date and funding preference.
					</li>
					<li>
						<strong>University enquiry form:</strong> institution, name, role, email, country, programme of interest
						and message.
					</li>
					<li>
						<strong>With each form:</strong> your consent choices, the time sent, the page address, a random
						reference number, and signals that help us spot automated spam, such as how long the form took.
					</li>
					<li>
						<strong>Server records:</strong> our hosting provider may record technical details such as your IP address
						and browser to keep the site secure.
					</li>
				</ul>
				<h2>Why we use it</h2>
				<ul>
					<li>To contact you about the waitlist and programmes, with your consent.</li>
					<li>To answer enquiries and discuss partnerships.</li>
					<li>
						To understand demand. We may share totals with universities, such as the number of people
						interested in a subject. These do not identify you.
					</li>
					<li>To protect the site against spam and misuse, and to meet legal duties.</li>
				</ul>
				<h2>Who we share it with</h2>
				<ul>
					<li>
						<strong>Partner universities:</strong> only when you choose to apply and have agreed to sharing.
					</li>
					<li>
						<strong>Service providers:</strong> Google, which stores form entries in Google Sheets and provides the map
						on our Contact page, and our website hosting provider.
					</li>
					<li>
						<strong>Authorities:</strong> where the law requires it.
					</li>
				</ul>
				<p>We do not sell personal data. These providers may process data outside your country.</p>
				<h2>How long we keep it</h2>
				<p>
					We keep your details while the waitlist or your enquiry is active, or until you withdraw consent or ask
					us to delete them. We then delete them unless the law requires us to keep a record.
				</p>
				<h2>Your rights</h2>
				<p>
					You can ask to see, correct or delete your data, or withdraw consent at any time, by emailing {mail}.
					Withdrawing is as simple as sending that email and does not affect what was done before. Depending on
					where you live, you may also have rights to object, restrict use or receive a copy of your data, and to
					complain to your data protection authority. In India, this is the Data Protection Board.
				</p>
				<h2>Security</h2>
				<p>
					The site uses an encrypted connection, and access to form entries is limited to our team. No system is
					completely secure, so please do not send sensitive documents through our forms.
				</p>
				<h2>Age</h2>
				<p>This site is for working professionals aged 18 or over.</p>
				<h2>Changes</h2>
				<p>
					We will post changes here and update the date above. See also our{" "}
					<a href={asset("cookie-policy/")}>Cookie Policy</a>.
				</p>
			</Prose>
		</>
	);
}
