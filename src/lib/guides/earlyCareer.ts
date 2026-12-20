import type { LandingGuide } from "@/lib/landingGuides";

/** Guides for graduate trainee, NYSC and internship landing pages. */
export const EARLY_CAREER_GUIDES: Record<string, LandingGuide> = {
  "graduate-trainee-jobs": {
    sections: [
      {
        h: "A complete guide to graduate trainee jobs in Nigeria ({year})",
        p: [
          "A graduate trainee programme is often the best first job a Nigerian graduate can get. Instead of starting in one narrow role, you join a structured scheme that trains you, rotates you through different parts of the business and prepares you for a permanent position, usually with a clear salary, benefits and promotion path. Banks, oil and gas companies, FMCG manufacturers, telecoms operators, the Big Four accounting firms, consulting firms, conglomerates and some government agencies run graduate programmes, and many call them management trainee, entry-level or young professional programmes.",
          "This page brings together the latest graduate trainee jobs in Nigeria from employers on myjobsconnect and trusted partner job boards. Below, you'll find how these programmes work, who can apply, when they open, how the selection process runs and how to prepare for each stage.",
        ],
      },
      {
        h: "Who can apply",
        p: ["Every employer sets its own requirements, but most graduate programmes in Nigeria ask for some combination of the following:"],
        list: [
          "A first degree (BSc, BA, BEng and so on) and sometimes an HND. Some programmes accept HND holders only for specific roles.",
          "A minimum class of degree, often second class lower (2:2) or second class upper (2:1) for the most competitive schemes.",
          "Completed NYSC (discharge certificate) or an exemption letter, or proof that you will finish NYSC before the start date.",
          "An age limit, commonly around 26 to 28, though some schemes set none.",
          "Recent graduation, for example within the last two or three years.",
          "Specific courses for technical tracks, such as engineering, accounting, computer science or the sciences.",
        ],
        after: ["Read each listing carefully before you apply. Applications that don't meet the stated requirements are usually filtered out automatically, so focusing on programmes you qualify for saves time and improves your success rate."],
      },
      {
        h: "When graduate programmes open",
        p: [
          "There is no single recruitment season in Nigeria, but many large employers open applications early in the year (roughly January to April) and again in the second half (roughly August to October). Others recruit whenever they need new staff. Programmes are often open for only a few weeks, and some close early once they have enough applicants.",
          "The best approach is to have your CV, cover letter and documents ready before programmes open, check this page regularly, and apply as soon as you see a suitable role. Applying in the first few days gives you the best chance of being reviewed.",
        ],
      },
      {
        h: "The selection process, stage by stage",
        list: [
          "Online application: you fill in your personal details, education and NYSC status and upload your CV. Some employers ask short essay questions about your motivation or achievements.",
          "Aptitude test: a timed online or in-person test of numerical, verbal and logical reasoning. This is where most applicants are filtered out.",
          "Assessment centre: some employers run group exercises, case studies, presentations or role plays to see how you work with others.",
          "Interviews: competency interviews (\"Tell me about a time when...\") and sometimes technical interviews for engineering, finance or IT tracks.",
          "Offer and checks: references, document verification and a medical, followed by an offer and a start date. Many programmes begin with weeks or months of classroom training.",
        ],
        p: ["Most large graduate programmes follow a similar structure:"],
      },
      {
        h: "How to prepare for the aptitude test",
        p: [
          "The aptitude test is usually the hardest hurdle, because thousands of candidates sit it for a small number of places. You don't need advanced maths, but you do need speed and accuracy on the basics: percentages, ratios, percentage change, averages, simple interest and reading data from tables and charts. Verbal reasoning tests ask whether statements are true, false or cannot be determined from a passage, and they reward careful, literal reading. Logical reasoning tests ask you to spot patterns in numbers, letters and shapes.",
          "Practise under timed conditions for two to four weeks before the test, with short daily sessions. Our [graduate trainee past questions](/past-questions/graduate-trainee) cover all three sections, and we have company sets for employers such as [NNPC](/past-questions/nnpc), [Deloitte](/past-questions/deloitte), [KPMG](/past-questions/kpmg), [First Bank](/past-questions/first-bank), [UBA](/past-questions/uba) and [Zenith Bank](/past-questions/zenith-bank).",
        ],
      },
      {
        h: "Writing a graduate CV that gets shortlisted",
        p: [
          "As a fresh graduate, your CV needs to show potential rather than a long work history. Keep it to one or two pages. At the top, put your name, phone number, professional email address and location, then a short profile that says what kind of role you want. Next, list your education with your degree, class, institution and graduation year, followed by your NYSC details.",
          "Then show experience of any kind: SIWES or industrial training, internships, your NYSC place of primary assignment, part-time work, volunteering, student leadership, projects and competitions. For each, write one or two lines about what you did and what changed because of it. Finish with skills that matter for the role, such as Excel, a programming language, design tools or languages. Avoid photos, full home addresses, marital status and long lists of hobbies. If you'd like professional help, see our [CV writing service](/cv-writing).",
        ],
      },
      {
        h: "Interview tips for graduate trainees",
        list: [
          "Research the company: what it sells, its customers, competitors, values and recent news.",
          "Prepare five or six short stories from school, NYSC, internships or volunteering that show teamwork, leadership, problem-solving and handling pressure. Tell each as Situation, Task, Action, Result.",
          "Have a clear answer to \"Why this company?\" and \"Why this programme?\" that goes beyond salary.",
          "For technical tracks, revise the core subjects from your degree.",
          "Prepare two or three thoughtful questions to ask the interviewers.",
          "Dress formally, arrive early and bring copies of your documents.",
        ],
        p: ["Graduate interviews look for potential, attitude and how well you know the employer:"],
      },
      {
        h: "Stay safe",
        p: [
          "Popular graduate programmes are often copied by scammers. Real employers never ask for money for forms, tests, training, uniforms or offer letters, and they communicate from official company email addresses. Apply through the employer's official careers website or the link on our listing, and report anything suspicious to us. Related pages: [NYSC jobs](/nysc-jobs), [internships](/internship-jobs-in-nigeria) and [bank jobs](/bank-jobs-in-nigeria).",
        ],
      },
    ],
    faqs: [
      { q: "Can HND holders apply for graduate trainee programmes?", a: "Some can. A number of employers accept HND holders for specific roles or programmes, while others ask for a university degree only. The requirements are stated on each listing." },
      { q: "How long does a graduate trainee programme last?", a: "Most last between 6 and 24 months, including classroom training and rotations, after which trainees move into a permanent role." },
    ],
  },

  "nysc-jobs": {
    sections: [
      {
        h: "Jobs for corps members and recent NYSC graduates",
        p: [
          "The National Youth Service Corps (NYSC) year is a bridge between school and work. You spend about a year serving in a state, with an orientation camp, a place of primary assignment (PPA) and community development service (CDS). Used well, it is also the best time to build experience and line up your first full-time job.",
          "This page lists jobs and programmes that welcome serving corps members and people who have just passed out, from employers on myjobsconnect and trusted partner job boards. It includes graduate trainee schemes, entry-level roles, part-time and weekend work, and opportunities in the state where you're serving.",
        ],
      },
      {
        h: "Can corps members work while serving?",
        p: [
          "Your PPA is your main duty during service, and you are expected to attend it and your CDS. Many corps members also take part-time, weekend or remote work, or are retained by their PPA as paid staff after passing out. Some employers hire corps members on a stipend to supplement the NYSC allowance.",
          "When you take extra work, make sure it doesn't clash with your PPA, CDS or NYSC requirements, and keep your PPA informed where necessary. Full-time jobs that need you every weekday usually start after you pass out, but you can apply for them in your final months of service.",
        ],
      },
      {
        h: "Choosing and using your PPA",
        p: [
          "Your place of primary assignment shapes the experience you take into the job market. Where you can, look for a PPA that builds skills for the career you want, such as a company, bank, hospital, NGO, ministry or school in your field. Ask your local government inspector about options, and bring a letter of acceptance if an organisation agrees to take you.",
          "Wherever you're posted, treat it like a real job. Take on responsibilities, learn tools such as Excel or industry software, and ask for projects you can describe on your CV. A strong reference from your PPA supervisor is valuable, and many organisations retain corps members who impress them.",
        ],
      },
      {
        h: "Planning your job search during service",
        list: [
          "Get your CV ready early. Include your NYSC state of deployment, your PPA and your expected passing-out date.",
          "Start applying for graduate trainee programmes in your last four to six months of service, as many accept candidates who will finish before the start date. See [graduate trainee jobs](/graduate-trainee-jobs).",
          "Practise aptitude tests while you have time, using our [graduate trainee past questions](/past-questions/graduate-trainee).",
          "Use the SAED (Skills Acquisition and Entrepreneurship Development) programme to learn a practical or digital skill.",
          "Network at CDS, at your PPA and with alumni from your school working in your target industry.",
          "Consider remote work to build experience and income; see [remote jobs](/remote-jobs-in-nigeria).",
        ],
        p: ["A few steps during service make the transition to work much smoother:"],
      },
      {
        h: "Documents employers ask for",
        p: [
          "Most full-time graduate jobs ask for your NYSC certificate of national service (discharge certificate), or an exemption or exclusion certificate if you didn't serve. Some will accept your call-up letter, ID card or a letter from NYSC if you're still serving and will finish before the start date. Keep scanned copies of your degree certificate or statement of result, NYSC documents, birth certificate or age declaration and a recent passport photograph ready, so you can apply quickly.",
          "Make sure your name and date of birth match across all your documents. Fixing mismatches can take time, so sort them out before you start applying.",
        ],
      },
      {
        h: "Avoid scams aimed at corps members",
        p: [
          "Corps members are a common target for fake job offers and \"retention\" schemes. Be wary of anyone asking for money to secure a job, a retention slot, a relocation or training. Never share your bank login or card PIN. Real employers don't charge you to be hired. If you need help with your CV for post-NYSC applications, our team offers [CV writing](/cv-writing).",
        ],
      },
    ],
    faqs: [
      { q: "Can I apply for jobs before I get my NYSC certificate?", a: "Yes. Many employers accept applications from corps members in their final months of service, as long as you finish before the job starts. Some ask for proof of service, such as your call-up letter or ID card." },
      { q: "Can my PPA retain me after NYSC?", a: "Yes. Many organisations offer jobs to corps members who performed well during service. Let your supervisor know you'd like to stay, and treat your service year like a job interview." },
    ],
  },

  "internship-jobs-in-nigeria": {
    sections: [
      {
        h: "Internships and SIWES in Nigeria: a practical guide",
        p: [
          "Internships give you real work experience before your first full-time job. In Nigeria they come in two main forms: SIWES or industrial training (IT) placements that university and polytechnic students do as part of their course, and graduate internships for people who have finished school or NYSC and want to build experience. Both can lead to strong references, a better CV and sometimes a job offer.",
          "This page lists the latest internships, SIWES and IT placements from employers on myjobsconnect and trusted partner job boards. Below is a guide to how they work and how to secure one.",
        ],
      },
      {
        h: "How SIWES works",
        p: [
          "The Students Industrial Work Experience Scheme (SIWES) is coordinated by the Industrial Training Fund (ITF) and run through your institution's SIWES or industrial training unit. Students in many science, engineering, technology, agriculture, environmental and management courses must complete a placement, usually for three to twelve months depending on the course and institution.",
          "During SIWES you keep a logbook of your daily and weekly activities, which your industry-based supervisor signs. Your school supervisor may visit you at your placement, and at the end you usually submit your logbook and a technical report, and sometimes present a defence. Your placement letter, logbook and forms all come from your institution, so start the process with your SIWES unit early.",
        ],
      },
      {
        h: "How to find a placement",
        list: [
          "Start two to three months before your placement is due, as good placements in Lagos, Abuja and Port Harcourt fill quickly.",
          "Prepare a one-page CV with your course, level, relevant modules, projects, computer skills and any volunteering. Our team can help with [CV writing](/cv-writing).",
          "Collect your introduction letter from your SIWES unit and make several copies.",
          "Apply to listings on this page, and also approach organisations in your field directly with your CV and letter.",
          "Ask lecturers, alumni, family and friends whether their organisations take interns.",
          "Follow up politely by phone or email a week after applying.",
        ],
        p: ["Finding a good placement takes effort, so start early and use several routes at once:"],
      },
      {
        h: "Graduate internships",
        p: [
          "Graduate internships are usually paid, last three to twelve months and are aimed at people who have finished school or NYSC. They are common in tech, media, marketing, finance, consulting and NGOs, and some companies use them as a trial before offering a permanent role. They're a good option if you don't yet have the experience that entry-level jobs ask for.",
          "If you've finished NYSC, look at [graduate trainee jobs](/graduate-trainee-jobs) as well, and if you're still serving, see [NYSC jobs](/nysc-jobs). Some internships can be done remotely; see [remote jobs](/remote-jobs-in-nigeria).",
        ],
      },
      {
        h: "Getting the most out of an internship",
        list: [
          "Arrive on time, dress appropriately and treat the placement like a real job.",
          "Ask for real tasks and projects, and volunteer for work others avoid.",
          "Keep notes of what you do and what you learn; they make writing your logbook, report and CV much easier.",
          "Learn tools that employers value, such as Excel, industry software, design or programming tools.",
          "Build relationships with your supervisor and colleagues and ask for a reference letter before you leave.",
        ],
        p: ["The interns who get job offers and great references usually do a few things well:"],
      },
      {
        h: "Pay and safety",
        p: [
          "Some SIWES placements pay a small stipend, transport money or nothing, while graduate internships are usually paid. Each listing shows the pay where the employer has given it. Whatever the pay, an internship should never cost you money: be wary of organisations that ask you to pay for a placement, training or a certificate, and report them to us.",
        ],
      },
    ],
    faqs: [
      { q: "How long is SIWES?", a: "It depends on your course and institution, but SIWES placements usually last between three and twelve months. Your SIWES unit will tell you the exact duration." },
      { q: "Can I do my SIWES in a different state?", a: "Usually yes, as long as your institution approves the placement and your supervisor can assess you. Check with your SIWES unit before you accept a placement." },
    ],
  },
};
