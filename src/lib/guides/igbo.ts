import type { GuideSection } from "@/lib/landingGuides";

/** Sections every Igbo job page shares, after its own page-specific sections. */
const CV: GuideSection = {
  h: "Otu esi ede CV ga-eme ka onye were ọrụ kpọọ gị",
  p: [
    "Ndị were ọrụ na-ahụ ọtụtụ CV kwa ụbọchị, ya mere nke gị kwesịrị ịdị ọcha ma dị mfe ịgụ. Mee ka ọ bụrụ otu peeji ma ọ bụ abụọ. N'elu, dee aha gị, nọmba ekwentị gị, adreesị email kwesịrị ekwesị, na obodo ị bi.",
    "Mgbe ahụ, dee ọrụ ndị ị rụburu, malite na nke kacha ọhụrụ. Maka nke ọ bụla, dee ihe ị mere na ihe si na ya pụta, dịka \"Emepere m akaụntụ ọhụrụ 80 n'ime ọnwa atọ\" ma ọ bụ \"Akwọrọ m ụgbọala ụlọ ọrụ afọ anọ na-enweghị ihe mberede\". Mgbe ahụ, dee ụlọ akwụkwọ gị, NYSC, na asambodo ma ọ bụ nka ọ bụla ị nwere, dịka Excel, akwụkwọ ikike ịkwọ ụgbọala ma ọ bụ HSE.",
    "Gbanwee CV gị ntakịrị maka ọrụ ọ bụla ị na-achọ, ka o kwekọọ n'ihe onye were ọrụ na-achọ. Ọ bụrụ na ị chọrọ enyemaka, lee [ọrụ ide CV anyị](/cv-writing).",
  ],
};

const INTERVIEW: GuideSection = {
  h: "Otu esi akwado maka interview",
  p: ["Interview bụ ebe ị ga-egosi na ị nwere ike ịrụ ọrụ ahụ. Mee ihe ndị a:"],
  list: [
    "Gụọ banyere ụlọ ọrụ ahụ tupu ị gaa: ihe ha na-ere, ndị ahịa ha, na akụkọ ọhụrụ gbasara ha.",
    "Kwadebe obere akụkọ site n'ọrụ ma ọ bụ ụlọ akwụkwọ na-egosi na ị nwere ike iso ndị ọzọ rụkọọ ọrụ ma dozie nsogbu.",
    "Yikwasị uwe mara mma, bịa n'oge, ma jiri mbipụta CV gị na asambodo gị.",
    "Zaa ajụjụ ozugbo. Ọ bụrụ na ị ghọtaghị ajụjụ, rịọ ka ha kwughachi ya.",
    "Jụọ ha otu ajụjụ ma ọ bụ abụọ, dịka otu ọrụ ahụ ga-adị kwa ụbọchị.",
  ],
};

const SCAM: GuideSection = {
  h: "Kpachara anya maka ndị aghụghọ",
  p: [
    "Ezigbo onye were ọrụ anaghị anara ego maka fọm, interview, ọzụzụ, uwe ọrụ, nlele ahụike ma ọ bụ akwụkwọ nnabata ọrụ. Ọ bụrụ na onye ọ bụla rịọrọ gị ego tupu ị nweta ọrụ, aghụghọ ka ọ bụ.",
    "Chọọ aha ụlọ ọrụ ahụ na Google, hụ na ọfịs ha dị n'adreesị ha nyere gị, ma gaa interview naanị n'ọfịs, ọ bụghị na họtel ma ọ bụ n'ụlọ mmadụ. Gwa ezinụlọ gị ma ọ bụ enyi gị ebe ị na-aga. Enyela onye ọ bụla BVN gị, PIN kaadị ATM gị ma ọ bụ okwuntughe ụlọ akụ gị. Ọ bụrụ na ị hụrụ ọrụ ọ bụla na-enye obi abụọ na saịtị anyị, kọọrọ anyị.",
  ],
};

