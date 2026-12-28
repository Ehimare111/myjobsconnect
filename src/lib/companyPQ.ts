/** Company past-question landing pages under /past-questions/<slug>. */
export type CompanyPQ = {
  name: string; match: RegExp; jobsLike: string[]; industryHref: { href: string; label: string };
  intro: string; about: string; stages: { h: string; p: string }[]; faqs: { q: string; a: string }[]; relatedMatch?: RegExp; note?: string;
  /** Overrides for pages that aren't about one company. */
  title?: string; aboutHeading?: string; stagesHeading?: string; downloadsHeading?: string; linkLabel?: string; tips?: { s: string; t: string }[];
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
  uba: {
    name: "UBA", match: /\buba\b|united bank for africa/i, jobsLike: ["uba", "united bank for africa"], industryHref: { href: "/bank-jobs-in-nigeria", label: "Bank jobs" },
    intro: "Preparing for the UBA (United Bank for Africa) graduate trainee aptitude test? Download UBA past questions and answers as PDFs, see what each stage of the recruitment usually covers, and practise under time pressure.",
    about: "United Bank for Africa (UBA) is one of Nigeria's largest banks, with operations across Africa and beyond. It recruits graduates through its Graduate Management Accelerated Programme (GMAP) and other entry-level roles, with an online aptitude test, interviews and training at the UBA Academy.",
    stages: [
      { h: "Online application", p: "Apply on UBA's official careers website. Graduate roles usually ask for a good first degree and completed NYSC or an exemption letter." },
      { h: "Aptitude test", p: "Usually timed numerical, verbal and logical reasoning, sometimes with general knowledge and banking questions." },
      { h: "Interviews and training", p: "Shortlisted candidates attend interviews. Successful candidates usually train at the UBA Academy before placement." },
    ],
    faqs: [
      { q: "What is in the UBA aptitude test?", a: "Candidates report timed numerical, verbal and logical reasoning sections, sometimes with general knowledge and questions about banking and UBA." },
      { q: "What is the UBA GMAP?", a: "The Graduate Management Accelerated Programme is UBA's entry-level programme for fresh graduates. It includes training at the UBA Academy before placement in the bank." },
      DOWNLOAD_FAQ,
    ],
  },
  "zenith-bank": {
    name: "Zenith Bank", match: /zenith/i, jobsLike: ["zenith"], industryHref: { href: "/bank-jobs-in-nigeria", label: "Bank jobs" },
    intro: "Get ready for the Zenith Bank graduate trainee and entry-level aptitude test. Download Zenith Bank past questions and answers as PDFs, learn the recruitment stages and how to prepare.",
    about: "Zenith Bank is one of Nigeria's largest commercial banks by assets and profit. It recruits graduates into entry-level and trainee roles, with an aptitude test, interviews and training before placement.",
    stages: [
      { h: "Online application", p: "Apply on Zenith Bank's official careers website. Most entry-level roles ask for a good first degree and completed NYSC." },
      { h: "Aptitude test", p: "Usually numerical, verbal and logical reasoning, sometimes with general knowledge, current affairs and banking questions." },
      { h: "Interviews and training", p: "Shortlisted candidates attend one or more interviews. Successful candidates usually go through training before placement." },
    ],
    faqs: [
      { q: "What is in the Zenith Bank aptitude test?", a: "Candidates report numerical, verbal and logical reasoning sections, sometimes with general knowledge, current affairs and banking questions." },
      { q: "Can I apply to Zenith Bank during NYSC?", a: "Most entry-level roles ask for your NYSC discharge or exemption certificate. Check the requirements in each advert." },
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
COMPANY_PQ["study-packs"] = {
  name: "Study packs", match: /gmat|dragnet|work ?force/i, jobsLike: ["workforce"], industryHref: { href: "/graduate-trainee-jobs", label: "Graduate trainee jobs" },
  title: "Interview Study Packs {year}: GMAT, Dragnet and Workforce Past Questions (PDF)",
  linkLabel: "GMAT, Dragnet and Workforce study packs",
  downloadsHeading: "GMAT, Dragnet and Workforce study packs (PDF)",
  intro: "Download GMAT, Dragnet and Workforce past questions in one place. These study packs cover the numerical, verbal and logical reasoning questions used in most Nigerian graduate trainee aptitude tests, so you can study and prepare properly before your test and interview.",
  aboutHeading: "How to study and prepare before an interview",
  about: "Most graduate trainee and entry-level jobs in Nigeria start with an aptitude test, then one or more interviews. The candidates who succeed rarely rely on talent alone: they study the question types, practise under time pressure and prepare their interview answers well before the day. Study packs like GMAT, Dragnet and Workforce past questions give you hundreds of realistic practice questions, so the real test feels familiar. Start at least two to four weeks before your test, study a little every day, and mix timed practice with reviewing every question you got wrong. As the interview gets closer, switch from practice questions to researching the employer and rehearsing your answers out loud.",
  stagesHeading: "What's in each study pack",
  stages: [
    { h: "GMAT questions", p: "GMAT-style quantitative and verbal questions: arithmetic, algebra, data sufficiency, reading comprehension and critical reasoning. Many employers and test providers use similar questions to test graduates." },
    { h: "Dragnet past questions", p: "Practice sets in the style of tests run by Dragnet Solutions, a Nigerian recruitment testing firm used by many banks and companies: numerical, verbal and abstract reasoning." },
    { h: "Workforce past questions", p: "Practice sets in the style of Workforce Group assessments, used by many Nigerian employers for graduate and experienced-hire recruitment: numerical, verbal and logical reasoning." },
  ],
  tips: [
    { s: "Start early.", t: "Give yourself two to four weeks. Short daily study sessions beat one long session the night before." },
    { s: "Practise under real time limits.", t: "Most aptitude tests allow under a minute per question. Time every practice set." },
    { s: "Review every mistake.", t: "Work out why each wrong answer was wrong. The same traps come up again and again." },
    { s: "Master the basics.", t: "Percentages, ratios, averages and percentage change appear in almost every numerical section." },
    { s: "Research the employer.", t: "Learn its products, values, competitors and recent news. Interviewers often ask why you want to work there." },
    { s: "Prepare and rehearse your stories.", t: "Have 5 to 6 examples from school, NYSC or work, each told as Situation, Task, Action and Result, and practise saying them out loud." },
    { s: "Get the logistics right.", t: "Confirm the venue or link, test your internet and device for online tests, sleep well and arrive early." },
  ],
  faqs: [
    { q: "What are Dragnet and Workforce tests?", a: "Dragnet and Workforce are Nigerian recruitment and assessment firms that run aptitude tests for many banks and companies. Their tests usually cover numerical, verbal and logical or abstract reasoning under time limits." },
    { q: "Why practise GMAT questions for a job test?", a: "GMAT quantitative and verbal questions are similar to the numerical and verbal reasoning in many Nigerian aptitude tests, and they are good practice for speed and accuracy." },
    { q: "How long should I study before an aptitude test or interview?", a: "Two to four weeks of regular, timed practice is enough for most candidates. Spend the last few days researching the employer and rehearsing interview answers." },
    DOWNLOAD_FAQ,
  ],
};

export const companyPQLabel = (slug: string) => COMPANY_PQ[slug].linkLabel ?? `${COMPANY_PQ[slug].name} past questions`;
export const isCompanyPQ = (s: string) => s in COMPANY_PQ;
