(function () {
  const mcqs = [
    // ================= HINDI =================
    {
      id: "hin-mcq-1",
      subject: "hindi",
      chapter: "गोधूलि: श्रम विभाजन और जाति प्रथा",
      vvi: true,
      question: "'श्रम विभाजन और जाति प्रथा' पाठ के लेखक कौन हैं?",
      options: ["महात्मा गाँधी", "भीमराव अंबेडकर", "हजारी प्रसाद द्विवेदी", "नलिन विलोचन शर्मा"],
      answer: 1,
      explanation: "'श्रम विभाजन और जाति प्रथा' बाबा साहेब भीमराव अंबेडकर के प्रसिद्ध भाषण 'एनिहिलेशन ऑफ कास्ट' का हिंदी रूपांतरण है।"
    },
    {
      id: "hin-mcq-2",
      subject: "hindi",
      chapter: "गोधूलि: विष के दाँत",
      vvi: true,
      question: "सेन साहब की कार की कीमत क्या थी और मदन ने काशू के कितने दाँत तोड़ डाले?",
      options: ["साढ़े सात हजार, दो दाँत", "दस हजार, तीन दाँत", "पाँच हजार, एक दाँत", "आठ हजार, दो दाँत"],
      answer: 0,
      explanation: "नलिन विलोचन शर्मा की कहानी 'विष के दाँत' में सेन साहब की काली मोटरकार साढ़े सात हजार की थी और मदन ने झगड़े में काशू (खोखा) के दो दाँत तोड़ दिए थे।"
    },
    {
      id: "hin-mcq-3",
      subject: "hindi",
      chapter: "गोधूलि: बहादुर",
      vvi: true,
      question: "'बहादुर' कहानी के मुख्य पात्र बहादुर का पूरा नाम क्या था और वह कहाँ का रहने वाला था?",
      options: ["दिल बहादुर, नेपाल", "राम बहादुर, बिहार", "शेर बहादुर, भूटान", "तेज बहादुर, असम"],
      answer: 0,
      explanation: "अमरकांत द्वारा रचित कहानी में बहादुर का पूरा नाम 'दिल बहादुर' था और वह नेपाल का रहने वाला एक पहाड़ी लड़का था।"
    },
    {
      id: "hin-mcq-4",
      subject: "hindi",
      chapter: "वर्णिका: दही वाली मंगम्मा",
      vvi: true,
      question: "'दही वाली मंगम्मा' किस भाषा की कहानी है और इसकी बहू का नाम क्या था?",
      options: ["तमिल, पप्पाति", "कन्नड़, नंजम्मा", "गुजराती, मंगू", "उड़िया, लक्ष्मी"],
      answer: 1,
      explanation: "श्रीनिवास द्वारा लिखित 'दही वाली मंगम्मा' कन्नड़ कहानी है। मंगम्मा की बहू का नाम नंजम्मा था।"
    },
    {
      id: "hin-mcq-5",
      subject: "hindi",
      chapter: "गोधूलि काव्यखंड",
      vvi: true,
      question: "'राम नाम बिनु बिरथे जगि जनमा' किस कवि की रचना है?",
      options: ["रसखान", "घनानंद", "गुरु नानक", "तुलसीदास"],
      answer: 2,
      explanation: "यह पद सिख धर्म के प्रथम गुरु, गुरु नानक देव जी की रचना है।"
    },
    {
      id: "hin-mcq-6",
      subject: "hindi",
      chapter: "हिंदी व्याकरण: संधि एवं समास",
      vvi: true,
      question: "'महोत्सव' शब्द का सही संधि-विच्छेद क्या होगा?",
      options: ["महो + उत्सव", "महा + उत्सव", "मह + ओत्सव", "महा + ओत्सव"],
      answer: 1,
      explanation: "महा + उत्सव = महोत्सव (आ + उ = ओ, गुण स्वर संधि)।"
    },
    {
      id: "hin-mcq-7",
      subject: "hindi",
      chapter: "हिंदी व्याकरण: समास",
      vvi: true,
      question: "'यथाशक्ति' में कौन-सा समास है?",
      options: ["तत्पुरुष समास", "द्वंद्व समास", "अव्ययीभाव समास", "बहुव्रीहि समास"],
      answer: 2,
      explanation: "जिस समास का पहला पद अव्यय (जैसे यथा, प्रति, आ, भर) हो, वह अव्ययीभाव समास होता है। यथाशक्ति = शक्ति के अनुसार।"
    },
    {
      id: "hin-mcq-8",
      subject: "hindi",
      chapter: "हिंदी व्याकरण: वर्ण व कारक",
      vvi: false,
      question: "'प' वर्ग (प, फ, ब, भ, म) का उच्चारण स्थान क्या है?",
      options: ["कंठ", "तालु", "ओष्ठ", "दंत"],
      answer: 2,
      explanation: "'प' वर्ग के सभी वर्ण दोनों ओठों (ओष्ठ) के स्पर्श से उच्चारित होते हैं।"
    },

    // ================= SANSKRIT =================
    {
      id: "san-mcq-1",
      subject: "sanskrit",
      chapter: "पीयूषम्: मंगलम्",
      vvi: true,
      question: "सत्य का मुख किस पात्र से ढका हुआ है? (हिरण्मयेन पात्रेण...)",
      options: ["सोने के पात्र से", "चाँदी के पात्र से", "ताँबे के पात्र से", "मिट्टी के पात्र से"],
      answer: 0,
      explanation: "ईशावास्योपनिषद के मंत्र 'हिरण्मयेन पात्रेण सत्यस्यापिहितं मुखम्' के अनुसार सत्य का मुख सोने (हिरण्मय) के पात्र से ढका है।"
    },
    {
      id: "san-mcq-2",
      subject: "sanskrit",
      chapter: "पीयूषम्: पाटलिपुत्रवैभवम्",
      vvi: true,
      question: "यूनान का राजदूत मेगस्थनीज किसके शासनकाल में पाटलिपुत्र आया था?",
      options: ["अशोक", "चंद्रगुप्त मौर्य", "हर्षवर्धन", "समुद्रगुप्त"],
      answer: 1,
      explanation: "मेगस्थनीज चंद्रगुप्त मौर्य के समय पाटलिपुत्र आया था और उसने पाटलिपुत्र की शोभा का वर्णन किया।"
    },
    {
      id: "san-mcq-3",
      subject: "sanskrit",
      chapter: "पीयूषम्: अलसकथा",
      vvi: true,
      question: "'अलसकथा' पाठ के रचनाकार कौन हैं और इसमें कितने आलसी पुरुष थे?",
      options: ["कालिदास, तीन", "विद्यापति, चार", "नारायण पंडित, दो", "विष्णु शर्मा, पाँच"],
      answer: 1,
      explanation: "मैथिल कोकिल विद्यापति द्वारा रचित 'पुरुषपरीक्षा' से संकलित अलसकथा में कुल चार वास्तविक आलसी थे।"
    },
    {
      id: "san-mcq-4",
      subject: "sanskrit",
      chapter: "पीयूषम्: कर्मवीर कथा",
      vvi: true,
      question: "कर्मवीर रामप्रवेश राम के गाँव का नाम क्या था?",
      options: ["पाटलिपुत्र", "भीखनटोला", "जनकपुर", "मिथिला"],
      answer: 1,
      explanation: "बिहार के दुर्गम प्रांत के 'भीखनटोला' गाँव के दलित बालक रामप्रवेश राम ने अपने परिश्रम से केंद्रीय लोक सेवा परीक्षा में उच्च स्थान प्राप्त किया।"
    },
    {
      id: "san-mcq-5",
      subject: "sanskrit",
      chapter: "पीयूषम्: नीतिश्लोकाः",
      vvi: true,
      question: "नरक के कितने द्वार हैं? (काम, क्रोध और लोभ)",
      options: ["दो", "तीन", "चार", "पाँच"],
      answer: 1,
      explanation: "विदुरनीति के अनुसार नरक के तीन द्वार हैं — काम, क्रोध और लोभ; इनका त्याग करना चाहिए।"
    },
    {
      id: "san-mcq-6",
      subject: "sanskrit",
      chapter: "संस्कृत व्याकरण: लकार व विभक्ति",
      vvi: true,
      question: "'पठति' किस लकार (काल) का रूप है?",
      options: ["लङ् लकार (भूतकाल)", "लृट् लकार (भविष्यत्)", "लट् लकार (वर्तमान काल)", "लोट् लकार"],
      answer: 2,
      explanation: "'पठति' पठ् धातु के लट् लकार (वर्तमान काल), प्रथम पुरुष, एकवचन का रूप है।"
    },
    {
      id: "san-mcq-7",
      subject: "sanskrit",
      chapter: "संस्कृत व्याकरण: उपसर्ग व प्रत्यय",
      vvi: false,
      question: "'पठित्वा' शब्द में कौन-सा प्रत्यय है?",
      options: ["तुमुन्", "ल्यप्", "क्त्वा", "शतृ"],
      answer: 2,
      explanation: "पठ् + क्त्वा = पठित्वा (पढ़कर)। धातु के साथ 'कर' अर्थ में क्त्वा प्रत्यय लगता है।"
    },

    // ================= ENGLISH =================
    {
      id: "eng-mcq-1",
      subject: "english",
      chapter: "Prose: The Pace for Living",
      vvi: true,
      question: "Who is the author of 'The Pace for Living'?",
      options: ["Joan Lexau", "R.C. Hutchinson", "Satyajit Ray", "Mahadevi Verma"],
      answer: 1,
      explanation: "'The Pace for Living' के लेखक ब्रिटिश उपन्यासकार R.C. Hutchinson हैं। इसमें आधुनिक जीवन की तेज़ रफ्तार पर चर्चा है।"
    },
    {
      id: "eng-mcq-2",
      subject: "english",
      chapter: "Prose: Gillu",
      vvi: true,
      question: "In the story 'Gillu', what was Gillu?",
      options: ["A small parrot", "A tiny squirrel", "A puppy", "A kitten"],
      answer: 1,
      explanation: "महादेवी वर्मा की रचना 'गिल्लू' में गिल्लू एक छोटी गिलहरी (squirrel) का बच्चा था, जिसका पसंदीदा भोजन काजू (kaju) था।"
    },
    {
      id: "eng-mcq-3",
      subject: "english",
      chapter: "Prose: Acceptance Speech",
      vvi: true,
      question: "Aung San Suu Kyi won the Nobel Peace Prize in which year?",
      options: ["1990", "1991", "1995", "2001"],
      answer: 1,
      explanation: "म्यांमार की लोकतंत्र नेता आंग सान सू की को 1991 में नोबेल शांति पुरस्कार मिला था, जिसे उनके बेटे अलेक्जेंडर एरिस ने ग्रहण किया था।"
    },
    {
      id: "eng-mcq-4",
      subject: "english",
      chapter: "Poetry: God Made the Country",
      vvi: true,
      question: "'God made the country, and man made the town' — who wrote this poem?",
      options: ["Alexander Pope", "William Cowper", "William Wordsworth", "Puran Singh"],
      answer: 1,
      explanation: "यह प्रसिद्ध पंक्ति William Cowper की कविता 'God Made the Country' से ली गई है।"
    },
    {
      id: "eng-mcq-5",
      subject: "english",
      chapter: "English Grammar: Prepositions",
      vvi: true,
      question: "Choose the correct preposition: He is afraid ______ dogs.",
      options: ["from", "with", "of", "by"],
      answer: 2,
      explanation: "'afraid' के साथ हमेशा 'of' preposition का प्रयोग होता है (afraid of = से डरना)।"
    },
    {
      id: "eng-mcq-6",
      subject: "english",
      chapter: "English Grammar: Voice & Tense",
      vvi: true,
      question: "Choose the correct passive voice of: 'Ram writes a letter.'",
      options: [
        "A letter was written by Ram.",
        "A letter is written by Ram.",
        "A letter is being written by Ram.",
        "A letter has been written by Ram."
      ],
      answer: 1,
      explanation: "Simple Present Tense (writes) का Passive Voice 'is/am/are + V3' होता है: A letter is written by Ram."
    },
    {
      id: "eng-mcq-7",
      subject: "english",
      chapter: "English Grammar: Spelling",
      vvi: false,
      question: "Choose the correctly spelt word:",
      options: ["Recieve", "Receive", "Receeve", "Recive"],
      answer: 1,
      explanation: "सही वर्तनी 'Receive' (R-E-C-E-I-V-E) है। नियम: 'i before e except after c'।"
    }
  ];

  const pyqs = [
    {
      id: "hin-pyq-1",
      subject: "hindi",
      year: 2024,
      type: "short",
      marks: 2,
      question: "सेन साहब ने खोखा (काशू) को क्या बनाने की सोची थी और क्यों?",
      answer: "सेन साहब खोखा (काशू) को इंजीनियर या बिजनेसमैन बनाना चाहते थे, क्योंकि वह घर की चीजों (जैसे कार की लाइट, खिलौने) को तोड़-फोड़कर देखता था और सेन साहब को लगता था कि उसमें अभी से इंजीनियरिंग के लक्षण दिखाई दे रहे हैं।"
    },
    {
      id: "hin-pyq-2",
      subject: "hindi",
      year: 2023,
      type: "short",
      marks: 2,
      question: "मंगम्मा का अपनी बहू के साथ किस बात को लेकर विवाद था?",
      answer: "मंगम्मा का अपनी बहू नंजम्मा के साथ अपने पोते की पिटाई को लेकर विवाद हुआ था। बहू ने बेटे को किसी बात पर पीटा तो मंगम्मा ने टोक दिया, जिससे दोनों के बीच अधिकार और परिवार के वर्चस्व को लेकर झगड़ा बढ़ गया।"
    },
    {
      id: "hin-pyq-3",
      subject: "hindi",
      year: 2025,
      type: "long",
      marks: 5,
      question: "प्रधानाध्यापक के पास शुल्क माफी (फीस माफ करने) के लिए एक आवेदन-पत्र लिखिए।",
      answer: "सेवा में,\nश्रीमान प्रधानाध्यापक महोदय,\nउच्च विद्यालय, पटना।\nविषय: विद्यालय शुल्क माफ करने के संबंध में।\nमहाशय,\nसविनय निवेदन है कि मैं आपके विद्यालय की कक्षा 10 का नियमित छात्र हूँ। मेरे पिताजी एक साधारण किसान हैं और परिवार की आर्थिक स्थिति ठीक न होने के कारण मैं मासिक शुल्क जमा करने में असमर्थ हूँ। मैं पढ़ाई में परिश्रमी हूँ तथा पिछली कक्षा में प्रथम स्थान प्राप्त किया था।\nअतः श्रीमान से नम्र प्रार्थना है कि मेरी स्थिति पर विचार करते हुए मेरा मासिक शुल्क माफ करने की कृपा करें। इसके लिए मैं सदा आपका आभारी रहूँगा।\nआपका आज्ञाकारी छात्र,\nनाम: ________, कक्षा: 10, क्रमांक: ____"
    },
    {
      id: "san-pyq-1",
      subject: "sanskrit",
      year: 2024,
      type: "short",
      marks: 2,
      question: "पाटलिपुत्र (पटना) के वैभव पर प्रकाश डालिए अथवा भगवान बुद्ध ने पाटलिपुत्र के बारे में क्या कहा था?",
      answer: "पाटलिपुत्र प्राचीन काल से शिक्षा, संस्कृति और वैभव का केंद्र रहा है। भगवान बुद्ध ने पाटलिग्राम के बारे में भविष्यवाणी की थी कि यह गाँव आगे चलकर एक महानगर बनेगा, किंतु इसे आग, बाढ़ और आपसी कलह से सदैव भय बना रहेगा।"
    },
    {
      id: "san-pyq-2",
      subject: "sanskrit",
      year: 2023,
      type: "short",
      marks: 2,
      question: "विद्वान व्यक्ति किसे कहते हैं? (नीतिश्लोकाः के आधार पर लिखें)",
      answer: "महात्मा विदुर के अनुसार 'पंडित' (विद्वान) वही है जिसके कार्य को सर्दी-गर्मी, भय-प्रेम, समृद्धि या विपत्ति बाधा नहीं पहुँचाते, जो सभी जीवों के रहस्य को जानता है और समय पर उचित कार्य करता है।"
    },
    {
      id: "eng-pyq-1",
      subject: "english",
      year: 2024,
      type: "short",
      marks: 2,
      question: "How did Gillu sustain wounds and how did Mahadevi Verma nurse him?",
      answer: "Gillu, the tiny squirrel, had fallen from a nest and was attacked by two crows with their beaks. Mahadevi Verma gently picked him up, wiped the blood, applied penicillin ointment on his wounds, and fed him thin milk using a cotton wick."
    },
    {
      id: "eng-pyq-2",
      subject: "english",
      year: 2023,
      type: "long",
      marks: 5,
      question: "Write an application to your Headmaster requesting him to issue your Transfer Certificate (T.C.) or School Leaving Certificate.",
      answer: "To,\nThe Headmaster,\nGovt. High School, Patna.\nSubject: Application for issuing Transfer Certificate.\nSir,\nWith due respect, I beg to state that I am a student of Class X in your school. My father has been transferred to Muzaffarpur, and my whole family is shifting there next week. Therefore, I will not be able to continue my studies here.\nKindly issue me a Transfer Certificate at the earliest so that I can take admission in a new school. I have cleared all school dues.\nThanking you.\nYours obediently,\nName: ________, Class: X, Roll No: ____"
    }
  ];

  const notes = [
    {
      id: "hin-note-1",
      subject: "hindi",
      chapter: "हिंदी: गोधूलि व वर्णिका — प्रमुख पाठ और लेखक",
      points: [
        "श्रम विभाजन और जाति प्रथा (निबंध) — भीमराव अंबेडकर | विष के दाँत (कहानी) — नलिन विलोचन शर्मा।",
        "भारत से हम क्या सीखें (भाषण) — मैक्स मूलर | नाखून क्यों बढ़ते हैं (ललित निबंध) — हजारी प्रसाद द्विवेदी।",
        "नागरी लिपि — गुणाकर मुले | बहादुर — अमरकांत | मछली — विनोद कुमार शुक्ल | शिक्षा और संस्कृति — महात्मा गाँधी।",
        "वर्णिका भाग-2: दही वाली मंगम्मा (श्रीनिवास), ढहते विश्वास (सातकोड़ी होता), माँ (ईश्वर पेटलीकर), नगर (सुजाता), धरती कब तक घूमेगी (साँवर दइया)।"
      ],
      formulas: "व्याकरण ट्रिक: समास के 6 भेद | कारक के 8 भेद (कर्ता ने, कर्म को, करण से...) | काल के 3 भेद"
    },
    {
      id: "san-note-1",
      subject: "sanskrit",
      chapter: "संस्कृत: पीयूषम् पाठ सार व व्याकरण सूत्र",
      points: [
        "मंगलम् पाठ में 5 उपनिषद मंत्र हैं। आत्मा अणु से भी सूक्ष्म और महान से भी महान है।",
        "अलसकथा में आलसियों की परीक्षा के लिए अलसशाला में आग लगाई गई थी; चारों आलसी अंदर ही बातें करते रहे।",
        "स्वामी दयानंद (मूलशंकर) ने 1875 में मुंबई में आर्य समाज की स्थापना की और सत्यार्थ प्रकाश की रचना की।",
        "भारतीय संस्कार कुल 16 होते हैं, जिन्हें 5 मुख्य भागों (जन्मपूर्व-3, शैशव-6, शिक्षा-5, गृहस्थ-1, मृत्युपरांत-1) में बाँटा गया है।"
      ],
      formulas: "लकार पहचान: लट् (वर्तमान: ति, तः, अन्ति) | लृट् (भविष्य: ष्यति) | लङ् (भूत: अ + धातु) | लोट् (आज्ञा)"
    },
    {
      id: "eng-note-1",
      subject: "english",
      chapter: "English: Panorama Part-2 Authors & Grammar Quick Rules",
      points: [
        "Prose Authors: The Pace for Living (R.C. Hutchinson), Me and the Ecology Bit (Joan Lexau), Gillu (Mahadevi Verma), What is Wrong with Indian Films (Satyajit Ray), Once Upon a Time (Toni Morrison).",
        "Poetry Poets: God Made the Country (William Cowper), Ode on Solitude (Alexander Pope), Polythene Bag (Durga Prasad Panda), The Sleeping Porter (Laxmi Prasad Devkota).",
        "Tense Trick: Always/Daily/Often → Simple Present (V1/V5); Yesterday/Ago/Last night → Simple Past (V2); Since/For + time → Perfect Continuous (has/have been + V4).",
        "Letter/Application में Format (To, Subject, Salutation, Body, Subscription) सही लिखने पर पूरे अंक मिलते हैं।"
      ],
      formulas: "Passive Rule: Object + Helping Verb + V3 + by + Subject | Narration: Said to → Told (Assertive)"
    }
  ];

  window.BSEB_DATA.mcqs.push(...mcqs);
  window.BSEB_DATA.pyqs.push(...pyqs);
  window.BSEB_DATA.notes.push(...notes);
})();