export const IGBO_GUIDES: Record<string, GuideSection[]> = {
  "": [
    {
      h: "Otu esi chọta ezigbo ọrụ na Naịjirịa",
      p: [
        "Kwa ụbọchị, ọrụ ọhụrụ na-abata na peeji a site n'aka ndị were ọrụ tinyere ọrụ na myjobsconnect na site na saịtị ọrụ ndị ọzọ anyị tụkwasịrị obi. Ị ga-ahụ ọrụ ụlọ akụ, mmanụ na gas, teknụzụ, NGO, gọọmentị, ahịa, ọkwọ ụgbọala, ụlọ ọgwụ, ụlọ akwụkwọ na họtel, n'Enugu, Owerri, Onitsha, Aba, Lagọs, Abuja na steeti ndị ọzọ.",
        "Ọrụ ọ bụla nwere aha ụlọ ọrụ ahụ, ebe ọrụ ahụ dị, ụgwọ ọnwa ma ọ bụrụ na onye were ọrụ kwuru ya, na otu esi etinye akwụkwọ. Gụọ ihe niile nke ọma tupu ị tinye akwụkwọ. Etinyela akwụkwọ n'ọrụ niile: họrọ ndị dabara n'ahụmịhe gị, n'ihi na ha ka a na-akpọkarị.",
        "Ọ bụrụ na ị gụchala akwụkwọ ma ọ bụ NYSC, lee [ọrụ graduate trainee](/ig/oru-graduate-trainee). Ọ bụrụ na ị bụ onye ọkwọ ụgbọala, lee [ọrụ ọkwọ ụgbọala](/ig/oru-okwo-ugboala). Ị nwekwara ike ilele ọrụ na [Enugu](/ig/oru-na-enugu), [Owerri](/ig/oru-na-owerri), [Lagọs](/ig/oru-na-lagos) na [Benin](/ig/oru-na-benin).",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "oru-na-enugu": [
    {
      h: "Ọrụ na Enugu: ihe ị kwesịrị ịma",
      p: [
        "Enugu bụ isi obodo steeti Enugu na otu n'ime obodo ndị kachasị mkpa n'Ọwụwa Anyanwụ Naịjirịa. Ọ nwere ụlọ ọrụ gọọmentị, mahadum na ụlọ akwụkwọ, ụlọ ọgwụ, ụlọ akụ, ụlọ ahịa, họtel, ụlọ ọrụ teknụzụ na ụlọ ọrụ njem. Ọrụ dị n'akụkụ dịka Independence Layout, GRA, New Haven, Trans-Ekulu, Ogui na Abakpa.",
        "Ọrụ a na-ahụkarị n'Enugu gụnyere nkuzi, ọrụ nọọsụ na ahụike, ọrụ ụlọ akụ, ahịa (sales), ọrụ ọfịs, ọkwọ ụgbọala, nche (security) na ọrụ họtel. Ọtụtụ ụlọ ọrụ teknụzụ ọhụrụ na-amalite n'Enugu, ya mere ọrụ teknụzụ na ọrụ site n'ụlọ (remote) na-abawanye.",
      ],
    },
    {
      h: "Otu ị ga-esi pụta ìhè",
      list: [
        "Maka ọrụ nkuzi, dee asambodo gị (dịka NCE, B.Ed ma ọ bụ TRCN) na isiokwu ị kuziri.",
        "Maka ọrụ ahụike, dee akwụkwọ ikike ọrụ gị (licence) na mgbe ọ ga-agwụ.",
        "Maka ọrụ ahịa, kwuo akụkụ Enugu ị maara nke ọma na ihe ị rere na mbụ.",
        "Maka ọrụ teknụzụ, gosi ọrụ ị rụrụ, dịka GitHub ma ọ bụ portfolio. Lee kwa [ọrụ remote](/remote-jobs-in-nigeria).",
      ],
      p: ["Ndị were ọrụ n'Enugu chọrọ ndị ọrụ ha nwere ike ịtụkwasị obi. Gosi ha na ị kwesịrị:"],
    },
    CV, INTERVIEW, SCAM,
  ],

  "oru-na-owerri": [
    {
      h: "Ọrụ na Owerri: ihe ị kwesịrị ịma",
      p: [
        "Owerri bụ isi obodo steeti Imo. A ma ya ama maka họtel, ụlọ nri na ebe ntụrụndụ, yana mahadum, ụlọ ọgwụ, ụlọ akụ, ụlọ ọrụ gọọmentị na ụlọ ahịa. Ọrụ dị n'akụkụ dịka Wetheral Road, Douglas Road, New Owerri, Ikenegbu na Works Layout.",
        "Ọrụ a na-ahụkarị n'Owerri gụnyere ọrụ họtel na ụlọ nri (ndị na-anabata ọbịa, ndị na-eje ozi, ndị esi nri), nkuzi, ọrụ nọọsụ na ahụike, ọrụ ụlọ akụ, ahịa, ọrụ ọfịs, ọkwọ ụgbọala na nche.",
      ],
    },
    {
      h: "Ndụmọdụ maka ndị na-achọ ọrụ n'Owerri",
      list: [
        "Maka ọrụ họtel, kwuo ahụmịhe gị n'ilekọta ndị ọbịa, na oge ọ bụla ị rụrụ ọrụ n'abalị ma ọ bụ na ngwụsị izu.",
        "Kwadebe CV dị mma nke otu peeji ma ọ bụ abụọ, tinye nka gị kachasị mkpa n'elu.",
        "Mụta iji kọmputa, dịka Word, Excel na email, n'ihi na ọtụtụ ọrụ ọfịs chọrọ ya.",
        "Na-alọghachi ilele peeji a, n'ihi na a na-agbakwunye ọrụ ọhụrụ kwa ụbọchị.",
      ],
      p: ["Ndụmọdụ ndị a ga-enyere gị aka:"],
    },
    CV, INTERVIEW, SCAM,
  ],

  "oru-na-lagos": [
    {
      h: "Ọrụ na Lagọs: ihe ị kwesịrị ịma",
      p: [
        "Lagọs bụ ebe ọrụ kachasị dị na Naịjirịa. Ọtụtụ ụlọ akụ, ụlọ ọrụ teknụzụ, ụlọ ọrụ FMCG, ụlọ ọrụ njem, họtel na ụlọ nrụpụta ihe dị ebe a. Ọfịs ndị ukwu dị na Victoria Island, Ikoyi, Lekki na Ikeja, ebe ụlọ nrụpụta na ụlọ nchekwa ngwongwo dị na Apapa, Isolo, Ilupeju, Ikorodu na Agbara. Ọtụtụ ndị ahịa Igbo nọkwa n'ahịa ndị dịka Alaba, Trade Fair na Idumota.",
        "Mana n'ihi na ọrụ dị ukwuu na Lagọs, ndị na-achọ ọrụ dịkwa ukwuu. Ya mere, CV gị ga-adị mma, ma tinye akwụkwọ ngwa ngwa mgbe ị hụrụ ọrụ dabara gị.",
      ],
    },
    {
      h: "Chee echiche banyere okporo ụzọ",
      p: [
        "Na Lagọs, ebe ọfịs dị dị ezigbo mkpa. Ọ bụrụ na ị bi n'Ikorodu ma ọ bụ Ojo, ọrụ ahụ dịkwa na Victoria Island, ị nwere ike iji awa abụọ ma ọ bụ atọ n'okporo ụzọ n'ụtụtụ, ego ụgbọala nwekwara ike iri akụkụ buru ibu n'ụgwọ ọnwa gị. Tupu ị nabata ọrụ ọ bụla, lelee adreesị ya ma gbakọọ ego ụgbọala ga-efu gị kwa ọnwa. BRT, ụgbọ oloko na ụgbọ mmiri nwere ike inye aka n'ụzọ ụfọdụ.",
        "Mgbe e nyere gị ọrụ, jụọ banyere ụgwọ ọnwa, ego njem (transport allowance), HMO, pension na mgbe ha na-akwụ ụgwọ. Obere ụgwọ ọnwa dị nso n'ụlọ gị nwere ike ka mma karịa nnukwu ụgwọ dị anya.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "oru-na-benin": [
    {
      h: "Ọrụ na Benin City: ihe ị kwesịrị ịma",
      p: [
        "Benin City bụ isi obodo steeti Edo, ọ bụkwa otu n'ime obodo kachasị ochie na nke kachasị ukwuu na Naịjirịa. Obí Ọba Benin dị ebe ahụ, okporo ụzọ ndị ukwu jikọrọ Lagọs, Warri, Asaba, Onitsha, Auchi na Abuja na-agafekwa na ya. N'ihi nke a, ọrụ anaghị agwụ na Benin: ụlọ akwụkwọ, ụlọ ọgwụ, ụlọ akụ, ahịa, ụlọ ọrụ njem, họtel, ụlọ ọrụ mmanụ na gas na ọfịs gọọmentị na-ewe ndị ọrụ kwa izu. Ọtụtụ ndị Igbo bikwa na Benin, na-azụ ahịa ma na-arụ ọrụ n'ebe ahụ.",
        "Ọtụtụ ọfịs na ụlọ akụ dị na Ring Road (King's Square), Akpakpava, Mission Road, Sapele Road, Airport Road na GRA. Mahadum Benin (UNIBEN) na ụlọ ọgwụ UBTH dị n'Ugbowo, ya mere ọrụ ụlọ akwụkwọ na ụlọ ọgwụ dị ukwuu n'akụkụ ahụ. Ahịa, ụlọ nchekwa ngwongwo, ebe a na-arụzi ihe na ebe ụgbọala na-akwụsị dị na Uselu, New Benin, Ikpoba Hill na Aduwawa.",
        "Ọrụ ndị dị na peeji a si n'aka ndị were ọrụ tinyere ọrụ na myjobsconnect na site na saịtị ọrụ ndị ọzọ anyị tụkwasịrị obi. Ọrụ ọ bụla nwere aha ụlọ ọrụ ahụ, akụkụ Benin ebe ọrụ ahụ dị, ụgwọ ọnwa ma ọ bụrụ na ha kwuru ya, na otu esi etinye akwụkwọ.",
      ],
    },
    {
      h: "Ọrụ kachasị dị na Benin",
      p: ["Ụdị ọrụ niile dị na Benin, mana ndị a na-apụtakarị:"],
      list: [
        "Nkuzi: ụlọ akwụkwọ nkeonwe, ụlọ akwụkwọ sekọndrị, mahadum na polytechnic na-achọ ndị nkuzi, ndị nkuzi mahadum, bursar na ndị ọrụ ọfịs. Tinye degree ma ọ bụ NCE gị na TRCN na CV gị.",
        "Ahụike: UBTH, ụlọ ọgwụ nkeonwe, ụlọ nyocha (lab) na ụlọ ahịa ọgwụ na-achọ ndị nọọsụ, ndị dọkịta, ndị ọkachamara lab, ndị na-ere ọgwụ na ndị na-anabata ọbịa.",
        "Ahịa: Oba Market, New Benin Market, Uselu Market na ụlọ ahịa ndị dị na Ring Road na Sapele Road na-achọ ndị na-ere ihe, ndị na-anata ego (cashier), ndị na-elekọta ụlọ ahịa na ndị marketer. Lee [ọrụ ahịa n'asụsụ Bekee](/sales-and-marketing-jobs-in-nigeria).",
        "Mmanụ na gas: steeti Edo nwere mmanụ, Warri adịghịkwa anya, ya mere ụlọ ọrụ na-enye ọrụ na ndị kọntraktọ na-achọ ndị injinia, ndị teknịshan, ndị ọrụ HSE na ndị ọkwọ ụgbọala.",
        "Ọkwọ ụgbọala na njem: ụlọ ọrụ ụgbọala njem, ụgbọala ibu na ụlọ ọrụ na-ebuga ngwongwo na-achọ ndị ọkwọ ụgbọala, dispatch rider na ndị na-ebu ibu. Lee [ọrụ ọkwọ ụgbọala](/ig/oru-okwo-ugboala).",
        "Ụlọ akụ, họtel na ọrụ ọfịs: ụlọ akụ, microfinance, họtel na ụlọ ọrụ nche na-achọ ndị na-elekọta ndị ahịa, ndị cashier, ndị na-eje ozi, ndị na-asa ụlọ na ndị nche.",
      ],
    },
    {
      h: "Ụgwọ ọnwa, ego ụgbọala na njem na Benin",
      p: [
        "Ụgwọ ọnwa na Benin erughị nke Lagọs, mana ego ụlọ, ego ụgbọala na nri dị ọnụ ala karịa. Otu ụlọ ma ọ bụ self-contain n'Ugbowo, Uselu, Ikpoba Hill ma ọ bụ Ekehuan Road adịghị oke ọnụ dịka nke Lagọs, ọtụtụ mmadụ nwekwara ike ịnya keke ruo ebe ọrụ n'oge dị mkpụmkpụ. Ya mere, obere ụgwọ ọnwa na Benin nwere ike ịbara gị uru karịa nnukwu ụgwọ n'obodo dị oke ọnụ.",
        "Ka o sina dị, okporo ụzọ na-ejupụta na Ring Road, Uselu, Sapele Road na Ikpoba Hill n'ụtụtụ na mgbede, mmiri na-ejupụtakwa n'ụzọ ụfọdụ n'oge udu mmiri. Tupu ị nabata ọrụ ọ bụla, lelee adreesị ya, gbakọọ ego ụgbọala ga-efu gị kwa ọnwa, ma jụọ banyere ego njem (transport allowance), HMO, pension na mgbe ha na-akwụ ụgwọ. Ọrụ ụfọdụ ga-eme ka ị gaa Auchi, Ekpoma, Uromi ma ọ bụ steeti Delta, ya mere gụọ ihe niile nke ọma.",
      ],
    },
    {
      h: "Kpachara anya maka ọrụ mba ofesi",
      p: [
        "Steeti Edo ahụwo ahụhụ nke ukwuu n'aka ndị na-azụ ahịa mmadụ (human trafficking). Ndị nnọchiteanya aghụghọ na-ekwe nkwa ọrụ na-akwụ ụgwọ buru ibu n'Italy, Europe, Middle East ma ọ bụ Libya, ha na-anara ego, na-anara paspọtụ, ma ọ bụ na-ebuga ndị mmadụ n'ụzọ ala na oke osimiri dị egwu.",
        "Ezigbo ọrụ mba ofesi nwere akwụkwọ nkwekọrịta (contract), visa ọrụ ziri ezi, ị ga-ejikwa ụgbọelu aga. Ekwesighi ịkwụ onye nnọchiteanya ọ bụla ego iji nweta ya. Ọ bụrụ na o doghị gị anya, gaa n'ọfịs NAPTIP dị na Benin ma ọ bụ kpọọ ha tupu ị kweta ihe ọ bụla.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "oru-graduate-trainee": [
    {
      h: "Otu mmemme graduate trainee si arụ ọrụ",
      p: [
        "Mmemme graduate trainee bụ ọrụ maka ndị gụchara mahadum na NYSC n'oge na-adịbeghị anya. Ụlọ akụ, ụlọ ọrụ mmanụ na gas, FMCG, ụlọ ọrụ nkwukọrịta, ụlọ ọrụ consulting na ụfọdụ ụlọ ọrụ gọọmentị na-eme ya. Ha ga-azụ gị, kpọga gị na ngalaba dị iche iche, wee nye gị ọrụ na-adịgide adịgide.",
        "Ọtụtụ n'ime ha chọrọ nzere mbụ (mgbe ụfọdụ HND), asambodo NYSC ma ọ bụ akwụkwọ mgbapụta (exemption), na afọ ndụ na-erughị ihe dịka 26 ruo 28. Ụfọdụ chọrọ second class lower ma ọ bụ upper. Gụọ ihe nke ọ bụla chọrọ tupu ị tinye akwụkwọ.",
        "Ọtụtụ mmemme na-emeghe n'agbata Jenụwarị na Eprel, na n'agbata Ọgọst na Ọktoba, mana ụfọdụ na-emeghe oge ọ bụla. Ha nwere ike imechi ngwa ngwa, ya mere tinye akwụkwọ n'oge.",
      ],
    },
    {
      h: "Ule aptitude: otu ị ga-esi gafee",
      p: [
        "Mgbe ị tinyere akwụkwọ, ọtụtụ ụlọ ọrụ ga-enye gị ule aptitude nwere mgbakọ na mwepụ (pasentị, oke, tebụl na eserese), asụsụ (gụọ ederede ma zaa eziokwu, ụgha ma ọ bụ enweghị ike ikwu) na echiche (usoro na ndepụta). Oge adịghị ukwuu, ya mere ọsọ dị mkpa.",
        "Mee omume izu abụọ ruo anọ site na [ajụjụ ochie graduate trainee](/past-questions/graduate-trainee) anyị. Jiri elekere kwa ụbọchị. Mgbe ule ahụ gasịrị, interview na mgbe ụfọdụ ọrụ otu (group exercise) ga-esote.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "oru-okwo-ugboala": [
    {
      h: "Ọrụ ọkwọ ụgbọala: ihe ndị were ọrụ chọrọ",
      p: [
        "Ọrụ ọkwọ ụgbọala dị ukwuu na Naịjirịa: onye ọkwọ ụgbọala nke mmadụ, nke ezinụlọ, nke ụlọ ọrụ, nke onye isi (executive driver), nke bọs ndị ọrụ, nke ụgbọala ibu na tanka, na dispatch rider. Ụlọ ọrụ njem na nnyefe ngwongwo (delivery) na-achọkwa ndị na-elekọta ụgbọala (fleet supervisor) na ndị ọrụ ụlọ nchekwa ngwongwo.",
        "Ọtụtụ ndị were ọrụ chọrọ akwụkwọ ikike ịkwọ ụgbọala site na FRSC dị ndụ maka ụdị ụgbọala ị ga-akwọ, ahụmịhe afọ ole na ole, onye maara ụzọ nke ọma, onye nkwado (guarantor) na onye nwere ike ịgba akaebe banyere gị. Na Lagọs, ọtụtụ na-achọkwa asambodo LASDRI. Ụfọdụ chọrọ SSCE na onye nwere ike iji maapụ n'ekwentị.",
      ],
    },
    {
      h: "Otu ị ga-esi mee ka CV ọkwọ ụgbọala gị sie ike",
      p: ["Onye were ọrụ chọrọ ịtụkwasị gị obi n'ụgbọala ya na ndị ya. Mee ka CV gị gosi ya:"],
      list: [
        "Dee ụdị akwụkwọ ikike gị na mgbe ọ ga-agwụ n'elu, yana asambodo LASDRI ma ọ bụ defensive driving ma ọ bụrụ na ị nwere ya.",
        "Dee ọrụ ọkwọ ụgbọala niile ị rụburu, aha ụlọ ọrụ, ụbọchị, na ụdị ụgbọala (moto, bọs, ụgbọala ibu).",
        "Dee obodo na ụzọ ị maara nke ọma, gụnyere ụzọ dị n'etiti steeti.",
        "Kwuo afọ ole ị kwọrọ ụgbọala na-enweghị ihe mberede.",
        "Tinye mmadụ abụọ nwere ike ikwu ihe ọma gbasara gị, dịka onye isi gị mbụ.",
      ],
      after: ["Mgbe e nyere gị ọrụ, jụọ banyere ụgwọ ọnwa, awa ọrụ, ụbọchị ezumike, ego ọrụ ntụkwasị (overtime), na onye ga-akwụ ụgwọ mmanụ na ndozi ụgbọala. Akwụla onye ọ bụla ego maka \"nlele akwụkwọ ikike\" ma ọ bụ uwe ọrụ tupu ị malite ọrụ."],
    },
    INTERVIEW, SCAM,
  ],
};
