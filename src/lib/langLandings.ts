import type { PartnerQuery } from "@/lib/partners";
import type { Lang } from "@/lib/i18n";

/**
 * Job pages written in Pidgin, Yoruba, Hausa and Igbo, each at its own address (/yo/ise-ni-eko …),
 * so Google can show them to people who search in those languages.
 * `en` names the English page in LANDINGS that says the same thing, for hreflang links.
 * The page at slug "" is the language's home: all jobs.
 */
export type LangLanding = {
  en?: string;
  h1: string;
  label: string;
  description: string;
  intro: string;
  jobFilter: string;
  partner: PartnerQuery;
  faqs: { q: string; a: string }[];
};

export type OtherLang = Exclude<Lang, "en">;
export const OTHER_LANGS: OtherLang[] = ["pcm", "yo", "ha", "ig"];
export const isOtherLang = (v: string): v is OtherLang => (OTHER_LANGS as string[]).includes(v);

/** Every live job matches this filter. */
const ALL = "status.eq.live";
const NG = { keywords: "", location: "Nigeria" };
const LAGOS = { jobFilter: "city.eq.Lagos", partner: { keywords: "", location: "Lagos, Nigeria" } };
const ABUJA = { jobFilter: "city.eq.Abuja", partner: { keywords: "", location: "Abuja, Nigeria" } };
const GRAD = { jobFilter: "level.eq.Graduate trainee,title.ilike.%graduate%,title.ilike.%trainee%", partner: { keywords: "graduate trainee", location: "Nigeria" } };
const DRIVER = { jobFilter: "industry.eq.Transport,title.ilike.%driver%,title.ilike.%dispatch%,title.ilike.%fleet%,title.ilike.%transport%,title.ilike.%logistics%", partner: { keywords: "driver", location: "Nigeria" } };
const city = (c: string) => ({ jobFilter: `city.eq."${c}"`, partner: { keywords: "", location: `${c}, Nigeria` } });
const BENIN = city("Benin City");

