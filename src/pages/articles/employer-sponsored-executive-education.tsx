import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				Ask for a result, not for a course. A manager can say yes to a plan that fixes a problem the company
				already has. Put it on one page: the problem, the programme, what you will deliver, what it costs and who
				covers your work.
			</p>
			<h2>Before you ask</h2>
			<ul>
				<li>Read the learning policy. Look for a yearly limit, a minimum length of service and who approves.</li>
				<li>Find out when next year’s budget is set, and ask before it closes.</li>
				<li>Speak to a colleague who has been sponsored. Ask what made the difference.</li>
				<li>Choose a problem that your manager already talks about. Do not try to sell a new one.</li>
			</ul>
			<h2>What goes on the page</h2>
			<ol>
				<li>
					<strong>The problem.</strong> One or two sentences, with a number if you have one.
				</li>
				<li>
					<strong>The programme.</strong> University, dates, weekly hours, and the award at the end.
				</li>
				<li>
					<strong>What the company gets.</strong> One piece of work, with a date. For example, a tested pricing
					model by June.
				</li>
				<li>
					<strong>The cost.</strong> The full figure, including tax and travel. A surprise later will cost you
					trust. Our guide to{" "}
					<a href={asset("insights/pay-foreign-university-from-india/")}>fees and foreign payments</a> lists what
					to include.
				</li>
				<li>
					<strong>Cover.</strong> Who handles your work during classes and exams.
				</li>
				<li>
					<strong>Sharing.</strong> How you will pass on what you learn, such as one session for the team.
				</li>
			</ol>
			<h2>A message you can adapt</h2>
			<blockquote>
				<p>Subject: Support for a leadership programme, linked to our renewals target</p>
				<p>
					Hello [name], renewals have dropped for two quarters and I would like to lead the work to fix that.
					[University] runs a [length] programme with [number] hours of live class a week, outside our office
					hours.
				</p>
				<p>
					I would use the coursework to build and test a renewal plan for our team, and present the results to you
					in [month]. The full cost is [amount]. I am asking the company to cover [all or half]. [Colleague] has
					agreed to cover [task] on class days.
				</p>
				<p>Could we take 20 minutes this week to go through it?</p>
			</blockquote>
			<h2>If the answer is no, or not yet</h2>
			<p>Ask what would change it, then offer something smaller:</p>
			<ul>
				<li>half the fee now, or repayment to you when you finish;</li>
				<li>no money, but protected class hours and paid leave for exams;</li>
				<li>a shorter course first, with the larger one reviewed after the results;</li>
				<li>a decision in the next budget, with a date in both calendars.</li>
			</ul>
			<h2>Read the agreement before you sign</h2>
			<p>Many companies ask sponsored employees to stay for a period. Get clear answers to these questions:</p>
			<ul>
				<li>How long must I stay, and from which date is that counted?</li>
				<li>If I leave early, what do I repay? Does the amount fall with each month I stay?</li>
				<li>What happens if my job is cut, or the university cancels?</li>
				<li>What if I do not pass?</li>
				<li>Will payroll treat the payment as part of my taxable income?</li>
				<li>May I use company information in coursework, and who owns that work?</li>
			</ul>
			<h2>After they say yes</h2>
			<p>
				Send your manager three lines a month: what you covered, what you tried at work and what you need. Deliver
				the project on the date you gave. It is the best argument for the next person who asks, and for your own
				next step.
			</p>
			<p>
				Still choosing a subject? Each of our <a href={asset("programme-areas/")}>programme areas</a> lists typical
				roles and topics that you can use in your request. If your worry is time and not money, read{" "}
				<a href={asset("insights/study-while-working-full-time/")}>how to study while working full time</a>.
			</p>
			<p className="note">This guide is general information, not legal or tax advice.</p>
		</>
	);
}
