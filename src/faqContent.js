export const photoCredits = {
  life: { section: "Life insurance", name: "Kampus Production", url: "https://www.pexels.com/photo/a-happy-family-smiling-together-6249951/" },
  annuities: { section: "Fixed annuities", name: "Vitaly Gariev", url: "https://www.pexels.com/photo/senior-couple-managing-household-finances-indoors-39191075/" },
  business: { section: "Debt payoff", name: "Mikhail Nilov", url: "https://www.pexels.com/photo/woman-budgeting-her-bills-6962992/" },
  digital: { section: "Inflation", name: "Miguel Á. Padriñán", url: "https://www.pexels.com/photo/coins-inside-jar-585292/" },
};

export const faqGroups = [
  {
    title: "About CaloCapital",
    items: [
      ["What is CaloCapital?", "CaloCapital is an independent insurance agency in Nashville, Tennessee, helping families and business owners with life insurance, fixed annuities and retirement income. We also help business owners understand their financing options."],
      ["Is CaloCapital a lender?", "No. We are an independent insurance agency and guide. We do not make credit decisions or lend money ourselves. Lenders set their own rates, fees and terms, and we do not guarantee approval or any offer."],
      ["Are you a registered investment advisor or broker-dealer?", "No. CaloCapital is not a broker-dealer or registered investment adviser. Our content and conversations are educational and are not investment, legal, tax, accounting or insurance advice."],
      ["Where is CaloCapital located and how do I reach you?", "We are at 159 4th Avenue North, Suite 200, Nashville, TN 37219. You can call 917-400-9543 or email questions@calocapital.io, Monday to Friday, 9:00 AM to 5:00 PM."],
      [
        "Who created the photos in the planning section?",
        `Our photos are from Pexels: ${Object.values(photoCredits).map(({ section, name }) => `${section}: ${name}`).join("; ")}.`,
        Object.values(photoCredits),
      ],
    ],
  },
  {
    title: "Getting financing",
    items: [
      ["How does it work?", "Tell us about your business and what you need, complete one short application, compare your offers with a Calo specialist, choose the one that fits, then review and sign with your lender. We explain each step in plain words."],
      ["What types of financing can I compare?", "Term loans, revenue-based financing, lines of credit, SBA loans, equipment financing and Bitcoin-backed loans. Which ones fit depends on your credit, revenue, time in business and industry."],
      ["Does checking my options affect my credit score?", "Estimating your options with our calculator does not use your credit. If a lender needs to review your credit as part of an application, we will tell you first and only do so with your authorization."],
      ["Does it cost anything to use CaloCapital?", "Using our website and calculator is free. Fees, rates and costs are set by the lender you choose, and we explain them before you decide."],
      ["Will I definitely be approved?", "No. Approval, amounts and terms are decided by each lender based on your application. Nothing on our site is an offer or a commitment to lend."],
      ["Which industries do you work with?", "We work with many industries, including construction, healthcare, retail, restaurants, trucking and crypto and Web3. Some lenders restrict certain industries and others specialize in them, so we route you to lenders who are a better match."],
    ],
  },
  {
    title: "The qualify calculator",
    items: [
      ["How accurate is the \"How much can I qualify for?\" calculator?", "It compares your monthly revenue, credit score and time in business with typical market benchmarks for each financing type. It is an estimate for general information only. Actual eligibility, amounts and terms vary by lender and require a full application."],
      ["Is my calculator information saved?", "The calculator runs in your browser and does not send what you enter to us."],
    ],
  },
  {
    title: "Bitcoin-backed loans and protection",
    items: [
      ["What is a Bitcoin-backed loan?", "A Bitcoin-backed loan lets you borrow against your Bitcoin without selling it. Your BTC is held as collateral for the loan."],
      ["What is BTC-backed loan protection?", "Loan protection is a plan to make sure the loan can be paid off, so you do not have to sell your Bitcoin to repay it. For example, a life insurance policy can be set up to cover the loan balance. Coverage, availability and cost vary, so ask us about your situation."],
      ["What are the risks of borrowing against Bitcoin?", "Digital assets can change in value quickly. If the value of your collateral falls, you may be asked to add collateral, and the lender may sell it. Read your loan agreement closely before you agree."],
    ],
  },
  {
    title: "Privacy, data and legal",
    items: [
      ["How do you use my information?", "We use it to respond to you, match you with lenders and partners you ask us to connect with, and improve our services. We do not sell your personal information for money. Read our Privacy Policy for the full details."],
      ["Can I stop receiving calls, texts or emails?", "Yes. Reply STOP to a text, use the unsubscribe link in any email, or contact us and we will update your preferences."],
      ["Where can I read your terms?", "Our Privacy Policy, Terms and Conditions and Disclaimer are all on our Legal page."],
    ],
  },
];
