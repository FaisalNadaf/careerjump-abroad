import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				A degree is a full academic qualification, used for further study, regulated jobs and formal
				eligibility. An executive certificate shows that you completed a shorter programme designed for
				experienced professionals. Neither replaces the other, so start with what you need it for. If the degree you
				have in mind is an MBA, compare{" "}
				<a href={asset("insights/executive-education-or-mba/")}>executive education and an MBA</a> as well.
			</p>
			<h2>The main differences</h2>
			<div className="table-wrap" tabIndex={0} role="region" aria-label="Degree and certificate compared">
				<table>
					<thead>
						<tr>
							<th scope="col">Question</th>
							<th scope="col">Degree from abroad</th>
							<th scope="col">Executive certificate</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Length</th>
							<td>Usually one year or more</td>
							<td>Usually weeks or months</td>
						</tr>
						<tr>
							<th scope="row">Entry</th>
							<td>Academic record, and often test scores</td>
							<td>Often based on work experience; set by each university</td>
						</tr>
						<tr>
							<th scope="row">Useful for</th>
							<td>Further study, career changes, roles that require a degree</td>
							<td>Specific skills, leadership growth, professional network</td>
						</tr>
						<tr>
							<th scope="row">Counts as a degree?</th>
							<td>Yes, subject to recognition where you use it</td>
							<td>No</td>
						</tr>
					</tbody>
				</table>
			</div>
			<h2>Is a foreign qualification recognised in India?</h2>
			<p>
				Do not assume it is. The University Grants Commission (UGC) issued regulations in April 2025 on when
				foreign qualifications can be treated as equivalent to Indian ones. Among other conditions:
			</p>
			<ul>
				<li>the institution must be recognised under the laws of its home country;</li>
				<li>entry requirements must be similar to those of a comparable programme in India;</li>
				<li>qualifications earned through a franchise arrangement are not considered.</li>
			</ul>
			<p>
				Medicine, pharmacy, nursing, law and architecture fall outside these regulations and follow their own
				councils. The UGC has also warned the public about EdTech companies that advertise online degree and
				diploma programmes with foreign universities, saying such franchise arrangements are not permitted and
				the qualifications will not have UGC recognition.
			</p>
			<p>
				If you need a qualification for a government job, further study or a licensed profession, ask the
				employer, university or council in writing before you enrol.
			</p>
			<h2>Seven checks before you pay</h2>
			<ol>
				<li>Is the university recognised in its home country?</li>
				<li>Who awards the qualification: the university or the company selling it?</li>
				<li>Is it a degree, a diploma or a certificate? Ask to see a sample.</li>
				<li>Is the programme listed on the university’s own website?</li>
				<li>Who teaches it, and is it live or recorded?</li>
				<li>What is the total fee, who collects it and what is the refund policy?</li>
				<li>Does alumni status come with it, and what does that include?</li>
			</ol>
			<h2>Where CareerJump fits</h2>
			<p>
				CareerJump does not offer degrees. We are building executive education with international universities
				and will announce each partner once an agreement is signed. See{" "}
				<a href={asset("quality-and-compliance/")}>the standards we work to</a>.
			</p>
			<h2>Sources</h2>
			<ul>
				<li>
					<a href="https://www.ugc.gov.in/Regulations" rel="noopener">
						UGC regulations
					</a>
					: Recognition and Grant of Equivalence to Qualifications obtained from Foreign Educational
					Institutions, 4 April 2025
				</li>
				<li>
					<a
						href="https://www.ugc.gov.in/pdfnews/1272796_Public-Notice-Academic-Collaboration-Academic-Collaboration-between-Indian-and-Foreign-Higher-Education-Institutions.pdf"
						rel="noopener">
						UGC public notice on academic collaboration, December 2023 (PDF)
					</a>
				</li>
			</ul>
			<p className="note">This guide is general information, not legal advice. Rules can change.</p>
		</>
	);
}
