import { asset } from "../../config";

export default function Body() {
	return (
		<>
			<p>
				The advertised fee is rarely the full cost. Before you compare two programmes, put every cost in rupees
				side by side, find out who receives the money, and ask your bank how it will treat the payment.
			</p>
			<h2>Add up the full cost</h2>
			<ul>
				<li>
					<strong>Fee and tax.</strong> Ask in writing whether the price includes GST or any other tax.
				</li>
				<li>
					<strong>Exchange rate.</strong> Banks and card companies add a margin to the market rate. Ask for the
					final amount in rupees, not only the rate.
				</li>
				<li>
					<strong>Transfer charges.</strong> Your bank may charge a fee, and another bank along the way may deduct
					one. Ask who pays, so that the university receives the full amount.
				</li>
				<li>
					<strong>Travel.</strong> If there is a campus module, add flights, hotel, insurance, a visa and leave.
				</li>
				<li>
					<strong>Extras.</strong> Books, software, resit fees and charges for extending or deferring.
				</li>
			</ul>
			<h2>Sending money abroad: the Reserve Bank’s rules</h2>
			<p>
				If you live in India and pay a university abroad yourself, the payment usually falls under the Reserve
				Bank of India’s Liberalised Remittance Scheme. The main points are:
			</p>
			<ul>
				<li>One person can send up to USD 250,000 in a financial year, which runs from April to March.</li>
				<li>The limit covers everything you send under the scheme, through all your banks.</li>
				<li>You need a PAN.</li>
				<li>You tell the bank the purpose of the payment, normally on Form A2.</li>
			</ul>
			<p>
				If you pay an Indian company in rupees, you are not sending money abroad yourself, and this section does
				not apply to you.
			</p>
			<h2>Tax collected at source</h2>
			<p>
				Banks collect tax at source (TCS) when a person sends more than ₹10 lakh abroad in a year. In the Union
				Budget of February 2026, the government proposed cutting the rate for education from 5% to 2%, and keeping
				it at 20% for most other purposes. Tax publications give 1 April 2026 as the start date. Ask your bank to
				confirm the rate on the day you pay.
			</p>
			<p>
				TCS is not lost. It counts as tax you have already paid, and you claim it in your income tax return. But
				it does leave your account now, so include it in your budget.
			</p>
			<p>Three more questions for your bank:</p>
			<ol>
				<li>Will you treat a fee for an online programme as education?</li>
				<li>How much have I already sent abroad this year, counting other purposes?</li>
				<li>Does the rate change if the money comes from an education loan?</li>
			</ol>
			<h2>Paying safely</h2>
			<ul>
				<li>The invoice, the contract and the bank account should all name the same organisation.</li>
				<li>Never pay fees into a person’s account.</li>
				<li>
					Confirm new or changed bank details by calling a number from the university’s own website, not one from
					the email.
				</li>
				<li>Get the refund policy with dates: before the start, after the first class and later.</li>
				<li>Keep the invoice, the bank’s confirmation and the TCS certificate together for your tax return.</li>
			</ul>
			<h2>Instalments and loans</h2>
			<p>
				Compare the total you will repay, not the monthly amount. Check whether a loan continues if you withdraw or
				the programme is cancelled, and whether “no-cost” instalments replace a discount that you would get for
				paying at once.
			</p>
			<p>
				Your company may also share the cost. See{" "}
				<a href={asset("insights/employer-sponsored-executive-education/")}>how to ask your employer to pay</a>.
			</p>
			<h2>What CareerJump will charge</h2>
			<p>
				We have not announced any fees, because no university agreement is signed yet. Our{" "}
				<a href={asset("quality-and-compliance/#conduct")}>code of conduct</a> sets out how fees will be explained.
				If you want a counsellor to talk through your budget when programmes open, that is step two of{" "}
				<a href={asset("how-it-works/")}>how it works</a>.
			</p>
			<h2>Sources</h2>
			<ul>
				<li>
					<a href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10192" rel="noopener">
						Reserve Bank of India: Master Direction on the Liberalised Remittance Scheme
					</a>
				</li>
				<li>
					<a href="https://www.rbi.org.in/scripts/FAQView.aspx?Id=115" rel="noopener">
						Reserve Bank of India: questions about the scheme
					</a>
				</li>
				<li>
					<a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221414" rel="noopener">
						Press Information Bureau: direct tax changes in the Union Budget 2026-27
					</a>
				</li>
				<li>
					<a href="https://taxguru.in/income-tax/tcs-rates-rationalised-uniform-2-percent-1st-april-2026.html" rel="noopener">
						TaxGuru: the proposed TCS rates and their start date
					</a>
				</li>
			</ul>
			<p className="note">
				Checked on 24 December 2026. This guide is general information, not tax or legal advice. Rules change, so
				confirm them with your bank or a chartered accountant.
			</p>
		</>
	);
}
