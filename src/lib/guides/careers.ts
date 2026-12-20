import type { LandingGuide } from "@/lib/landingGuides";
import { EARLY_CAREER_GUIDES } from "@/lib/guides/earlyCareer";

/** Guides for the industry and career landing pages. */
export const CAREER_GUIDES: Record<string, LandingGuide> = {
  ...EARLY_CAREER_GUIDES,

  "federal-government-jobs": {
    sections: [
      {
        h: "How government recruitment works in Nigeria",
        p: [
          "Government jobs remain some of the most sought-after jobs in Nigeria because of their job security, pension and clear career structure. Recruitment is run by the Federal Civil Service Commission for the core civil service, and by individual ministries, departments and agencies (MDAs) such as the paramilitary services, regulators, the Central Bank, revenue and port authorities, and research institutes. State governments run their own civil service commissions and recruitment.",
          "Each exercise is announced publicly, usually on the agency's official website, in national newspapers and on its verified social media pages. Applications are then made through an official online portal, almost always on a website ending in .gov.ng. This page lists the latest federal and state recruitment exercises we've found, along with other public sector roles, and links you to the official channel to apply.",
        ],
      },
      {
        h: "The usual stages of a recruitment exercise",
        list: [
          "Announcement: the agency publishes the roles, requirements, application dates and portal address.",
          "Online application: you create an account, fill in your personal details, state of origin and local government, qualifications and NYSC status, and upload documents such as your certificates, birth certificate or age declaration, and passport photograph.",
          "Screening and shortlisting: applications are checked against the requirements. Shortlisted candidates are invited by email, SMS or on the portal.",
          "Computer-based test (CBT): most large exercises test general knowledge, current affairs, English and numerical or verbal aptitude. Uniformed services may add physical and medical screening.",
          "Interview and document verification: original certificates are checked, and some agencies hold oral interviews.",
          "Final list and appointment: successful candidates are published or contacted, then documented and posted.",
        ],
        p: ["Every agency runs its process slightly differently, but most follow these steps:"],
      },
      {
        h: "Eligibility rules to check before you apply",
        p: [
          "Government recruitment is strict about eligibility, and many applications fail on technicalities. Check the minimum and maximum age, the exact qualification required (for example, a first degree versus an HND, or a specific course), the minimum class of degree, whether you need NYSC discharge or exemption, and any height, fitness or medical requirements for uniformed services.",
          "The federal character principle means federal recruitment aims to reflect every state and local government, so you will be asked for your state of origin and LGA, and sometimes a certificate of state of origin. Make sure the names and dates on all your documents match. If your name differs across certificates, sort out a sworn affidavit or newspaper publication before you apply.",
        ],
      },
      {
        h: "Preparing for the computer-based test",
        p: [
          "Thousands of candidates can sit the CBT for a single exercise, so preparation makes a real difference. Most tests cover:",
        ],
        list: [
          "General knowledge: Nigerian history, government and the constitution, geography, and international organisations.",
          "Current affairs: recent national and world events, the economy, sport and appointments.",
          "English language: comprehension, grammar, vocabulary, synonyms and antonyms.",
          "Numerical and verbal aptitude: percentages, ratios, simple calculations, sequences and logical reasoning.",
          "Questions about the agency itself: its mandate, head, history and laws.",
        ],
        after: [
          "Practise with [civil service past questions](/past-questions/civil-service), time yourself, and read news every day in the weeks before the test. Arrive early at the test centre with your printed slip and valid ID.",
        ],
      },
      {
        h: "Avoiding fake government recruitment",
        p: [
          "Government recruitment is the most common target for job scams in Nigeria. Fake portals copy the look of official sites, and WhatsApp messages promise \"slots\" or \"protocol lists\" for a fee. Remember these rules:",
        ],
        list: [
          "Federal recruitment is free. You never pay for a form, a slot, a test, an appointment letter or a posting.",
          "Apply only on the official website named by the agency. Check the address carefully: it should end in .gov.ng.",
          "Don't share your login details, BVN or bank details with anyone who contacts you about recruitment.",
          "Confirm any shortlisting through the official portal or the agency's verified pages, not through private messages.",
        ],
      },
      {
        h: "Other public sector routes",
        p: [
          "Beyond the core civil service, there are many ways into public service: teaching jobs with state universal basic education boards, health jobs in federal and state hospitals, roles with local governments, and contract or consultancy roles on donor-funded government programmes. Many of these are advertised in Abuja; see [jobs in Abuja](/jobs-in-abuja) and [NGO jobs](/ngo-jobs-in-nigeria) for related openings.",
        ],
      },
    ],
    faqs: [
      { q: "How do I know if a government recruitment portal is real?", a: "Genuine federal portals are on websites ending in .gov.ng and are announced on the agency's official website and verified social media. Be wary of look-alike addresses, links sent only on WhatsApp and any site that asks for payment." },
      { q: "Can I apply for more than one government job at the same time?", a: "Yes, you can apply to different agencies' exercises, as long as you meet each one's requirements. Within one exercise, follow its rules on how many roles you may apply for." },
    ],
  },

  "bank-jobs-in-nigeria": {
    sections: [
      {
        h: "Working in Nigerian banking in {year}",
        p: [
          "Banking is one of Nigeria's largest employers of graduates. Commercial banks such as Access, Zenith, GTBank, First Bank, UBA, Fidelity, Stanbic IBTC, FCMB, Sterling, Union and Wema hire every year, as do microfinance banks, mortgage banks, insurance companies, pension fund administrators, investment firms and a fast-growing group of fintechs and payment companies such as Moniepoint, OPay, PalmPay, Paystack, Flutterwave and Kuda.",
          "This page lists the latest bank and finance jobs in Nigeria from employers on myjobsconnect and trusted partner job boards: graduate trainee programmes, customer service, sales, relationship management, operations, risk, compliance, IT and finance roles.",
        ],
      },
      {
        h: "Common roles in banks and fintechs",
        list: [
          "Graduate trainee and entry-level programmes: structured intakes that train new graduates across banking operations. See [graduate trainee jobs](/graduate-trainee-jobs).",
          "Customer service and tellers: serving customers in branches and contact centres, often filled through outsourcing firms.",
          "Sales and relationship management: bringing in deposits, loans and accounts from individuals and businesses, usually with monthly targets.",
          "Operations and compliance: account opening, payments, reconciliation, anti-money laundering (AML) and know-your-customer (KYC) checks.",
          "Risk, credit and finance: credit analysis, financial reporting, treasury and internal audit, usually for accounting, finance and economics graduates.",
          "Technology and product: software engineers, data analysts, cybersecurity, product managers and digital banking roles, especially at fintechs.",
        ],
        p: ["Banking offers far more roles than tellers and marketers. The most common are:"],
      },
      {
        h: "What banks look for",
        p: [
          "For entry-level roles, most banks ask for a first degree or HND, completed NYSC or an exemption letter, and an age within their limit. Some graduate programmes set a minimum class of degree. Any discipline can work, but accounting, finance, economics, business, computer science and engineering graduates are common.",
          "Banks value numeracy, integrity, attention to detail and confident communication. For sales and relationship roles, show figures: accounts opened, deposits or revenue brought in, targets met. For operations and compliance, show accuracy and familiarity with processes and regulations. For tech roles, show projects, certifications and code.",
          "Professional qualifications help you progress: ICAN, ACCA or CFA for finance roles, the Chartered Institute of Bankers of Nigeria (CIBN) exams for banking careers, and AML or compliance certifications for risk and compliance.",
        ],
      },
      {
        h: "The bank recruitment process",
        p: [
          "Large banks usually start with an online application on their careers site, followed by an online aptitude test covering numerical, verbal and logical reasoning. Shortlisted candidates move on to interviews, sometimes an assessment centre with group exercises, and then background and reference checks. Graduate trainees often attend a training school for several weeks or months before they are posted to a branch or department.",
          "The aptitude test is where most candidates drop out, so practise under timed conditions. Our [graduate trainee past questions](/past-questions/graduate-trainee) and company sets for [First Bank](/past-questions/first-bank), [UBA](/past-questions/uba) and [Zenith Bank](/past-questions/zenith-bank) show you the style of questions to expect.",
        ],
      },
      {
        h: "Contract roles and outsourcing",
        p: [
          "Many customer service, teller, sales and support roles in Nigerian banks are filled through outsourcing or HR firms on fixed-term contracts. These roles can be a good way to gain banking experience, and some lead to permanent positions. Before you accept, check who your employer actually is, how long the contract runs, the pay and allowances, health insurance and pension, and whether there are targets.",
        ],
      },
      {
        h: "Avoiding banking job scams",
        p: [
          "Scammers often use bank names to advertise fake jobs. Real banks recruit through their official careers websites and never charge for forms, tests, training or offer letters. They will also never ask for your BVN, card PIN or online banking password as part of recruitment. If you're unsure, check the bank's official website or social media pages, and report suspicious listings to us.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need an accounting degree to work in a bank?", a: "No. Banks hire graduates from many disciplines, especially for graduate trainee, customer service, sales and operations roles. Accounting and finance degrees help for finance, credit and risk roles." },
      { q: "What is the difference between a bank and a fintech job?", a: "Banks are licensed to take deposits and are more structured. Fintechs build payment, lending and banking apps and are often faster-paced and tech-led. Both hire for customer support, sales, operations, compliance and technology." },
    ],
  },

  "transport-and-logistics-jobs-in-nigeria": {
    sections: [
      {
        h: "Transport and logistics jobs in Nigeria",
        p: [
          "Nigeria's transport and logistics sector keeps goods and people moving across a large country, and it hires all year round. Companies need private and company drivers, executive drivers, truck and tanker drivers, bus drivers, dispatch riders, fleet supervisors, transport officers, logistics coordinators, warehouse staff and supply chain managers. Growth in e-commerce, food delivery and courier services has added many more jobs, especially in Lagos, Abuja, Port Harcourt, Ibadan, Kano and Benin City.",
          "This page lists the latest transport and driver jobs across Nigeria from employers on myjobsconnect and trusted partner job boards. Each listing shows the location, the type of vehicle where relevant, the pay where the employer has shared it, and how to apply.",
        ],
      },
      {
        h: "Types of transport jobs",
        list: [
          "Private and family drivers: driving an individual or family, often including school runs and errands.",
          "Company and executive drivers: driving managers or staff buses for a company, usually in a city like Lagos or Abuja.",
          "Truck, tanker and haulage drivers: long-distance and interstate driving of heavy goods vehicles.",
          "Dispatch riders and delivery drivers: delivering parcels, documents and food by motorcycle, tricycle, car or van.",
          "Fleet and transport supervisors: planning routes, managing drivers, vehicle maintenance and fuel use.",
          "Logistics and supply chain staff: coordinators, warehouse officers, inventory controllers, store keepers and procurement officers.",
        ],
        p: ["The sector covers far more than driving. You'll see roles such as:"],
      },
      {
        h: "What employers ask for",
        p: [
          "For driving roles, the most important requirement is a valid driver's licence from the Federal Road Safety Corps (FRSC) for the class of vehicle you will drive. In Lagos, many employers also ask for a Lagos State Drivers' Institute (LASDRI) certificate. Most employers want several years of experience, a good knowledge of the city and its routes, a clean record without serious accidents, and a guarantor and references they can contact.",
          "Many driver jobs also ask for a minimum of a school certificate (SSCE), basic English, and the ability to use a smartphone for navigation and delivery apps. Executive drivers are expected to be discreet, well presented and punctual. For dispatch work, having your own motorcycle or knowledge of delivery apps can be a plus.",
          "For logistics and supervisory roles, employers look for experience with planning, record keeping, inventory, Excel and fleet management software, and sometimes a degree or HND in logistics, transport management or a related field. Certifications such as defensive driving, HSE or a logistics qualification can help you stand out.",
        ],
      },
      {
        h: "How to write a good driver CV",
        list: [
          "Put your licence class and expiry date, and any LASDRI or defensive driving certificates at the top.",
          "List each driving job with the employer, the dates and the type of vehicles you drove (cars, SUVs, buses, trucks).",
          "Name the cities and routes you know well, including interstate routes if you've driven them.",
          "Mention years of accident-free driving and any responsibility for vehicle maintenance or logbooks.",
          "Include two references, ideally past employers, and note that you can provide a guarantor.",
        ],
        p: ["A short, clear CV makes it easy for an employer to trust you. Include:"],
        after: ["If you'd like help, our team offers [CV writing](/cv-writing) for drivers and logistics staff too."],
      },
      {
        h: "Pay and working conditions",
        p: [
          "Driver salaries vary with the city, the employer, the type of vehicle and whether accommodation, feeding or overtime are included. Corporate and executive drivers in Lagos and Abuja are usually paid more than private drivers, and long-distance haulage often comes with trip allowances. When you get an offer, ask about the monthly salary, working hours and days off, overtime and weekend pay, who pays for fuel and repairs, and whether the vehicle is insured.",
        ],
      },
      {
        h: "Stay safe from fake driver jobs",
        p: [
          "Fake driver jobs often ask candidates to pay for a \"licence verification\", uniform, medical or training before starting work, or promise jobs abroad for a fee. Genuine employers don't charge drivers to get a job. Meet employers at an office or business address, keep copies of your documents rather than handing over originals, and report suspicious listings to us.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a LASDRI certificate to drive in Lagos?", a: "Many Lagos employers ask for one, and commercial and company drivers in Lagos are expected to have it. Check each listing's requirements." },
      { q: "Can I get a dispatch rider job without my own bike?", a: "Yes. Many logistics and delivery companies provide motorcycles, sometimes on a work-and-pay or rental arrangement. Read the terms carefully before you agree." },
    ],
  },

  "sales-and-marketing-jobs-in-nigeria": {
    sections: [
      {
        h: "Sales and marketing careers in Nigeria",
        p: [
          "Every business needs customers, which makes sales and marketing one of the biggest and most open job families in Nigeria. FMCG manufacturers, telecoms operators, banks and fintechs, real estate developers, pharmaceutical companies, car dealers, retailers, schools, logistics firms and tech startups all hire sales representatives, business developers and marketers, in every state.",
          "This page lists the latest sales and marketing jobs from employers on myjobsconnect and trusted partner job boards, from field sales and retail roles to brand, digital marketing and sales management.",
        ],
      },
      {
        h: "Types of sales and marketing jobs",
        list: [
          "Field sales and sales representatives: visiting shops, markets, distributors and customers to take orders and grow sales in a territory.",
          "Retail and showroom sales: selling in stores, malls, supermarkets and showrooms.",
          "Business development and B2B sales: winning corporate clients for services such as software, logistics, advertising or financial products.",
          "Telesales and inside sales: selling by phone, WhatsApp and email.",
          "Medical and pharmaceutical sales: promoting medicines and medical products to hospitals, pharmacies and doctors.",
          "Marketing officers and brand roles: planning campaigns, trade promotions, activations and events.",
          "Digital marketing: social media, content, paid ads, SEO, email marketing and analytics.",
          "Sales management: supervising teams, setting targets and managing distributors.",
        ],
        p: ["Sales and marketing covers a wide range of roles:"],
      },
      {
        h: "How sales pay works",
        p: [
          "Most sales jobs in Nigeria combine a basic salary with commission or bonuses tied to targets. Some add transport allowances, fuel, a phone allowance or a company vehicle for field roles. A few roles are commission-only, which can pay well for experienced people but is risky for beginners.",
          "Before you accept a sales job, ask how targets are set, how commission is calculated and when it is paid, whether there is a basic salary if you miss your target, and what support you get (training, samples, marketing materials, leads). Be careful with roles that require you to buy products upfront or recruit other people to earn: that can be a sign of a pyramid scheme rather than a real sales job.",
        ],
      },
      {
        h: "What employers look for",
        p: [
          "Sales employers hire for results and attitude. Confidence, clear communication, persistence and the ability to handle rejection matter more than any particular degree. If you have experience, show it in numbers: targets achieved, percentage growth, new customers won, revenue brought in, or territories grown. If you're new, talk about anything that shows you can persuade and persist, such as running a small business, student leadership, fundraising or volunteering.",
          "For marketing roles, show campaigns you've run and their results, such as followers gained, leads generated, sales from a promotion or engagement rates. A small portfolio of social media posts, designs or written content helps a lot, especially for digital marketing. Tools worth learning include Meta Ads Manager, Google Ads, Google Analytics, Canva, Mailchimp and basic Excel.",
        ],
      },
      {
        h: "Acing a sales interview",
        list: [
          "Research the company's products, customers and competitors before the interview.",
          "Be ready to \"sell\" a product on the spot. Ask questions about the customer's needs before you pitch.",
          "Prepare examples of times you met a target, won a difficult customer or turned around a bad situation.",
          "For field roles, explain which areas you know and how you'll get around.",
          "Ask good questions back: how targets work, what top performers do, and how the team is supported.",
        ],
        p: ["Sales interviews often test how you sell, not just what you know:"],
        after: ["A clear, results-focused CV gets you to the interview in the first place. Our team can help with [CV writing](/cv-writing)."],
      },
      {
        h: "Growing a sales career",
        p: [
          "Sales is one of the fastest ways to grow in Nigeria's job market because results are visible. Strong performers can move from sales representative to senior sales, area or territory manager, and regional or national sales manager within a few years. Many people also move between sectors, for example from FMCG to telecoms or from banking sales to fintech. Related pages: [jobs in Lagos](/jobs-in-lagos), [bank jobs](/bank-jobs-in-nigeria) and [graduate trainee jobs](/graduate-trainee-jobs), as many FMCG graduate programmes start in sales.",
        ],
      },
    ],
    faqs: [
      { q: "Is a commission-only sales job a good idea?", a: "It can be for experienced salespeople with a strong network, but it is risky for beginners because you may earn nothing in a slow month. Look for roles with a basic salary plus commission when you are starting out." },
      { q: "What qualifications do I need for a marketing job?", a: "Many marketing roles ask for a degree or HND in marketing, business or mass communication, but a portfolio of campaigns and results often matters more. Certificates in digital marketing tools can help you stand out." },
    ],
  },

  "oil-and-gas-jobs-in-nigeria": {
    sections: [
      {
        h: "Nigeria's oil and gas industry in {year}",
        p: [
          "Oil and gas is central to Nigeria's economy, and it employs people across a long chain of companies: the national oil company NNPC Limited, international and indigenous operators that produce oil and gas, oilfield service companies, engineering, construction and fabrication contractors, gas processing and LNG, refining and petrochemicals, marine and logistics firms, and downstream marketers who sell petroleum products. In recent years indigenous Nigerian companies have taken over many onshore and shallow-water assets, creating new opportunities with local operators.",
          "This page lists the latest oil and gas jobs from employers on myjobsconnect and trusted partner job boards, with most roles in Port Harcourt, Lagos, Warri, Eket, Bonny, Onne and offshore.",
        ],
      },
      {
        h: "The main job areas",
        list: [
          "Engineering: petroleum, reservoir, drilling, production, process, mechanical, electrical, instrumentation, civil and subsea engineers.",
          "Operations and maintenance: plant operators, production technicians, maintenance technicians, welders, fitters, riggers and electricians.",
          "Health, safety and environment (HSE): HSE officers, supervisors, environmental specialists and medics.",
          "Geoscience: geologists and geophysicists, often with operators and service companies.",
          "Supply chain and logistics: procurement, contracts, materials, warehousing, marine and aviation logistics.",
          "Corporate roles: finance, HR, legal, IT, community relations and admin.",
          "Downstream: depot operations, retail station management, sales and distribution of petroleum products and LPG.",
        ],
        p: ["Oil and gas hires across many disciplines:"],
      },
      {
        h: "How to get into oil and gas",
        p: [
          "Most people enter the industry through service companies and contractors rather than the big operators. Service companies such as drilling, wireline, well services, inspection, fabrication and engineering firms hire technicians and graduates on projects and contracts, and experience there is valued across the industry.",
          "Graduates can apply to graduate trainee programmes, internships and industrial training placements. Engineering, geoscience, chemistry and physics graduates are in most demand, but finance, supply chain, HR and IT graduates are hired too. See [graduate trainee jobs](/graduate-trainee-jobs) and [internships](/internship-jobs-in-nigeria). If you're preparing for the NNPC aptitude test, practise with our [NNPC past questions](/past-questions/nnpc).",
          "For technicians and craftsmen, trade certificates, hands-on experience and good safety records are the key. Many technicians start as helpers or apprentices with fabrication and maintenance contractors and build up to certified roles.",
        ],
      },
      {
        h: "Certifications that help",
        list: [
          "HSE certificates (for example HSE Level 1 to 3, NEBOSH or IOSH).",
          "Offshore safety training, such as BOSIET, for offshore roles, plus offshore medical fitness.",
          "Trade certifications for welding, fitting, electrical and instrumentation work.",
          "Professional registration, such as COREN for engineers, and membership of bodies like the Nigerian Society of Engineers.",
          "Software skills relevant to your discipline, such as AutoCAD, petroleum engineering software, SAP or Primavera.",
        ],
        p: ["Oil and gas employers place a lot of weight on safety and technical certification. Depending on your role, consider:"],
        after: ["Put your certifications, their dates and the issuing body near the top of your CV. Our team can help with an oil and gas [CV](/cv-writing)."],
      },
      {
        h: "Working patterns and pay",
        p: [
          "Many field and offshore jobs work on rotation, for example 14 or 28 days on site followed by the same number of days off, with travel to and from site arranged by the employer. Onshore plant roles often involve shift work. Pay in oil and gas is generally above average, especially for experienced engineers and technicians, but contract roles may not include the same benefits as permanent staff. Ask about the rotation, allowances, insurance, and whether you're employed by the operator, a contractor or a manpower agency.",
        ],
      },
      {
        h: "Beware of offshore job scams",
        p: [
          "Fake \"offshore\" and \"oil company\" jobs are a well-known scam. Fraudsters promise high salaries, then ask candidates to pay for medicals, offshore training, visas, work permits or flight tickets. Genuine oil and gas employers do not ask candidates to pay to be hired. Check that offers come from official company email addresses, look up the company, and report suspicious listings to us. See also [jobs in Port Harcourt](/jobs-in-port-harcourt).",
        ],
      },
    ],
    faqs: [
      { q: "What is the best course for oil and gas jobs?", a: "Petroleum, chemical, mechanical and electrical engineering, geology and geophysics are most directly linked to the industry, but oil and gas companies also hire graduates in accounting, supply chain, HR, law and IT." },
      { q: "How do offshore rotations work?", a: "Offshore and remote-site workers typically spend a fixed period on site, such as 14 or 28 days, then the same period at home. The employer usually arranges transport, accommodation and meals while you are on site." },
    ],
  },

  "healthcare-jobs-in-nigeria": {
    sections: [
      {
        h: "Healthcare jobs in Nigeria in {year}",
        p: [
          "Nigeria needs health workers in every state. Federal and state hospitals, private hospitals and clinics, community pharmacies, diagnostic centres, health maintenance organisations (HMOs), NGOs, telehealth companies, pharmaceutical firms and corporate clinics all recruit regularly. Many experienced professionals have moved abroad in recent years, which has increased demand for nurses, doctors, pharmacists and laboratory scientists at home.",
          "This page lists the latest healthcare jobs from employers on myjobsconnect and trusted partner job boards, for clinical and non-clinical roles across Nigeria.",
        ],
      },
      {
        h: "Common healthcare roles",
        list: [
          "Nurses and midwives: ward nurses, ICU, theatre, emergency, paediatric, occupational health and community health nursing.",
          "Doctors: medical officers, house officers, resident doctors and specialists, plus locum and telemedicine roles.",
          "Pharmacists and pharmacy technicians: hospital, community and industrial pharmacy.",
          "Medical laboratory scientists and technicians.",
          "Radiographers, sonographers and imaging staff.",
          "Physiotherapists, dietitians, optometrists and dental staff.",
          "Community health workers (CHEWs) and public health officers, often with NGOs and primary healthcare programmes.",
          "Non-clinical roles: health records officers, hospital administrators, front desk, billing, HMO claims and customer service, medical sales.",
        ],
        p: ["Healthcare covers both clinical and support roles:"],
      },
      {
        h: "Licences and registration",
        p: [
          "Clinical roles in Nigeria require registration with the right professional council and a current practising licence. That means the Medical and Dental Council of Nigeria (MDCN) for doctors and dentists, the Nursing and Midwifery Council of Nigeria (NMCN) for nurses and midwives, the Pharmacists Council of Nigeria (PCN) for pharmacists, the Medical Laboratory Science Council of Nigeria (MLSCN) for laboratory scientists, the Radiographers Registration Board of Nigeria for radiographers, and the Medical Rehabilitation Therapists Board for physiotherapists.",
          "Employers will usually ask for your registration number and current licence, and some will verify them. Keep your licence renewed and your continuing professional development up to date, and list both clearly on your CV.",
        ],
      },
      {
        h: "Building a strong healthcare CV",
        list: [
          "Your profession, registration number and licence renewal date.",
          "Each role with the facility, department or unit and dates, such as ICU, labour ward, A&E or outpatients.",
          "Procedures and skills you can perform, and equipment you're trained on.",
          "Certifications such as Basic Life Support (BLS), Advanced Cardiovascular Life Support (ACLS) or infection prevention training.",
          "Any experience with electronic medical records, research or teaching.",
        ],
        p: ["Health employers want to see quickly what you can do and where you've done it. Include:"],
        after: ["Need help? Our team writes [CVs for health professionals](/cv-writing) too."],
      },
      {
        h: "Where to look beyond hospitals",
        p: [
          "Hospitals are only part of the picture. Health NGOs and donor programmes hire clinicians, public health officers, data officers and programme managers, often in Abuja and the northern states; see [NGO jobs](/ngo-jobs-in-nigeria). HMOs hire doctors, nurses and pharmacists to manage care and claims. Pharmaceutical and medical device companies hire medical representatives and regulatory staff. Telehealth companies hire doctors and nurses for remote consultations, and some roles can be done from home; see [remote jobs](/remote-jobs-in-nigeria).",
        ],
      },
      {
        h: "Shifts, pay and safety",
        p: [
          "Many clinical roles involve shifts, night duty, weekends and call duty. When you receive an offer, ask about the shift pattern, call allowances, overtime, accommodation for staff on call, health insurance and indemnity cover. Also check staffing levels and whether you'll be expected to work alone.",
          "As in other sectors, real employers don't charge you to be hired. Be wary of agencies that ask for large fees to place you in a job, at home or abroad, and verify any overseas recruitment offer carefully.",
        ],
      },
    ],
    faqs: [
      { q: "Can nurses and doctors find remote jobs in Nigeria?", a: "Yes. Telehealth companies, HMOs and health tech startups hire doctors and nurses for remote consultations, triage, care coordination and medical review. You still need a current licence." },
      { q: "Do private hospitals pay more than government hospitals?", a: "It varies a lot. Some private hospitals pay more, while government hospitals often offer more job security, pensions and structured career progression. Compare the whole package, not just the salary." },
    ],
  },

  "ngo-jobs-in-nigeria": {
    sections: [
      {
        h: "Working in the NGO and development sector",
        p: [
          "Nigeria has one of Africa's largest development and humanitarian sectors. UN agencies such as UNICEF, WHO, UNDP, WFP, UNHCR, IOM and OCHA, international NGOs, local NGOs and community-based organisations, foundations, and donor-funded programmes run projects in health, nutrition, education, water and sanitation, livelihoods, governance, protection and emergency response. Many have head offices in Abuja, with field offices in the North East (Borno, Adamawa and Yobe), the North West and other states.",
          "This page lists the latest NGO and humanitarian jobs from employers on myjobsconnect and trusted partner job boards, from entry-level programme assistants to experienced managers.",
        ],
      },
      {
        h: "Common NGO roles",
        list: [
          "Programme and project officers: planning and delivering activities, working with communities and partners.",
          "Monitoring, evaluation, accountability and learning (MEAL): collecting and analysing data, tracking indicators and writing reports.",
          "Health and nutrition: doctors, nurses, nutritionists and community health workers.",
          "Protection and case management: child protection, gender-based violence and psychosocial support.",
          "Education, WASH and livelihoods specialists.",
          "Finance, grants and compliance: managing budgets and donor rules.",
          "Logistics, procurement, admin, HR and security.",
          "Communications and advocacy.",
        ],
        p: ["NGOs hire across technical and support functions:"],
      },
      {
        h: "How NGO recruitment works",
        p: [
          "Most NGOs advertise each vacancy with a detailed job description and person specification, and many score applications against it. You usually apply online or by email with a CV and cover letter, sometimes answering screening questions. Shortlisted candidates may take a written test, such as writing a short report or analysing data, followed by an interview panel. References are almost always checked.",
          "Read the job description line by line, and make sure your CV and cover letter show clearly how you meet each requirement. Use the same language where it truthfully fits your experience, and give evidence: the number of people your project reached, the budget you managed, reports you wrote, the tools you used. Follow the application instructions exactly, including the email subject line and file format; applications that don't are often rejected automatically.",
        ],
      },
      {
        h: "Skills that are in demand",
        list: [
          "Report and proposal writing in clear English.",
          "Data collection and analysis with tools such as Excel, KoboToolbox, ODK, SPSS, Stata or Power BI.",
          "Project and budget management, and knowledge of donor rules.",
          "Community engagement and local languages such as Hausa, Kanuri, Fulfulde, Yoruba or Igbo, especially for field roles.",
          "Safeguarding, protection and humanitarian principles; free online courses from recognised providers can help.",
        ],
        p: ["Whatever the role, these skills make your application stronger:"],
      },
      {
        h: "Getting your first NGO job",
        p: [
          "Many people enter the sector through volunteering, internships, NYSC postings with NGOs, or short-term roles such as enumerators, data collectors and community mobilisers on surveys and campaigns. These build the field experience and references employers want. Short courses in project management, MEAL and humanitarian standards also help.",
          "Be ready for field roles that involve travel to remote or insecure areas; ask about security arrangements, allowances, rest and recuperation and insurance. See also [jobs in Abuja](/jobs-in-abuja), [healthcare jobs](/healthcare-jobs-in-nigeria) and [internships](/internship-jobs-in-nigeria).",
        ],
      },
      {
        h: "Avoiding NGO job scams",
        p: [
          "Fake UN and NGO job offers are common. They often promise high salaries, then ask candidates to pay for processing, visas, insurance or training. Genuine UN agencies and NGOs never charge a fee at any stage of recruitment, and they use official email addresses and websites. If in doubt, check the organisation's official careers page, and report suspicious listings to us.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a master's degree to work for an NGO?", a: "Not for most entry-level and mid-level roles. A first degree with relevant experience is usually enough. Senior and specialist roles, especially with UN agencies, often ask for a master's degree." },
      { q: "Do NGOs in Nigeria hire volunteers?", a: "Yes. Many NGOs take volunteers and interns, and community volunteering is one of the most common routes into paid NGO work." },
    ],
  },
};
