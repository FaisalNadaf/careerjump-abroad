import type { PageProps } from "../App";
import { Feature, MediaCards, PageHero, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { CONTACT_EMAIL, asset } from "../config";
import { COMPANY } from "../data/company";

const DATA = [
	{ title: "What we collect", text: "Contact details, work background and study preferences that you choose to give us." },
	{ title: "Where it is stored", text: "In a private Google Sheet with access limited to our team." },
	{ title: "Who it is shared with", text: "A partner university only when you choose to apply and have agreed to sharing." },
];

export default function Quality({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="reviewing-documents"
				title="Quality, compliance and data protection"
				lead="The rules we hold ourselves to when we speak to learners and represent universities."
			/>
			<Section id="conduct" title="Recruitment code of conduct">
				<MediaCards
					columns={2}
					items={[
						{ photo: "honest-conversation", title: "No false promises", text: "We make no promises about admission, visas, jobs, salaries or credentials." },
						{ photo: "adviser-listening", title: "No pressure selling", text: "People get the time and information they need to decide, including reasons not to enrol." },
						{ photo: "printed-charts", title: "Clear fees", text: "Fees, and who collects them, are explained in writing before anyone pays." },
						{ photo: "signing-document", title: "Truthful status", text: "We say clearly whether a university agreement is signed or still under discussion." },
					]}
				/>
			</Section>
			<Section id="integrity" title="Academic integrity" tint>
				<Feature photo="lecturer-recording-lesson" flip>
					<p className="feature__lead">Academic authority remains with the university.</p>
					<p>
						The university keeps curriculum approval, faculty supervision, teaching standards, assessment, examination
						policy, quality assurance and the issue of credentials.
					</p>
					<p>
						CareerJump communicates approved programme information, coordinates applications, shares learner information
						only through authorised systems, collects learner feedback and supports reporting.
					</p>
				</Feature>
			</Section>
			<Section id="brand" title="Use of university names and logos">
				<Feature photo="handshake-over-plans">
					<p className="feature__lead">
						We use a university’s name, logo or programme content only with its written approval, and we change or
						remove it when asked.
					</p>
					<p>Partner universities approve marketing material about their programmes before it is used.</p>
				</Feature>
			</Section>
			<Section
				id="data"
				title="Data protection"
				intro="We collect only what we need to respond to an enquiry and match people with suitable programmes." tint>
				<Feature photo="typing-on-laptop" flip>
					<dl className="qa">
						{DATA.map((d) => (
							<div key={d.title}>
								<dt>{d.title}</dt>
								<dd>{d.text}</dd>
							</div>
						))}
						<div>
							<dt>Your choices</dt>
							<dd>
								You can ask to see, correct or delete your data at any time. See the{" "}
								<a href={asset("privacy-policy/")}>Privacy Policy</a>.
							</dd>
						</div>
					</dl>
				</Feature>
				<p className="note">
					Our approach is guided by the EU and UK General Data Protection Regulation (GDPR) and India’s Digital
					Personal Data Protection Act, 2023.
				</p>
			</Section>
			<Section id="complaints" title="Complaints and refunds">
				<Feature photo="counsellor-headset">
					<p>
						Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with “Complaint” in the subject line and
						tell us what happened.
					</p>
					<p>
						Joining the waitlist is free, so there is nothing to refund today. Refund terms for each programme will be
						published before anyone can enrol.
					</p>
				</Feature>
			</Section>
			<Section id="certification" title="Certification" tint>
				<div className="certificate">
					<Photo name="iso-certificate" sizes="(min-width: 768px) 360px, 100vw" />
					<div>
						<p className="feature__lead">
							CareerJump is operated by {COMPANY.legalName}, an ISO 9001:2015 certified company.
						</p>
						<p>The certificate covers the company’s quality management system and is valid to {COMPANY.isoValidTo}.</p>
						<Photo name="awards-wall" sizes="(min-width: 768px) 560px, 100vw" />
					</div>
				</div>
			</Section>
		</>
	);
}
