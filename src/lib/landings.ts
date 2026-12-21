import type { PartnerQuery } from "@/lib/partners";

export type LandingConfig = {
  /** Heading and page title. {year} becomes the current year. */
  h1: string;
  /** Short label for links and the home page's popular searches. */
  label: string;
  description: string;
  intro: string;
  /** PostgREST "or" filter choosing our own matching live jobs. */
  jobFilter: string;
  partner: PartnerQuery;
  tips: { title: string; intro: string; items: { strong: string; text: string; link?: { href: string; label: string } }[] };
  faqs: { q: string; a: string }[];
  related: string[];
  /** Industry or city tiles on the home page that should open this page. */
  industry?: string;
  city?: string;
};

const CV = { href: "/cv-writing", label: "Get help with your CV." };
const NEVER_PAY = { strong: "Never pay an employer directly.", text: "Genuine employers don't charge candidates training, uniform or \u201cprocessing\u201d fees. Report any employer or agent who asks." };
const FREE_FAQ = { q: "Should I pay an employer to get a job?", a: "No. Genuine employers don't ask candidates for money for interviews, training, uniforms or offer letters. If an employer or agent asks you to pay them, report it to us." };

export const LANDINGS: Record<string, LandingConfig> = {
  "graduate-trainee-jobs": {
    h1: "Graduate trainee jobs in Nigeria {year}",
    label: "Graduate trainee jobs",
    description: "Latest graduate trainee programmes and entry-level jobs in Nigeria for {year}: banks, oil and gas, FMCG, telecoms, consulting and government.",
    intro: "The latest graduate trainee programmes, management trainee schemes and entry-level roles for fresh graduates and NYSC members across Nigeria. Updated every day,.",
    jobFilter: "level.eq.Graduate trainee,title.ilike.%graduate%,title.ilike.%trainee%",
    partner: { keywords: "graduate trainee", location: "Nigeria" },
    tips: {
      title: "Getting a graduate trainee role in {year}",
      intro: "Graduate trainee places are some of the most competitive jobs in Nigeria, with thousands of applicants for a few dozen spots. A few things make a real difference:",
      items: [
        { strong: "Apply early.", text: "Many programmes close as soon as they have enough applicants, sometimes within days." },
        { strong: "Keep your CV to two pages", text: "and put your degree, class of degree, NYSC status and any internships at the top.", link: CV },
        { strong: "Practise aptitude tests.", text: "Most employers screen with timed numerical, verbal and logical reasoning tests.", link: { href: "/past-questions/graduate-trainee", label: "Try our graduate trainee past questions." } },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What is a graduate trainee programme?", a: "A graduate trainee programme is a structured entry-level job for recent graduates. You are trained across different parts of the business, often for 6 to 24 months, before moving into a permanent role. Banks, oil and gas companies, FMCGs, telecoms and consulting firms in Nigeria run them every year." },
      { q: "Who can apply for graduate trainee jobs in Nigeria?", a: "Most programmes want a first degree (often a minimum of second class lower), completed NYSC or an exemption letter, and an age limit of around 26 to 28. Each employer sets its own rules, so read the requirements on every job carefully." },
      { q: "When do graduate trainee applications open in {year}?", a: "Many large employers open applications between January and April, with a second wave from August to October. Others recruit all year round. Check this page often, because the best programmes close quickly." },
      { q: "How do I prepare for the graduate trainee aptitude test?", a: "Most tests cover numerical reasoning, verbal reasoning and logical reasoning, timed. Practise with past questions, work on speed, and read up on the company before the interview." },
      FREE_FAQ,
    ],
    related: ["nysc-jobs", "internship-jobs-in-nigeria", "bank-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja", "remote-jobs-in-nigeria"],
  },

  "remote-jobs-in-nigeria": {
    h1: "Remote jobs in Nigeria {year}",
    label: "Remote jobs",
    description: "Remote and work-from-home jobs open to people in Nigeria: tech, customer support, sales, writing, admin and more. Updated daily.",
    intro: "Work-from-home and remote jobs you can do from anywhere in Nigeria, with Nigerian and international employers. New openings every day, from tech and customer support to writing, sales and admin.",
    jobFilter: "city.eq.Remote,title.ilike.%remote%,title.ilike.%work from home%",
    partner: { keywords: "remote", location: "Nigeria" },
    city: "Remote",
    tips: {
      title: "Landing a remote job from Nigeria",
      intro: "Remote roles attract applicants from everywhere, so you need to stand out and show you can work on your own:",
      items: [
        { strong: "Show reliable setup.", text: "Mention your power backup and internet arrangements. Employers worry about both." },
        { strong: "Highlight independent work.", text: "Projects you ran on your own, deadlines you met and tools you use (Google Workspace, Slack, Zoom, Trello)." },
        { strong: "Tailor your CV for each role", text: "and keep it to one or two pages.", link: CV },
        { strong: "Watch for remote job scams.", text: "Be wary of anyone who pays before you start, asks you to buy equipment, or wants your bank login. Real employers never do." },
      ],
    },
    faqs: [
      { q: "Can I get a remote job in Nigeria with no experience?", a: "Yes. Customer support, virtual assistant, data entry, sales development and content writing roles often take beginners. A clear CV and a short portfolio or sample of your work help a lot." },
      { q: "How are remote workers in Nigeria paid?", a: "Nigerian employers usually pay into your local bank account. International employers often pay through services such as Payoneer, Deel or bank transfer, in naira or a foreign currency. Agree the details in writing before you start." },
      { q: "What skills are in demand for remote jobs?", a: "Software development, data analysis, digital marketing, design, customer support, project management and writing are the most common. Good written English and reliable internet matter for all of them." },
      FREE_FAQ,
    ],
    related: ["jobs-in-lagos", "jobs-in-abuja", "graduate-trainee-jobs", "internship-jobs-in-nigeria", "ngo-jobs-in-nigeria"],
  },

  "jobs-in-lagos": {
    h1: "Jobs in Lagos {year}",
    label: "Jobs in Lagos",
    description: "Latest jobs in Lagos, Nigeria: banking, tech, sales, oil and gas, FMCG, admin and more in Ikeja, Victoria Island, Lekki and across Lagos.",
    intro: "The latest vacancies in Lagos, Nigeria's commercial capital, from Ikeja and Victoria Island to Lekki, Yaba and Apapa. Banking, tech, sales, FMCG, logistics, admin and more, updated every day.",
    jobFilter: "city.eq.Lagos",
    partner: { keywords: "", location: "Lagos, Nigeria" },
    city: "Lagos",
    tips: {
      title: "Job hunting in Lagos",
      intro: "Lagos has more openings than anywhere else in Nigeria, and more competition too. A few tips:",
      items: [
        { strong: "Think about the commute.", text: "Check where the office is before you apply. A role on the Island can mean hours of traffic from the Mainland, so factor it into your decision." },
        { strong: "Apply to fewer, better-matched jobs.", text: "A CV written for the role beats fifty copies of the same one.", link: CV },
        { strong: "Check the employer.", text: "Look up the company and its address before attending an interview, and meet in an office, not a hotel or private home." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "Which industries hire the most in Lagos?", a: "Banking and finance, technology and startups, FMCG and manufacturing, logistics, sales, media and hospitality all hire heavily in Lagos." },
      { q: "Where are most jobs in Lagos located?", a: "Many offices are in Victoria Island, Ikoyi, Lekki and Ikeja, with factories and logistics around Apapa, Agbara, Ikorodu and Ojota. Each listing shows its exact location where the employer has given it." },
      FREE_FAQ,
    ],
    related: ["jobs-in-victoria-island", "jobs-in-abuja", "jobs-in-port-harcourt", "jobs-in-benin-city", "bank-jobs-in-nigeria", "graduate-trainee-jobs", "remote-jobs-in-nigeria"],
  },

  "jobs-in-victoria-island": {
    h1: "Jobs in Victoria Island, Lagos {year}",
    label: "Victoria Island jobs",
    description: "Latest jobs in Victoria Island (VI), Lagos: banking, oil and gas, consulting, tech, law, admin and hospitality roles. Updated daily.",
    intro: "The latest vacancies in Victoria Island, Lagos, home to the head offices of many banks, oil and gas companies, consulting and law firms, embassies, tech companies and hotels. Updated every day.",
    jobFilter: "town.ilike.%victoria island%,street_address.ilike.%victoria island%,title.ilike.%victoria island%,description.ilike.%victoria island%",
    partner: { keywords: "", location: "Victoria Island, Lagos" },
    tips: {
      title: "Getting a job in Victoria Island",
      intro: "VI employers are often corporate head offices with structured hiring, and they see a lot of applicants. To stand out:",
      items: [
        { strong: "Plan your commute.", text: "Getting to VI from the Mainland can take hours. Check the office address and the working hours, and be ready to explain how you'll get there on time." },
        { strong: "Present a polished CV.", text: "Corporate recruiters skim quickly, so keep it to two pages with your strongest results at the top.", link: CV },
        { strong: "Dress and prepare for corporate interviews.", text: "Read up on the company, its recent news and its clients before you go." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What kinds of companies are in Victoria Island?", a: "Banks and financial firms, oil and gas companies, consulting, law and accounting firms, embassies and consulates, tech companies, hotels and restaurants." },
      { q: "Is VI the same as Lagos Island?", a: "No. Victoria Island is next to Lagos Island and Ikoyi, but it is a separate area. Many listings also mention nearby Ikoyi, Oniru and Lekki Phase 1." },
      { q: "Are there entry-level jobs in Victoria Island?", a: "Yes. Front desk, customer service, admin, sales, hospitality and graduate trainee roles regularly open in VI." },
      FREE_FAQ,
    ],
    related: ["jobs-in-lagos", "bank-jobs-in-nigeria", "oil-and-gas-jobs-in-nigeria", "graduate-trainee-jobs", "nysc-jobs"],
  },

  "jobs-in-abuja": {
    h1: "Jobs in Abuja {year}",
    label: "Jobs in Abuja",
    description: "Latest jobs in Abuja (FCT): NGO, government, banking, tech, admin, consulting and more. Updated daily.",
    intro: "The latest vacancies in Abuja and the Federal Capital Territory. Government agencies, NGOs, embassies, consulting firms, banks and tech companies all hire here, and new jobs are added every day.",
    jobFilter: "city.eq.Abuja",
    partner: { keywords: "", location: "Abuja, Nigeria" },
    city: "Abuja",
    tips: {
      title: "Job hunting in Abuja",
      intro: "Abuja's job market leans towards government, development work and professional services. To stand out:",
      items: [
        { strong: "Show relevant experience clearly.", text: "NGO and consulting roles often ask for specific years of experience and skills such as monitoring and evaluation, report writing or proposal writing. Put them near the top of your CV.", link: CV },
        { strong: "Apply through official channels.", text: "For government jobs, use the agency's own website (ending in .gov.ng) or a listing like ours that links to the employer.", link: { href: "/federal-government-jobs", label: "See government jobs." } },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "Which employers hire the most in Abuja?", a: "Federal ministries and agencies, NGOs and international organisations, embassies, consulting firms, banks, telecoms and construction companies." },
      { q: "Are there entry-level jobs in Abuja?", a: "Yes. Admin, customer service, sales, programme assistant and graduate trainee roles regularly open in Abuja." },
      FREE_FAQ,
    ],
    related: ["ngo-jobs-in-nigeria", "federal-government-jobs", "jobs-in-lagos", "graduate-trainee-jobs", "remote-jobs-in-nigeria"],
  },

  "jobs-in-port-harcourt": {
    h1: "Jobs in Port Harcourt {year}",
    label: "Jobs in Port Harcourt",
    description: "Latest jobs in Port Harcourt, Rivers State: oil and gas, engineering, banking, logistics, sales and more. Updated daily.",
    intro: "The latest vacancies in Port Harcourt and across Rivers State. As the heart of Nigeria's oil and gas industry, Port Harcourt has strong demand for engineers, technicians and support staff, alongside banking, sales and logistics roles.",
    jobFilter: "city.eq.\"Port Harcourt\"",
    partner: { keywords: "", location: "Port Harcourt, Nigeria" },
    city: "Port Harcourt",
    tips: {
      title: "Job hunting in Port Harcourt",
      intro: "Many Port Harcourt roles are with oil and gas operators and their contractors. To improve your chances:",
      items: [
        { strong: "List your certifications.", text: "Safety and technical certificates (such as HSE levels, NEBOSH, or trade certifications) are often required. Put them near the top of your CV.", link: CV },
        { strong: "Look beyond the big operators.", text: "Service companies, contractors and suppliers hire far more people than the operators themselves." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What jobs are most common in Port Harcourt?", a: "Oil and gas, engineering, maintenance, logistics, banking, sales and hospitality roles are the most common." },
      { q: "Do I need oil and gas experience to work in Port Harcourt?", a: "No. Banks, retailers, schools, hospitals and logistics firms all hire in Port Harcourt too." },
      FREE_FAQ,
    ],
    related: ["oil-and-gas-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja", "jobs-in-benin-city", "graduate-trainee-jobs"],
  },

  "jobs-in-benin-city": {
    h1: "Jobs in Benin City {year}",
    label: "Jobs in Benin City",
    description: "Latest jobs in Benin City, Edo State: teaching, health, banking, sales, oil and gas, admin, driver and more in GRA, Ugbowo, Ring Road, Sapele Road and across Benin. Updated daily.",
    intro: "The latest vacancies in Benin City and across Edo State, from GRA, Ring Road and Sapele Road to Ugbowo, Uselu, Ikpoba Hill and Airport Road. Teaching, health, banking, sales, oil and gas, logistics, admin and more, updated every day.",
    jobFilter: "city.eq.\"Benin City\"",
    partner: { keywords: "", location: "Benin City, Nigeria" },
    city: "Benin City",
    tips: {
      title: "Job hunting in Benin City",
      intro: "Benin City has a steady flow of jobs in schools, hospitals, trading, banking and services, and employers here often hire through people they trust. A few tips:",
      items: [
        { strong: "Show you know the city.", text: "For sales, delivery and field roles, say which parts of Benin you know well, such as Ugbowo, Uselu, Sapele Road or Ikpoba Hill." },
        { strong: "Tailor your CV.", text: "Teaching, nursing and technical roles in Benin often ask for specific licences and certificates. Put them near the top.", link: CV },
        { strong: "Be careful with jobs abroad.", text: "Offers of work in Europe or the Middle East that ask you to pay an agent, or to travel by road, are often trafficking scams. Check with NAPTIP before you go anywhere." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "Which industries hire the most in Benin City?", a: "Education, health care, banking and finance, trading and sales, oil and gas services, transport and logistics, hospitality, agro-processing and government all hire regularly in Benin City." },
      { q: "Where are most jobs in Benin City located?", a: "Many offices, banks and shops are around Ring Road (King's Square), Akpakpava, Mission Road, Sapele Road, Airport Road and the GRA. The University of Benin and UBTH draw jobs to Ugbowo, while markets, warehouses and transport parks are spread across Uselu, New Benin, Ikpoba Hill and the major highways. Each listing shows its exact location where the employer has given it." },
      FREE_FAQ,
    ],
    related: ["jobs-in-lagos", "jobs-in-port-harcourt", "jobs-in-abuja", "oil-and-gas-jobs-in-nigeria", "transport-and-logistics-jobs-in-nigeria", "graduate-trainee-jobs"],
  },

  "nysc-jobs": {
    h1: "NYSC and corps member jobs {year}",
    label: "NYSC / corper jobs",
    description: "Jobs open to NYSC corps members and recent NYSC graduates in Nigeria: graduate trainee programmes, entry-level roles and places of primary assignment.",
    intro: "Jobs and programmes open to serving corps members and those who have just finished NYSC, from graduate trainee schemes to entry-level roles that welcome corpers. Updated every day.",
    jobFilter: "title.ilike.%nysc%,title.ilike.%corper%,title.ilike.%corps member%,description.ilike.%corps member%,description.ilike.%nysc%",
    partner: { keywords: "NYSC", location: "Nigeria" },
    tips: {
      title: "Making the most of your service year",
      intro: "Your service year is a good time to build experience and line up your first job:",
      items: [
        { strong: "Ask for a useful place of primary assignment.", text: "Where you can, choose an organisation that builds skills for the career you want." },
        { strong: "Start applying before you pass out.", text: "Many graduate trainee programmes accept applications from serving corps members who will finish before the start date.", link: { href: "/graduate-trainee-jobs", label: "See graduate trainee jobs." } },
        { strong: "Get your CV ready early.", text: "Include your NYSC dates and state of deployment.", link: CV },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "Can a serving corps member apply for a job?", a: "Yes. Many employers accept applications from corps members, especially those finishing within a few months. Check each listing's requirements." },
      { q: "Do employers ask for an NYSC certificate?", a: "Most full-time roles for graduates ask for your discharge certificate or an exemption letter. Some will accept proof that you are currently serving." },
      FREE_FAQ,
    ],
    related: ["graduate-trainee-jobs", "internship-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja", "remote-jobs-in-nigeria"],
  },

  "internship-jobs-in-nigeria": {
    h1: "Internships and SIWES placements in Nigeria {year}",
    label: "Internships & SIWES",
    description: "Internships, SIWES/IT placements and industrial training opportunities for students and recent graduates in Nigeria. Updated daily.",
    intro: "Internships, SIWES and industrial training (IT) placements for university and polytechnic students, plus paid internships for recent graduates. A great way to build experience before your first full-time role.",
    jobFilter: "job_type.eq.Internship,title.ilike.%intern%,title.ilike.%siwes%,title.ilike.%industrial training%",
    partner: { keywords: "internship", location: "Nigeria" },
    tips: {
      title: "Getting an internship or SIWES placement",
      intro: "Placements fill fast, especially in Lagos and Abuja. A few things help:",
      items: [
        { strong: "Start early.", text: "Begin looking two to three months before your placement is due to start." },
        { strong: "Use a simple one-page CV", text: "with your course, level, relevant modules and any projects or volunteer work.", link: CV },
        { strong: "Bring your school letter.", text: "Most SIWES placements need an introduction letter from your institution." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What is SIWES?", a: "SIWES (the Students Industrial Work Experience Scheme) is the industrial training placement many Nigerian university and polytechnic students do as part of their course, usually for three to twelve months." },
      { q: "Are internships in Nigeria paid?", a: "Some are and some aren't. Many SIWES placements pay a small stipend or none, while graduate internships are usually paid. Each listing shows the pay where the employer has given it." },
      FREE_FAQ,
    ],
    related: ["graduate-trainee-jobs", "nysc-jobs", "remote-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja"],
  },

  "federal-government-jobs": {
    h1: "Federal government and civil service jobs {year}",
    label: "Government jobs",
    description: "Federal government, state government and civil service recruitment in Nigeria: ministries, agencies and parastatals. Practise with civil service past questions too.",
    intro: "Recruitment by federal and state ministries, agencies and parastatals across Nigeria, plus civil service openings. Always apply through the official channel shown on each listing.",
    jobFilter: "industry.eq.Government,title.ilike.%recruitment%,title.ilike.%federal%,title.ilike.%civil service%",
    partner: { keywords: "government recruitment", location: "Nigeria" },
    industry: "Government",
    tips: {
      title: "Applying for government jobs safely",
      intro: "Government recruitment attracts a lot of fake adverts. Protect yourself:",
      items: [
        { strong: "Use official portals only.", text: "Genuine federal recruitment portals end in .gov.ng. Be careful with look-alike sites and WhatsApp links." },
        { strong: "Never pay for a form or a “slot”.", text: "Federal recruitment is free. Anyone selling forms, slots or guaranteed places is running a scam." },
        { strong: "Prepare for the computer-based test.", text: "Most agencies screen with a CBT on general knowledge, current affairs, English and aptitude.", link: { href: "/past-questions/civil-service", label: "Practise with civil service past questions." } },
      ],
    },
    faqs: [
      { q: "How do I apply for federal government jobs in Nigeria?", a: "Each ministry or agency announces its recruitment and opens an official online portal, usually on a website ending in .gov.ng. Follow the link on the listing, fill in the form and keep your login details safe." },
      { q: "What is in the civil service recruitment test?", a: "Most tests cover general knowledge, current affairs, English language and numerical or verbal aptitude. Practise with past questions and time yourself." },
      { q: "Do I need to pay for government job forms?", a: "No. Federal government recruitment is free. Anyone asking for payment for a form, slot or appointment letter is a scammer." },
    ],
    related: ["jobs-in-abuja", "ngo-jobs-in-nigeria", "graduate-trainee-jobs", "nysc-jobs"],
  },

  "bank-jobs-in-nigeria": {
    h1: "Bank jobs in Nigeria {year}",
    label: "Bank jobs",
    description: "Latest bank and finance jobs in Nigeria: graduate trainee programmes, customer service, sales, relationship management, accounting and fintech roles.",
    intro: "Jobs with Nigerian banks, microfinance banks, fintechs and finance firms: graduate trainee programmes, customer service, sales, relationship management, operations, risk and accounting roles.",
    jobFilter: "industry.eq.\"Banking & Finance\",title.ilike.%bank%",
    partner: { keywords: "bank", location: "Nigeria" },
    industry: "Banking & Finance",
    tips: {
      title: "Getting into banking in Nigeria",
      intro: "Banking roles are popular and competitive. These help:",
      items: [
        { strong: "Prepare for aptitude tests.", text: "Most banks screen graduate applicants with timed numerical and verbal reasoning tests.", link: { href: "/past-questions/graduate-trainee", label: "Practise with past questions." } },
        { strong: "Show your numbers.", text: "Sales and relationship roles care about targets you've met. Put figures on your CV.", link: CV },
        { strong: "Consider fintechs and microfinance banks.", text: "They hire often and can be a great first step into finance." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What qualifications do I need to work in a Nigerian bank?", a: "Most entry roles want a first degree or HND, completed NYSC, and strong communication skills. Accounting, finance and economics degrees help but aren't always required." },
      { q: "Do banks in Nigeria hire contract staff?", a: "Yes. Many customer service, sales and teller roles are filled through outsourcing firms on contract, sometimes leading to permanent roles." },
      FREE_FAQ,
    ],
    related: ["graduate-trainee-jobs", "jobs-in-lagos", "jobs-in-abuja", "remote-jobs-in-nigeria"],
  },

  "transport-and-logistics-jobs-in-nigeria": {
    h1: "Transport and driver jobs in Nigeria {year}",
    label: "Transport & driver jobs",
    description: "Latest transport, driver, dispatch rider and logistics jobs in Nigeria: drivers, fleet supervisors, dispatch riders, transport officers and logistics coordinators in Lagos, Abuja, Benin City and beyond.",
    intro: "The latest transport jobs across Nigeria: car and truck drivers, dispatch riders, fleet supervisors, transport officers, logistics coordinators and warehouse staff, with employers in Lagos, Abuja, Benin City and every state. Updated every day.",
    jobFilter: "industry.eq.Transport,title.ilike.%driver%,title.ilike.%dispatch%,title.ilike.%fleet%,title.ilike.%transport%,title.ilike.%logistics%",
    partner: { keywords: "driver", location: "Nigeria" },
    industry: "Transport",
    tips: {
      title: "Getting a transport or driving job",
      intro: "Employers want drivers and transport staff they can trust with their vehicles, goods and people. Stand out by showing:",
      items: [
        { strong: "A valid licence.", text: "Keep your driver's licence (and any LASDRI, FRSC or commercial permits) current, and mention the class on your CV." },
        { strong: "A clean record and good references.", text: "Note years of accident-free driving and include a past employer who can vouch for you." },
        { strong: "Knowledge of the routes.", text: "Say which cities and routes you know well. For dispatch roles, mention your own bike or knowledge of delivery apps.", link: CV },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What do I need to apply for a driver job in Nigeria?", a: "Usually a valid driver's licence, some years of driving experience, a guarantor and references. Company and executive driver roles may also ask for a minimum of SSCE and good knowledge of the city." },
      { q: "How much do drivers earn in Nigeria?", a: "It varies by employer, city and vehicle. Each listing shows the monthly salary in naira where the employer has given it." },
      { q: "Are there transport jobs that aren't driving?", a: "Yes. Fleet supervisors, transport officers, logistics coordinators, dispatch managers and warehouse staff are all common roles." },
      FREE_FAQ,
    ],
    related: ["sales-and-marketing-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja", "jobs-in-victoria-island", "remote-jobs-in-nigeria"],
  },

  "sales-and-marketing-jobs-in-nigeria": {
    h1: "Sales and marketing jobs in Nigeria {year}",
    label: "Sales & marketing jobs",
    description: "Latest sales and marketing jobs in Nigeria: sales representatives, sales executives, business development, field sales, marketing officers and sales managers in Lagos, Abuja, Benin City and beyond.",
    intro: "The latest sales and marketing jobs across Nigeria: sales representatives, field and retail sales, business development executives, marketing officers, brand and digital marketers, and sales managers. Employers in Lagos, Abuja, Benin City and every state, updated every day.",
    jobFilter: "industry.eq.\"Sales & Marketing\",title.ilike.%sales%,title.ilike.%marketing%,title.ilike.%business development%",
    partner: { keywords: "sales", location: "Nigeria" },
    industry: "Sales & Marketing",
    tips: {
      title: "Getting a sales or marketing job",
      intro: "Sales and marketing employers hire for results. Show them you can deliver:",
      items: [
        { strong: "Put numbers on your CV.", text: "Targets met, revenue brought in, customers won or campaigns that grew sales. Figures stand out.", link: CV },
        { strong: "Know the product before the interview.", text: "Be ready to explain who buys it and how you'd sell it. Many interviews ask you to pitch on the spot." },
        { strong: "Show you can work in the field.", text: "For field sales, mention the areas you know and how you get around." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "Can I get a sales job in Nigeria with no experience?", a: "Yes. Sales representative, field sales and retail sales roles often take beginners, especially confident communicators. Many come with training." },
      { q: "Do sales jobs in Nigeria pay commission?", a: "Many do, on top of a basic salary. Check each listing and ask at the interview how the commission and targets work." },
      { q: "What's the difference between sales and marketing roles?", a: "Sales roles sell directly to customers and are measured on targets. Marketing roles build the brand and bring in customers through campaigns, social media and promotions." },
      FREE_FAQ,
    ],
    related: ["transport-and-logistics-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja", "jobs-in-victoria-island", "graduate-trainee-jobs"],
  },

  "oil-and-gas-jobs-in-nigeria": {
    h1: "Oil and gas jobs in Nigeria {year}",
    label: "Oil & gas jobs",
    description: "Latest oil and gas jobs in Nigeria: engineering, HSE, operations, maintenance, drilling, logistics and graduate roles in Port Harcourt, Lagos, Warri and offshore.",
    intro: "Jobs with oil and gas operators, service companies and contractors across Nigeria, including Port Harcourt, Lagos, Warri and offshore. Engineering, HSE, operations, maintenance, logistics and graduate roles.",
    jobFilter: "industry.eq.\"Oil & Gas\",title.ilike.%oil%,title.ilike.%petroleum%",
    partner: { keywords: "oil and gas", location: "Nigeria" },
    industry: "Oil & Gas",
    tips: {
      title: "Getting into oil and gas",
      intro: "The industry values safety, certification and hands-on experience:",
      items: [
        { strong: "Get the right certificates.", text: "HSE certificates (and offshore safety training for offshore roles) are often required. List them clearly.", link: CV },
        { strong: "Target service companies and contractors.", text: "They hire far more people than the big operators, and are a common way in." },
        { strong: "Be wary of “offshore job” scams.", text: "Real employers don't ask for money for medicals, visas or training before offering you a job." },
      ],
    },
    faqs: [
      { q: "Where are most oil and gas jobs in Nigeria?", a: "Port Harcourt, Warri, Lagos, Eket, Bonny and offshore locations have the most roles." },
      { q: "Can graduates without experience get oil and gas jobs?", a: "Yes, through graduate trainee schemes, internships and entry-level roles with service companies. Engineering, geoscience and chemistry graduates are most in demand." },
      FREE_FAQ,
    ],
    related: ["jobs-in-port-harcourt", "graduate-trainee-jobs", "jobs-in-lagos", "internship-jobs-in-nigeria"],
  },

  "healthcare-jobs-in-nigeria": {
    h1: "Healthcare jobs in Nigeria {year}",
    label: "Healthcare jobs",
    description: "Latest healthcare jobs in Nigeria: nurses, doctors, pharmacists, medical laboratory scientists, radiographers, physiotherapists, community health workers and hospital admin roles. Updated daily.",
    intro: "Jobs for nurses, doctors, pharmacists, medical laboratory scientists, radiographers, physiotherapists, community health workers and hospital support staff across Nigeria, in hospitals, clinics, pharmacies, HMOs and NGOs.",
    jobFilter: "industry.eq.Healthcare,title.ilike.%nurse%,title.ilike.%doctor%,title.ilike.%medical%,title.ilike.%pharmac%,title.ilike.%health%,title.ilike.%clinic%,title.ilike.%hospital%",
    partner: { keywords: "healthcare", location: "Nigeria" },
    industry: "Healthcare",
    tips: {
      title: "Getting a healthcare job in Nigeria",
      intro: "Healthcare employers look closely at licences, experience and how you handle patients. To stand out:",
      items: [
        { strong: "Keep your licence current.", text: "Most roles ask for a valid practising licence from your professional council (for example the Nursing and Midwifery Council, MDCN, PCN or MLSCN). Put your licence number and renewal date on your CV." },
        { strong: "List your clinical experience clearly.", text: "Include the units or departments you have worked in, the procedures you can do, and any certifications such as BLS or ACLS.", link: CV },
        { strong: "Look beyond hospitals.", text: "Pharmacies, diagnostic centres, HMOs, NGOs, telehealth companies and corporate clinics all hire health workers." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "What healthcare jobs are most in demand in Nigeria?", a: "Nurses, doctors (especially medical officers), pharmacists, medical laboratory scientists, radiographers, physiotherapists and community health workers are regularly in demand, along with health records and hospital admin staff." },
      { q: "Do I need a practising licence to apply?", a: "For clinical roles, yes. Employers usually ask for a current licence from the relevant council. Non-clinical roles such as admin, health records or sales may not need one." },
      { q: "Are there healthcare jobs for new graduates?", a: "Yes. Look for house officer, internship, entry-level nurse, pharmacy intern and graduate trainee roles. NGOs and private hospitals also hire recently qualified staff." },
      FREE_FAQ,
    ],
    related: ["ngo-jobs-in-nigeria", "jobs-in-lagos", "jobs-in-abuja", "graduate-trainee-jobs", "remote-jobs-in-nigeria"],
  },

  "ngo-jobs-in-nigeria": {
    h1: "NGO and humanitarian jobs in Nigeria {year}",
    label: "NGO jobs",
    description: "Latest NGO, development and humanitarian jobs in Nigeria: programme, M&E, health, education, finance and admin roles in Abuja, Maiduguri, Lagos and across the country.",
    intro: "Jobs with NGOs, international organisations and development programmes across Nigeria, including Abuja, Maiduguri, Yola, Lagos and Kano. Programme, monitoring and evaluation, health, education, finance and admin roles.",
    jobFilter: "industry.eq.\"NGO & Development\",title.ilike.%ngo%,title.ilike.%humanitarian%",
    partner: { keywords: "NGO", location: "Nigeria" },
    industry: "NGO & Development",
    tips: {
      title: "Getting an NGO job",
      intro: "Development employers read applications closely and often score them against the job description:",
      items: [
        { strong: "Match the job description.", text: "Address each requirement in your CV and cover letter, using the same words where honest.", link: CV },
        { strong: "Show results.", text: "Number of people reached, programmes delivered, reports written, budgets managed." },
        { strong: "Volunteer to get started.", text: "Volunteering and internships are a common route into the sector." },
        NEVER_PAY,
      ],
    },
    faqs: [
      { q: "Where are most NGO jobs in Nigeria?", a: "Abuja has many head offices, while much field work is in the North East (Borno, Adamawa, Yobe) and other states with active programmes." },
      { q: "What skills do NGOs look for?", a: "Programme management, monitoring and evaluation, report writing, data analysis, finance and grants management, plus experience working with communities." },
      FREE_FAQ,
    ],
    related: ["jobs-in-abuja", "federal-government-jobs", "remote-jobs-in-nigeria", "internship-jobs-in-nigeria"],
  },
};

export const landingYear = () => Number(new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos", year: "numeric" }));
export const withYear = (s: string) => s.replaceAll("{year}", String(landingYear()));

/** Landing page for a home-page industry or city tile, if one exists. */
export function landingFor(kind: "industry" | "city", value: string): string | null {
  const hit = Object.entries(LANDINGS).find(([, l]) => l[kind] === value);
  return hit ? `/${hit[0]}` : null;
}
