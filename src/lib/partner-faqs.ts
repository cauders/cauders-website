export interface PartnerFaq {
  question: string;
  answer: string;
}

export const partnerFaqs: PartnerFaq[] = [
  {
    question: 'Who leads the client relationship and holds the contract?',
    answer:
      'It depends on the model, as shown on each partnership card, and is confirmed in writing before work begins.',
  },
  {
    question: 'Can software companies partner with Cauders?',
    answer:
      'Yes. Our Co-Delivery & Reciprocal model is designed for technology companies with complementary specializations, including two-way referrals.',
  },
  {
    question: 'How does referral compensation work?',
    answer:
      'Compensation applies to accepted opportunities. Opportunity registration, how compensation is calculated and when it is paid are agreed in writing during qualification.',
  },
  {
    question: 'Who owns the software and source code?',
    answer:
      "Intellectual property ownership, permitted use and source-code handover are defined in each engagement's agreement, including the treatment of pre-existing and third-party components.",
  },
  {
    question: 'Is confidentiality in place when I submit an enquiry?',
    answer:
      'Submitting this form does not create a confidentiality agreement. Protected information is covered by an NDA or the partnership agreement before it is shared.',
  },
  {
    question: 'Do partnerships require exclusivity?',
    answer:
      'No. Partnerships are non-exclusive by default. Exclusive arrangements may be negotiated in specific cases under a formal written agreement.',
  },
  {
    question: 'What about maintenance, ongoing support and defect correction?',
    answer:
      'Maintenance, ongoing support and post-handover defect correction are defined for each engagement and, depending on the model, provided directly by Cauders or through the partner.',
  },
];