export const LANG_LANDINGS: Record<OtherLang, Record<string, LangLanding>> = {
  pcm: {
    "": {
      h1: "Work for Naija {year}: new work every day",
      label: "All work",
      description: "Find work for Naija for {year}: bank, oil and gas, tech, NGO, government, driver, sales and more. New work every day, for every state.",
      intro: "New work dey enter every day for every state for Naija, from Lagos reach Kano, Port Harcourt reach Enugu. Check the latest ones here, click the one wey fit you and apply direct.",
      jobFilter: ALL,
      partner: NG,
      faqs: [
        { q: "How I fit find work for Naija?", a: "Use the search for top of the site, choose your state or the kind of work wey you want, then apply. New work dey enter every day, so check back well well." },
        { q: "I need pay money before I get work?", a: "No. Real employer no dey collect money for interview, training, uniform or offer letter. If anybody ask you for money, report am give us." },
      ],
    },
    "work-for-lagos": {
      en: "jobs-in-lagos",
      h1: "Work for Lagos {year}",
      label: "Work for Lagos",
      description: "Latest work for Lagos for {year}: bank, tech, sales, driver, admin and more for Ikeja, Victoria Island, Lekki and everywhere for Lagos.",
      intro: "Lagos get pass any other place for Naija when e come to work. See the latest vacancy for Ikeja, Victoria Island, Lekki, Yaba, Apapa and everywhere for Lagos, updated every day.",
      ...LAGOS,
      faqs: [
        { q: "Which kind work dey Lagos pass?", a: "Bank, tech, sales, FMCG, logistics, driver, admin and hotel work dey plenty for Lagos." },
        { q: "Wetin I suppose check before I go interview?", a: "Check the company and their address well. Go interview for office, no be hotel or person house. And no pay anybody money to get work." },
      ],
    },
    "work-for-abuja": {
      en: "jobs-in-abuja",
      h1: "Work for Abuja {year}",
      label: "Work for Abuja",
      description: "Latest work for Abuja for {year}: government, NGO, bank, tech, admin and more for Wuse, Garki, Maitama and the whole FCT.",
      intro: "Abuja na where government, NGO and plenty big companies dey. See the latest work for Wuse, Garki, Maitama, Gwarinpa and everywhere for FCT, updated every day.",
      ...ABUJA,
      faqs: [
        { q: "Which kind work dey Abuja pass?", a: "Government work, NGO and development work, bank, consulting, tech and admin work dey plenty for Abuja." },
      ],
    },
    "work-for-port-harcourt": {
      en: "jobs-in-port-harcourt",
      h1: "Work for Port Harcourt {year}",
      label: "Work for Port Harcourt",
      description: "Latest work for Port Harcourt for {year}: oil and gas, engineering, bank, sales, driver and more for PH and Rivers State.",
      intro: "Port Harcourt na the home of oil and gas for Naija. See the latest work for PH and the whole Rivers State, from engineering and oil service reach bank, sales and driver work.",
      ...city("Port Harcourt"),
      faqs: [
        { q: "Na only oil and gas work dey Port Harcourt?", a: "No. Oil and gas dey plenty, but bank, sales, logistics, hospital, school and driver work still dey." },
      ],
    },
    "work-for-benin": {
      en: "jobs-in-benin-city",
      h1: "Work for Benin City {year}",
      label: "Work for Benin",
      description: "Latest work for Benin City for {year}: teacher, nurse, bank, sales, oil and gas, driver, admin and more for GRA, Ugbowo, Ring Road, Sapele Road and everywhere for Edo State.",
      intro: "Benin City na the heart of Edo State, and new work dey enter every day. See the latest vacancy for GRA, Ring Road, Sapele Road, Ugbowo, Uselu, Ikpoba Hill, Airport Road and everywhere for Benin, updated every day.",
      ...BENIN,
      faqs: [
        { q: "Which kind work dey Benin pass?", a: "School and teaching work, hospital and nurse work, bank, sales and market work, oil and gas service, driver and logistics, hotel and admin work dey plenty for Benin City." },
        { q: "Dem dey give work for abroad for Benin. E safe?", a: "Shine your eye well well. Plenty fake agent dey promise work for Europe or Middle East, dem go collect money or carry people go by road. Real work for abroad get proper contract and visa, and you no go pay agent. If you no sure, call NAPTIP first." },
        { q: "I need pay money before I get work for Benin?", a: "No. Real employer no dey collect money for interview, training, uniform or offer letter. If anybody ask you for money, report am give us." },
      ],
    },
    "graduate-trainee-work": {
      en: "graduate-trainee-jobs",
      h1: "Graduate trainee work for Naija {year}",
      label: "Graduate trainee work",
      description: "Latest graduate trainee and entry level work for Naija for {year}: bank, oil and gas, FMCG, telecom and government.",
      intro: "If you just finish school or NYSC, na here you go see the latest graduate trainee and management trainee programme for Naija. Apply early because plenty of them dey close quick.",
      ...GRAD,
      faqs: [
        { q: "Wetin be graduate trainee programme?", a: "Na work for people wey just graduate. Dem go train you for different parts of the company, usually for 6 to 24 months, before you get permanent work." },
        { q: "How I fit prepare for the aptitude test?", a: "Practise past questions for numerical, verbal and logical reasoning, and work on your speed because the test get time." },
      ],
    },
    "driver-work": {
      en: "transport-and-logistics-jobs-in-nigeria",
      h1: "Driver work for Naija {year}",
      label: "Driver work",
      description: "Latest driver, dispatch rider and logistics work for Naija for {year}: personal driver, company driver, truck driver and more.",
      intro: "See the latest driver work for Naija: personal driver, company driver, bus and truck driver, dispatch rider and logistics work, for Lagos, Abuja, Port Harcourt and other states.",
      ...DRIVER,
      faqs: [
        { q: "Wetin I need to get driver work?", a: "Most employers want valid driver's licence, some years of experience, and person wey know the road well. Some go also want guarantor." },
      ],
    },
  },

  yo: {
    "": {
      h1: "Iṣẹ́ ní Nàìjíríà {year}: iṣẹ́ tuntun lójoojúmọ́",
      label: "Gbogbo iṣẹ́",
      description: "Wá iṣẹ́ ní Nàìjíríà fún {year}: ilé ìfowópamọ́, epo rọ̀bì, ìmọ̀ ẹ̀rọ, NGO, ìjọba, awakọ̀ àti púpọ̀ síi. Iṣẹ́ tuntun lójoojúmọ́.",
      intro: "Iṣẹ́ tuntun ń jáde lójoojúmọ́ ní gbogbo ìpínlẹ̀ Nàìjíríà, láti Èkó dé Ìbàdàn, Àbújá dé Port Harcourt. Wo àwọn tuntun jù níbí, yan èyí tó bá ọ mu kí o sì bèrè lẹ́sẹ̀kẹsẹ̀.",
      jobFilter: ALL,
      partner: NG,
      faqs: [
        { q: "Báwo ni mo ṣe lè rí iṣẹ́ ní Nàìjíríà?", a: "Lo ìwádìí lókè ojú-ìwé, yan ìpínlẹ̀ rẹ tàbí irú iṣẹ́ tí o fẹ́, kí o sì bèrè. Iṣẹ́ tuntun ń jáde lójoojúmọ́, nítorí náà máa padà wá wò." },
        { q: "Ṣé mo gbọ́dọ̀ san owó kí n tó rí iṣẹ́?", a: "Rárá. Agbanisíṣẹ́ òtítọ́ kì í gba owó fún ìfọ̀rọ̀wánilẹ́nuwò, ìdánilẹ́kọ̀ọ́, aṣọ iṣẹ́ tàbí lẹ́tà ìgbanisíṣẹ́. Tí ẹnikẹ́ni bá béèrè owó lọ́wọ́ rẹ, jábọ̀ rẹ̀ fún wa." },
      ],
    },
    "ise-ni-eko": {
      en: "jobs-in-lagos",
      h1: "Iṣẹ́ ní Èkó {year}",
      label: "Iṣẹ́ ní Èkó",
      description: "Iṣẹ́ tuntun ní Èkó fún {year}: ilé ìfowópamọ́, ìmọ̀ ẹ̀rọ, títà ọjà, awakọ̀, iṣẹ́ ọ́fíìsì àti púpọ̀ síi ní Ikeja, Victoria Island, Lekki àti gbogbo Èkó.",
      intro: "Èkó ni iṣẹ́ pọ̀ sí jù ní Nàìjíríà. Wo àwọn iṣẹ́ tuntun ní Ikeja, Victoria Island, Lekki, Yaba, Apapa àti gbogbo agbègbè Èkó, tí a ń ṣe àfikún sí lójoojúmọ́.",
      ...LAGOS,
      faqs: [
        { q: "Irú iṣẹ́ wo ló pọ̀ jù ní Èkó?", a: "Iṣẹ́ ilé ìfowópamọ́, ìmọ̀ ẹ̀rọ, títà ọjà, iléeṣẹ́ ọjà-ìlò (FMCG), ìrìnnà, awakọ̀, iṣẹ́ ọ́fíìsì àti ilé ìtura pọ̀ gan-an ní Èkó." },
        { q: "Kí ni mo gbọ́dọ̀ ṣàyẹ̀wò kí n tó lọ fún ìfọ̀rọ̀wánilẹ́nuwò?", a: "Ṣàyẹ̀wò ilé iṣẹ́ náà àti àdírẹ́sì wọn dáadáa. Lọ sí ọ́fíìsì, kì í ṣe ilé ìtura tàbí ilé ẹnìkan. Má sì ṣe san owó fún ẹnikẹ́ni láti rí iṣẹ́." },
      ],
    },
    "ise-ni-ibadan": {
      h1: "Iṣẹ́ ní Ìbàdàn {year}",
      label: "Iṣẹ́ ní Ìbàdàn",
      description: "Iṣẹ́ tuntun ní Ìbàdàn àti ìpínlẹ̀ Ọ̀yọ́ fún {year}: ilé ìwé, ilé ìwòsàn, títà ọjà, iṣẹ́ ọ́fíìsì, awakọ̀, olùtọ́jú ilé àti púpọ̀ síi.",
      intro: "Wo àwọn iṣẹ́ tuntun ní Ìbàdàn àti gbogbo ìpínlẹ̀ Ọ̀yọ́: iṣẹ́ ilé ìwé, ilé ìwòsàn, títà ọjà, iṣẹ́ ọ́fíìsì, awakọ̀, olùtọ́jú ilé (cleaner) àti púpọ̀ síi.",
      ...city("Ibadan"),
      faqs: [
        { q: "Irú iṣẹ́ wo ló wà ní Ìbàdàn?", a: "Iṣẹ́ ilé ìwé, ilé ìwòsàn, ilé ìfowópamọ́, títà ọjà, iṣẹ́ ọ́fíìsì, awakọ̀ àti olùtọ́jú ilé wà ní Ìbàdàn. A ń fi tuntun kún un lójoojúmọ́." },
      ],
    },
    "ise-ni-abuja": {
      en: "jobs-in-abuja",
      h1: "Iṣẹ́ ní Àbújá {year}",
      label: "Iṣẹ́ ní Àbújá",
      description: "Iṣẹ́ tuntun ní Àbújá fún {year}: ìjọba, NGO, ilé ìfowópamọ́, ìmọ̀ ẹ̀rọ àti iṣẹ́ ọ́fíìsì ní Wuse, Garki, Maitama àti gbogbo FCT.",
      intro: "Àbújá ni ìjọba, àwọn NGO àti ọ̀pọ̀ ilé iṣẹ́ ńlá wà. Wo àwọn iṣẹ́ tuntun ní Wuse, Garki, Maitama, Gwarinpa àti gbogbo FCT.",
      ...ABUJA,
      faqs: [
        { q: "Irú iṣẹ́ wo ló pọ̀ jù ní Àbújá?", a: "Iṣẹ́ ìjọba, NGO, ilé ìfowópamọ́, ìgbìmọ̀ràn (consulting), ìmọ̀ ẹ̀rọ àti iṣẹ́ ọ́fíìsì." },
      ],
    },
    "ise-ni-benin": {
      en: "jobs-in-benin-city",
      h1: "Iṣẹ́ ní Benin City {year}",
      label: "Iṣẹ́ ní Benin",
      description: "Iṣẹ́ tuntun ní Benin City àti ìpínlẹ̀ Edo fún {year}: olùkọ́, nọ́ọ̀sì, ilé ìfowópamọ́, títà ọjà, epo rọ̀bì, awakọ̀, iṣẹ́ ọ́fíìsì àti púpọ̀ síi ní GRA, Ugbowo, Ring Road àti gbogbo Benin.",
      intro: "Benin City ni olú-ìlú ìpínlẹ̀ Edo, iṣẹ́ tuntun sì ń wọlé lójoojúmọ́. Wo àwọn iṣẹ́ tuntun ní GRA, Ring Road, Sapele Road, Ugbowo, Uselu, Ikpoba Hill, Airport Road àti gbogbo agbègbè Benin, tí a ń ṣe àfikún sí lójoojúmọ́.",
      ...BENIN,
      faqs: [
        { q: "Irú iṣẹ́ wo ló pọ̀ jù ní Benin City?", a: "Iṣẹ́ ilé ìwé, ilé ìwòsàn, ilé ìfowópamọ́, títà ọjà, iṣẹ́ epo rọ̀bì, awakọ̀ àti ìrìnnà, ilé ìtura àti iṣẹ́ ọ́fíìsì pọ̀ ní Benin City. A ń fi tuntun kún un lójoojúmọ́." },
        { q: "Ṣé Benin City kan náà ni pẹ̀lú orílẹ̀-èdè Benin?", a: "Rárá. Benin City ni olú-ìlú ìpínlẹ̀ Edo ní Nàìjíríà. Orílẹ̀-èdè Benin (Republic of Benin) jẹ́ orílẹ̀-èdè mìíràn ní ìwọ̀-oòrùn Nàìjíríà. Gbogbo iṣẹ́ ojú-ìwé yìí wà ní Nàìjíríà." },
        { q: "Ṣé mo gbọ́dọ̀ sanwó kí n tó rí iṣẹ́?", a: "Rárá. Agbanisíṣẹ́ tòótọ́ kì í gba owó fún ìfọ̀rọ̀wánilẹ́nuwò, ìdánilẹ́kọ̀ọ́, aṣọ iṣẹ́ tàbí lẹ́tà iṣẹ́. Tí ẹnikẹ́ni bá béèrè owó lọ́wọ́ rẹ, fi tó wa létí." },
      ],
    },
    "ise-graduate-trainee": {
      en: "graduate-trainee-jobs",
      h1: "Iṣẹ́ graduate trainee ní Nàìjíríà {year}",
      label: "Iṣẹ́ graduate trainee",
      description: "Àwọn ètò graduate trainee àti iṣẹ́ ìbẹ̀rẹ̀ tuntun ní Nàìjíríà fún {year}: ilé ìfowópamọ́, epo rọ̀bì, FMCG, ìbánisọ̀rọ̀ àti ìjọba.",
      intro: "Tí o bá ṣẹ̀ṣẹ̀ parí ilé ìwé gíga tàbí NYSC, wo àwọn ètò graduate trainee àti management trainee tuntun níbí. Bèrè ní kùtùkùtù nítorí ọ̀pọ̀ nínú wọn máa ń parí kíákíá.",
      ...GRAD,
      faqs: [
        { q: "Kí ni ètò graduate trainee?", a: "Ó jẹ́ iṣẹ́ fún àwọn tí wọ́n ṣẹ̀ṣẹ̀ kẹ́kọ̀ọ́ jáde. Wọ́n máa ń kọ́ ọ ní oríṣiríṣi ẹ̀ka ilé iṣẹ́ náà fún oṣù 6 sí 24 kí o tó di òṣìṣẹ́ títí." },
        { q: "Báwo ni mo ṣe lè múra fún ìdánwò aptitude?", a: "Ṣe àdánrawò pẹ̀lú ìbéèrè àtijọ́ lórí ìṣirò, èdè àti ìrònú, kí o sì mú ìyára rẹ pọ̀ síi nítorí ìdánwò náà ní àkókò." },
      ],
    },
    "ise-awako": {
      en: "transport-and-logistics-jobs-in-nigeria",
      h1: "Iṣẹ́ awakọ̀ ní Nàìjíríà {year}",
      label: "Iṣẹ́ awakọ̀",
      description: "Iṣẹ́ awakọ̀, dispatch rider àti ìrìnnà tuntun ní Nàìjíríà fún {year}: awakọ̀ ẹnìkọ̀ọ̀kan, awakọ̀ ilé iṣẹ́, awakọ̀ ọkọ̀ akẹ́rù àti púpọ̀ síi.",
      intro: "Wo àwọn iṣẹ́ awakọ̀ tuntun: awakọ̀ ẹnìkọ̀ọ̀kan, awakọ̀ ilé iṣẹ́, awakọ̀ bọ́ọ̀sì àti ọkọ̀ akẹ́rù, dispatch rider àti iṣẹ́ ìrìnnà ní Èkó, Ìbàdàn, Àbújá àti àwọn ìpínlẹ̀ mìíràn.",
      ...DRIVER,
      faqs: [
        { q: "Kí ni mo nílò láti rí iṣẹ́ awakọ̀?", a: "Ọ̀pọ̀ agbanisíṣẹ́ fẹ́ ìwé àṣẹ awakọ̀ tó ṣì wúlò, ìrírí ọdún díẹ̀, àti ẹni tó mọ ọ̀nà dáadáa. Àwọn kan tún máa ń béèrè onígbọ̀wọ́ (guarantor)." },
      ],
    },
  },

  ha: {
    "": {
      h1: "Ayyukan yi a Najeriya {year}: sababbin ayyuka kowace rana",
      label: "Duk ayyuka",
      description: "Nemi aikin yi a Najeriya na {year}: banki, mai da iskar gas, fasaha, NGO, gwamnati, direba, kasuwanci da sauransu. Sababbin ayyuka kowace rana.",
      intro: "Sababbin guraben aiki suna fitowa kowace rana a duk jihohin Najeriya, daga Kano zuwa Kaduna, Abuja zuwa Legas. Duba sababbi a nan, zaɓi wanda ya dace da kai ka nema kai tsaye.",
      jobFilter: ALL,
      partner: NG,
      faqs: [
        { q: "Ta yaya zan sami aikin yi a Najeriya?", a: "Yi amfani da bincike a saman shafin, zaɓi jiharka ko irin aikin da kake so, sannan ka nema. Sababbin ayyuka suna shigowa kowace rana, don haka ka riƙa dubawa." },
        { q: "Shin sai na biya kuɗi kafin na sami aiki?", a: "A'a. Mai ɗaukar aiki na gaskiya ba ya karɓar kuɗi don hira, horo, kayan aiki ko takardar ɗaukar aiki. Idan wani ya nemi kuɗi daga gare ka, ka kai mana rahoto." },
      ],
    },
    "aiki-a-kano": {
      h1: "Ayyukan yi a Kano {year}",
      label: "Ayyuka a Kano",
      description: "Sababbin ayyukan yi a Kano na {year}: kasuwanci, masana'antu, banki, makarantu, asibitoci, direba da sauransu.",
      intro: "Kano ce cibiyar kasuwanci ta Arewacin Najeriya. Duba sababbin ayyuka a Kano: kasuwanci, masana'antu, banki, makarantu, asibitoci, direba da ayyukan ofis.",
      ...city("Kano"),
      faqs: [
        { q: "Wane irin aiki ne ake samu a Kano?", a: "Ayyukan kasuwanci, masana'antu, banki, koyarwa, kiwon lafiya, direba da ayyukan ofis. Ana ƙara sababbi kowace rana." },
      ],
    },
    "aiki-a-abuja": {
      en: "jobs-in-abuja",
      h1: "Ayyukan yi a Abuja {year}",
      label: "Ayyuka a Abuja",
      description: "Sababbin ayyukan yi a Abuja na {year}: gwamnati, NGO, banki, fasaha da ayyukan ofis a Wuse, Garki, Maitama da duk FCT.",
      intro: "Abuja ce gidan gwamnati, ƙungiyoyin NGO da manyan kamfanoni da yawa. Duba sababbin ayyuka a Wuse, Garki, Maitama, Gwarinpa da duk FCT.",
      ...ABUJA,
      faqs: [
        { q: "Wane irin aiki ne ya fi yawa a Abuja?", a: "Ayyukan gwamnati, NGO da ci gaba, banki, ba da shawara (consulting), fasaha da ayyukan ofis." },
      ],
    },
    "aiki-a-kaduna": {
      h1: "Ayyukan yi a Kaduna {year}",
      label: "Ayyuka a Kaduna",
      description: "Sababbin ayyukan yi a Kaduna na {year}: masana'antu, banki, makarantu, asibitoci, NGO, direba da sauransu.",
      intro: "Duba sababbin ayyuka a Kaduna da kewaye: masana'antu, banki, koyarwa, kiwon lafiya, NGO, direba da ayyukan ofis.",
      ...city("Kaduna"),
      faqs: [
        { q: "Wane irin aiki ne ake samu a Kaduna?", a: "Masana'antu, banki, koyarwa, kiwon lafiya, NGO, direba da ayyukan ofis. Ana ƙara sababbi kowace rana." },
      ],
    },
    "aiki-a-benin": {
      en: "jobs-in-benin-city",
      h1: "Ayyukan yi a Benin City {year}",
      label: "Ayyuka a Benin",
      description: "Sababbin ayyukan yi a Benin City da jihar Edo na {year}: koyarwa, kiwon lafiya, banki, kasuwanci, mai da iskar gas, direba, ayyukan ofis da sauransu a GRA, Ugbowo, Ring Road da duk Benin.",
      intro: "Benin City ce babban birnin jihar Edo, kuma sababbin ayyuka suna fitowa kowace rana. Duba sababbin guraben aiki a GRA, Ring Road, Sapele Road, Ugbowo, Uselu, Ikpoba Hill, Airport Road da duk faɗin Benin.",
      ...BENIN,
      faqs: [
        { q: "Wane irin aiki ne ya fi yawa a Benin City?", a: "Ayyukan koyarwa, kiwon lafiya, banki, kasuwanci da sayar da kaya, ayyukan mai da iskar gas, direba da sufuri, otal da ayyukan ofis. Ana ƙara sababbi kowace rana." },
        { q: "Shin Benin City ɗaya ce da ƙasar Benin?", a: "A'a. Benin City ita ce babban birnin jihar Edo a Najeriya. Jamhuriyar Benin wata ƙasa ce daban a yammacin Najeriya. Duk ayyukan da ke wannan shafi suna Najeriya." },
        { q: "Shin sai na biya kuɗi kafin na sami aiki?", a: "A'a. Mai ɗaukar aiki na gaskiya ba ya karɓar kuɗi don hira, horo, kayan aiki ko takardar ɗaukar aiki. Idan wani ya nemi kuɗi daga gare ka, ka kai mana rahoto." },
      ],
    },
    "aikin-graduate-trainee": {
      en: "graduate-trainee-jobs",
      h1: "Ayyukan graduate trainee a Najeriya {year}",
      label: "Ayyukan graduate trainee",
      description: "Sababbin shirye-shiryen graduate trainee da ayyukan farko a Najeriya na {year}: banki, mai da iskar gas, FMCG, sadarwa da gwamnati.",
      intro: "Idan ka gama jami'a ko NYSC, a nan za ka ga sababbin shirye-shiryen graduate trainee da management trainee. Ka nema da wuri domin da yawa suna rufewa da sauri.",
      ...GRAD,
      faqs: [
        { q: "Mene ne shirin graduate trainee?", a: "Aiki ne ga waɗanda suka gama karatu kwanan nan. Ana horar da kai a sassa daban-daban na kamfanin na tsawon watanni 6 zuwa 24 kafin ka zama ma'aikaci na dindindin." },
        { q: "Ta yaya zan shirya wa gwajin aptitude?", a: "Yi atisaye da tsoffin tambayoyi na lissafi, harshe da tunani, ka kuma ƙara saurinka domin gwajin yana da lokaci." },
      ],
    },
    "aikin-direba": {
      en: "transport-and-logistics-jobs-in-nigeria",
      h1: "Aikin direba a Najeriya {year}",
      label: "Aikin direba",
      description: "Sababbin ayyukan direba, dispatch rider da sufuri a Najeriya na {year}: direban mutum, direban kamfani, direban babbar mota da sauransu.",
      intro: "Duba sababbin ayyukan direba: direban mutum, direban kamfani, direban bas da babbar mota, dispatch rider da ayyukan sufuri a Kano, Abuja, Kaduna, Legas da sauran jihohi.",
      ...DRIVER,
      faqs: [
        { q: "Me nake buƙata don samun aikin direba?", a: "Yawancin masu ɗaukar aiki suna son lasisin tuƙi mai aiki, ƙwarewar shekaru, da sanin hanyoyi sosai. Wasu suna neman mai tsaya maka (guarantor)." },
      ],
    },
  },

  ig: {
    "": {
      h1: "Ọrụ na Naịjirịa {year}: ọrụ ọhụrụ kwa ụbọchị",
      label: "Ọrụ niile",
      description: "Chọta ọrụ na Naịjirịa maka {year}: ụlọ akụ, mmanụ na gas, teknụzụ, NGO, gọọmentị, ọkwọ ụgbọala, ahịa na ndị ọzọ. Ọrụ ọhụrụ kwa ụbọchị.",
      intro: "Ọrụ ọhụrụ na-apụta kwa ụbọchị na steeti niile dị na Naịjirịa, site n'Enugu ruo Onitsha, Owerri ruo Lagọs. Lelee ndị kachasị ọhụrụ ebe a, họrọ nke dabara gị ma tinye akwụkwọ ozugbo.",
      jobFilter: ALL,
      partner: NG,
      faqs: [
        { q: "Kedu ka m ga-esi chọta ọrụ na Naịjirịa?", a: "Jiri nchọ dị n'elu saịtị ahụ, họrọ steeti gị ma ọ bụ ụdị ọrụ ị chọrọ, wee tinye akwụkwọ. Ọrụ ọhụrụ na-abata kwa ụbọchị, ya mere na-alọghachi ileba anya." },
        { q: "Ọ dị m mkpa ịkwụ ụgwọ tupu m nweta ọrụ?", a: "Mba. Ezigbo onye were ọrụ anaghị anara ego maka interview, ọzụzụ, uwe ọrụ ma ọ bụ akwụkwọ nnabata ọrụ. Ọ bụrụ na onye ọ bụla rịọrọ gị ego, kọọrọ anyị." },
      ],
    },
    "oru-na-enugu": {
      h1: "Ọrụ na Enugu {year}",
      label: "Ọrụ na Enugu",
      description: "Ọrụ ọhụrụ na Enugu maka {year}: ụlọ akwụkwọ, ụlọ ọgwụ, ụlọ akụ, ahịa, ọrụ ọfịs, ọkwọ ụgbọala na ndị ọzọ.",
      intro: "Lelee ọrụ ọhụrụ na Enugu na steeti Enugu niile: ụlọ akwụkwọ, ụlọ ọgwụ, ụlọ akụ, ahịa, ọrụ ọfịs, ọkwọ ụgbọala na ndị ọzọ.",
      ...city("Enugu"),
      faqs: [
        { q: "Kedu ụdị ọrụ dị na Enugu?", a: "Ọrụ nkuzi, ahụike, ụlọ akụ, ahịa, ọrụ ọfịs na ọkwọ ụgbọala. A na-agbakwunye ndị ọhụrụ kwa ụbọchị." },
      ],
    },
    "oru-na-owerri": {
      h1: "Ọrụ na Owerri {year}",
      label: "Ọrụ na Owerri",
      description: "Ọrụ ọhụrụ na Owerri na steeti Imo maka {year}: ụlọ akwụkwọ, ụlọ ọgwụ, ụlọ akụ, ahịa, ụlọ nkwari akụ na ndị ọzọ.",
      intro: "Lelee ọrụ ọhụrụ na Owerri na steeti Imo niile: nkuzi, ahụike, ụlọ akụ, ahịa, ụlọ nkwari akụ (hotel), ọrụ ọfịs na ọkwọ ụgbọala.",
      ...city("Owerri"),
      faqs: [
        { q: "Kedu ụdị ọrụ dị na Owerri?", a: "Ọrụ nkuzi, ahụike, ụlọ akụ, ahịa, ụlọ nkwari akụ, ọrụ ọfịs na ọkwọ ụgbọala." },
      ],
    },
    "oru-na-lagos": {
      en: "jobs-in-lagos",
      h1: "Ọrụ na Lagọs {year}",
      label: "Ọrụ na Lagọs",
      description: "Ọrụ ọhụrụ na Lagọs maka {year}: ụlọ akụ, teknụzụ, ahịa, ọkwọ ụgbọala, ọrụ ọfịs na ndị ọzọ n'Ikeja, Victoria Island, Lekki na Lagọs niile.",
      intro: "Lagọs nwere ọrụ karịa ebe ọ bụla ọzọ na Naịjirịa. Lelee ọrụ ọhụrụ n'Ikeja, Victoria Island, Lekki, Yaba, Apapa na Lagọs niile, nke a na-emelite kwa ụbọchị.",
      ...LAGOS,
      faqs: [
        { q: "Kedu ụdị ọrụ kachasị dị na Lagọs?", a: "Ụlọ akụ, teknụzụ, ahịa, FMCG, njem na ibu ngwongwo (logistics), ọkwọ ụgbọala, ọrụ ọfịs na ụlọ nkwari akụ." },
      ],
    },
    "oru-na-benin": {
      en: "jobs-in-benin-city",
      h1: "Ọrụ na Benin City {year}",
      label: "Ọrụ na Benin",
      description: "Ọrụ ọhụrụ na Benin City na steeti Edo maka {year}: nkuzi, ahụike, ụlọ akụ, ahịa, mmanụ na gas, ọkwọ ụgbọala, ọrụ ọfịs na ndị ọzọ na GRA, Ugbowo, Ring Road na Benin niile.",
      intro: "Benin City bụ isi obodo steeti Edo, ọrụ ọhụrụ na-abatakwa kwa ụbọchị. Lelee ọrụ ọhụrụ na GRA, Ring Road, Sapele Road, Ugbowo, Uselu, Ikpoba Hill, Airport Road na Benin niile, nke a na-emelite kwa ụbọchị.",
      ...BENIN,
      faqs: [
        { q: "Kedu ụdị ọrụ kachasị dị na Benin City?", a: "Ọrụ nkuzi, ahụike, ụlọ akụ, ahịa, mmanụ na gas, ọkwọ ụgbọala na njem, họtel na ọrụ ọfịs. A na-etinye ọhụrụ kwa ụbọchị." },
        { q: "Benin City ọ bụ otu ihe ahụ na mba Benin?", a: "Mba. Benin City bụ isi obodo steeti Edo na Naịjirịa. Republic of Benin bụ mba ọzọ dị n'ọdịda anyanwụ Naịjirịa. Ọrụ niile dị na peeji a dị na Naịjirịa." },
        { q: "Ọ dị m mkpa ịkwụ ụgwọ tupu m nweta ọrụ?", a: "Mba. Ezigbo onye were ọrụ anaghị anara ego maka interview, ọzụzụ, uwe ọrụ ma ọ bụ akwụkwọ nnabata ọrụ. Ọ bụrụ na onye ọ bụla arịọ gị ego, kọọrọ anyị." },
      ],
    },
    "oru-graduate-trainee": {
      en: "graduate-trainee-jobs",
      h1: "Ọrụ graduate trainee na Naịjirịa {year}",
      label: "Ọrụ graduate trainee",
      description: "Mmemme graduate trainee na ọrụ mbido ọhụrụ na Naịjirịa maka {year}: ụlọ akụ, mmanụ na gas, FMCG, nkwukọrịta na gọọmentị.",
      intro: "Ọ bụrụ na ị gụchaala mahadum ma ọ bụ NYSC, lee mmemme graduate trainee na management trainee ọhụrụ ebe a. Tinye akwụkwọ n'oge n'ihi na ọtụtụ na-emechi ngwa ngwa.",
      ...GRAD,
      faqs: [
        { q: "Gịnị bụ mmemme graduate trainee?", a: "Ọ bụ ọrụ maka ndị gụchara akwụkwọ n'oge na-adịbeghị anya. A na-azụ gị na ngalaba dị iche iche nke ụlọ ọrụ ahụ ruo ọnwa 6 ruo 24 tupu ị bụrụ onye ọrụ na-adịgide adịgide." },
      ],
    },
    "oru-okwo-ugboala": {
      en: "transport-and-logistics-jobs-in-nigeria",
      h1: "Ọrụ ọkwọ ụgbọala na Naịjirịa {year}",
      label: "Ọrụ ọkwọ ụgbọala",
      description: "Ọrụ ọkwọ ụgbọala, dispatch rider na njem ọhụrụ na Naịjirịa maka {year}: ọkwọ ụgbọala onwe, nke ụlọ ọrụ, nke ụgbọala ibu na ndị ọzọ.",
      intro: "Lelee ọrụ ọkwọ ụgbọala ọhụrụ: ọkwọ ụgbọala onye, nke ụlọ ọrụ, bọs na ụgbọala ibu, dispatch rider na ọrụ njem n'Enugu, Owerri, Lagọs, Abuja na steeti ndị ọzọ.",
      ...DRIVER,
      faqs: [
        { q: "Gịnị ka m chọrọ iji nweta ọrụ ọkwọ ụgbọala?", a: "Ọtụtụ ndị were ọrụ chọrọ akwụkwọ ikike ịkwọ ụgbọala dị ndụ, ahụmịhe afọ ole na ole, na onye maara ụzọ nke ọma. Ụfọdụ na-achọkwa onye nkwado (guarantor)." },
      ],
    },
  },
};

/** The address of a language page. */
export const langPath = (lang: OtherLang, slug: string) => (slug ? `/${lang}/${slug}` : `/${lang}`);

/** hreflang links for a page: the English address plus every translation of it. */
export function hreflangs(enPath: string | null, match: (l: LangLanding, slug: string) => boolean): Record<string, string> {
  const out: Record<string, string> = {};
  if (enPath) { out["en-NG"] = enPath; out["x-default"] = enPath; }
  for (const lang of OTHER_LANGS) {
    const hit = Object.entries(LANG_LANDINGS[lang]).find(([slug, l]) => match(l, slug));
    if (hit) out[lang] = langPath(lang, hit[0]);
  }
  return out;
}
