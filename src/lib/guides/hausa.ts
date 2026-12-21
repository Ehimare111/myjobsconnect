import type { GuideSection } from "@/lib/landingGuides";

/** Sections every Hausa job page shares, after its own page-specific sections. */
const CV: GuideSection = {
  h: "Yadda za ka rubuta CV da zai sa mai ɗaukar aiki ya kira ka",
  p: [
    "Masu ɗaukar aiki suna ganin CV masu yawa kowace rana, don haka naka ya kamata ya zama mai tsabta kuma mai sauƙin karantawa. Ka sa ya zama shafi ɗaya ko biyu. A sama, rubuta sunanka, lambar wayarka, adireshin imel mai kyau, da garin da kake zaune.",
    "Bayan haka, rubuta ayyukan da ka yi a baya, ka fara da na baya-bayan nan. Ga kowanne, rubuta abin da ka yi da sakamakon da ka kawo, misali \"Na buɗe sababbin asusu 80 cikin watanni uku\" ko \"Na tuƙa motar kamfani na shekaru huɗu ba tare da haɗari ba\". Sannan ka rubuta makarantarka, NYSC, da duk wata takardar shaida ko ƙwarewa da kake da ita, kamar Excel, lasisin tuƙi ko HSE.",
    "Ka gyara CV ɗinka kaɗan ga kowane aikin da za ka nema, domin ya dace da abin da mai ɗaukar aikin yake nema. Idan kana son taimako, duba [sabis ɗinmu na rubuta CV](/cv-writing).",
  ],
};

const INTERVIEW: GuideSection = {
  h: "Yadda za ka shirya wa hira (interview)",
  p: ["Hira ita ce wurin da za ka nuna cewa za ka iya yin aikin. Ka yi waɗannan abubuwa:"],
  list: [
    "Ka karanta game da kamfanin kafin ka je: abin da suke sayarwa, abokan cinikinsu, da sabbin labarai game da su.",
    "Ka shirya gajerun labarai daga aiki ko makaranta da ke nuna cewa za ka iya aiki tare da mutane da magance matsala.",
    "Ka sa tufafi masu kyau, ka isa da wuri, ka kuma riƙe kwafin CV ɗinka da takardun shaidarka.",
    "Ka amsa tambayoyi kai tsaye. Idan ba ka gane tambaya ba, ka roƙe su su maimaita.",
    "Ka yi musu tambaya ɗaya ko biyu, kamar yadda aikin zai kasance kowace rana.",
  ],
};

const SCAM: GuideSection = {
  h: "Ka kiyayi 'yan damfara",
  p: [
    "Mai ɗaukar aiki na gaskiya ba ya karɓar kuɗi don fom, hira, horo, kayan aiki, gwajin lafiya ko takardar ɗaukar aiki. Idan wani ya nemi kuɗi daga gare ka kafin ka sami aiki, damfara ce.",
    "Ka nemi sunan kamfanin a Google, ka tabbatar ofishinsu yana a adireshin da suka ba ka, kuma ka je hira a ofis kawai, ba a otal ko gidan wani ba. Ka gaya wa iyalinka ko abokinka inda za ka. Kada ka ba kowa BVN ɗinka, PIN na katin ATM ko kalmar sirrin banki. Idan ka ga wani aiki da ke da shakku a shafinmu, ka kai mana rahoto.",
  ],
};

