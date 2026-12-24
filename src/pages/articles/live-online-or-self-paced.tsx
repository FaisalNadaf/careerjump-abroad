import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				Choose live online if you learn through discussion and need fixed dates to stay on track. Choose
				self-paced if your schedule is unpredictable and you mainly want knowledge. The best programme is the
				one you will still be attending in week six.
			</p>
			<h2>How the two compare</h2>
			<div className="table-wrap" tabIndex={0} role="region" aria-label="Live online and self-paced compared">
				<table>
					<thead>
						<tr>
							<th scope="col">What matters</th>
							<th scope="col">Live online</th>
							<th scope="col">Self-paced</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Schedule</th>
							<td>Fixed classes; you plan work around them</td>
							<td>Study at any time</td>
						</tr>
						<tr>
							<th scope="row">Contact with faculty</th>
							<td>Questions answered in class</td>
							<td>Limited, or through a forum</td>
						</tr>
						<tr>
							<th scope="row">Peers</th>
							<td>A group that starts and finishes together</td>
							<td>Little contact in most cases</td>
						</tr>
						<tr>
							<th scope="row">Staying on track</th>
							<td>Dates and classmates help</td>
							<td>Depends on your own discipline</td>
						</tr>
						<tr>
							<th scope="row">Cost</th>
							<td>Usually higher</td>
							<td>Usually lower</td>
						</tr>
					</tbody>
				</table>
			</div>
			<h2>Questions to ask about a live programme</h2>
			<ul>
				<li>What time are classes in India or the Gulf? A UK evening class can finish after midnight.</li>
				<li>How many sessions can I miss, and are recordings available?</li>
				<li>How large is the class, and how much of it is discussion?</li>
				<li>How many hours a week do past participants spend outside class?</li>
			</ul>
			<h2>Questions to ask about a self-paced programme</h2>
			<ul>
				<li>When was the content last updated?</li>
				<li>Does anyone review my work?</li>
				<li>How long do I keep access?</li>
				<li>Is the certificate awarded by the university or by the platform?</li>
			</ul>
			<h2>A simple way to decide</h2>
			<ol>
				<li>Look at the last four weeks in your calendar and count the evenings that were free.</li>
				<li>Block two of those evenings for the next two weeks and use them to read on the subject.</li>
				<li>If you kept most of them, a live programme is realistic. If not, start with something shorter.</li>
			</ol>
			<p>
				Once you have chosen, use our{" "}
				<a href={asset("insights/study-while-working-full-time/")}>sample study week for people in full-time work</a>.
			</p>
			<p>
				CareerJump is focusing on live online programmes. You can see the{" "}
				<a href={asset("programme-areas/")}>programme areas we are building</a> or read{" "}
				<a href={asset("insights/study-abroad-or-learn-online/")}>
					whether to study abroad or learn online
				</a>
				.
			</p>
		</>
	);
}
