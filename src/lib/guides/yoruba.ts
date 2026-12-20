import type { GuideSection } from "@/lib/landingGuides";

/** Sections every Yoruba job page shares, after its own page-specific sections. */
const CV: GuideSection = {
  h: "Bí o ṣe lè kọ CV tí yóò mú kí agbanisíṣẹ́ pè ọ́",
  p: [
    "Agbanisíṣẹ́ máa ń rí ọ̀pọ̀lọpọ̀ CV lójoojúmọ́, nítorí náà CV tìrẹ gbọ́dọ̀ mọ́ kí ó sì rọrùn láti kà. Jẹ́ kí ó jẹ́ ojú-ìwé kan tàbí méjì. Ní òkè, kọ orúkọ rẹ, nọ́ńbà fóònù rẹ, àdírẹ́sì ímeèlì tó bójú mu, àti ìlú tí o ń gbé.",
    "Lẹ́yìn náà, kọ àwọn iṣẹ́ tí o ti ṣe rí, bẹ̀rẹ̀ láti èyí tó kẹ́yìn. Fún ọ̀kọ̀ọ̀kan, kọ ohun tí o ṣe àti èsì tí o mú wá, fún àpẹẹrẹ \"Mo ṣí àkáǹtì tuntun 80 láàrin oṣù mẹ́ta\" tàbí \"Mo wa ọkọ̀ ilé iṣẹ́ fún ọdún mẹ́rin láìsí ìjàǹbá\". Lẹ́yìn èyí, kọ ilé ìwé rẹ, NYSC rẹ, àti àwọn ìwé-ẹ̀rí tàbí ọgbọ́n tí o ní, bí Excel, ìwé àṣẹ awakọ̀ tàbí HSE.",
    "Ṣe àtúnṣe díẹ̀ sí CV rẹ fún iṣẹ́ kọ̀ọ̀kan tí o bá ń bèrè fún, kí ó lè bá ohun tí agbanisíṣẹ́ ń wá mu. Tí o bá fẹ́ ìrànlọ́wọ́, wo [iṣẹ́ kíkọ CV wa](/cv-writing).",
  ],
};

const INTERVIEW: GuideSection = {
  h: "Bí o ṣe lè múra fún ìfọ̀rọ̀wánilẹ́nuwò",
  p: ["Ìfọ̀rọ̀wánilẹ́nuwò (interview) ni ibi tí o ti máa fihàn pé o lè ṣe iṣẹ́ náà. Ṣe àwọn nǹkan wọ̀nyí:"],
  list: [
    "Ka nípa ilé iṣẹ́ náà ṣáájú: ohun tí wọ́n ń tà, àwọn oníbàárà wọn, àti ìròyìn tuntun nípa wọn.",
    "Múra àwọn ìtàn kúkúrú sílẹ̀ láti iṣẹ́ tàbí ilé ìwé tí ó fihàn pé o lè ṣiṣẹ́ pẹ̀lú àwọn ẹlòmíràn àti yanjú ìṣòro.",
    "Wọṣọ dáadáa, dé ní àkókò, kí o sì mú ẹ̀dà CV àti àwọn ìwé-ẹ̀rí rẹ dání.",
    "Dáhùn ìbéèrè ní tààrà. Tí o kò bá gbọ́ ìbéèrè yé, ní kí wọ́n tún un sọ.",
    "Béèrè ìbéèrè kan tàbí méjì lọ́wọ́ wọn náà, bí irú iṣẹ́ tí o máa ṣe lójoojúmọ́.",
  ],
};

