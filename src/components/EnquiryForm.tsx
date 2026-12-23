import { useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL, asset } from "../config";
import { LEADERS } from "../data/company";
import { createSubmissionId, submitWaitlist } from "../services/waitlist";
import { Button } from "./Button";
import { AlertCircle, Check } from "./Icon";
import { Photo } from "./Photo";
import "./waitlist/WaitlistSection.css";

const FIELDS = [
	{ name: "institution", label: "Institution name", autoComplete: "organization", required: true },
	{ name: "name", label: "Your name", autoComplete: "name", required: true },
	{ name: "role", label: "Your role", autoComplete: "organization-title", required: true },
	{ name: "email", label: "Work email", autoComplete: "email", required: true, type: "email" },
	{ name: "country", label: "Country", autoComplete: "country-name", required: true },
	{ name: "programme", label: "Programme of interest", autoComplete: "off", required: false },
] as const;

type Status = "idle" | "sending" | "sent" | "failed";
type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

function validate(data: Record<string, string>): Errors {
	const errors: Errors = {};
	for (const f of FIELDS) {
		if (f.required && !data[f.name]) errors[f.name] = `Please enter ${f.label.toLowerCase()}.`;
	}
	if (data.email && !EMAIL_RE.test(data.email)) errors.email = "Enter a valid email address, e.g. name@university.edu.";
	if (!data.message) errors.message = "Please tell us what you would like to discuss.";
	if (!data.consent) errors.consent = "Please tick this box so we can reply.";
	return errors;
}

/** The same details as a ready-to-send email, for when the form cannot be saved. */
const mailto = (d: Record<string, string>) =>
	`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Partnership enquiry: ${d.institution}`)}&body=${encodeURIComponent(
		[...FIELDS.map((f) => `${f.label}: ${d[f.name] || "-"}`), "", d.message].join("\n"),
	)}`;

/** Who answers and what happens next, beside the form. */
function EnquiryAside() {
	const contact = LEADERS[0];
	return (
		<div className="enquiry-panel__aside">
			<Photo name="video-call-laptop" alt="" sizes="(min-width: 900px) 420px, 100vw" />
			<div className="enquiry-panel__person">
				<Photo name={contact.photo} alt="" sizes="64px" />
				<p>
					<strong>{contact.name}</strong>
					Your contact for partnerships
				</p>
			</div>
			<h3>What happens next</h3>
			<ol>
				<li>We read your message and reply by email.</li>
				<li>We agree a time for a short call.</li>
				<li>We send company documents if you want to go further.</li>
			</ol>
		</div>
	);
}

export const EnquiryForm = () => (
	<div className="enquiry-panel">
		<EnquiryAside />
		<EnquiryFields />
	</div>
);

/** University partnership enquiry. Saved by apps-script/Code.gs in its own tab. */
function EnquiryFields() {
	const [status, setStatus] = useState<Status>("idle");
	const [errors, setErrors] = useState<Errors>({});
	const [draft, setDraft] = useState<Record<string, string>>({});
	const submissionId = useRef("");
	const startedAt = useRef(0);

	const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (status === "sending") return;
		const form = e.currentTarget;
		const data: Record<string, string> = {};
		new FormData(form).forEach((v, k) => (data[k] = String(v).trim()));

		const found = validate(data);
		setErrors(found);
		const first = Object.keys(found)[0];
		if (first) {
			(form.elements.namedItem(first) as HTMLElement | null)?.focus();
			return;
		}

		setDraft(data);
		setStatus("sending");
		submissionId.current ||= createSubmissionId();
		try {
			await submitWaitlist({
				form: "partner",
				submission_id: submissionId.current,
				submitted_at: new Date().toISOString(),
				page_url: window.location.href,
				institution: data.institution,
				name: data.name,
				role: data.role,
				email: data.email,
				country: data.country,
				programme: data.programme,
				message: data.message,
				consent: "Yes",
				hp: data.website ?? "",
				elapsed_ms: startedAt.current ? Date.now() - startedAt.current : 0,
			});
			setStatus("sent");
		} catch (err) {
			console.error("[enquiry] Submission failed:", err);
			setStatus("failed");
		}
	};

	if (status === "sent") {
		return (
			<div className="enquiry enquiry--sent" role="status">
				<Check size={24} />
				<p>
					<strong>Thank you. We have received your enquiry.</strong> We will reply to {draft.email} to arrange a
					call.
				</p>
			</div>
		);
	}

	const error = (name: string) =>
		errors[name] && (
			<p id={`eq-${name}-error`} className="field__error">
				<AlertCircle size={16} />
				<span>{errors[name]}</span>
			</p>
		);
	const aria = (name: string) => ({
		"aria-invalid": errors[name] ? true : undefined,
		"aria-describedby": errors[name] ? `eq-${name}-error` : undefined,
	});

	return (
		<form
			className="enquiry"
			noValidate
			onSubmit={onSubmit}
			onInput={() => {
				startedAt.current ||= Date.now();
			}}>
			<div className="enquiry__grid">
				{FIELDS.map((f) => (
					<div key={f.name} className={`field${errors[f.name] ? " field--invalid" : ""}`}>
						<label className="field__label" htmlFor={`eq-${f.name}`}>
							{f.label}
							{!f.required && " (optional)"}
						</label>
						<input
							id={`eq-${f.name}`}
							name={f.name}
							type={"type" in f ? f.type : "text"}
							className="field__control"
							autoComplete={f.autoComplete}
							maxLength={160}
							required={f.required}
							{...aria(f.name)}
						/>
						{error(f.name)}
					</div>
				))}
				<div className={`field field--full${errors.message ? " field--invalid" : ""}`}>
					<label className="field__label" htmlFor="eq-message">
						Message
					</label>
					<textarea
						id="eq-message"
						name="message"
						className="field__control enquiry__message"
						rows={5}
						maxLength={500}
						required
						{...aria("message")}
					/>
					{error("message")}
				</div>
				<div className={`field field--full${errors.consent ? " field--invalid" : ""}`}>
					<div className="enquiry__consent">
						<input id="eq-consent" name="consent" type="checkbox" value="Yes" required {...aria("consent")} />
						<label htmlFor="eq-consent">
							I agree to CareerJump using these details to reply to me, as described in the{" "}
							<a href={asset("privacy-policy/")}>Privacy Policy</a>.
						</label>
					</div>
					{error("consent")}
				</div>
			</div>
			{/* Decoy for bots: hidden from people and assistive tech. */}
			<div className="wl__hp" aria-hidden="true">
				<label htmlFor="eq-website">Leave this field empty</label>
				<input id="eq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
			</div>
			{status === "failed" && (
				<div className="enquiry__alert" role="alert">
					<p>
						We couldn’t save your enquiry. Your answers are still here.{" "}
						<a href={mailto(draft)}>Send them by email instead</a>, or try again.
					</p>
				</div>
			)}
			<Button type="submit" loading={status === "sending"} disabled={status === "sending"}>
				{status === "sending" ? "Sending…" : "Send enquiry"}
			</Button>
		</form>
	);
}
