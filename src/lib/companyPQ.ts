/** Company past-question landing pages under /past-questions/<slug>. */
export type CompanyPQ = {
  name: string; match: RegExp; jobsLike: string[]; industryHref: { href: string; label: string };
  intro: string; about: string; stages: { h: string; p: string }[]; faqs: { q: string; a: string }[]; relatedMatch?: RegExp; note?: string;
};

const DOWNLOAD_FAQ = { q: "How do I download the past questions?", a: "Open any past question set on this page, enter your name, email address and phone number, and the PDF downloads straight away." };

export const COMPANY_PQ: Record<string, CompanyPQ> = {
  deloitte: {
    name: "Deloitte", match: /deloitte/i, jobsLike: ["deloitte"], industryHref: { href: "/graduate-trainee-jobs", label: "Graduate trainee jobs" },
    intro: "Preparing for the Deloitte Nigeria graduate trainee or entry-level aptitude test? Download Deloitte past questions and answers as PDFs, see what each stage of the recruitment usually covers, and practise under time pressure.",
    about: "Deloitte is one of the Big Four professional services firms, offering audit and assurance, tax, consulting, risk advisory and financial advisory services. Its Nigerian graduate recruitment is competitive, and candidates who pass the online aptitude test are usually invited to interviews or an assessment centre.",
    stages: [
      { h: "Online application", p: "Apply through Deloitte's official careers website with your CV and academic details. Most entry-level roles ask for a good first degree and completed NYSC or an exemption letter." },
      { h: "Aptitude test", p: "Usually timed numerical, verbal and logical reasoning questions. Speed with percentages, ratios and reading tables matters as much as accuracy." },
      { h: "Interviews and assessment", p: "Competency and technical interviews, and in some years group exercises or case studies, testing communication, teamwork and business awareness." },
    ],
    faqs: [
      { q: "What is in the Deloitte aptitude test in Nigeria?", a: "Candidates report timed numerical, verbal and logical reasoning sections. The exact format can change from year to year, so practise all three types." },
      { q: "Does Deloitte repeat past questions?", a: "Exact questions are rarely repeated, but the question types, difficulty and time limits stay similar, which is why practising past questions helps." },
      DOWNLOAD_FAQ,
    ],
  },
  nnpc: {
    name: "NNPC", match: /\bnnpc\b/i, jobsLike: ["nnpc"], industryHref: { href: "/oil-and-gas-jobs-in-nigeria", label: "Oil and gas jobs" },
    intro: "Get ready for the NNPC graduate trainee and recruitment aptitude test. Download NNPC past questions and answers as PDFs, learn what the test usually covers and how the recruitment works.",
    about: "NNPC Limited is Nigeria's national oil company, working across oil and gas exploration, refining, gas and power, and retail. Its graduate and experienced-hire recruitment attracts very large numbers of applicants, so the computer-based aptitude test is the main filter.",
    stages: [
      { h: "Online application", p: "NNPC announces recruitment on its official website and social media. Apply only through the official portal: NNPC never charges a fee to apply." },
      { h: "Computer-based aptitude test", p: "Usually numerical reasoning, verbal reasoning and general knowledge, sometimes with questions on the oil and gas industry and current affairs." },
      { h: "Interviews and screening", p: "Shortlisted candidates attend interviews and document verification. Technical roles may include a technical assessment." },
    ],
    faqs: [
      { q: "What is in the NNPC aptitude test?", a: "Candidates report numerical and verbal reasoning, general knowledge and current affairs, with some questions about NNPC and the oil and gas industry." },
      { q: "Is NNPC recruitment free?", a: "Yes. Genuine NNPC recruitment never asks for payment. Ignore anyone who asks for money to secure a job or a test slot." },
      DOWNLOAD_FAQ,
    ],
  },
  kpmg: {
    name: "KPMG", match: /\bk(pm|mp)g\b/i, jobsLike: ["kpmg"], industryHref: { href: "/graduate-trainee-jobs", label: "Graduate trainee jobs" },
    intro: "Preparing for the KPMG Nigeria graduate trainee aptitude test? Download KPMG past questions and answers as PDFs, see what the recruitment usually involves, and practise for each section.",
    about: "KPMG is one of the Big Four professional services firms, providing audit, tax and advisory services. In Nigeria it recruits graduate trainees across its audit, tax and advisory practices, with an online aptitude test followed by interviews.",
    stages: [
      { h: "Online application", p: "Apply on KPMG's official careers website. Entry-level roles typically ask for a good first degree and completed NYSC or an exemption letter." },
      { h: "Aptitude test", p: "Usually timed numerical, verbal and logical or abstract reasoning. Some years include an essay or written exercise." },
      { h: "Interviews and assessment centre", p: "Competency interviews and, in some years, group exercises or presentations that test communication and business awareness." },
    ],
    faqs: [
      { q: "What is in the KPMG aptitude test?", a: "Candidates report numerical, verbal and logical reasoning sections under strict time limits, and sometimes a written essay." },
      { q: "How should I prepare for KPMG's test?", a: "Practise timed numerical questions (percentages, ratios, data tables), verbal true/false/cannot-say questions and number or shape series. Two to four weeks of daily practice works for most candidates." },
      DOWNLOAD_FAQ,
    ],
  },
  "first-bank": {
    name: "First Bank", match: /first ?bank/i, jobsLike: ["first bank", "firstbank"], industryHref: { href: "/bank-jobs-in-nigeria", label: "Bank jobs" },
    intro: "Get ready for the First Bank of Nigeria graduate trainee and entry-level aptitude test. Download First Bank past questions and answers as PDFs, learn the recruitment stages and how to prepare.",
    about: "First Bank of Nigeria (FirstBank) is one of Nigeria's oldest and largest commercial banks. It recruits graduates into entry-level and trainee programmes, with an online aptitude test, interviews and training before placement.",
    stages: [
      { h: "Online application", p: "Apply on FirstBank's official careers website. Most entry-level roles ask for a good first degree and completed NYSC." },
      { h: "Aptitude test", p: "Usually numerical, verbal and logical reasoning, sometimes with general knowledge and banking questions." },
      { h: "Interviews and training", p: "Shortlisted candidates attend interviews. Successful candidates usually go through a training programme before placement." },
    ],
    faqs: [
      { q: "What is in the First Bank aptitude test?", a: "Candidates report numerical, verbal and logical reasoning sections, sometimes with general knowledge and banking questions." },
      { q: "Can I apply to First Bank during NYSC?", a: "Most entry-level roles ask for your NYSC discharge or exemption certificate. Check the requirements in each advert." },
      DOWNLOAD_FAQ,
    ],
  },
  "diamond-bank": {
    name: "Diamond Bank", match: /diamond ?bank/i, relatedMatch: /access ?bank/i, jobsLike: ["access bank"], industryHref: { href: "/bank-jobs-in-nigeria", label: "Bank jobs" },
    note: "Diamond Bank merged with Access Bank in 2019. Its past questions are still useful practice for Access Bank and other Nigerian bank aptitude tests, which use similar formats.",
    intro: "Download Diamond Bank graduate trainee past questions and answers as PDFs. They are good practice for Access Bank and other Nigerian bank aptitude tests, which use similar question types.",
    about: "Diamond Bank was a Nigerian commercial bank that merged with Access Bank in 2019. Its graduate trainee tests covered the same areas most Nigerian banks still test today, so its past questions remain useful practice.",
    stages: [
      { h: "Numerical reasoning", p: "Percentages, ratios, interest, profit and loss, and reading data from tables and charts under time pressure." },
      { h: "Verbal reasoning", p: "Short passages with true, false or cannot-say statements, plus comprehension and grammar." },
      { h: "Logical reasoning", p: "Number and letter series, odd one out and pattern questions that test how quickly you spot rules." },
    ],
    faqs: [
      { q: "Does Diamond Bank still exist?", a: "No. Diamond Bank merged with Access Bank in 2019. Graduate recruitment now runs through Access Bank." },
      { q: "Are Diamond Bank past questions still useful?", a: "Yes. Nigerian bank aptitude tests use very similar numerical, verbal and logical reasoning questions, so these sets are good practice for Access Bank and other banks." },
      DOWNLOAD_FAQ,
    ],
  },
};
export const isCompanyPQ = (s: string) => s in COMPANY_PQ;
