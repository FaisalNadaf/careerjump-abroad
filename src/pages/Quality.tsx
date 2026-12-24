import type { PageProps } from "../App";
import { Feature, MediaCards, PageHero, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { CONTACT_EMAIL, asset } from "../config";
import { COMPANY } from "../data/company";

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
			<Section id="integrity" title="Academic integrity">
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
				</Feature>
			</Section>
			<Section id="data" title="Data protection">
				<Feature photo="typing-on-laptop" flip>
					<p className="feature__lead">
						We collect only what we need to respond to an enquiry and match people with suitable programmes.
					</p>
					<p>
						Our approach is guided by the EU and UK General Data Protection Regulation (GDPR) and India’s Digital
						Personal Data Protection Act, 2023.
					</p>
					<p>
						What we collect, where it is stored, who sees it and how to have it deleted are in the{" "}
						<a href={asset("privacy-policy/")}>Privacy Policy</a>.
					</p>
				</Feature>
			</Section>
			<Section id="certification" title="Certification">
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
			<Section id="complaints" title="Complaints and refunds">
				<Feature photo="counsellor-headset" flip>
					<p className="feature__lead">
						Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with “Complaint” in the subject line and
						tell us what happened.
					</p>
					<p>
						Joining the waitlist is free, so there is nothing to refund today. Refund terms for each programme will be
						published before anyone can enrol.
					</p>
				</Feature>
			</Section>
		</>
	);
}
