/**
 * Long text for each programme area page, keyed by the id in programmes.ts. Kept apart so that
 * only those pages download it. Write each area from scratch: no sentence should fit two areas.
 */
export interface ProgrammeDetail {
	intro: string;
	topics: Array<{ title: string; text: string }>;
	suits: string[];
	roles: string[];
	/** The area people most often confuse this one with. Each pair is used once across the site. */
	compare: { title: string; here: string[]; otherId: string; there: string[] };
	/** Questions a professional should ask any provider in this area. */
	questions: string[];
	faqs: Array<{ q: string; a: string; guide?: { id: string; label: string } }>;
}

export const PROGRAMME_DETAILS: Record<string, ProgrammeDetail> = {
	"ai-business-transformation": {
		intro:
			"Most leaders do not need to build AI models. They need to decide where AI is worth using, what it will cost, what could go wrong and how their teams will work differently. This area covers those decisions, including generative and agentic AI.",
		topics: [
			{
				title: "Choosing use cases that solve a real business problem",
				text: "Start from a cost, a delay or a customer complaint, then ask whether AI is the best fix. Sometimes a clearer process or a simple rule is cheaper.",
			},
			{
				title: "What generative and agentic AI can and cannot do reliably",
				text: "Where these tools are dependable, where they make things up, and why a good demo does not prove that something will work every day.",
			},
			{
				title: "Building and testing a business case",
				text: "Estimate the value, the running cost and the cost of checking the output. Then run a small trial and agree in advance when you would stop it.",
			},
			{
				title: "Data, privacy, security and human oversight",
				text: "Know what data a tool sees, where it goes and who answers for its mistakes. Decide early which decisions a person must make.",
			},
			{
				title: "Leading teams through changes in how work is done",
				text: "People need to know which tasks will change, what they must still check and how their own role can grow. Without that, good tools go unused.",
			},
		],
		suits: [
			"Business heads asked to set an AI direction for their function",
			"Transformation and operations leaders running change across teams",
			"Senior technology managers who work with business sponsors",
		],
		roles: ["Business unit head", "Transformation lead", "Operations director", "IT or product leader"],
		compare: {
			title: "AI and transformation, or data and analytics?",
			here: [
				"You decide where money and people go",
				"You judge proposals from vendors or your technology team",
				"Your hardest problem is getting a change adopted",
			],
			otherId: "data-analytics-ai",
			there: [
				"You work with the analysis itself",
				"You want to question a model or a forecast in detail",
				"You lead, or plan to lead, a team of analysts",
			],
		},
		questions: [
			"Does the programme use business cases, or mainly teach tools?",
			"How recently was the material updated?",
			"Will I work on a problem from my own organisation?",
		],
		faqs: [
			{
				q: "Do I need to know how to code?",
				a: "Usually not, if the programme is written for business leaders. You should be comfortable with numbers and willing to try the tools yourself. If a course lists Python as a requirement, it is probably closer to data science.",
			},
			{
				q: "What is the difference between generative and agentic AI?",
				a: "Generative AI produces something when you ask: a draft, a summary or an image. Agentic AI is given a goal and takes several steps towards it, often by using other software. It needs tighter limits, because a mistake can become an action.",
			},
			{
				q: "AI changes quickly. Will the content go out of date?",
				a: "Tool features will. How to choose a problem, test a claim, manage risk and lead people through change will last longer. Look for a programme that spends most of its time there and refreshes its cases for each intake.",
			},
			{
				q: "How can I prepare before a programme starts?",
				a: "List three tasks in your team that are slow, repeated and based on text or data. Note how long each one takes and what a mistake would cost. You then have a real project to test ideas on.",
			},
		],
	},
	"data-analytics-ai": {
		intro:
			"This area brings together data analytics, data science and business analytics. It is for professionals who use evidence to make decisions, whether they lead an analytics team or depend on one.",
		topics: [
			{
				title: "Turning a business question into one that data can answer",
				text: "“Why are sales down?” is too broad. “Which customers stopped ordering in the last two quarters?” can be answered. Much of the skill is in the rewording.",
			},
			{
				title: "Statistics for decisions: samples, uncertainty and cause",
				text: "How large a sample needs to be, how sure you can be of a result, and whether one thing caused another or both simply moved together.",
			},
			{
				title: "Forecasting and machine learning in plain terms",
				text: "What a model learns from, how its accuracy is measured, and why one that did well last year can fail after the market changes.",
			},
			{
				title: "Presenting findings so that people act on them",
				text: "One message for each chart, the recommended decision first, and the doubts stated openly instead of hidden in a footnote.",
			},
			{
				title: "Data quality, governance and responsible use",
				text: "Who owns each number, how it is defined and who may see it. Many arguments in meetings turn out to be about definitions.",
			},
		],
		suits: [
			"Managers who want to question an analysis with confidence",
			"Analysts and engineers moving towards leadership",
			"Consultants who turn data into recommendations",
		],
		roles: ["Analytics manager", "Business analyst", "Data or engineering lead", "Consultant"],
		compare: {
			title: "Data and analytics, or finance and strategy?",
			here: [
				"Your questions come from customers, products or operations",
				"You work with many kinds of data, not only accounts",
				"You want to understand how models are built and checked",
			],
			otherId: "finance-business-strategy",
			there: [
				"Your questions are about profit, cash and investment",
				"You present to a board, a lender or investors",
				"You have analysts, and need to turn their results into a plan",
			],
		},
		questions: [
			"How much coding is expected before and during the programme?",
			"Is the focus on hands-on analysis or on managing analysts?",
			"Which tools are used, and will I keep access to my work?",
		],
		faqs: [
			{
				q: "Data analytics, data science, business analytics: how do they differ?",
				a: "The terms overlap, and universities use them differently. As a rough guide, data analytics explains what happened and why, data science builds models that predict, and business analytics applies both to commercial decisions. Read the module list, not only the title.",
			},
			{
				q: "Will I need Python or SQL?",
				a: "It depends on the programme. A hands-on course often expects some of both, or teaches them early. A course for managers may use only spreadsheets and dashboards. Ask for the software list and any preparatory work before you apply.",
			},
			{
				q: "I have not studied mathematics since college. Is that a problem?",
				a: "Percentages, basic algebra and patience are often enough for a management-level course. If you feel rusty, spend a few weeks on averages, spread and probability before you begin.",
			},
			{
				q: "I already manage analysts. What would I gain?",
				a: "Better questions for your team, a way to spot weak conclusions, and a shared language for quality and priorities. You may never write a model yourself, but you should be better placed to judge which ones to trust.",
			},
		],
	},
	"strategic-leadership-general-management": {
		intro:
			"Moving from functional expert to general manager changes the job. You are judged on choices across finance, people, customers and operations, often outside your own specialism. This area supports that move.",
		topics: [
			{
				title: "Setting strategy and deciding what not to do",
				text: "A strategy is a choice. The harder half is naming the customers, products and projects you will leave alone.",
			},
			{
				title: "Reading the whole business, including its finances",
				text: "How sales, operations, people and cash affect one another, so that a gain in one department does not become a loss in the next.",
			},
			{
				title: "Leading across cultures and time zones",
				text: "Agreeing on pace, directness and who decides, with colleagues who work differently and are rarely online at the same time.",
			},
			{
				title: "Making decisions with incomplete information",
				text: "When to decide now, when to wait for more evidence, and how to set a date for looking at the decision again.",
			},
			{
				title: "Building, coaching and changing senior teams",
				text: "Hiring people who know more than you do, giving feedback to experienced colleagues, and acting when a role no longer fits.",
			},
		],
		suits: [
			"Functional heads preparing for wider responsibility",
			"Founders and family-business leaders building a management team",
			"Experienced managers who learned leadership on the job and want a framework",
		],
		roles: ["Senior manager", "Function head", "General manager", "Founder or director"],
		compare: {
			title: "General management, or people leadership?",
			here: [
				"You run a whole business or unit, or expect to",
				"You need range: finance, customers, operations and people",
				"The people who report to you lead teams of their own",
			],
			otherId: "strategic-hr-people-leadership",
			there: [
				"People strategy is the main part of your job",
				"You want depth in reward, performance, culture or hiring",
				"Other leaders come to you for advice about their teams",
			],
		},
		questions: [
			"What is the typical experience level of the group?",
			"Is there individual coaching or feedback?",
			"How much time is spent in discussion compared with lectures?",
		],
		faqs: [
			{
				q: "How is this different from an MBA?",
				a: "An MBA is a degree that builds every business subject from the ground up. An executive programme in leadership is shorter, assumes that you already have experience and normally ends in a certificate.",
				guide: { id: "executive-education-or-mba", label: "Compare executive education with an MBA" },
			},
			{
				q: "When in a career does this area make sense?",
				a: "Often when your results start to depend on work you do not control directly: your first role leading managers, a move to run a site or a country, or taking over a family business. Each university sets its own rules on experience.",
			},
			{
				q: "Can leadership be learned online?",
				a: "Frameworks, cases and finance work well online. Practice is the harder part, so look for live discussion, small groups, feedback from a coach and tasks that you complete with your own team.",
			},
			{
				q: "What should I bring to the first class?",
				a: "One decision you have been putting off and one difficulty in your team. Programmes for experienced managers rely on participants sharing real situations, with names removed where needed.",
			},
		],
	},
	"product-management-growth": {
		intro:
			"Product leaders connect customer needs, technology and commercial goals. This area is for people who already ship products and want to make better choices about what to build, how to price it and how to grow it.",
		topics: [
			{
				title: "Customer discovery and testing demand early",
				text: "How to interview customers without putting words in their mouths, and how to learn whether they would pay before anything is built.",
			},
			{
				title: "Prioritisation and roadmaps that teams can follow",
				text: "Comparing very different requests on one scale, explaining the order, and saying no without damaging the relationship.",
			},
			{
				title: "Pricing, business models and unit economics",
				text: "What it costs to win and serve one customer, what that customer is worth over time, and how a change in price moves both.",
			},
			{
				title: "Measuring growth and retention honestly",
				text: "Choosing measures that show whether people come back, in place of running totals that can only go up.",
			},
			{
				title: "Leading product teams without direct authority",
				text: "Engineers, designers and sales teams rarely report to the product manager. Clear goals and good evidence have to do what rank cannot.",
			},
		],
		suits: [
			"Product managers stepping up to lead a portfolio or a team",
			"Engineers, designers and marketers moving into product",
			"Business owners launching a digital product",
		],
		roles: ["Product manager", "Head of product", "Growth lead", "Engineering manager"],
		compare: {
			title: "Product growth, or digital marketing?",
			here: [
				"You decide what is built, and in what order",
				"You work with engineers and designers every day",
				"You want to improve the product so that customers stay",
			],
			otherId: "digital-marketing-ai",
			there: [
				"You decide how people hear about what already exists",
				"You manage campaigns, media budgets or agencies",
				"You are measured on leads, sales or brand awareness",
			],
		},
		questions: [
			"Are the examples relevant to my type of product?",
			"Do instructors have recent product experience?",
			"Is there a project I can apply at work?",
		],
		faqs: [
			{
				q: "Do I need a technical background?",
				a: "No, but you do need to talk with engineers about what is hard, what is risky and what can wait. If you are new to technology, learn how a release happens in your own company before the programme begins.",
			},
			{
				q: "I am a project manager. Is this the next step?",
				a: "It is a different job. A project manager delivers an agreed piece of work on time. A product manager decides which work is worth doing, and is judged on what customers do afterwards. Planning skills carry over. Research and pricing are often new.",
			},
			{
				q: "Does this apply outside software companies?",
				a: "Yes. Banks, manufacturers, hospitals and schools all run products and services that need research, pricing and a plan. Check that the cases are not only about consumer apps.",
			},
			{
				q: "How can I show an employer what I learned?",
				a: "A project gives you something to talk through: the problem, the evidence you collected, the choice you made and what happened. Ask whether you may share your project outside the class.",
			},
		],
	},
	"finance-business-strategy": {
		intro:
			"Strategy that ignores finance rarely survives a budget round, and finance without strategy only counts what has already happened. This area connects the two for professionals who influence investment decisions.",
		topics: [
			{
				title: "Reading financial statements as a decision-maker",
				text: "What the profit and loss account, the balance sheet and the cash flow statement each leave out, and what to ask when they seem to disagree.",
			},
			{
				title: "Valuing projects, investments and acquisitions",
				text: "Payback, net present value and comparable prices, and how far each answer moves when one assumption is too hopeful.",
			},
			{
				title: "Cash flow, funding and managing risk",
				text: "Why profitable companies can run out of cash, how to choose between debt and equity, and how to plan for currency and interest rate changes.",
			},
			{
				title: "Competitive strategy and allocating capital",
				text: "Moving money from the familiar business to the one with the better return, and making that case to people who will lose budget.",
			},
			{
				title: "Using analytics and AI in financial planning",
				text: "Quicker forecasts and more scenarios, with checks that keep a named person accountable for the final numbers.",
			},
		],
		suits: [
			"Finance professionals moving into a business-partner role",
			"Non-finance leaders who own a budget or a profit and loss account",
			"Strategy and corporate development managers",
		],
		roles: ["Finance manager", "Financial controller", "Strategy manager", "Business owner"],
		compare: {
			title: "Finance and strategy, or general management?",
			here: [
				"Money decisions are at the centre of your job",
				"You want to build a valuation and defend it",
				"You are aiming for a controller, finance director or strategy role",
			],
			otherId: "strategic-leadership-general-management",
			there: [
				"Finance is one of several subjects you need",
				"Your next role is to run a business unit",
				"You want more time on people and decision-making",
			],
		},
		questions: [
			"Is the programme aimed at finance specialists or general managers?",
			"Which accounting standards and markets do the cases use?",
			"What preparation is expected if I have no finance background?",
		],
		faqs: [
			{
				q: "I do not come from finance. Can I follow this area?",
				a: "Often yes, if the programme is written for general managers. Beforehand, take your own company’s annual report and find sales, operating profit and cash from operations. Specialist courses assume much more.",
			},
			{
				q: "How does this compare with a CA, a CFA charter or a finance degree?",
				a: "Those are professional or academic qualifications with their own exams and standing. An executive programme does not replace them. It is a shorter way to add strategy, valuation practice or an international view to the experience you have.",
			},
			{
				q: "Which accounting rules would the cases use?",
				a: "International programmes often use examples prepared under IFRS or US GAAP. Listed and larger Indian companies report under Ind AS, which is based on IFRS. Ask in advance, so that you can relate the cases to your own accounts.",
			},
			{
				q: "What is a sensible goal to set myself?",
				a: "Pick one decision that you will face this year: a budget, a new site, a price change or a purchase. Aim to finish with a tested model for it and a two-page paper that your managers could act on.",
			},
		],
	},
	"digital-marketing-ai": {
		intro:
			"Channels and tools change every year, but the leadership questions stay the same: who are we for, what should we spend, and is it working? This area looks at those questions with today’s data and AI tools.",
		topics: [
			{
				title: "Positioning and customer research",
				text: "Who you are for, what they compare you with and why they would choose you. Every later decision about message and media rests on this.",
			},
			{
				title: "Budgeting across brand and performance activity",
				text: "How much to spend on sales this month and how much on being remembered next year, and how to explain that split to a finance team.",
			},
			{
				title: "Measuring what marketing really contributes",
				text: "Why reports from different platforms claim the same sale, what a controlled test can show, and how to report results with a straight face.",
			},
			{
				title: "Using AI for research, content and personalisation",
				text: "Where AI speeds up drafts and analysis, and where a person has to check the facts, the tone and the right to use an image.",
			},
			{
				title: "Privacy, consent and trust",
				text: "Collecting less, asking clearly and still learning from what you have. India’s Digital Personal Data Protection Act makes this a job for leaders as well as lawyers.",
			},
		],
		suits: [
			"Marketing managers preparing to lead a department",
			"Sales and business development leaders who share growth targets",
			"Founders who manage their own marketing",
		],
		roles: ["Marketing manager", "Brand lead", "Growth manager", "Agency lead"],
		compare: {
			title: "Digital marketing, or data and analytics?",
			here: [
				"You own a brand, a marketing plan or a media budget",
				"You want to brief creative work and judge it well",
				"You lead marketers or outside agencies",
			],
			otherId: "data-analytics-ai",
			there: [
				"You enjoy the analysis more than the campaign",
				"You support several departments, not only marketing",
				"You want to work with statistics and models",
			],
		},
		questions: [
			"Does the programme teach strategy, or only channel skills?",
			"Are the platforms covered the ones used in my market?",
			"How is AI covered, and how often is that updated?",
		],
		faqs: [
			{
				q: "I already run campaigns. What changes at executive level?",
				a: "You move from operating channels to choosing between them. Expect more time on positioning, budgets and working with finance and sales, and less on the settings of any one platform.",
			},
			{
				q: "Will AI replace marketing jobs?",
				a: "Nobody can say for certain. Drafting, reporting and testing already take less time with AI. Judgement about customers, about a brand and about what is true still needs people, so it is worth learning both sides.",
			},
			{
				q: "Is this the same as a platform certificate?",
				a: "No. A certificate from an advertising platform shows that you can use that platform. An executive programme looks at strategy across all of them. You can hold both.",
			},
			{
				q: "Does this suit business-to-business companies?",
				a: "Yes, if the cases do. Long sales cycles, a small number of buyers and targets shared with a sales team call for different methods from consumer advertising. Ask to see the list of cases.",
			},
		],
	},
	"strategic-hr-people-leadership": {
		intro:
			"HR leaders are increasingly asked for evidence and commercial judgement as well as good process. This area is for people professionals, and for line leaders, who want to connect talent decisions to business results.",
		topics: [
			{
				title: "Linking workforce plans to business strategy",
				text: "Which roles the plan depends on, where the gaps are, and whether to hire, train or reorganise to fill them.",
			},
			{
				title: "Performance, reward and retention",
				text: "What keeps strong people, what pay can and cannot fix, and how to deal with poor performance fairly.",
			},
			{
				title: "Organisation design and culture change",
				text: "How reporting lines, meetings and incentives shape behaviour, and how to change them without losing the people you need.",
			},
			{
				title: "People analytics and what it can prove",
				text: "Careful use of attrition, hiring and engagement data. In a small team, or with missing answers, a pattern can look real when it is not.",
			},
			{
				title: "Fairness, privacy and AI in hiring",
				text: "Checking screening tools for bias, telling candidates how they are assessed, and keeping a person responsible for each decision.",
			},
		],
		suits: [
			"HR business partners moving into senior roles",
			"Talent, learning and reward specialists widening their scope",
			"Line leaders responsible for large teams",
		],
		roles: ["HR business partner", "HR manager", "Talent lead", "Operations leader"],
		compare: {
			title: "People leadership, or AI and transformation?",
			here: [
				"Your main work is hiring, developing and keeping people",
				"You advise leaders on structure, pay or culture",
				"You want a stronger voice in business decisions",
			],
			otherId: "ai-business-transformation",
			there: [
				"New technology is the reason for the change you lead",
				"You need to choose tools and justify what they cost",
				"People are one part of a wider plan",
			],
		},
		questions: [
			"Do the cases reflect employment practice in my region?",
			"Is there peer learning with other HR leaders?",
			"Does the programme count towards any professional body’s requirements?",
		],
		faqs: [
			{
				q: "Is this only for people who work in HR?",
				a: "No. Anyone who leads a large team makes hiring, pay and performance decisions. The depth differs: HR specialists tend to want more on reward and systems, and line leaders more on coaching and team design.",
			},
			{
				q: "Would an international programme cover Indian labour law?",
				a: "Probably not in detail. It is more likely to teach principles and use cases from several countries. Treat local employment law as a separate subject, and take qualified advice for real decisions.",
			},
			{
				q: "Which numbers should an HR leader know?",
				a: "Start with the cost of an empty role, the cost of replacing someone, revenue for each employee and pay as a share of total costs. They let you discuss people in the same terms as the finance team.",
			},
			{
				q: "How do I show that learning made a difference?",
				a: "Choose one measure before you begin, such as time to hire or first-year attrition in one department. Record it, try a change and compare a few months later. Be open about what else might explain the difference.",
			},
		],
	},
};
