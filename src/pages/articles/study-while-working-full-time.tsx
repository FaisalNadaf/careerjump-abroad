import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				Find the hours before you enrol, spread them across the week, and test yourself instead of reading the
				same pages again. The plan below is built around a programme with about three hours of live class a week.
			</p>
			<h2>Work out the real number of hours</h2>
			<p>
				Class time is only part of it. Add reading, assignments and group work. Ask the university how many hours
				past participants spent outside class. If nobody can tell you, plan for at least as many hours outside
				class as in it. Here is an example week of six and a half hours:
			</p>
			<div className="table-wrap table-wrap--fit" tabIndex={0} role="region" aria-label="An example study week">
				<table>
					<thead>
						<tr>
							<th scope="col">Day</th>
							<th scope="col">Time</th>
							<th scope="col">What to do</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Monday</th>
							<td>30 min</td>
							<td>Write down last week’s main ideas from memory, then check your notes</td>
						</tr>
						<tr>
							<th scope="row">Tuesday</th>
							<td>90 min</td>
							<td>Live class</td>
						</tr>
						<tr>
							<th scope="row">Wednesday</th>
							<td>30 min</td>
							<td>Pick one idea to try at work this week</td>
						</tr>
						<tr>
							<th scope="row">Thursday</th>
							<td>90 min</td>
							<td>Live class</td>
						</tr>
						<tr>
							<th scope="row">Saturday</th>
							<td>2 hours</td>
							<td>Reading and the assignment</td>
						</tr>
						<tr>
							<th scope="row">Sunday</th>
							<td>30 min</td>
							<td>Quiz yourself, then put next week’s sessions in your calendar</td>
						</tr>
					</tbody>
				</table>
			</div>
			<h2>Decide when and where, in advance</h2>
			<p>
				“I will study more” is a wish. “If it is 8.30 on Saturday morning, I open my laptop at the dining table” is
				a plan. A review of 94 studies by Peter Gollwitzer and Paschal Sheeran found that people who made if-then
				plans like this were more likely to reach their goals than people who only set the goal.
			</p>
			<h2>Use study methods that are worth your time</h2>
			<p>
				In 2013, a team led by John Dunlosky reviewed the research on ten common study methods. Two were rated
				highly useful: testing yourself, and spreading study over time. Highlighting and rereading, which most of
				us rely on, were rated low. In practice:
			</p>
			<ul>
				<li>Close the book and explain the idea aloud, as if to a colleague.</li>
				<li>Turn each heading in your notes into a question, and answer it a few days later.</li>
				<li>Do four sessions of half an hour, not one of two hours, when you are learning terms or methods.</li>
				<li>Come back to week one in week three. A little forgetting makes the review work harder for you.</li>
			</ul>
			<h2>Agree it with the people around you</h2>
			<ul>
				<li>
					<strong>Your manager.</strong> Share the class times and exam dates now, not the week before.
				</li>
				<li>
					<strong>Your family.</strong> Agree which evenings are yours, and which are never for study.
				</li>
				<li>
					<strong>Your group.</strong> Settle on one weekly slot and one place for messages in the first week.
				</li>
			</ul>
			<h2>Make your job the assignment</h2>
			<p>
				When you can choose the topic, choose something you have to do anyway: next quarter’s budget, a hiring
				plan, a product decision. You save hours, and you leave with work that you can use.
			</p>
			<h2>When you fall behind</h2>
			<p>Expect to lose a week to a deadline, an illness or a wedding. Then:</p>
			<ol>
				<li>Go to the next live class anyway, even if you are not ready for it.</li>
				<li>Do the graded task first and the optional reading last.</li>
				<li>Tell the programme team early. There is often more they can do before a deadline than after it.</li>
				<li>Catch up in two short sessions, and accept that some reading will stay unread.</li>
			</ol>
			<h2>When to wait</h2>
			<p>
				If you are starting a new job, moving house or expecting a baby in the next few months, a later intake may
				be the better choice. Ask about deferral before you pay. If your weeks are impossible to predict, compare{" "}
				<a href={asset("insights/live-online-or-self-paced/")}>live online and self-paced programmes</a> first.
			</p>
			<p>
				To see where study time fits into the whole route, read{" "}
				<a href={asset("how-it-works/")}>how it works for professionals</a>.
			</p>
			<h2>Sources</h2>
			<ul>
				<li>
					<a href="https://doi.org/10.1177/1529100612453266" rel="noopener">
						Dunlosky and others, 2013: Improving Students’ Learning With Effective Learning Techniques
					</a>
				</li>
				<li>
					<a href="https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f" rel="noopener">
						Gollwitzer and Sheeran, 2006: Implementation Intentions and Goal Achievement
					</a>
				</li>
			</ul>
		</>
	);
}