const SCAM: GuideSection = {
  h: "Ṣọ́ra fún àwọn oníjìbìtì",
  p: [
    "Agbanisíṣẹ́ òtítọ́ kì í gba owó fún fọ́ọ̀mù, ìfọ̀rọ̀wánilẹ́nuwò, ìdánilẹ́kọ̀ọ́, aṣọ iṣẹ́, àyẹ̀wò ìlera tàbí lẹ́tà ìgbanisíṣẹ́. Tí ẹnikẹ́ni bá béèrè owó lọ́wọ́ rẹ kí o tó rí iṣẹ́, jìbìtì ni.",
    "Wá orúkọ ilé iṣẹ́ náà lórí Google, rí i dájú pé ọ́fíìsì wọn wà ní àdírẹ́sì tí wọ́n fún ọ, kí o sì lọ fún ìfọ̀rọ̀wánilẹ́nuwò ní ọ́fíìsì nìkan, kì í ṣe ní ilé ìtura tàbí ilé ẹnìkan. Sọ fún ẹbí tàbí ọ̀rẹ́ rẹ ibi tí o ń lọ. Má ṣe fún ẹnikẹ́ni ní BVN rẹ, PIN káàdì ATM rẹ tàbí ọ̀rọ̀ aṣínà báńkì rẹ. Tí o bá rí iṣẹ́ tó ń ṣe ọ́ ní iyèméjì lórí ojú-òpó wa, jábọ̀ rẹ̀ fún wa.",
  ],
};

