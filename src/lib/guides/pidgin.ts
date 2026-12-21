import type { GuideSection } from "@/lib/landingGuides";

/** Sections every Pidgin job page shares, after its own page-specific sections. */
const CV: GuideSection = {
  h: "How to write CV wey go make employer call you",
  p: [
    "Employer dey see plenty CV every day, so your own must dey clean and easy to read. Make am one or two pages. For top, put your name, phone number, email wey make sense (no be \"sweetboy4real\") and the city wey you dey.",
    "Under am, write the work wey you don do before, start from the latest one. For each one, write wetin you do and wetin you achieve, like \"I open 80 new account for 3 months\" or \"I drive company bus for 4 years without accident\". After that, put your school, NYSC and any certificate or skill wey you get, like Excel, driver's licence or HSE.",
    "Change your CV small small for every work wey you apply for, so e go match wetin the employer want. If you want make we help you write am well, check our [CV writing service](/cv-writing).",
  ],
};

const INTERVIEW: GuideSection = {
  h: "How to prepare for interview",
  list: [
    "Find out about the company before you go: wetin dem dey sell, who be their customers, and any news about dem.",
    "Prepare small stories about work or school wey show say you fit work with people, solve problem and handle pressure.",
    "Dress well, reach early, and carry copy of your CV and certificates.",
    "Answer question straight, no dey talk too much. If you no understand question, ask make dem repeat am.",
    "Ask dem one or two question too, like how the work go be every day and how dem dey measure success.",
  ],
  p: ["Interview na where you go show say you fit do the work. Do these things:"],
};

const SCAM: GuideSection = {
  h: "Make you no fall for scam",
  p: [
    "Plenty fake employer dey for Naija. Real employer no dey collect money for form, interview, training, uniform, medical or offer letter. If anybody ask you for money before you get work, na scam be that.",
    "Check the company name for Google, make sure say their office dey the address wey dem give you, and go interview only for office, no be hotel or person house. Tell your family or friend where you dey go. Never give anybody your BVN, ATM PIN or bank password. If you see any work wey dey suspicious for our site, report am give us.",
  ],
};

