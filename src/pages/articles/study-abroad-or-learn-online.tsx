import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				If you already have a career, studying abroad is less about getting admission and more about what
				you give up to go. Work through the six steps below before you spend money on applications. If the
				numbers or the timing do not work, an online programme may get you most of what you want.
			</p>
			<h2>How to study abroad from India in six steps</h2>
			<ol>
				<li>
					<strong>Write down the reason.</strong> A new country, a new profession and a promotion at your
					current employer are different goals. Only some of them need a full degree abroad.
				</li>
				<li>
					<strong>Choose the country before the university.</strong> The country decides your visa rules,
					living costs, language and whether you may work after the course. Check these on the government’s
					own immigration website, because they change often.
				</li>
				<li>
					<strong>Shortlist courses that value experience.</strong> Compare entry requirements, length, class
					profile and total cost. Confirm that the university is recognised in its home country.
				</li>
				<li>
					<strong>Check the tests and documents.</strong> Many courses ask for an English test, and some
					business courses ask for the GMAT or GRE. Each university sets its own rules. Expect to provide
					transcripts, references, a CV and a statement of purpose.
				</li>
				<li>
					<strong>Build an honest budget.</strong> Add tuition, rent, insurance, visa fees and travel. Then
					add the salary you will not earn while you study. For experienced professionals, lost income can be
					one of the largest costs. See{" "}
					<a href={asset("insights/pay-foreign-university-from-india/")}>how to pay a foreign university from India</a>
					.
				</li>
				<li>
					<strong>Apply, arrange funding and then apply for a visa.</strong> Start early: applications, loans and
					visas each take time, and deadlines often fall many months before classes begin.
				</li>
			</ol>
			<h2>Studying abroad, online or both</h2>
			<div className="table-wrap" tabIndex={0} role="region" aria-label="Comparison of study options">
				<table>
					<thead>
						<tr>
							<th scope="col">Question</th>
							<th scope="col">Full-time abroad</th>
							<th scope="col">Live online</th>
							<th scope="col">Hybrid</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Can I keep my job?</th>
							<td>Usually not</td>
							<td>Yes, with planned study time</td>
							<td>Usually, with leave for campus visits</td>
						</tr>
						<tr>
							<th scope="row">Do I need a student visa?</th>
							<td>Yes, in most cases</td>
							<td>No, if you study from home</td>
							<td>Often a short-stay visa; check each country</td>
						</tr>
						<tr>
							<th scope="row">Main costs</th>
							<td>Tuition, living costs and lost income</td>
							<td>Tuition and your time</td>
							<td>Tuition, travel and leave</td>
						</tr>
						<tr>
							<th scope="row">Best for</th>
							<td>Moving country or changing career</td>
							<td>Growing in your current career</td>
							<td>Building a network without moving</td>
						</tr>
					</tbody>
				</table>
			</div>
			<h2>When going abroad is the better choice</h2>
			<ul>
				<li>You want to live and work in that country, and its rules allow it.</li>
				<li>Your target profession requires a local degree or licence.</li>
				<li>You can afford the time away, including the loss of income.</li>
			</ul>
			<h2>When an online programme makes more sense</h2>
			<ul>
				<li>You want new skills or an international view for the career you already have.</li>
				<li>You have family, team or financial commitments at home.</li>
				<li>You want to test a subject before committing to a longer course.</li>
			</ul>
			<p>
				An online executive programme is not a route to a visa or a job abroad, and it is usually not a
				degree. Read{" "}
				<a href={asset("insights/foreign-degree-or-executive-certificate/")}>
					how a foreign degree differs from an executive certificate
				</a>{" "}
				before you decide.
			</p>
		</>
	);
}
