import { CONTACT_EMAIL, CUBICCODE_URL, asset } from "../config";
import { COMPANY, GROUP, REGISTERED_ADDRESS } from "../data/company";
import { LinkedinLogo, Mail, MailLogo, Phone, Pin, WhatsappLogo } from "./Icon";
import { LinkButton } from "./LinkButton";
import { Logo } from "./Logo";
import { Photo } from "./Photo";
import { waitlistUrl } from "./waitlist/WaitlistContext";
import "./Footer.css";

const EXPLORE = [
	["for-universities/", "For Universities"],
	["programme-areas/", "Programme Areas"],
	["how-it-works/", "How It Works"],
	["insights/", "Insights"],
	["join-the-waitlist/", "Join the Waitlist"],
];
const COMPANY_LINKS = [
	["about/", "About"],
	["contact/", "Contact"],
	["quality-and-compliance/", "Quality and Compliance"],
	["privacy-policy/", "Privacy Policy"],
	["terms/", "Terms of Use"],
	["cookie-policy/", "Cookie Policy"],
];

const LinkList = ({ title, links }: { title: string; links: string[][] }) => (
	<nav aria-label={title}>
		<h2 className="footer__heading">{title}</h2>
		<ul>
			{links.map(([href, label]) => (
				<li key={href}>
					<a href={asset(href)}>{label}</a>
				</li>
			))}
		</ul>
	</nav>
);

/** `cta` adds the photo invitation above the links; the homepage has its own. */
export function Footer({ cta }: { cta?: boolean }) {
	return (
		<footer className="footer">
			{cta && (
				<section className="footer-cta" aria-labelledby="footer-cta-title">
					<Photo name="paris-panorama" alt="" sizes="100vw" />
					<div className="container footer-cta__content">
						<h2 id="footer-cta-title">Study with the world without leaving your job</h2>
						<div className="footer-cta__actions">
							<LinkButton variant="light" href={waitlistUrl()}>
								Join the waitlist
							</LinkButton>
							<a href={asset("for-universities/")}>I represent a university</a>
						</div>
					</div>
				</section>
			)}
			<div className="container">
				<div className="footer__grid">
					<div className="footer__brand">
						<Logo tone="light" loading="lazy" />
						<p className="footer__tagline">International executive education for working professionals.</p>
						<ul className="footer__social">
							<li>
								<a href={COMPANY.linkedin} rel="noopener" aria-label="CareerJump on LinkedIn">
									<LinkedinLogo />
								</a>
							</li>
							<li>
								<a href={COMPANY.whatsappHref} rel="noopener" aria-label="WhatsApp">
									<WhatsappLogo />
								</a>
							</li>
							<li>
								<a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email">
									<MailLogo />
								</a>
							</li>
						</ul>
					</div>
					<LinkList title="Explore" links={EXPLORE} />
					<LinkList title="Company" links={COMPANY_LINKS} />
					<div>
						<h2 className="footer__heading">Contact</h2>
						<ul className="footer__contact">
							<li>
								<Mail size={18} />
								<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
							</li>
							<li>
								<Phone size={18} />
								<a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
							</li>
							<li>
								<Pin size={18} />
								<address>{REGISTERED_ADDRESS}</address>
							</li>
						</ul>
					</div>
				</div>

				<div className="footer__group">
					<h2 className="footer__heading">Part of the Cubiccode group</h2>
					<ul>
						{GROUP.filter((g) => g.href).map((g) => (
							<li key={g.name}>
								<a href={g.href} rel="noopener">
									<span>
										<img src={asset(`brand/${g.logo.file}`)} alt="" width={g.logo.w} height={g.logo.h} loading="lazy" decoding="async" />
									</span>
									{g.short}
								</a>
							</li>
						))}
					</ul>
				</div>

				<section className="footer__disclosure" aria-labelledby="footer-partnership">
					<h2 id="footer-partnership" className="footer__heading">
						University Partnership Disclosure
					</h2>
					<p>
						CareerJump is currently establishing university partnerships. Programme details, entry
						requirements, credentials and alumni benefits are set by each partner university and will
						be announced once agreements are signed. Joining the waitlist does not guarantee admission
						or reserve a seat.
					</p>
				</section>

				<div className="footer__bottom">
					<p>© 2026 CareerJump. All rights reserved.</p>
					<p>
						A product of{" "}
						<a href={CUBICCODE_URL} rel="noopener">
							{COMPANY.legalName}
						</a>
						, an ISO 9001:2015 certified company
					</p>
				</div>
			</div>
		</footer>
	);
}