export const PIDGIN_GUIDES: Record<string, GuideSection[]> = {
  "": [
    {
      h: "How to find better work for Naija",
      p: [
        "Every day, new work dey enter this page from employers wey post for myjobsconnect and from other job sites wey we trust. You go see bank work, oil and gas, tech, NGO, government, sales, driver, hospital, school and hotel work, for Lagos, Abuja, Port Harcourt, Kano, Ibadan, Enugu and every other state.",
        "Each work get the name of the company, the place, the salary if the employer talk am, and how to apply. Click the one wey fit you, read everything wey dem write well well, then apply. No just apply for everything: choose the ones wey match your experience, because na dem go call you back pass.",
        "If you just finish school or NYSC, check [graduate trainee work](/pcm/graduate-trainee-work). If you be driver, check [driver work](/pcm/driver-work). You fit also check work for [Lagos](/pcm/work-for-lagos), [Abuja](/pcm/work-for-abuja), [Port Harcourt](/pcm/work-for-port-harcourt) and [Benin](/pcm/work-for-benin).",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "work-for-lagos": [
    {
      h: "Work for Lagos: wetin you suppose know",
      p: [
        "Lagos na the biggest place for work for Naija. Plenty bank, tech company, FMCG, logistics company, media house, hotel and factory dey here. Big offices dey Victoria Island, Ikoyi, Lekki and Ikeja, while factories and warehouses dey Apapa, Isolo, Ilupeju, Ikorodu, Agbara and Ojota.",
        "But because work plenty for Lagos, people wey dey find am plenty too. So your CV must dey sharp and you must apply quick when you see work wey fit you.",
      ],
    },
    {
      h: "Think about traffic before you apply",
      p: [
        "For Lagos, where the office dey matter well well. If you dey stay Ikorodu or Ojo and the work dey Victoria Island, you fit spend 2 or 3 hours for road every morning, and transport money go chop big part of your salary. Before you accept any work, check the address, try the road for rush hour, and calculate how much transport go cost you every month. BRT, train and ferry fit help for some routes.",
        "When dem offer you work, ask about salary, transport allowance, HMO, pension and when dem dey pay. Small salary near your house fit better pass big salary wey far.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "work-for-abuja": [
    {
      h: "Work for Abuja: wetin you suppose know",
      p: [
        "Abuja na Naija capital, so government ministries and agencies, NGOs, embassies, consulting companies, banks and telecoms dey there plenty. Offices dey Central Area, Wuse, Garki, Maitama, Asokoro, Utako and Jabi, and many workers dey stay Kubwa, Lugbe, Nyanya, Karu and Gwagwalada.",
        "NGO and consulting work for Abuja dey usually want specific experience, like monitoring and evaluation, report writing or project management. Read the job description well and make sure your CV show say you get wetin dem want.",
      ],
    },
    {
      h: "Government work for Abuja",
      p: [
        "Government recruitment dey always go through official website wey end with .gov.ng. Nobody fit sell you \"slot\" or form; government work na free. After you apply, many agencies go call you for computer test (CBT) on general knowledge, current affairs, English and maths. Practise with our [civil service past questions](/past-questions/civil-service) before the test.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "work-for-port-harcourt": [
    {
      h: "Work for Port Harcourt: wetin you suppose know",
      p: [
        "Port Harcourt na the centre of oil and gas for Naija. Oil companies, service companies, contractors and logistics companies dey Trans-Amadi, GRA, Rumuokoro, Onne, Eleme and Bonny. Dem dey find engineers, technicians, welders, fitters, electricians, HSE officers, drivers and logistics staff.",
        "But no be only oil and gas dey PH. Bank, hotel, hospital, school, supermarket, sales and driver work dey plenty too.",
      ],
    },
    {
      h: "Certificate wey fit help you",
      p: [
        "Oil and gas companies like people wey get safety and trade certificate, like HSE, NEBOSH or IOSH, welding or electrical certificate, and BOSIET for offshore work. Put your certificates for top of your CV with the date wey you collect am.",
        "Many oil and gas work na rotation: you go work for site for some weeks, then you go rest for house for the same number of weeks. Ask about rotation, allowance and insurance before you accept. And remember: real oil company no dey collect money for medical, training or visa.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "work-for-benin": [
    {
      h: "Work for Benin City: wetin you suppose know",
      p: [
        "Benin City na the capital of Edo State and one of the oldest and biggest city for Naija. Na here the Oba palace dey, and na here people from Lagos, Warri, Asaba, Auchi and Abuja dey pass every day. Because of that one, work no dey finish for Benin: school, hospital, bank, market, transport company, hotel, oil and gas service company and government office dey hire people every week.",
        "Big offices and bank dey Ring Road (King's Square), Akpakpava, Mission Road, Sapele Road, Airport Road and GRA. University of Benin (UNIBEN) and UBTH dey Ugbowo, so plenty school and hospital work dey that side. Market, warehouse, workshop and motor park dey Uselu, New Benin, Ikpoba Hill and Aduwawa.",
        "The work wey dey this page come from employers wey post for myjobsconnect and from other job sites wey we trust. Each one get the name of the company, the place for Benin wey the work dey, the salary if dem talk am, and how to apply.",
      ],
    },
    {
      h: "Which kind work dey Benin pass",
      p: ["Almost every kind work dey Benin, but these ones dey come out pass:"],
      list: [
        "Teaching: private school, secondary school, university and polytechnic dey find teacher, lecturer, bursar and admin staff. Make your degree or NCE and TRCN dey your CV.",
        "Hospital work: UBTH, private hospital, clinic, lab and pharmacy dey find nurse, doctor, lab scientist, pharmacist and front desk staff.",
        "Sales and market work: Oba Market, New Benin Market, Uselu Market and shops for Ring Road and Sapele Road dey find sales rep, cashier, store keeper and marketer. Check [sales work for English](/sales-and-marketing-jobs-in-nigeria).",
        "Oil and gas service: Edo get oil, and Warri no far, so service company and contractor dey find engineer, technician, HSE officer and driver.",
        "Driver and logistics: transport company, haulage and courier company dey find driver, dispatch rider and loader. Check [driver work](/pcm/driver-work).",
        "Bank, hotel and admin work: bank, microfinance, hotel, event centre and security company dey find customer service, cashier, waiter, cleaner and guard.",
      ],
    },
    {
      h: "Salary, transport and how to move for Benin",
      p: [
        "Salary for Benin no reach Lagos own, but house rent, transport and food cheap pass. Room or self-con for Ugbowo, Uselu, Ikpoba Hill or Ekehuan Road no cost like Lagos, and plenty people fit take keke reach work for short time. So small salary for Benin fit do you better pass big salary for Lagos.",
        "Still, traffic dey Ring Road, Uselu, Sapele Road and Ikpoba Hill for morning and evening, and some road dey flood for rainy season. Before you accept any work, check the address, calculate how much keke or taxi go cost you every month, and ask about transport allowance, HMO, pension and when dem dey pay salary. Some work go make you travel go Auchi, Ekpoma, Uromi or Delta, so read everything wey dem write well well.",
      ],
    },
    {
      h: "Shine your eye for work for abroad",
      p: [
        "Edo State don suffer well well from human trafficking. Fake agents dey promise work for Italy, Europe, Middle East or Libya, dem go collect money, seize passport, or carry people go by road and sea. Plenty people no come back.",
        "Real work for abroad go get proper contract, proper work visa and you go travel by plane. You no suppose pay agent money to get am. If anybody dey promise you work for abroad and you no sure, go NAPTIP office for Benin first or call dem before you agree to anything.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "graduate-trainee-work": [
    {
      h: "How graduate trainee programme dey work",
      p: [
        "Graduate trainee programme na work for people wey just finish school and NYSC. Bank, oil and gas, FMCG, telecom, consulting company and some government agencies dey run am. Dem go train you, move you round different departments, then give you permanent work.",
        "Most of dem want first degree (sometimes HND), NYSC certificate or exemption letter, and age wey no pass around 26 to 28. Some want second class lower or upper. Read wetin each one want before you apply.",
        "Many programmes dey open between January and April, and again between August and October, but some dey open anytime. Dem fit close quick, so apply early.",
      ],
    },
    {
      h: "Aptitude test: how to pass am",
      p: [
        "After you apply, most companies go give you aptitude test with numerical reasoning (percentage, ratio, table and chart), verbal reasoning (read passage, answer true, false or cannot say) and logical reasoning (pattern and sequence). Time no dey plenty, so speed matter.",
        "Practise for 2 to 4 weeks with our [graduate trainee past questions](/past-questions/graduate-trainee). Do am with timer every day. After the test, interview and sometimes group exercise go follow.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "driver-work": [
    {
      h: "Driver work for Naija: wetin employers want",
      p: [
        "Driver work plenty for Naija: personal driver, family driver, company driver, executive driver, staff bus driver, truck and tanker driver, and dispatch rider. Logistics and delivery companies still dey find fleet supervisors and warehouse staff.",
        "Most employers want valid driver's licence from FRSC for the kind vehicle wey you go drive, some years of experience, person wey know the road well, guarantor and reference. For Lagos, plenty employers dey also ask for LASDRI certificate. Some want SSCE and person wey fit use phone map and delivery app.",
      ],
    },
    {
      h: "How to make your driver CV strong",
      list: [
        "Put your licence class and when e go expire for top, plus LASDRI or defensive driving certificate if you get am.",
        "Write every driving work wey you don do, the company, the date and the kind vehicle (car, bus, truck).",
        "Write the cities and roads wey you sabi well.",
        "Talk how many years you don drive without accident.",
        "Put two people wey fit talk good about you, like your former oga.",
      ],
      p: ["Employer wan trust you with their vehicle and their people. Make your CV show am:"],
      after: ["When dem offer you work, ask about salary, working hours, off days, overtime, and who go pay for fuel and repair. No pay anybody money for \"licence verification\" or uniform before you start work."],
    },
    INTERVIEW, SCAM,
  ],
};
