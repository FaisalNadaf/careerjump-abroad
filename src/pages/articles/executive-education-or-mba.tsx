import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				Choose an MBA if you need a degree, or want to learn every business subject from the beginning. Choose an
				executive programme if you can name the gap you want to close and already have experience to build on. The
				names sound alike, so look at what you are awarded at the end.
			</p>
			<h2>What each one is</h2>
			<ul>
				<li>
					<strong>MBA.</strong> A master’s degree in business. It can be full-time, part-time or online, and the
					award is a degree in each case.
				</li>
				<li>
					<strong>Executive MBA (EMBA).</strong> Also a master’s degree, timed and taught for managers who keep
					working.
				</li>
				<li>
					<strong>Executive education.</strong> Short programmes that do not lead to a degree. They usually end in
					a certificate and focus on one subject or one stage of a career.
				</li>
			</ul>
			<h2>MBA, executive MBA and executive programme compared</h2>
			<div className="table-wrap" tabIndex={0} role="region" aria-label="MBA, executive MBA and executive programme compared">
				<table>
					<thead>
						<tr>
							<th scope="col">Question</th>
							<th scope="col">MBA</th>
							<th scope="col">Executive MBA</th>
							<th scope="col">Executive programme</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">What do I receive?</th>
							<td>A master’s degree</td>
							<td>A master’s degree</td>
							<td>Usually a certificate</td>
						</tr>
						<tr>
							<th scope="row">How long is it?</th>
							<td>Often one to two years, longer part-time</td>
							<td>Often one and a half to two years</td>
							<td>From a few days to several months</td>
						</tr>
						<tr>
							<th scope="row">Who is it for?</th>
							<td>People early in their career, or changing direction</td>
							<td>Managers with substantial experience</td>
							<td>Professionals with a specific need</td>
						</tr>
						<tr>
							<th scope="row">What does it cover?</th>
							<td>All core business subjects</td>
							<td>All core business subjects, at a senior level</td>
							<td>One subject, or one role</td>
						</tr>
						<tr>
							<th scope="row">How do I get in?</th>
							<td>A first degree and often a test score</td>
							<td>Work experience, and sometimes a test score</td>
							<td>Often work experience; each university decides</td>
						</tr>
					</tbody>
				</table>
			</div>
			<h2>When an MBA is the better choice</h2>
			<ul>
				<li>The job, employer or country you are aiming for asks for a master’s degree.</li>
				<li>You are moving from a technical field into business and need the foundations.</li>
				<li>You can give it at least a year, and you want a large group of fellow graduates.</li>
			</ul>
			<h2>When an executive programme is the better choice</h2>
			<ul>
				<li>You can say in one sentence what you cannot do today and need to do next year.</li>
				<li>You already hold a postgraduate degree, and a second one would add little.</li>
				<li>You have a few hours a week for some months, but not evenings and weekends for two years.</li>
				<li>You want to try a subject or a university before you commit to a degree.</li>
			</ul>
			<h2>Do I need the GMAT?</h2>
			<p>
				For an MBA, often. For an executive MBA, it depends on the school. Some accept the Executive Assessment, a
				90-minute test for experienced candidates made by the organisation that runs the GMAT. Some accept the GMAT
				or GRE, and some do not ask for a test. Executive programmes often rely on your work experience, but read
				the entry requirements of each one.
			</p>
			<h2>If you want an online MBA in India</h2>
			<p>
				Check that the institution is entitled by the University Grants Commission (UGC) to offer that degree
				online, for the year in which you would join. The UGC’s Distance Education Bureau publishes the list. A
				certificate is not a degree, whichever university awards it. Our guide to{" "}
				<a href={asset("insights/foreign-degree-or-executive-certificate/")}>
					foreign degrees and executive certificates
				</a>{" "}
				covers recognition in more detail.
			</p>
			<h2>Five questions that usually settle it</h2>
			<ol>
				<li>Read ten advertisements for the job you want. How many insist on a master’s degree?</li>
				<li>Do you need every business subject, or mainly one?</li>
				<li>How many hours a week can you give, and for how many months?</li>
				<li>What is your full budget, including tax, travel and unpaid leave?</li>
				<li>Who has to accept the award: an employer, a university, a licensing body or only you?</li>
			</ol>
			<p>
				CareerJump works on the third column of the table. We do not offer MBAs or other degrees. You can look
				through <a href={asset("programme-areas/")}>the subject areas we are building</a>, starting with{" "}
				<a href={asset("programme-areas/strategic-leadership-general-management/")}>
					strategic leadership and general management
				</a>
				, the closest to an MBA in range.
			</p>
			<h2>Sources</h2>
			<ul>
				<li>
					<a href="https://www.gmac.com/executive-assessment/schools/why-accept-ea" rel="noopener">
						GMAC: the Executive Assessment
					</a>
				</li>
				<li>
					<a href="https://deb.ugc.ac.in/" rel="noopener">
						UGC Distance Education Bureau
					</a>
				</li>
			</ul>
		</>
	);
}