export const YORUBA_GUIDES: Record<string, GuideSection[]> = {
  "": [
    {
      h: "Bí o ṣe lè rí iṣẹ́ tó dára ní Nàìjíríà",
      p: [
        "Lójoojúmọ́, iṣẹ́ tuntun ń wọlé sí ojú-ìwé yìí láti ọ̀dọ̀ àwọn agbanisíṣẹ́ tí wọ́n gbé iṣẹ́ sórí myjobsconnect àti láti àwọn ojú-òpó iṣẹ́ mìíràn tí a gbẹ́kẹ̀lé. Ìwọ yóò rí iṣẹ́ ilé ìfowópamọ́, epo rọ̀bì, ìmọ̀ ẹ̀rọ, NGO, ìjọba, títà ọjà, awakọ̀, ilé ìwòsàn, ilé ìwé àti ilé ìtura, ní Èkó, Ìbàdàn, Àbújá, Port Harcourt àti gbogbo ìpínlẹ̀ mìíràn.",
        "Iṣẹ́ kọ̀ọ̀kan ní orúkọ ilé iṣẹ́ náà, ibi tí iṣẹ́ wà, owó oṣù tí agbanisíṣẹ́ bá sọ ọ́, àti bí o ṣe lè bèrè. Ka gbogbo ohun tí wọ́n kọ dáadáa kí o tó bèrè. Má ṣe bèrè fún gbogbo iṣẹ́: yan àwọn tí ó bá ìrírí rẹ mu, nítorí àwọn ni wọ́n máa ń pè padà jù.",
        "Tí o bá ṣẹ̀ṣẹ̀ parí ilé ìwé tàbí NYSC, wo [iṣẹ́ graduate trainee](/yo/ise-graduate-trainee). Tí o bá jẹ́ awakọ̀, wo [iṣẹ́ awakọ̀](/yo/ise-awako). O tún lè wo iṣẹ́ ní [Èkó](/yo/ise-ni-eko), [Ìbàdàn](/yo/ise-ni-ibadan) àti [Àbújá](/yo/ise-ni-abuja).",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "ise-ni-eko": [
    {
      h: "Iṣẹ́ ní Èkó: ohun tí o yẹ kí o mọ̀",
      p: [
        "Èkó ni ọjà iṣẹ́ tó tóbi jù ní Nàìjíríà. Ọ̀pọ̀ ilé ìfowópamọ́, ilé iṣẹ́ ìmọ̀ ẹ̀rọ, ilé iṣẹ́ FMCG, ilé iṣẹ́ ìrìnnà, ilé ìtura àti iléeṣẹ́ ẹ̀rọ wà níbí. Àwọn ọ́fíìsì ńlá wà ní Victoria Island, Ikoyi, Lekki àti Ikeja, nígbà tí àwọn iléeṣẹ́ àti ilé ìkó-ẹrù wà ní Apapa, Isolo, Ilupeju, Ikorodu àti Agbara.",
        "Ṣùgbọ́n nítorí pé iṣẹ́ pọ̀ ní Èkó, àwọn tí ń wá iṣẹ́ náà pọ̀ gan-an. Nítorí náà, CV rẹ gbọ́dọ̀ dára, kí o sì yára bèrè nígbà tí o bá rí iṣẹ́ tó bá ọ mu.",
      ],
    },
    {
      h: "Ronú nípa súnkẹrẹ-fàkẹrẹ ọkọ̀",
      p: [
        "Ní Èkó, ibi tí ọ́fíìsì wà ṣe pàtàkì gan-an. Tí o bá ń gbé ní Ikorodu tàbí Ojo, tí iṣẹ́ sì wà ní Victoria Island, o lè lo wákàtí méjì tàbí mẹ́ta lójú ọ̀nà láàárọ̀, owó ọkọ̀ sì lè jẹ ìpín ńlá nínú owó oṣù rẹ. Kí o tó gba iṣẹ́ kankan, ṣàyẹ̀wò àdírẹ́sì náà kí o sì ṣírò iye tí ọkọ̀ yóò ná ọ lóṣù. BRT, ọkọ̀ ojú-irin àti ọkọ̀ ojú-omi lè ràn ọ́ lọ́wọ́ ní àwọn ọ̀nà kan.",
        "Nígbà tí wọ́n bá fún ọ ní iṣẹ́, béèrè nípa owó oṣù, owó ọkọ̀ (transport allowance), HMO, owó ìfẹ̀yìntì (pension) àti ìgbà tí wọ́n máa ń sanwó. Owó oṣù kékeré nítòsí ilé rẹ lè dára ju owó ńlá tí ó jìnnà lọ.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "ise-ni-ibadan": [
    {
      h: "Iṣẹ́ ní Ìbàdàn: ohun tí o yẹ kí o mọ̀",
      p: [
        "Ìbàdàn ni olú-ìlú ìpínlẹ̀ Ọ̀yọ́, ó sì jẹ́ ọ̀kan lára àwọn ìlú tó tóbi jù ní Nàìjíríà. Ọ̀pọ̀ ilé ìwé, yunifásítì, ilé ìwòsàn, ilé ìfowópamọ́, ilé iṣẹ́ ìjọba, ilé iṣẹ́ àgbẹ̀ àti ìwádìí, ilé ìtajà àti ilé iṣẹ́ ìrìnnà wà níbí. Iṣẹ́ wà ní àwọn agbègbè bí Ring Road, Dugbe, Bodija, Challenge, Jericho, Iwo Road àti Mokola.",
        "Àwọn iṣẹ́ tí ó wọ́pọ̀ ní Ìbàdàn ni olùkọ́, nọ́ọ̀sì, òṣìṣẹ́ ọ́fíìsì, akọ̀wé, olùtajà (sales), awakọ̀, olùtọ́jú ilé (cleaner), òṣìṣẹ́ ilé ìtura àti ẹ̀ṣọ́ (security). Owó ilé àti ìnáwó ojoojúmọ́ ní Ìbàdàn kéré ju ti Èkó lọ, èyí sì jẹ́ kí ọ̀pọ̀ ènìyàn fẹ́ràn láti ṣiṣẹ́ níbẹ̀.",
      ],
    },
    {
      h: "Bí o ṣe lè yàtọ̀ láàrin àwọn olùbèrè",
      list: [
        "Fún iṣẹ́ olùkọ́, kọ ìwé-ẹ̀rí rẹ (bí NCE, B.Ed tàbí TRCN) àti àwọn kíláàsì tàbí ẹ̀kọ́ tí o ti kọ́ rí.",
        "Fún iṣẹ́ ilé ìwòsàn, kọ ìwé àṣẹ iṣẹ́ rẹ (licence) àti ọjọ́ tí ó máa parí.",
        "Fún iṣẹ́ olùtọ́jú ilé àti ẹ̀ṣọ́, sọ iye ọdún tí o ti ṣiṣẹ́ àti ẹni tí ó lè jẹ́rìí sí ọ (reference).",
        "Fún iṣẹ́ títà ọjà, sọ àwọn agbègbè Ìbàdàn tí o mọ̀ dáadáa.",
      ],
      p: ["Àwọn agbanisíṣẹ́ ní Ìbàdàn fẹ́ràn òṣìṣẹ́ tí wọ́n lè gbẹ́kẹ̀lé. Fihàn wọ́n pé o yẹ:"],
    },
    CV, INTERVIEW, SCAM,
  ],

  "ise-ni-abuja": [
    {
      h: "Iṣẹ́ ní Àbújá: ohun tí o yẹ kí o mọ̀",
      p: [
        "Àbújá ni olú-ìlú Nàìjíríà, nítorí náà àwọn ilé iṣẹ́ ìjọba, àwọn NGO, àwọn ilé aṣojú orílẹ̀-èdè òkèèrè (embassy), ilé iṣẹ́ ìgbìmọ̀ràn (consulting), ilé ìfowópamọ́ àti ilé iṣẹ́ ìbánisọ̀rọ̀ pọ̀ níbẹ̀. Àwọn ọ́fíìsì wà ní Central Area, Wuse, Garki, Maitama, Asokoro, Utako àti Jabi, nígbà tí ọ̀pọ̀ òṣìṣẹ́ ń gbé ní Kubwa, Lugbe, Nyanya, Karu àti Gwagwalada.",
        "Iṣẹ́ NGO àti consulting ní Àbújá sábà máa ń béèrè ìrírí pàtó, bí monitoring and evaluation, kíkọ ìròyìn (report writing) tàbí ìṣàkóso iṣẹ́ (project management). Ka àpèjúwe iṣẹ́ náà dáadáa, kí o sì rí i dájú pé CV rẹ fihàn pé o ní ohun tí wọ́n ń wá.",
      ],
    },
    {
      h: "Iṣẹ́ ìjọba ní Àbújá",
      p: [
        "Ìgbanisíṣẹ́ ìjọba máa ń lọ nípasẹ̀ ojú-òpó ìjọba tí ó parí pẹ̀lú .gov.ng nìkan. Kò sí ẹni tí ó lè tà \"slot\" tàbí fọ́ọ̀mù fún ọ; iṣẹ́ ìjọba jẹ́ ọ̀fẹ́. Lẹ́yìn tí o bá bèrè, ọ̀pọ̀ àjọ máa ń pè ọ́ fún ìdánwò kọ̀ǹpútà (CBT) lórí ìmọ̀ gbogbogbò, ọ̀rọ̀ tó ń lọ lọ́wọ́, èdè Gẹ̀ẹ́sì àti ìṣirò. Ṣe àdánrawò pẹ̀lú [ìbéèrè àtijọ́ civil service](/past-questions/civil-service) kí o tó lọ ṣe ìdánwò.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "ise-graduate-trainee": [
    {
      h: "Bí ètò graduate trainee ṣe ń ṣiṣẹ́",
      p: [
        "Ètò graduate trainee jẹ́ iṣẹ́ fún àwọn tí wọ́n ṣẹ̀ṣẹ̀ parí ilé ìwé gíga àti NYSC. Ilé ìfowópamọ́, ilé iṣẹ́ epo rọ̀bì, FMCG, ilé iṣẹ́ ìbánisọ̀rọ̀, ilé iṣẹ́ consulting àti àwọn àjọ ìjọba kan ló máa ń ṣe é. Wọ́n máa kọ́ ọ, wọ́n máa gbé ọ kiri oríṣiríṣi ẹ̀ka, lẹ́yìn náà wọ́n máa fún ọ ní iṣẹ́ títí.",
        "Ọ̀pọ̀ nínú wọn fẹ́ oyè àkọ́kọ́ (nígbà mìíràn HND), ìwé-ẹ̀rí NYSC tàbí lẹ́tà ìyọ̀ǹda (exemption), àti ọjọ́ orí tí kò ju bíi ọdún 26 sí 28 lọ. Àwọn kan fẹ́ second class lower tàbí upper. Ka ohun tí ọ̀kọ̀ọ̀kan ń béèrè kí o tó bèrè.",
        "Ọ̀pọ̀ ètò máa ń ṣí sílẹ̀ láàrin oṣù Ṣẹ́rẹ́ (January) sí Igbe (April), àti láàrin Ògún (August) sí Ọ̀wàrà (October), ṣùgbọ́n àwọn kan máa ń ṣí nígbàkígbà. Wọ́n lè tì kíákíá, nítorí náà bèrè ní kùtùkùtù.",
      ],
    },
    {
      h: "Ìdánwò aptitude: bí o ṣe lè yege",
      p: [
        "Lẹ́yìn tí o bá bèrè, ọ̀pọ̀ ilé iṣẹ́ máa fún ọ ní ìdánwò aptitude tí ó ní ìṣirò (ìdá-ọgọ́rùn-ún, ìpín, tábìlì àti àwòrán), èdè (ka àyọkà kí o sì dáhùn òótọ́, irọ́ tàbí a kò lè sọ) àti ìrònú (àpẹẹrẹ àti ìtẹ̀léra). Àkókò kò pọ̀, nítorí náà ìyára ṣe pàtàkì.",
        "Ṣe àdánrawò fún ọ̀sẹ̀ méjì sí mẹ́rin pẹ̀lú [ìbéèrè àtijọ́ graduate trainee](/past-questions/graduate-trainee) wa. Lo aago nígbà tí o bá ń ṣe é lójoojúmọ́. Lẹ́yìn ìdánwò, ìfọ̀rọ̀wánilẹ́nuwò àti nígbà mìíràn iṣẹ́ ẹgbẹ́ (group exercise) máa tẹ̀lé e.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "ise-awako": [
    {
      h: "Iṣẹ́ awakọ̀: ohun tí àwọn agbanisíṣẹ́ ń fẹ́",
      p: [
        "Iṣẹ́ awakọ̀ pọ̀ ní Nàìjíríà: awakọ̀ ẹnìkọ̀ọ̀kan, awakọ̀ ẹbí, awakọ̀ ilé iṣẹ́, awakọ̀ ọ̀gá àgbà (executive driver), awakọ̀ bọ́ọ̀sì òṣìṣẹ́, awakọ̀ ọkọ̀ akẹ́rù àti tanka, àti dispatch rider. Àwọn ilé iṣẹ́ ìrìnnà àti ìfijíṣẹ́ (delivery) tún ń wá alábòójútó ọkọ̀ (fleet supervisor) àti òṣìṣẹ́ ilé ìkó-ẹrù.",
        "Ọ̀pọ̀ agbanisíṣẹ́ fẹ́ ìwé àṣẹ awakọ̀ láti FRSC tí ó ṣì wúlò fún irú ọkọ̀ tí o máa wà, ìrírí ọdún díẹ̀, ẹni tó mọ ọ̀nà dáadáa, onígbọ̀wọ́ (guarantor) àti ẹni tí ó lè jẹ́rìí sí ọ. Ní Èkó, ọ̀pọ̀ agbanisíṣẹ́ tún ń béèrè ìwé-ẹ̀rí LASDRI. Àwọn kan fẹ́ SSCE àti ẹni tó lè lo máàpù orí fóònù.",
      ],
    },
    {
      h: "Bí o ṣe lè jẹ́ kí CV awakọ̀ rẹ lágbára",
      p: ["Agbanisíṣẹ́ fẹ́ gbẹ́kẹ̀lé ọ pẹ̀lú ọkọ̀ wọn àti àwọn ènìyàn wọn. Jẹ́ kí CV rẹ fihàn án:"],
      list: [
        "Kọ irú ìwé àṣẹ awakọ̀ rẹ àti ìgbà tí ó máa parí sí òkè, pẹ̀lú ìwé-ẹ̀rí LASDRI tàbí defensive driving tí o bá ní.",
        "Kọ gbogbo iṣẹ́ awakọ̀ tí o ti ṣe, orúkọ ilé iṣẹ́, ọjọ́, àti irú ọkọ̀ (mọ́tò, bọ́ọ̀sì, ọkọ̀ akẹ́rù).",
        "Kọ àwọn ìlú àti ọ̀nà tí o mọ̀ dáadáa.",
        "Sọ iye ọdún tí o ti wakọ̀ láìsí ìjàǹbá.",
        "Fi ènìyàn méjì tí ó lè sọ̀rọ̀ rere nípa rẹ kún un, bí ọ̀gá rẹ àtijọ́.",
      ],
      after: ["Nígbà tí wọ́n bá fún ọ ní iṣẹ́, béèrè nípa owó oṣù, wákàtí iṣẹ́, ọjọ́ ìsinmi, owó iṣẹ́ àfikún (overtime), àti ẹni tí yóò sanwó epo àti àtúnṣe ọkọ̀. Má ṣe san owó fún ẹnikẹ́ni fún \"àyẹ̀wò ìwé àṣẹ\" tàbí aṣọ iṣẹ́ kí o tó bẹ̀rẹ̀ iṣẹ́."],
    },
    INTERVIEW, SCAM,
  ],
};
