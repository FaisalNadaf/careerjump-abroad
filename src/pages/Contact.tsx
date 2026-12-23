import type { PageProps } from "../App";
import { EnquiryForm } from "../components/EnquiryForm";
import { ArrowUpRight, Building, Chat, Clock, Linkedin, Mail, Phone, Pin } from "../components/Icon";
import { LinkButton } from "../components/LinkButton";
import { PageHero, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { waitlistUrl } from "../components/waitlist/WaitlistContext";
import { CONTACT_EMAIL } from "../config";
import { COMPANY, OPENING_HOURS, REGISTERED_ADDRESS } from "../data/company";

const mapUrl = (address: string) =>
	`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

/** Finds the "Cubiccode" business pin rather than only the street. */
const WORK_OFFICE_QUERY = "Cubiccode Office Ashoka Heights Deshmukh Road Tilakwadi Belagavi 590006";

const CHANNELS = [
	{ icon: Mail, title: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
	{ icon: Phone, title: "Phone", value: COMPANY.phone, href: COMPANY.phoneHref },
	{ icon: Chat, title: "WhatsApp", value: "Send a message", href: COMPANY.whatsappHref },
	{ icon: Linkedin, title: "LinkedIn", value: "CareerJump", href: COMPANY.linkedin },
];

export default function Contact({ route }: PageProps) {
	return (
		<>
			<PageHero
				route={route}
				photo="support-team-headsets"
				title="Contact us"
				lead="Whether you want to learn or you represent a university, you can reach us directly."
			/>
			<section className="channels" aria-label="Contact details">
				<ul className="container">
					{CHANNELS.map(({ icon: Icon, title, value, href }) => (
						<li key={title}>
							<a href={href} rel="noopener">
								<span className="channels__icon">
									<Icon size={22} />
								</span>
								<span>
									<strong>{title}</strong>
									{value}
								</span>
							</a>
						</li>
					))}
				</ul>
			</section>
			<Section id="people" title="Choose the best route">
				<div className="routes">
					<div className="route" data-reveal>
						<Photo name="learner-headphones-laptop" alt="" sizes="(min-width: 900px) 600px, 100vw" />
						<div>
							<h3>I want to learn</h3>
							<p>Tell us your subject, country and budget. We will contact you when programmes are announced.</p>
							<LinkButton href={waitlistUrl()}>Join the waitlist</LinkButton>
						</div>
					</div>
					<div className="route" data-reveal>
						<Photo name="senior-team-meeting" alt="" sizes="(min-width: 900px) 600px, 100vw" />
						<div>
							<h3>I represent a university</h3>
							<p>Ask about a pilot, a co-branded programme or a wider partnership.</p>
							<LinkButton href="#enquiry">Send an enquiry</LinkButton>
						</div>
					</div>
				</div>
			</Section>
			<Section id="enquiry" title="University enquiry" intro="Tell us about your institution and what you would like to discuss." tint>
				<EnquiryForm />
			</Section>
			<Section id="offices" title="Visit us">
				<div className="visit">
					<article className="visit__main" data-reveal>
						{/* Allowed by frame-src in vite.config.ts; described in the Cookie and Privacy policies. */}
						<iframe
							className="visit__map"
							title="Map showing our work office in Tilakwadi, Belagavi"
							src={`https://www.google.com/maps?q=${encodeURIComponent(WORK_OFFICE_QUERY)}&z=16&output=embed`}
							loading="lazy"
							referrerPolicy="strict-origin-when-cross-origin"
							allowFullScreen
						/>
						<div>
							<h3>
								<Pin size={22} /> Work office
							</h3>
							<p>{COMPANY.workOffice}</p>
							<a href={mapUrl(WORK_OFFICE_QUERY)} rel="noopener">
								Open in Google Maps <ArrowUpRight size={16} />
							</a>
						</div>
					</article>
					<article className="hours" data-reveal>
						<h3>
							<Clock size={22} /> Office hours
						</h3>
						<ul>
							{OPENING_HOURS.map(([day, time]) => (
								<li key={day} className={time ? undefined : "is-closed"}>
									<span>{day}</span>
									<span>{time || "Closed"}</span>
								</li>
							))}
						</ul>
						<p>All times are India time (UTC+5:30).</p>
					</article>
					<article className="visit__reg" data-reveal>
						<h3>
							<Building size={22} /> Registered office
						</h3>
						<p>{REGISTERED_ADDRESS}</p>
					</article>
				</div>
			</Section>
		</>
	);
}