export const HAUSA_GUIDES: Record<string, GuideSection[]> = {
  "": [
    {
      h: "Yadda za ka sami aiki mai kyau a Najeriya",
      p: [
        "Kowace rana, sababbin ayyuka suna shigowa wannan shafi daga masu ɗaukar aiki da suka saka ayyuka a myjobsconnect da kuma daga wasu shafukan ayyuka da muka amince da su. Za ka ga ayyukan banki, mai da iskar gas, fasaha, NGO, gwamnati, kasuwanci, direba, asibiti, makaranta da otal, a Kano, Kaduna, Abuja, Legas da sauran jihohi.",
        "Kowane aiki yana da sunan kamfanin, wurin aikin, albashi idan mai ɗaukar aikin ya faɗa, da yadda za ka nema. Ka karanta komai da kyau kafin ka nema. Kada ka nemi kowane aiki: ka zaɓi waɗanda suka dace da ƙwarewarka, domin su ne aka fi kira.",
        "Idan ka gama makaranta ko NYSC, duba [ayyukan graduate trainee](/ha/aikin-graduate-trainee). Idan kai direba ne, duba [aikin direba](/ha/aikin-direba). Haka kuma za ka iya duba ayyuka a [Kano](/ha/aiki-a-kano), [Kaduna](/ha/aiki-a-kaduna), [Abuja](/ha/aiki-a-abuja) da [Benin](/ha/aiki-a-benin).",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "aiki-a-kano": [
    {
      h: "Aiki a Kano: abin da ya kamata ka sani",
      p: [
        "Kano ita ce cibiyar kasuwanci ta Arewacin Najeriya, kuma ɗaya daga cikin manyan birane a ƙasar. Akwai kasuwanni masu yawa, masana'antu a yankunan Sharada, Challawa da Bompai, bankuna, makarantu, jami'o'i, asibitoci, kamfanonin sufuri da ƙungiyoyin NGO.",
        "Ayyukan da aka fi samu a Kano sun haɗa da kasuwanci da sayarwa (sales), aikin masana'anta, aikin banki, koyarwa, aikin jinya da kiwon lafiya, ayyukan ofis, direba, mai gadi (security) da aikin otal. Ilimin harshen Hausa da Turanci duka yana taimakawa sosai a wajen aiki a Kano.",
      ],
    },
    {
      h: "Yadda za ka fice a cikin masu nema",
      list: [
        "Don aikin masana'anta, rubuta irin injinan da ka yi aiki da su da kuma takardun shaidar tsaro (safety) idan kana da su.",
        "Don aikin koyarwa, rubuta takardar shaidarka (kamar NCE, B.Ed ko TRCN) da darussan da ka koyar.",
        "Don aikin kasuwanci, faɗi kasuwannin da yankunan Kano da ka sani sosai, da adadin abin da ka sayar a baya.",
        "Don aikin direba, rubuta irin lasisinka da shekarun da ka yi kana tuƙi ba tare da haɗari ba.",
      ],
      p: ["Masu ɗaukar aiki a Kano suna son ma'aikata da za su amince da su. Ka nuna musu cewa ka cancanta:"],
    },
    CV, INTERVIEW, SCAM,
  ],

  "aiki-a-abuja": [
    {
      h: "Aiki a Abuja: abin da ya kamata ka sani",
      p: [
        "Abuja ita ce babban birnin Najeriya, don haka ma'aikatun gwamnati, hukumomi, ƙungiyoyin NGO, ofisoshin jakadanci, kamfanonin ba da shawara (consulting), bankuna da kamfanonin sadarwa suna da yawa a can. Ofisoshi suna Central Area, Wuse, Garki, Maitama, Asokoro, Utako da Jabi, yayin da ma'aikata da yawa ke zaune a Kubwa, Lugbe, Nyanya, Karu da Gwagwalada.",
        "Ayyukan NGO da consulting a Abuja galibi suna neman ƙwarewa ta musamman, kamar monitoring and evaluation, rubuta rahoto (report writing) ko gudanar da aiki (project management). Ka karanta bayanin aikin da kyau, ka kuma tabbatar CV ɗinka ya nuna cewa kana da abin da suke nema.",
      ],
    },
    {
      h: "Aikin gwamnati a Abuja",
      p: [
        "Ɗaukar aikin gwamnati yana bi ta shafukan gwamnati da ke ƙarewa da .gov.ng kawai. Babu wanda zai iya sayar maka da \"slot\" ko fom; aikin gwamnati kyauta ne. Bayan ka nema, hukumomi da yawa za su kira ka don gwajin kwamfuta (CBT) kan ilimin gama-gari, al'amuran yau da kullum, Turanci da lissafi. Ka yi atisaye da [tsoffin tambayoyin civil service](/past-questions/civil-service) kafin gwajin.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "aiki-a-kaduna": [
    {
      h: "Aiki a Kaduna: abin da ya kamata ka sani",
      p: [
        "Kaduna babban birni ne a Arewacin Najeriya mai tarihin masana'antu, ilimi da aikin soja. Akwai masana'antu, matatar mai ta Kaduna, bankuna, makarantu da jami'o'i, asibitoci, ƙungiyoyin NGO, kamfanonin sufuri da ofisoshin gwamnati. Ayyuka suna yankuna kamar Kaduna ta Arewa, Kaduna ta Kudu, Barnawa, Ungwan Rimi da Malali, haka kuma a Zaria da kewaye.",
        "Ayyukan da aka fi samu a Kaduna sun haɗa da aikin masana'anta, banki, koyarwa, kiwon lafiya, NGO, kasuwanci, direba da ayyukan ofis. Hanyar jirgin ƙasa tsakanin Kaduna da Abuja ta sa wasu mutane suna zaune a Kaduna suna aiki a Abuja.",
      ],
    },
    {
      h: "Shawarwari ga masu neman aiki a Kaduna",
      list: [
        "Ka shirya CV mai kyau na shafi ɗaya ko biyu, ka sa ƙwarewarka mafi muhimmanci a sama.",
        "Ka duba ayyukan NGO da gwamnati, domin suna yawan ɗaukar ma'aikata a Arewa. Duba [ayyukan NGO](/ngo-jobs-in-nigeria).",
        "Ka koyi amfani da kwamfuta, kamar Word, Excel da imel, domin ayyukan ofis da yawa suna buƙata.",
        "Ka ci gaba da duba wannan shafi, domin ana ƙara sababbin ayyuka kowace rana.",
      ],
      p: ["Waɗannan shawarwari za su taimaka maka:"],
    },
    CV, INTERVIEW, SCAM,
  ],

  "aiki-a-benin": [
    {
      h: "Ayyuka a Benin City: abin da ya kamata ka sani",
      p: [
        "Benin City ita ce babban birnin jihar Edo, kuma tana ɗaya daga cikin manyan birane mafi tsufa a Najeriya. Fadar Oba na Benin tana nan, kuma manyan hanyoyin da suka haɗa Legas, Warri, Asaba, Auchi da Abuja suna wucewa ta cikinta. Saboda haka ayyuka ba sa ƙarewa a Benin: makarantu, asibitoci, bankuna, kasuwanni, kamfanonin sufuri, otal-otal, kamfanonin mai da iskar gas da ofisoshin gwamnati suna ɗaukar ma'aikata kowane mako.",
        "Ofisoshi da bankuna da yawa suna Ring Road (King's Square), Akpakpava, Mission Road, Sapele Road, Airport Road da GRA. Jami'ar Benin (UNIBEN) da asibitin koyarwa na UBTH suna Ugbowo, don haka ayyukan makaranta da asibiti sun fi yawa a can. Kasuwanni, rumbunan ajiya, wuraren gyara da tashoshin mota suna Uselu, New Benin, Ikpoba Hill da Aduwawa.",
        "Ayyukan da ke wannan shafi sun fito daga masu ɗaukar aiki da suka saka ayyuka a myjobsconnect da kuma daga wasu shafukan ayyuka da muka amince da su. Kowane aiki yana da sunan kamfanin, wurin aikin a Benin, albashi idan an faɗa, da yadda za ka nema.",
      ],
    },
    {
      h: "Ayyukan da suka fi yawa a Benin",
      p: ["Kusan kowane irin aiki yana Benin, amma waɗannan ne suka fi fitowa:"],
      list: [
        "Koyarwa: makarantu masu zaman kansu, makarantun sakandare, jami'o'i da kwalejoji suna neman malamai, malaman jami'a, ma'aji da ma'aikatan ofis. Ka saka digirinka ko NCE da TRCN a cikin CV ɗinka.",
        "Kiwon lafiya: UBTH, asibitoci masu zaman kansu, ɗakunan gwaje-gwaje (lab) da kantunan magani suna neman ma'aikatan jinya (nurse), likitoci, masana kimiyyar lab, masu haɗa magani da ma'aikatan karɓar baƙi.",
        "Kasuwanci da sayar da kaya: Oba Market, New Benin Market, Uselu Market da shaguna a Ring Road da Sapele Road suna neman masu sayar da kaya, masu karɓar kuɗi (cashier), masu kula da shago da 'yan kasuwa. Duba [ayyukan kasuwanci a Turanci](/sales-and-marketing-jobs-in-nigeria).",
        "Mai da iskar gas: jihar Edo tana da mai, kuma Warri ba ta da nisa, don haka kamfanonin hidima da 'yan kwangila suna neman injiniyoyi, masu fasaha, jami'an HSE da direbobi.",
        "Direba da sufuri: kamfanonin motocin fasinja, manyan motoci da kamfanonin isar da kaya suna neman direbobi, dispatch rider da masu lodi. Duba [aikin direba](/ha/aikin-direba).",
        "Banki, otal da ayyukan ofis: bankuna, microfinance, otal-otal da kamfanonin tsaro suna neman ma'aikatan kula da abokan ciniki, masu karɓar kuɗi, masu hidimar abinci, masu tsabta da masu gadi.",
      ],
    },
    {
      h: "Albashi, kuɗin mota da zirga-zirga a Benin",
      p: [
        "Albashi a Benin bai kai na Legas ba, amma kuɗin haya, kuɗin mota da abinci sun fi sauƙi sosai. Ɗaki ko self-contain a Ugbowo, Uselu, Ikpoba Hill ko Ekehuan Road bai kai tsadar Legas ba, kuma mutane da yawa suna iya hawa keke Napep zuwa wurin aiki cikin ɗan lokaci. Don haka ɗan albashi a Benin zai iya fi maka amfani fiye da babban albashi a birni mai tsada.",
        "Duk da haka, ana samun cunkoson ababen hawa a Ring Road, Uselu, Sapele Road da Ikpoba Hill da safe da yamma, kuma wasu hanyoyi suna cika da ruwa lokacin damina. Kafin ka karɓi kowane aiki, duba adireshin, ka lissafa kuɗin mota na kowane wata, ka kuma tambaya game da alawus na sufuri, HMO, fansho (pension) da lokacin da ake biyan albashi. Wasu ayyuka za su sa ka yi tafiya zuwa Auchi, Ekpoma, Uromi ko jihar Delta, don haka ka karanta komai da kyau.",
      ],
    },
    {
      h: "Ka yi hankali da ayyukan ƙasashen waje",
      p: [
        "Jihar Edo ta sha wahala sosai daga safarar mutane (human trafficking). Wakilan ƙarya suna alƙawarin ayyuka masu albashi mai tsoka a Italiya, Turai, Gabas ta Tsakiya ko Libya, sai su karɓi kuɗi, su ƙwace fasfo, ko su kai mutane ta hanyar ƙasa da teku masu haɗari.",
        "Aikin ƙasar waje na gaskiya yana da takardar kwangila, bizar aiki ta gaskiya, kuma za ka yi tafiya a jirgin sama. Kada ka biya wani wakili kuɗi don samun shi. Idan ba ka da tabbas, ka je ofishin NAPTIP a Benin ko ka kira su kafin ka amince da komai.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "aikin-graduate-trainee": [
    {
      h: "Yadda shirin graduate trainee yake aiki",
      p: [
        "Shirin graduate trainee aiki ne ga waɗanda suka gama jami'a da NYSC kwanan nan. Bankuna, kamfanonin mai da iskar gas, FMCG, kamfanonin sadarwa, kamfanonin consulting da wasu hukumomin gwamnati ne ke gudanar da shi. Za a horar da kai, a kai ka sassa daban-daban, sannan a ba ka aiki na dindindin.",
        "Yawancinsu suna son digiri na farko (wani lokaci HND), takardar shaidar NYSC ko takardar keɓewa (exemption), da shekaru da ba su wuce kusan 26 zuwa 28 ba. Wasu suna son second class lower ko upper. Ka karanta abin da kowanne yake nema kafin ka nema.",
        "Shirye-shirye da yawa suna buɗewa tsakanin Janairu da Afrilu, da kuma tsakanin Agusta da Oktoba, amma wasu suna buɗewa a kowane lokaci. Suna iya rufewa da sauri, don haka ka nema da wuri.",
      ],
    },
    {
      h: "Gwajin aptitude: yadda za ka ci",
      p: [
        "Bayan ka nema, kamfanoni da yawa za su ba ka gwajin aptitude mai lissafi (kashi bisa ɗari, rabo, tebur da zane), harshe (karanta rubutu ka amsa gaskiya ne, ƙarya ne ko ba za a iya faɗa ba) da tunani (tsari da jerin abubuwa). Lokaci ba shi da yawa, don haka sauri yana da muhimmanci.",
        "Ka yi atisaye na makonni biyu zuwa huɗu da [tsoffin tambayoyinmu na graduate trainee](/past-questions/graduate-trainee). Ka yi amfani da agogo kowace rana. Bayan gwajin, hira kuma wani lokaci aikin rukuni (group exercise) za su biyo baya.",
      ],
    },
    CV, INTERVIEW, SCAM,
  ],

  "aikin-direba": [
    {
      h: "Aikin direba: abin da masu ɗaukar aiki ke so",
      p: [
        "Aikin direba yana da yawa a Najeriya: direban mutum, direban iyali, direban kamfani, direban babban jami'i (executive driver), direban bas na ma'aikata, direban babbar mota da tanka, da dispatch rider. Kamfanonin sufuri da isar da kaya (delivery) kuma suna neman masu kula da motoci (fleet supervisor) da ma'aikatan rumbun ajiya.",
        "Yawancin masu ɗaukar aiki suna son lasisin tuƙi daga FRSC mai aiki don irin motar da za ka tuƙa, ƙwarewar shekaru, sanin hanyoyi sosai, mai tsaya maka (guarantor) da wanda zai iya ba da shaida game da kai. Wasu suna son SSCE da wanda zai iya amfani da taswira a waya.",
      ],
    },
    {
      h: "Yadda za ka ƙarfafa CV ɗinka na direba",
      p: ["Mai ɗaukar aiki yana son ya amince da kai da motarsa da mutanensa. Ka sa CV ɗinka ya nuna haka:"],
      list: [
        "Rubuta irin lasisinka da lokacin da zai ƙare a sama, tare da takardar shaidar defensive driving idan kana da ita.",
        "Rubuta duk ayyukan direba da ka yi, sunan kamfanin, kwanan wata, da irin motar (mota, bas, babbar mota).",
        "Rubuta garuruwa da hanyoyin da ka sani sosai, har da hanyoyin tsakanin jihohi.",
        "Faɗi shekarun da ka yi kana tuƙi ba tare da haɗari ba.",
        "Saka mutum biyu da za su iya faɗin alheri game da kai, kamar tsohon maigidanka.",
      ],
      after: ["Idan aka ba ka aiki, ka tambayi albashi, lokutan aiki, ranakun hutu, kuɗin ƙarin aiki (overtime), da wanda zai biya kuɗin mai da gyaran mota. Kada ka biya kowa kuɗi don \"tantance lasisi\" ko kayan aiki kafin ka fara aiki."],
    },
    INTERVIEW, SCAM,
  ],
};
