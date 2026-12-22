(function () {
  let DATA = window.BSEB_CLASSES["10"];

  const STORAGE_KEYS = {
    theme: "bseb10_theme",
    stats: "bseb10_stats",
    bookmarks: "bseb10_bookmarks",
    checklist: "bseb10_checklist",
    examDate: "bseb10_exam_date",
    studentName: "bseb10_student_name",
    activeClass: "bseb_active_class"
  };

  const MODEL_PAPER_SPECS = {
    // Class 10 (Official BSEB Matric Model Paper 2027)
    math: {
      code: "110",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + खंड-ब सब्जेक्टिव",
      pdfUrl: "https://biharboardonline.com/files/MatricModelPaper/2027/110_Mathematics.pdf"
    },
    science: {
      code: "112",
      totalQ: 80,
      maxAttempt: 40,
      theoryMarks: 80,
      durationMin: 50,
      note: "80 वस्तुनिष्ठ (कोई 40 हल करें) + 20 प्रैक्टिकल",
      pdfUrl: "https://biharboardonline.com/files/MatricModelPaper/2027/112_Science.pdf"
    },
    sst: {
      code: "111",
      totalQ: 80,
      maxAttempt: 40,
      theoryMarks: 80,
      durationMin: 50,
      note: "80 वस्तुनिष्ठ (कोई 40 हल करें) + 20 आंतरिक",
      pdfUrl: "https://biharboardonline.com/files/MatricModelPaper/2027/111_Social%20Science.pdf"
    },
    hindi: {
      code: "101",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + गद्यांश/निबंध/पत्र",
      pdfUrl: "https://biharboardonline.com/files/MatricModelPaper/2027/101_HINDI(MT).pdf"
    },
    sanskrit: {
      code: "105",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + अनुच्छेद/पत्र/अनुवाद",
      pdfUrl: "https://biharboardonline.com/files/MatricModelPaper/2027/105_Sanskrit(SIL).pdf"
    },
    english: {
      code: "113",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + Passage/Essay/Letter",
      pdfUrl: "https://biharboardonline.com/files/MatricModelPaper/2027/113_English.pdf"
    },
    // Class 12 (Official BSEB Intermediate Model Paper 2027)
    "c12-physics": {
      code: "117",
      totalQ: 70,
      maxAttempt: 35,
      theoryMarks: 70,
      durationMin: 45,
      note: "70 वस्तुनिष्ठ (कोई 35 हल करें) + 30 प्रैक्टिकल",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/117_Physics.pdf"
    },
    "c12-chemistry": {
      code: "118",
      totalQ: 70,
      maxAttempt: 35,
      theoryMarks: 70,
      durationMin: 45,
      note: "70 वस्तुनिष्ठ (कोई 35 हल करें) + 30 प्रैक्टिकल",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/118_Chemistry.pdf"
    },
    "c12-biology": {
      code: "119",
      totalQ: 70,
      maxAttempt: 35,
      theoryMarks: 70,
      durationMin: 45,
      note: "70 वस्तुनिष्ठ (कोई 35 हल करें) + 30 प्रैक्टिकल",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/119_Biology.pdf"
    },
    "c12-math": {
      code: "121/327",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + खंड-ब सब्जेक्टिव",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/121_327_MATH.pdf"
    },
    "c12-history": {
      code: "321",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + खंड-ब सब्जेक्टिव",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/321_History.pdf"
    },
    "c12-geography": {
      code: "323",
      totalQ: 70,
      maxAttempt: 35,
      theoryMarks: 70,
      durationMin: 45,
      note: "70 वस्तुनिष्ठ (कोई 35 हल करें) + 30 प्रैक्टिकल",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/323_Geography.pdf"
    },
    "c12-polsci": {
      code: "322",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + खंड-ब सब्जेक्टिव",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/322_Political%20Science.pdf"
    },
    "c12-economics": {
      code: "326",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + खंड-ब सब्जेक्टिव",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/326_Economics.pdf"
    },
    "c12-hindi": {
      code: "106/206",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + निबंध/पत्र/प्रसंग",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/106_Hindi_125_206_224.pdf"
    },
    "c12-english": {
      code: "105/205",
      totalQ: 100,
      maxAttempt: 50,
      theoryMarks: 100,
      durationMin: 60,
      note: "100 वस्तुनिष्ठ (कोई 50 हल करें) + Essay/Letter/Precis",
      pdfUrl: "https://biharboardonline.com/files/InterModelPaper/2027/105_English_205_305.pdf"
    }
  };

  const DEFAULT_CHECKLIST = [
    { id: "chk-1", text: "आज के 1 विषय के शॉर्ट नोट्स व सभी सूत्र दोहराएं", done: false },
    { id: "chk-2", text: "कम से कम 20 VVI वस्तुनिष्ठ प्रश्न (MCQ) हल करें", done: false },
    { id: "chk-3", text: "पिछले वर्ष के 2 लघु उत्तरीय प्रश्न लिखकर अभ्यास करें", done: false },
    { id: "chk-4", text: "1 दीर्घ उत्तरीय (5 अंक) प्रश्न का मॉडल उत्तर याद करें", done: false },
    { id: "chk-5", text: "सहेजे गए (Bookmark) कठिन प्रश्नों का त्वरित रिवीजन करें", done: false }
  ];

  const CHAPTER_ORDER = {
    science: [
      "रासायनिक अभिक्रियाएँ एवं समीकरण",
      "अम्ल, क्षारक एवं लवण",
      "धातु एवं अधातु",
      "कार्बन एवं उसके यौगिक",
      "तत्वों का आवर्त वर्गीकरण",
      "जैव प्रक्रम",
      "नियंत्रण एवं समन्वय",
      "जीव जनन कैसे करते हैं",
      "आनुवंशिकता एवं जैव विकास",
      "प्रकाश का परावर्तन तथा अपवर्तन",
      "मानव नेत्र तथा रंगबिरंगा संसार",
      "विद्युत",
      "विद्युत धारा के चुंबकीय प्रभाव",
      "ऊर्जा के स्रोत",
      "हमारा पर्यावरण",
      "प्राकृतिक संसाधनों का प्रबंधन"
    ],
    math: [
      "वास्तविक संख्याएँ",
      "बहुपद",
      "दो चर वाले रैखिक समीकरण",
      "द्विघात समीकरण",
      "समांतर श्रेढ़ी (AP)",
      "त्रिभुज",
      "निर्देशांक ज्यामिति",
      "त्रिकोणमिति",
      "त्रिकोणमिति के अनुप्रयोग",
      "वृत्त",
      "रचनाएँ",
      "वृत्तों से संबंधित क्षेत्रफल",
      "पृष्ठीय क्षेत्रफल और आयतन",
      "सांख्यिकी",
      "प्रायिकता"
    ],
    sst: [
      "इतिहास: यूरोप में राष्ट्रवाद",
      "इतिहास: समाजवाद एवं साम्यवाद",
      "इतिहास: हिंद-चीन में राष्ट्रवादी आंदोलन",
      "इतिहास: भारत में राष्ट्रवाद",
      "इतिहास: अर्थव्यवस्था और आजीविका",
      "इतिहास: शहरीकरण एवं शहरी जीवन",
      "इतिहास: व्यापार और भूमंडलीकरण",
      "इतिहास: संस्कृति एवं मुद्रण",
      "भूगोल: संसाधन एवं विकास",
      "भूगोल: जल संसाधन",
      "भूगोल: वन एवं वन्यजीव",
      "भूगोल: कृषि",
      "भूगोल: खनिज संसाधन",
      "भूगोल: ऊर्जा संसाधन",
      "भूगोल: निर्माण उद्योग",
      "भूगोल: परिवहन एवं संचार",
      "भूगोल: बिहार एवं कृषि",
      "भूगोल: मानचित्र अध्ययन",
      "नागरिक शास्त्र: सत्ता की साझेदारी",
      "नागरिक शास्त्र: संघवाद",
      "नागरिक शास्त्र: स्थानीय स्वशासन",
      "नागरिक शास्त्र: लोकतंत्र के जनसंघर्ष",
      "नागरिक शास्त्र: लोकतंत्र की उपलब्धियाँ",
      "नागरिक शास्त्र: लोकतंत्र की चुनौतियाँ",
      "अर्थशास्त्र: अर्थव्यवस्था एवं विकास",
      "अर्थशास्त्र: मुद्रा एवं साख",
      "अर्थशास्त्र: वित्तीय संस्थाएँ",
      "अर्थशास्त्र: सेवाएँ एवं रोजगार",
      "अर्थशास्त्र: वैश्वीकरण",
      "अर्थशास्त्र: उपभोक्ता जागरण",
      "आपदा प्रबंधन"
    ],
    hindi: [
      "गोधूलि: श्रम विभाजन और जाति प्रथा",
      "गोधूलि: विष के दाँत",
      "गोधूलि: भारत से हम क्या सीखें",
      "गोधूलि: नाखून क्यों बढ़ते हैं",
      "गोधूलि: नागरी लिपि",
      "गोधूलि: बहादुर",
      "गोधूलि: परंपरा का मूल्यांकन",
      "गोधूलि: जित-जित मैं निरखत हूँ",
      "गोधूलि: आविन्यों",
      "गोधूलि: मछली",
      "गोधूलि: नौबतखाने में इबादत",
      "गोधूलि: शिक्षा और संस्कृति",
      "गोधूलि काव्यखंड",
      "वर्णिका: दही वाली मंगम्मा",
      "वर्णिका: ढहते विश्वास",
      "वर्णिका: माँ",
      "वर्णिका: नगर",
      "वर्णिका: धरती कब तक घूमेगी",
      "हिंदी व्याकरण: वर्ण व कारक",
      "हिंदी व्याकरण: संज्ञा, सर्वनाम व विशेषण",
      "हिंदी व्याकरण: संधि एवं समास",
      "हिंदी व्याकरण: समास",
      "हिंदी व्याकरण: उपसर्ग एवं प्रत्यय",
      "हिंदी व्याकरण: शब्द भेद व पर्यायवाची",
      "हिंदी व्याकरण: मुहावरे व वाक्य"
    ],
    sanskrit: [
      "पीयूषम्: मंगलम्",
      "पीयूषम्: पाटलिपुत्रवैभवम्",
      "पीयूषम्: अलसकथा",
      "पीयूषम्: संस्कृतसाहित्ये लेखिकाः",
      "पीयूषम्: भारतमहिमा",
      "पीयूषम्: भारतीयसंस्काराः",
      "पीयूषम्: नीतिश्लोकाः",
      "पीयूषम्: कर्मवीर कथा",
      "पीयूषम्: स्वामी दयानन्दः",
      "पीयूषम्: मन्दाकिनीवर्णनम्",
      "पीयूषम्: व्याघ्रपथिककथा",
      "पीयूषम्: कर्णस्य दानवीरता",
      "पीयूषम्: विश्वशान्तिः",
      "पीयूषम्: शास्त्रकाराः",
      "संस्कृत व्याकरण: लकार व विभक्ति",
      "संस्कृत व्याकरण: उपसर्ग व प्रत्यय",
      "संस्कृत व्याकरण: संधि व समास",
      "संस्कृत व्याकरण: अनुवाद एवं शब्दरूप"
    ],
    english: [
      "Prose: The Pace for Living",
      "Prose: Me and the Ecology Bit",
      "Prose: Gillu",
      "Prose: What is Wrong with Indian Films",
      "Prose: Acceptance Speech",
      "Prose: Once Upon a Time",
      "Prose: The Unity of Indian Culture",
      "Prose: Little Girls Wiser Than Men",
      "Poetry: God Made the Country",
      "Poetry: Ode on Solitude",
      "Poetry: Polythene Bag",
      "Poetry: Thinner Than a Crescent",
      "Poetry: The Empty Heart",
      "Poetry: Koel",
      "Poetry: The Sleeping Porter",
      "Poetry: Martha",
      "English Grammar: Voice & Tense",
      "English Grammar: Narration",
      "English Grammar: Prepositions",
      "English Grammar: Subject-Verb Agreement",
      "English Grammar: Articles & Modals",
      "English Grammar: Conjunctions & Clauses",
      "English Grammar: Spelling",
      "English Grammar: Vocabulary & Translation"
    ]
  };

  // App State
  const state = {
    activeClass: localStorage.getItem(STORAGE_KEYS.activeClass) === "12" ? "12" : "10",
    activeTab: "home",
    selectedSubject: "all",
    stats: loadJSON(STORAGE_KEYS.stats, { attemptedIds: {}, correctCount: 0, totalAnswered: 0 }),
    bookmarks: loadJSON(STORAGE_KEYS.bookmarks, []),
    checklist: loadJSON(STORAGE_KEYS.checklist, DEFAULT_CHECKLIST),
    quiz: {
      mode: "practice",
      questions: [],
      currentIndex: 0,
      userAnswers: {},
      submitted: false,
      timerSeconds: 0,
      timerHandle: null
    },
    omr: {
      subjectId: null,
      spec: null,
      questions: [],
      currentIndex: 0,
      userAnswers: {},
      submitted: false,
      timerSeconds: 0,
      totalSeconds: 0,
      timerHandle: null,
      quotaWarning: false
    },
    pyqExpandedAll: false
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSubjectObj(id) {
    const allSubs = [
      ...window.BSEB_CLASSES["10"].subjects,
      ...window.BSEB_CLASSES["12"].subjects
    ];
    return allSubs.find((s) => s.id === id) || { name: id, icon: "📘", color: "#1d4ed8" };
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // Initialization
  function init() {
    initTheme();
    initExamDate();
    initStudentName();
    renderChecklist();
    bindEvents();
    updateBookmarkBadge();
    const urlParams = new URLSearchParams(window.location.search);
    const urlClass = urlParams.get("class") || (window.location.hash.includes("class=12") ? "12" : "");
    const initialClass = urlClass === "12" ? "12" : urlClass === "10" ? "10" : state.activeClass;
    setActiveClass(initialClass, true);
    renderBookmarks();
  }

  function setActiveClass(classKey, isInit) {
    state.activeClass = classKey === "12" ? "12" : "10";
    DATA = window.BSEB_CLASSES[state.activeClass];
    window.BSEB_DATA = DATA;
    localStorage.setItem(STORAGE_KEYS.activeClass, state.activeClass);

    state.selectedSubject = "all";
    stopTimer();
    stopOmrTimer();

    document.querySelectorAll("[data-class]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.class === state.activeClass);
    });

    updateClassCopy();
    renderSubjectPills();
    updateDashboardStats();
    initPyqYearDropdown();
    refreshMcqChapterDropdown();
    renderMcqChapterDirectory();
    showMcqDirectory();
    renderModelPaperSubjects();
    showModelPaperList();
    renderPyqs();
    refreshNoteFilters();
    renderNotes();

    if (!isInit) {
      document.getElementById("searchResultsPanel").classList.add("hidden");
      document.getElementById("globalSearch").value = "";
      document.getElementById("clearSearchBtn").classList.add("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function updateClassCopy() {
    const is12 = state.activeClass === "12";
    document.getElementById("brandTitle").textContent = "बिहार बोर्ड 10वीं & 12वीं";
    const subEl = document.getElementById("brandSubTitle");
    if (subEl) {
      subEl.textContent = is12
        ? "इंटरमीडिएट (12वीं) सक्रिय • आशुतोष पांडेय"
        : "मैट्रिक (10वीं) सक्रिय • आशुतोष पांडेय";
    }
    document.getElementById("heroTitle").textContent = is12
      ? "बिहार बोर्ड कक्षा 12 इंटरमीडिएट परीक्षा की स्मार्ट तैयारी"
      : "बिहार बोर्ड कक्षा 10 मैट्रिक परीक्षा की स्मार्ट तैयारी";
    document.getElementById("heroDesc").innerHTML = is12
      ? "Science व Arts के सभी 10 विषयों (Physics, Chemistry, Biology, Maths, History, Geography, Pol. Science, Economics, Hindi &amp; English) के <strong>अध्यायवार MCQ</strong>, <strong>मॉडल पेपर 2027 (OMR)</strong>, <strong>PYQ</strong> और <strong>शॉर्ट नोट्स</strong>।"
      : "कम समय में सटीक रिवीजन के लिए सभी 6 विषयों के <strong>VVI वस्तुनिष्ठ प्रश्न (MCQ)</strong>, <strong>पिछले वर्षों के हल प्रश्न-पत्र (PYQ)</strong> और <strong>परीक्षा-उपयोगी शॉर्ट नोट्स</strong> एक ही जगह।";
    document.getElementById("heroSwitchClassBtn").textContent = is12
      ? "🎓 कक्षा 10 (Matric) पर जाएं"
      : "🎓 कक्षा 12 (Inter) पर जाएं";
    document.getElementById("homeSubjectsHeading").textContent = is12
      ? "📚 सभी विषय (BSEB Class 12 — Science & Arts)"
      : "📚 सभी विषय (All BSEB Class 10 Subjects)";
    document.getElementById("homePatternList").innerHTML = is12
      ? `<li><strong>70 अंक वाले विषय (भौतिकी, रसायन, जीव विज्ञान, भूगोल):</strong> 70 में से कोई <strong>35 वस्तुनिष्ठ</strong> (1 अंक) + 35 अंक सब्जेक्टिव + 30 अंक प्रैक्टिकल।</li>
         <li><strong>100 अंक वाले विषय (गणित, इतिहास, राजनीति, अर्थशास्त्र, हिंदी, अंग्रेजी):</strong> 100 में से कोई <strong>50 वस्तुनिष्ठ</strong> + 50 अंक सब्जेक्टिव।</li>
         <li><strong>लघु (2 अंक) व दीर्घ उत्तरीय (5 अंक):</strong> सूत्र, रासायनिक समीकरण, आरेख और बिंदुवार उत्तर लिखने से पूरे अंक मिलते हैं।</li>
         <li><strong>सफलता का मंत्र:</strong> शॉर्ट नोट्स से अध्याय दोहराएं → अध्यायवार MCQ करें → अंत में OMR मॉडल पेपर 2027 हल करें।</li>`
      : `<li><strong>50% वस्तुनिष्ठ (Objective):</strong> गणित, हिंदी, संस्कृत, अंग्रेजी में 100 में से कोई <strong>50 प्रश्न</strong> (1 अंक प्रत्येक) करने होते हैं।</li>
         <li><strong>विज्ञान व सामाजिक विज्ञान:</strong> 80 वस्तुनिष्ठ प्रश्नों में से कोई <strong>40 प्रश्न</strong> करने होते हैं (20 अंक प्रैक्टिकल/आंतरिक मूल्यांकन के)।</li>
         <li><strong>लघु उत्तरीय (2 अंक) व दीर्घ उत्तरीय (5 अंक):</strong> साफ-सुथरी लिखावट, बिंदुवार उत्तर और आवश्यक चित्र/सूत्र लिखने से पूरे अंक मिलते हैं।</li>
         <li><strong>सफलता का मंत्र:</strong> पहले शॉर्ट नोट्स से अध्याय दोहराएं → फिर PYQ से पूछे गए पैटर्न समझें → अंत में टाइमर के साथ MCQ मॉक टेस्ट दें।</li>`;
    document.getElementById("modelPaperBadge").textContent = is12
      ? "🆕 बिहार बोर्ड इंटर परीक्षा 2027 पैटर्न"
      : "🆕 बिहार बोर्ड मैट्रिक परीक्षा 2027 पैटर्न";
    document.getElementById("modelPaperTitle").textContent = is12
      ? "📄 BSEB कक्षा 12 मॉडल पेपर 2027 & OMR प्रैक्टिस"
      : "📄 BSEB कक्षा 10 मॉडल पेपर 2027 & OMR प्रैक्टिस";
    document.getElementById("modelPaperDesc").textContent = is12
      ? "इंटर परीक्षा 2027 के पैटर्न (70 में से 35 / 100 में से 50 वस्तुनिष्ठ + खंड-ब सब्जेक्टिव) के अनुसार असली OMR शीट जैसा अभ्यास करें।"
      : "बोर्ड के ताज़ा 2027 पैटर्न (100 में से कोई 50 / 80 में से कोई 40 वस्तुनिष्ठ + खंड-ब सब्जेक्टिव) के अनुसार असली OMR शीट जैसा अभ्यास करें।";
    document.getElementById("modelPaperRules").innerHTML = is12
      ? `<li><strong>100 अंक विषय (गणित, इतिहास, राजनीति विज्ञान, अर्थशास्त्र, हिंदी, अंग्रेजी):</strong> खंड-अ में <strong>100</strong> वस्तुनिष्ठ (कोई <strong>50</strong> हल करें) + खंड-ब सब्जेक्टिव।</li>
         <li><strong>70 अंक विषय (भौतिकी, रसायन, जीव विज्ञान, भूगोल):</strong> खंड-अ में <strong>70</strong> वस्तुनिष्ठ (कोई <strong>35</strong> हल करें) + खंड-ब + 30 प्रैक्टिकल।</li>
         <li><strong>OMR नियम:</strong> सीमा (35 या 50) पूरी होने पर आप किसी पुराने प्रश्न का उत्तर <em>Clear</em> करके दूसरा प्रश्न चुन सकते हैं।</li>`
      : `<li><strong>गणित, हिंदी, संस्कृत, अंग्रेजी (100 अंक):</strong> खंड-अ में <strong>100</strong> वस्तुनिष्ठ प्रश्न (कोई <strong>50</strong> हल करें) + खंड-ब (लघु व दीर्घ उत्तरीय)।</li>
         <li><strong>विज्ञान, सामाजिक विज्ञान (80 अंक थ्योरी + 20 प्रैक्टिकल):</strong> खंड-अ में <strong>80</strong> वस्तुनिष्ठ प्रश्न (कोई <strong>40</strong> हल करें) + खंड-ब (सब्जेक्टिव)।</li>
         <li><strong>OMR नियम:</strong> सीमा (50 या 40) पूरी होने पर आप किसी पुराने प्रश्न का उत्तर <em>Clear</em> करके दूसरा प्रश्न चुन सकते हैं।</li>`;
    document.getElementById("globalSearch").placeholder = is12
      ? "कक्षा 12 विषय, अध्याय, सूत्र या प्रश्न खोजें (जैसे: गॉस प्रमेय, आव्यूह, हड़प्पा, दिगंत)..."
      : "विषय, अध्याय, सूत्र, प्रश्न या कीवर्ड खोजें (जैसे: ओम का नियम, त्रिकोणमिति, असहयोग)...";
    const officialPortalLink = document.getElementById("modelPaperOfficialLink");
    if (officialPortalLink) {
      officialPortalLink.href = is12
        ? "https://biharboardonline.com/modelpaperinter.html"
        : "https://biharboardonline.com/modelpapermatric.html";
    }
    closeOfficialPdfViewer();
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeIcon(saved);
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("themeToggle");
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // Exam Countdown
  function initExamDate() {
    const input = document.getElementById("examDateInput");
    const savedDate = localStorage.getItem(STORAGE_KEYS.examDate) || "2027-02-15";
    input.value = savedDate;
    updateDaysLeft(savedDate);

    input.addEventListener("change", () => {
      localStorage.setItem(STORAGE_KEYS.examDate, input.value);
      updateDaysLeft(input.value);
    });
  }

  function initStudentName() {
    const input = document.getElementById("studentNameInput");
    const saved = localStorage.getItem(STORAGE_KEYS.studentName) || "";
    input.value = saved;
    input.addEventListener("input", () => {
      localStorage.setItem(STORAGE_KEYS.studentName, input.value.trim());
    });
  }

  function getStudentName() {
    return (localStorage.getItem(STORAGE_KEYS.studentName) || "").trim() || "BSEB छात्र";
  }

  function updateDaysLeft(dateStr) {
    const el = document.getElementById("statDaysLeft");
    if (!dateStr) {
      el.textContent = "--";
      return;
    }
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(dateStr + "T00:00:00");
    const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    el.textContent = diffDays > 0 ? `${diffDays} दिन` : diffDays === 0 ? "आज!" : "संपन्न";
  }

  // Navigation & Subject Selection
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    document.getElementById("navLinks").classList.remove("open");

    const floatHome = document.getElementById("floatingHomeBtn");
    if (floatHome) {
      floatHome.classList.toggle("hidden", tabId === "home");
    }

    if (tabId === "bookmarks") renderBookmarks();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setSubject(subjectId) {
    state.selectedSubject = subjectId;
    document.querySelectorAll(".subject-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.subject === subjectId);
    });
    refreshMcqChapterDropdown();
    renderMcqChapterDirectory();
    showMcqDirectory();
    renderPyqs();
    refreshNoteFilters();
    renderNotes();
  }

  function renderSubjectPills() {
    const container = document.getElementById("subjectPills");
    const pills = [
      `<button class="subject-pill ${state.selectedSubject === "all" ? "active" : ""}" data-subject="all">✨ सभी विषय</button>`
    ];
    DATA.subjects.forEach((sub) => {
      pills.push(
        `<button class="subject-pill ${state.selectedSubject === sub.id ? "active" : ""}" data-subject="${sub.id}">${sub.icon} ${escapeHTML(sub.name)}</button>`
      );
    });
    container.innerHTML = pills.join("");
  }

  function renderHomeSubjects() {
    const grid = document.getElementById("homeSubjectsGrid");
    grid.innerHTML = DATA.subjects
      .map((sub) => {
        const subMcqs = DATA.mcqs.filter((q) => q.subject === sub.id);
        const mcqCount = subMcqs.length;
        const solvedCount = subMcqs.filter((q) => state.stats.attemptedIds[q.id]).length;
        const pct = mcqCount > 0 ? Math.round((solvedCount / mcqCount) * 100) : 0;
        const pyqCount = DATA.pyqs.filter((q) => q.subject === sub.id).length;
        const noteCount = DATA.notes.filter((n) => n.subject === sub.id).length;
        return `
        <article class="subject-card" style="--accent:${sub.color}">
          <div>
            <div class="subject-card-head">
              <div class="subject-icon">${sub.icon}</div>
              <div>
                <h3>${escapeHTML(sub.name)} (${escapeHTML(sub.english)})</h3>
                <small>${escapeHTML(sub.desc)}</small>
              </div>
            </div>
            <div class="subject-counts" style="margin-top:12px;">
              <span>📝 ${mcqCount} MCQ</span>
              <span>📚 ${pyqCount} PYQ</span>
              <span>📖 ${noteCount} नोट्स</span>
            </div>
            <div class="progress-wrap">
              <div class="progress-head">
                <span>तैयारी प्रगति: ${solvedCount} / ${mcqCount} MCQ</span>
                <strong>${pct}%</strong>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
          </div>
          <div class="subject-actions">
            <button class="btn btn-outline btn-sm" data-open-subject="${sub.id}" data-open-tab="mcq">MCQ</button>
            <button class="btn btn-outline btn-sm" data-open-subject="${sub.id}" data-open-tab="pyq">PYQ</button>
            <button class="btn btn-primary btn-sm" data-open-subject="${sub.id}" data-open-tab="notes">नोट्स</button>
          </div>
        </article>`;
      })
      .join("");
  }

  // Dashboard Stats & Checklist
  function updateDashboardStats() {
    const uniqueAttempted = Object.keys(state.stats.attemptedIds).length;
    const acc =
      state.stats.totalAnswered > 0
        ? Math.round((state.stats.correctCount / state.stats.totalAnswered) * 100)
        : 0;
    const totalContent = DATA.mcqs.length + DATA.pyqs.length + DATA.notes.length;

    document.getElementById("statAttempted").textContent = uniqueAttempted;
    document.getElementById("statAccuracy").textContent = `${acc}%`;
    document.getElementById("statTotalContent").textContent = `${totalContent}+`;
    renderHomeSubjects();
  }

  function renderChecklist() {
    const container = document.getElementById("dailyChecklist");
    container.innerHTML = state.checklist
      .map(
        (item) => `
      <label class="check-item ${item.done ? "done" : ""}">
        <input type="checkbox" data-chk-id="${item.id}" ${item.done ? "checked" : ""} />
        <span>${escapeHTML(item.text)}</span>
      </label>`
      )
      .join("");
  }

  // Bookmarks
  function isBookmarked(id) {
    return state.bookmarks.includes(id);
  }

  function toggleBookmark(id) {
    if (isBookmarked(id)) {
      state.bookmarks = state.bookmarks.filter((b) => b !== id);
    } else {
      state.bookmarks.push(id);
    }
    saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
    updateBookmarkBadge();
    if (state.quiz.mode === "list") {
      renderQuizList();
    } else {
      renderCurrentQuestion();
    }
    renderPyqs();
    renderNotes();
    if (state.activeTab === "bookmarks") renderBookmarks();
  }

  function updateBookmarkBadge() {
    document.getElementById("bookmarkCount").textContent = state.bookmarks.length;
  }

  // ==================== MCQ QUIZ ENGINE ====================
  function getOrderedSubjectChapters(subjectId) {
    const subMcqs = DATA.mcqs.filter(
      (q) => subjectId === "all" || q.subject === subjectId
    );
    const chapterMap = {};
    subMcqs.forEach((q) => {
      if (!chapterMap[q.chapter]) {
        chapterMap[q.chapter] = {
          subject: q.subject,
          chapter: q.chapter,
          total: 0,
          vvi: 0
        };
      }
      chapterMap[q.chapter].total += 1;
      if (q.vvi) chapterMap[q.chapter].vvi += 1;
    });

    const entries = Object.values(chapterMap);
    const subIndex = (id) => DATA.subjects.findIndex((s) => s.id === id);

    entries.sort((a, b) => {
      if (a.subject !== b.subject) {
        return subIndex(a.subject) - subIndex(b.subject);
      }
      const order = CHAPTER_ORDER[a.subject] || [];
      const ia = order.indexOf(a.chapter);
      const ib = order.indexOf(b.chapter);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.chapter.localeCompare(b.chapter);
    });

    return { entries, totalCount: subMcqs.length };
  }

  function renderMcqChapterDirectory() {
    const { entries, totalCount } = getOrderedSubjectChapters(state.selectedSubject);
    const titleEl = document.getElementById("mcqDirectoryTitle");
    const subEl = document.getElementById("mcqDirectorySub");
    const cardsEl = document.getElementById("mcqChapterCards");

    if (state.selectedSubject === "all") {
      titleEl.textContent = `📚 सभी विषयों के अध्यायवार MCQ (${totalCount} प्रश्न)`;
      subEl.textContent = "ऊपर से कोई एक विषय चुनें या नीचे किसी भी अध्याय पर क्लिक करके अभ्यास शुरू करें।";
    } else {
      const sub = getSubjectObj(state.selectedSubject);
      titleEl.textContent = `${sub.icon} ${sub.name} — अध्यायवार MCQ (${entries.length} अध्याय, कुल ${totalCount} प्रश्न)`;
      subEl.textContent = "किसी भी अध्याय के प्रश्न पढ़ने या क्विज़ खेलने के लिए नीचे से चुनें।";
    }

    cardsEl.innerHTML = entries
      .map((item, idx) => {
        const sub = getSubjectObj(item.subject);
        return `
        <article class="chapter-card" style="--accent:${sub.color}">
          <div>
            <div class="question-meta" style="margin-bottom:6px;">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • पाठ ${idx + 1}</span>
              <span class="badge badge-warn">${item.total} MCQ${item.vvi ? ` • ${item.vvi} VVI` : ""}</span>
            </div>
            <h3 class="chapter-card-title">${escapeHTML(item.chapter)}</h3>
          </div>
          <div class="chapter-card-actions">
            <button class="btn btn-primary btn-sm" data-chap-start="${escapeHTML(item.chapter)}" data-chap-subject="${item.subject}" data-chap-mode="practice">📝 क्विज़ खेलें</button>
            <button class="btn btn-outline btn-sm" data-chap-start="${escapeHTML(item.chapter)}" data-chap-subject="${item.subject}" data-chap-mode="list">📖 प्रश्न पढ़ें</button>
          </div>
        </article>`;
      })
      .join("");
  }

  function showMcqDirectory() {
    stopTimer();
    document.getElementById("mcqChapterDirectory").classList.remove("hidden");
    document.getElementById("mcqQuizWrapper").classList.add("hidden");
  }

  function openMcqChapter(chapterVal, modeVal, subjectHint) {
    if (subjectHint && state.selectedSubject === "all") {
      state.selectedSubject = subjectHint;
      document.querySelectorAll(".subject-pill").forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.subject === subjectHint);
      });
      refreshMcqChapterDropdown();
      renderMcqChapterDirectory();
      renderPyqs();
      refreshNoteFilters();
      renderNotes();
    }

    document.getElementById("mcqChapterDirectory").classList.add("hidden");
    document.getElementById("mcqQuizWrapper").classList.remove("hidden");
    document.getElementById("mcqChapterFilter").value = chapterVal;
    document.getElementById("mcqModeSelect").value = modeVal;
    document.getElementById("mcqCountSelect").value = "all";
    document.getElementById("mcqVviOnly").checked = false;
    startNewQuiz();
  }

  function refreshMcqChapterDropdown() {
    const select = document.getElementById("mcqChapterFilter");
    const { entries, totalCount } = getOrderedSubjectChapters(state.selectedSubject);
    const chapters = entries.map((e) => e.chapter);
    const prev = select.value;

    select.innerHTML =
      `<option value="all">सभी अध्याय (${totalCount})</option>` +
      entries
        .map((e) => `<option value="${escapeHTML(e.chapter)}">${escapeHTML(e.chapter)} (${e.total})</option>`)
        .join("");

    select.value = chapters.includes(prev) ? prev : "all";
  }

  function stopTimer() {
    if (state.quiz.timerHandle) {
      clearInterval(state.quiz.timerHandle);
      state.quiz.timerHandle = null;
    }
  }

  function startNewQuiz() {
    stopTimer();
    const chapterVal = document.getElementById("mcqChapterFilter").value;
    const mode = document.getElementById("mcqModeSelect").value;
    const countVal = document.getElementById("mcqCountSelect").value;
    const vviOnly = document.getElementById("mcqVviOnly").checked;

    let pool = DATA.mcqs.filter((q) => {
      const subOk = state.selectedSubject === "all" || q.subject === state.selectedSubject;
      const chapOk = chapterVal === "all" || q.chapter === chapterVal;
      const vviOk = !vviOnly || q.vvi;
      return subOk && chapOk && vviOk;
    });

    if (mode !== "list" && chapterVal === "all") {
      pool = shuffleArray(pool);
    }
    if (countVal !== "all") {
      pool = pool.slice(0, Number(countVal));
    }

    state.quiz = {
      mode,
      questions: pool,
      currentIndex: 0,
      userAnswers: {},
      submitted: false,
      timerSeconds: pool.length * 45,
      timerHandle: null
    };

    document.getElementById("quizSummaryArea").classList.add("hidden");
    const quizArea = document.getElementById("quizArea");
    const listArea = document.getElementById("quizListArea");
    const timerBadge = document.getElementById("quizTimerBadge");

    if (mode === "list") {
      timerBadge.classList.add("hidden");
      quizArea.classList.add("hidden");
      listArea.classList.remove("hidden");
      renderQuizList();
      return;
    }

    listArea.classList.add("hidden");
    quizArea.classList.remove("hidden");

    if (mode === "exam" && pool.length > 0) {
      timerBadge.classList.remove("hidden");
      timerBadge.textContent = `⏱️ ${formatTime(state.quiz.timerSeconds)}`;
      state.quiz.timerHandle = setInterval(() => {
        state.quiz.timerSeconds -= 1;
        timerBadge.textContent = `⏱️ ${formatTime(Math.max(0, state.quiz.timerSeconds))}`;
        if (state.quiz.timerSeconds <= 0) {
          submitExamQuiz();
        }
      }, 1000);
    } else {
      timerBadge.classList.add("hidden");
    }

    renderCurrentQuestion();
  }

  function renderQuizList() {
    const listArea = document.getElementById("quizListArea");
    const qs = state.quiz.questions;
    document.getElementById("quizProgressBadge").textContent = `कुल ${qs.length} प्रश्न`;
    document.getElementById("quizScoreBadge").textContent = "पठन मोड";

    if (qs.length === 0) {
      listArea.innerHTML = `<div class="card"><p>चयनित फ़िल्टर के लिए कोई MCQ उपलब्ध नहीं है।</p></div>`;
      return;
    }

    const keys = ["A", "B", "C", "D"];
    listArea.innerHTML = qs
      .map((q, idx) => {
        const sub = getSubjectObj(q.subject);
        const saved = isBookmarked(q.id);
        return `
        <article class="pyq-card">
          <div class="question-meta">
            <div class="meta-tags">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              <span class="badge badge-warn">${escapeHTML(q.chapter)}</span>
              ${q.vvi ? `<span class="badge badge-danger">VVI</span>` : ""}
            </div>
            <button class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark-id="${q.id}">
              ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
            </button>
          </div>
          <p class="pyq-question">प्र. ${idx + 1}: ${escapeHTML(q.question)}</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:8px; margin-bottom:10px;">
            ${q.options
              .map(
                (opt, i) => `
              <div style="padding:8px 11px; border-radius:8px; border:1px solid ${
                i === q.answer ? "var(--success)" : "var(--border)"
              }; background:${i === q.answer ? "var(--success-soft)" : "var(--surface-alt)"}; font-weight:${
                  i === q.answer ? "700" : "400"
                };">
                <strong>${keys[i]}.</strong> ${escapeHTML(opt)} ${i === q.answer ? "✅" : ""}
              </div>`
              )
              .join("")}
          </div>
          <div class="explanation-box" style="margin-top:8px;">
            <strong>व्याख्या:</strong> ${escapeHTML(q.explanation)}
          </div>
        </article>`;
      })
      .join("");
  }

  function updateQuizBadges() {
    const total = state.quiz.questions.length;
    const idx = total > 0 ? state.quiz.currentIndex + 1 : 0;
    document.getElementById("quizProgressBadge").textContent = `प्रश्न ${idx} / ${total}`;

    let correct = 0;
    state.quiz.questions.forEach((q, i) => {
      const picked = state.quiz.userAnswers[i];
      if (picked !== undefined && picked === q.answer) {
        if (state.quiz.mode === "practice" || state.quiz.submitted) {
          correct++;
        }
      }
    });
    const scoreBadge = document.getElementById("quizScoreBadge");
    if (state.quiz.mode === "exam" && !state.quiz.submitted) {
      const attempted = Object.keys(state.quiz.userAnswers).length;
      scoreBadge.textContent = `चयनित: ${attempted}`;
    } else {
      scoreBadge.textContent = `सही: ${correct}`;
    }
  }

  function renderCurrentQuestion() {
    const area = document.getElementById("quizArea");
    updateQuizBadges();

    if (state.quiz.questions.length === 0) {
      area.innerHTML = `<div class="card"><p>चयनित फ़िल्टर के लिए कोई MCQ उपलब्ध नहीं है। कृपया विषय या VVI फ़िल्टर बदलें।</p></div>`;
      return;
    }

    const idx = state.quiz.currentIndex;
    const q = state.quiz.questions[idx];
    const sub = getSubjectObj(q.subject);
    const chosen = state.quiz.userAnswers[idx];
    const showFeedback = (state.quiz.mode === "practice" && chosen !== undefined) || state.quiz.submitted;
    const keys = ["A", "B", "C", "D"];

    const optionsHtml = q.options
      .map((opt, optIdx) => {
        let cls = "option-btn";
        if (showFeedback) {
          if (optIdx === q.answer) cls += " correct";
          else if (chosen === optIdx) cls += " wrong";
        } else if (chosen === optIdx) {
          cls += " selected";
        }
        const disabled = state.quiz.mode === "practice" && chosen !== undefined ? "disabled" : "";
        return `
        <button class="${cls}" data-opt-index="${optIdx}" ${disabled}>
          <span class="option-key">${keys[optIdx]}</span>
          <span>${escapeHTML(opt)}</span>
        </button>`;
      })
      .join("");

    const saved = isBookmarked(q.id);
    const isLast = idx === state.quiz.questions.length - 1;

    area.innerHTML = `
      <div class="question-card">
        <div class="question-meta">
          <div class="meta-tags">
            <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
            <span class="badge badge-warn">${escapeHTML(q.chapter)}</span>
            ${q.vvi ? `<span class="badge badge-danger">VVI</span>` : ""}
          </div>
          <button class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark-id="${q.id}">
            ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
          </button>
        </div>

        <p class="question-text">प्र. ${idx + 1}: ${escapeHTML(q.question)}</p>

        <div class="options-list">${optionsHtml}</div>

        ${
          showFeedback
            ? `<div class="explanation-box">
                <strong>${chosen === q.answer ? "✅ बिल्कुल सही!" : "❌ सही उत्तर: " + keys[q.answer]}</strong>
                <p style="margin:6px 0 0;">${escapeHTML(q.explanation)}</p>
              </div>`
            : ""
        }

        <div class="quiz-nav-footer">
          <button class="btn btn-outline btn-sm" id="prevQuestionBtn" ${idx === 0 ? "disabled" : ""}>⬅ पिछला प्रश्न</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${
              state.quiz.mode === "exam" && !state.quiz.submitted
                ? `<button class="btn btn-secondary btn-sm" id="submitExamBtn">📤 टेस्ट सबमिट करें</button>`
                : ""
            }
            ${
              !isLast
                ? `<button class="btn btn-primary btn-sm" id="nextQuestionBtn">अगला प्रश्न ➡</button>`
                : state.quiz.mode === "practice"
                ? `<button class="btn btn-secondary btn-sm" id="finishPracticeBtn">📊 परिणाम देखें</button>`
                : ""
            }
          </div>
        </div>
      </div>`;
  }

  function handleOptionClick(optIdx) {
    const idx = state.quiz.currentIndex;
    const q = state.quiz.questions[idx];
    if (state.quiz.mode === "practice" && state.quiz.userAnswers[idx] !== undefined) return;
    if (state.quiz.submitted) return;

    const alreadyRecorded = state.quiz.userAnswers[idx] !== undefined;
    state.quiz.userAnswers[idx] = optIdx;

    if (state.quiz.mode === "practice" && !alreadyRecorded) {
      state.stats.attemptedIds[q.id] = true;
      state.stats.totalAnswered += 1;
      if (optIdx === q.answer) state.stats.correctCount += 1;
      saveJSON(STORAGE_KEYS.stats, state.stats);
      updateDashboardStats();
    }

    renderCurrentQuestion();
  }

  function submitExamQuiz() {
    stopTimer();
    state.quiz.submitted = true;

    let correct = 0;
    let attempted = 0;
    state.quiz.questions.forEach((q, i) => {
      const picked = state.quiz.userAnswers[i];
      if (picked !== undefined) {
        attempted++;
        state.stats.attemptedIds[q.id] = true;
        state.stats.totalAnswered += 1;
        if (picked === q.answer) {
          correct++;
          state.stats.correctCount += 1;
        }
      }
    });
    saveJSON(STORAGE_KEYS.stats, state.stats);
    updateDashboardStats();
    updateQuizBadges();

    const total = state.quiz.questions.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const keys = ["A", "B", "C", "D"];
    const subLabel =
      state.selectedSubject === "all" ? "सभी विषय" : getSubjectObj(state.selectedSubject).name;

    const summaryEl = document.getElementById("quizSummaryArea");
    document.getElementById("quizArea").classList.add("hidden");
    summaryEl.classList.remove("hidden");

    const reviewHtml = state.quiz.questions
      .map((q, i) => {
        const picked = state.quiz.userAnswers[i];
        const isCorrect = picked === q.answer;
        return `
        <div class="review-item">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <strong>प्र. ${i + 1}: ${escapeHTML(q.question)}</strong>
            <span class="badge ${picked === undefined ? "badge-warn" : isCorrect ? "badge-success" : "badge-danger"}">
              ${picked === undefined ? "छोड़ा गया" : isCorrect ? "सही" : "गलत"}
            </span>
          </div>
          <p style="margin:6px 0 4px;">
            आपका उत्तर: <strong>${picked !== undefined ? keys[picked] + " (" + escapeHTML(q.options[picked]) + ")" : "कोई नहीं"}</strong> |
            सही उत्तर: <strong>${keys[q.answer]} (${escapeHTML(q.options[q.answer])})</strong>
          </p>
          <small class="muted">${escapeHTML(q.explanation)}</small>
        </div>`;
      })
      .join("");

    const resultCard = buildResultCardHTML({
      title: `MCQ मॉक टेस्ट — ${subLabel}`,
      score: correct,
      maxScore: total,
      attempted,
      durationText: "",
      retakeBtnId: "retakeFromSummaryBtn"
    });

    summaryEl.innerHTML = `
      ${resultCard}
      <div>${reviewHtml}</div>
    `;
  }

  function getDivisionLabel(pct) {
    if (pct >= 75) return "🏆 प्रथम श्रेणी (Distinction!)";
    if (pct >= 60) return "🥇 प्रथम श्रेणी (1st Division)";
    if (pct >= 45) return "🥈 द्वितीय श्रेणी (2nd Division)";
    if (pct >= 30) return "🥉 तृतीय श्रेणी (3rd Division)";
    return "📖 पुनः अभ्यास आवश्यक";
  }

  function buildResultCardHTML({ title, score, maxScore, attempted, durationText, retakeBtnId }) {
    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    const student = getStudentName();
    const divLabel = getDivisionLabel(pct);
    const classTag = `BSEB ${state.activeClass}वीं`;
    const shareText = [
      `🏆 ${classTag} — स्कोरकार्ड`,
      `👤 छात्र: ${student}`,
      `📘 परीक्षा: ${title}`,
      `✅ अंक: ${score} / ${maxScore} (${pct}%)`,
      `🏅 श्रेणी: ${divLabel}`,
      durationText ? `⏱️ समय: ${durationText}` : "",
      `🔗 अभी अभ्यास करें: https://aashutosh-pandey841414.github.io/bseb-class10-prep/`
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    return `
      <div class="result-card-box">
        <span class="badge badge-warn">🎓 ${classTag} परिणाम कार्ड</span>
        <h2>${escapeHTML(title)}</h2>
        <p class="muted" style="margin:2px 0;">छात्र: <strong>${escapeHTML(student)}</strong></p>
        <div class="result-score-big">${score} / ${maxScore} (${pct}%)</div>
        <p style="margin:4px 0;"><strong>${divLabel}</strong></p>
        <p class="muted" style="margin:4px 0;">हल किए गए प्रश्न: ${attempted}${durationText ? ` • लिया गया समय: ${durationText}` : ""}</p>
        <div class="result-actions">
          <button class="btn btn-secondary btn-sm" data-copy-result="${escapeHTML(shareText)}">📋 रिजल्ट कॉपी करें</button>
          <a class="btn btn-outline btn-sm" href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">💬 WhatsApp पर शेयर करें</a>
          <button class="btn btn-primary btn-sm" id="${retakeBtnId}">🔄 फिर से टेस्ट दें</button>
        </div>
      </div>
    `;
  }

  // ==================== MODEL PAPER 2027 (OMR SIMULATOR & OFFICIAL PDF) ====================
  const pdfViewerState = {
    subjectId: null,
    useGoogleDocs: false
  };

  function openOfficialPdfViewer(subjectId) {
    const firstSub = DATA.subjects[0] ? DATA.subjects[0].id : "math";
    const targetId = MODEL_PAPER_SPECS[subjectId] ? subjectId : firstSub;
    const spec = MODEL_PAPER_SPECS[targetId];
    const sub = getSubjectObj(targetId);
    if (!spec || !spec.pdfUrl) return;

    pdfViewerState.subjectId = targetId;

    const select = document.getElementById("officialPdfSubjectSelect");
    select.innerHTML = DATA.subjects
      .map((s) => {
        const sp = MODEL_PAPER_SPECS[s.id];
        return `<option value="${s.id}">${escapeHTML(s.name)} (${sp.code || ""}) — 2027 PDF</option>`;
      })
      .join("");
    select.value = targetId;

    const heading = document.getElementById("pdfViewerHeading");
    heading.textContent = `${sub.icon} ${sub.name} (कोड ${spec.code}) — आधिकारिक BSEB मॉडल पेपर 2027`;

    const dlLink = document.getElementById("officialPdfDownloadLink");
    dlLink.href = spec.pdfUrl;

    const frame = document.getElementById("officialPdfFrame");
    const modeBtn = document.getElementById("pdfViewerModeBtn");
    if (pdfViewerState.useGoogleDocs) {
      frame.src = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(spec.pdfUrl)}`;
      modeBtn.textContent = "🖥️ डायरेक्ट PDF व्यूअर";
    } else {
      frame.src = `${spec.pdfUrl}#view=FitH`;
      modeBtn.textContent = "📱 मोबाइल PDF व्यूअर";
    }

    const card = document.getElementById("officialPdfViewerCard");
    card.classList.remove("hidden");
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeOfficialPdfViewer() {
    const card = document.getElementById("officialPdfViewerCard");
    const frame = document.getElementById("officialPdfFrame");
    if (card) card.classList.add("hidden");
    if (frame) {
      frame.src = "about:blank";
      const wrap = frame.parentElement;
      if (wrap) {
        const fresh = document.createElement("iframe");
        fresh.id = "officialPdfFrame";
        fresh.className = "pdf-iframe";
        fresh.title = "BSEB Official Model Paper 2027 PDF";
        wrap.replaceChild(fresh, frame);
      }
    }
  }

  function renderModelPaperSubjects() {
    const strip = document.getElementById("officialPdfQuickStrip");
    if (strip) {
      strip.innerHTML =
        `<span class="official-pdf-strip-label">📄 आधिकारिक BSEB 2027 PDF देखें:</span>` +
        DATA.subjects
          .map((sub) => {
            const spec = MODEL_PAPER_SPECS[sub.id];
            return `<button class="btn btn-outline btn-sm" data-view-pdf="${sub.id}">${sub.icon} ${escapeHTML(sub.name)} (${spec.code})</button>`;
          })
          .join("");
    }

    const grid = document.getElementById("modelPaperSubjects");
    grid.innerHTML = DATA.subjects
      .map((sub) => {
        const spec = MODEL_PAPER_SPECS[sub.id];
        return `
        <article class="subject-card" style="--accent:${sub.color}">
          <div>
            <div class="subject-card-head">
              <div class="subject-icon">${sub.icon}</div>
              <div>
                <h3>${escapeHTML(sub.name)} मॉडल पेपर 2027</h3>
                <small>विषय कोड: ${escapeHTML(spec.code || "-")} • ${escapeHTML(spec.note)}</small>
              </div>
            </div>
            <div class="subject-counts" style="margin-top:12px;">
              <span>📝 ${spec.totalQ} में से ${spec.maxAttempt} OMR</span>
              <span>⏱️ ${spec.durationMin} मिनट</span>
              <span>🎯 ${spec.theoryMarks} अंक</span>
            </div>
          </div>
          <div class="model-card-actions">
            <button class="btn btn-primary btn-sm" data-start-omr="${sub.id}">🚀 OMR प्रैक्टिस</button>
            <button class="btn btn-secondary btn-sm" data-view-pdf="${sub.id}">📄 आधिकारिक PDF देखें</button>
            <a class="btn btn-outline btn-sm" href="${spec.pdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;" title="नई टैब में खोलें / डाउनलोड करें">⬇️ PDF</a>
          </div>
        </article>`;
      })
      .join("");
  }

  function stopOmrTimer() {
    if (state.omr.timerHandle) {
      clearInterval(state.omr.timerHandle);
      state.omr.timerHandle = null;
    }
  }

  function showModelPaperList() {
    stopOmrTimer();
    document.getElementById("modelPaperIntro").classList.remove("hidden");
    document.getElementById("omrWorkspace").classList.add("hidden");
  }

  function startOmrPaper(subjectId) {
    stopOmrTimer();
    const spec = MODEL_PAPER_SPECS[subjectId];
    const sub = getSubjectObj(subjectId);
    const pool = shuffleArray(DATA.mcqs.filter((q) => q.subject === subjectId)).slice(0, spec.totalQ);

    state.omr = {
      subjectId,
      spec,
      questions: pool,
      currentIndex: 0,
      userAnswers: {},
      submitted: false,
      timerSeconds: spec.durationMin * 60,
      totalSeconds: spec.durationMin * 60,
      timerHandle: null,
      quotaWarning: false
    };

    document.getElementById("modelPaperIntro").classList.add("hidden");
    document.getElementById("omrWorkspace").classList.remove("hidden");
    document.getElementById("omrSummaryArea").classList.add("hidden");
    document.getElementById("omrSecAWrap").classList.remove("hidden");
    document.getElementById("omrSecBWrap").classList.add("hidden");
    document.getElementById("omrShowSecABtn").className = "btn btn-primary btn-sm";
    document.getElementById("omrShowSecBBtn").className = "btn btn-outline btn-sm";
    document.getElementById("omrPaperTitle").textContent = `${sub.icon} ${sub.name} मॉडल पेपर 2027`;
    const omrPdfLink = document.getElementById("omrOfficialPdfLink");
    if (omrPdfLink && spec.pdfUrl) {
      omrPdfLink.href = spec.pdfUrl;
    }

    const timerBadge = document.getElementById("omrTimerBadge");
    timerBadge.textContent = `⏱️ ${formatTime(state.omr.timerSeconds)}`;
    state.omr.timerHandle = setInterval(() => {
      state.omr.timerSeconds -= 1;
      timerBadge.textContent = `⏱️ ${formatTime(Math.max(0, state.omr.timerSeconds))}`;
      if (state.omr.timerSeconds <= 0) {
        submitOmrPaper();
      }
    }, 1000);

    renderOmrSubjective(subjectId);
    renderOmrQuestion();
    renderOmrBubbleGrid();
  }

  function renderOmrQuestion() {
    const area = document.getElementById("omrQuestionArea");
    const omr = state.omr;
    const answeredCount = Object.keys(omr.userAnswers).length;
    document.getElementById("omrQuotaBadge").textContent = `चयनित: ${answeredCount} / ${omr.spec.maxAttempt}`;

    const q = omr.questions[omr.currentIndex];
    if (!q) return;

    const chosen = omr.userAnswers[omr.currentIndex];
    const keys = ["A", "B", "C", "D"];

    const optionsHtml = q.options
      .map(
        (opt, optIdx) => `
      <button class="option-btn ${chosen === optIdx ? "selected" : ""}" data-omr-opt="${optIdx}">
        <span class="option-key">${keys[optIdx]}</span>
        <span>${escapeHTML(opt)}</span>
      </button>`
      )
      .join("");

    area.innerHTML = `
      <div class="question-card">
        <div class="question-meta">
          <div class="meta-tags">
            <span class="badge badge-info">प्रश्न ${omr.currentIndex + 1} / ${omr.questions.length}</span>
            <span class="badge badge-warn">${escapeHTML(q.chapter)}</span>
          </div>
          ${
            chosen !== undefined
              ? `<button class="btn btn-outline btn-sm" id="omrClearAnsBtn">🧹 उत्तर हटाएं</button>`
              : ""
          }
        </div>
        ${
          omr.quotaWarning
            ? `<div class="explanation-box" style="margin:0 0 12px; border-left-color:var(--warn); background:var(--warn-soft);">
                <strong>⚠️ बोर्ड नियम (${omr.spec.maxAttempt} प्रश्न सीमा):</strong> आप अधिकतम ${omr.spec.maxAttempt} प्रश्न ही हल कर सकते हैं। नया प्रश्न चुनने के लिए पहले किसी अन्य प्रश्न का "उत्तर हटाएं"।
              </div>`
            : ""
        }
        <p class="question-text">प्र. ${omr.currentIndex + 1}: ${escapeHTML(q.question)}</p>
        <div class="options-list">${optionsHtml}</div>
        <div class="quiz-nav-footer">
          <button class="btn btn-outline btn-sm" id="omrPrevBtn" ${omr.currentIndex === 0 ? "disabled" : ""}>⬅ पिछला</button>
          <button class="btn btn-primary btn-sm" id="omrNextBtn" ${omr.currentIndex === omr.questions.length - 1 ? "disabled" : ""}>अगला ➡</button>
        </div>
      </div>`;
  }

  function renderOmrBubbleGrid() {
    const grid = document.getElementById("omrBubbleGrid");
    const keys = ["A", "B", "C", "D"];
    grid.innerHTML = state.omr.questions
      .map((_, i) => {
        const picked = state.omr.userAnswers[i];
        const cls = ["omr-bubble"];
        if (i === state.omr.currentIndex) cls.push("current");
        if (picked !== undefined) cls.push("answered");
        return `<button class="${cls.join(" ")}" data-omr-jump="${i}">${i + 1}${picked !== undefined ? `·${keys[picked]}` : ""}</button>`;
      })
      .join("");
  }

  function handleOmrOption(optIdx) {
    if (state.omr.submitted) return;
    const idx = state.omr.currentIndex;
    const alreadyAnsweredThis = state.omr.userAnswers[idx] !== undefined;
    const totalAnswered = Object.keys(state.omr.userAnswers).length;

    if (!alreadyAnsweredThis && totalAnswered >= state.omr.spec.maxAttempt) {
      state.omr.quotaWarning = true;
      renderOmrQuestion();
      return;
    }

    state.omr.quotaWarning = false;
    state.omr.userAnswers[idx] = optIdx;
    renderOmrQuestion();
    renderOmrBubbleGrid();
  }

  function clearOmrOption() {
    if (state.omr.submitted) return;
    delete state.omr.userAnswers[state.omr.currentIndex];
    state.omr.quotaWarning = false;
    renderOmrQuestion();
    renderOmrBubbleGrid();
  }

  function renderOmrSubjective(subjectId) {
    const list = document.getElementById("omrSubjectiveList");
    const items = DATA.pyqs.filter((p) => p.subject === subjectId && (p.type === "short" || p.type === "long"));
    const typeLabel = { short: "लघु उत्तरीय", long: "दीर्घ उत्तरीय" };

    if (items.length === 0) {
      list.innerHTML = `<div class="card"><p>इस विषय के लिए सब्जेक्टिव प्रश्न जल्द जोड़े जाएंगे।</p></div>`;
      return;
    }

    list.innerHTML = items
      .map(
        (p, idx) => `
      <article class="pyq-card">
        <div class="question-meta">
          <div class="meta-tags">
            <span class="badge badge-info">प्र. ${idx + 1}</span>
            <span class="badge badge-success">${typeLabel[p.type] || p.type} (${p.marks} अंक)</span>
          </div>
        </div>
        <p class="pyq-question">${escapeHTML(p.question)}</p>
        <button class="btn btn-outline btn-sm" data-toggle-omr-sub="${p.id}">आदर्श उत्तर देखें ▼</button>
        <div class="pyq-answer hidden" id="omr-sub-${p.id}">${escapeHTML(p.answer)}</div>
      </article>`
      )
      .join("");
  }

  function submitOmrPaper() {
    stopOmrTimer();
    state.omr.submitted = true;

    let correct = 0;
    let attempted = 0;
    state.omr.questions.forEach((q, i) => {
      const picked = state.omr.userAnswers[i];
      if (picked !== undefined) {
        attempted++;
        state.stats.attemptedIds[q.id] = true;
        state.stats.totalAnswered += 1;
        if (picked === q.answer) {
          correct++;
          state.stats.correctCount += 1;
        }
      }
    });
    saveJSON(STORAGE_KEYS.stats, state.stats);
    updateDashboardStats();

    const sub = getSubjectObj(state.omr.subjectId);
    const usedSec = Math.max(0, state.omr.totalSeconds - state.omr.timerSeconds);
    const keys = ["A", "B", "C", "D"];

    document.getElementById("omrSecAWrap").classList.add("hidden");
    document.getElementById("omrSecBWrap").classList.add("hidden");
    const summaryEl = document.getElementById("omrSummaryArea");
    summaryEl.classList.remove("hidden");

    const reviewHtml = state.omr.questions
      .map((q, i) => {
        const picked = state.omr.userAnswers[i];
        if (picked === undefined) return "";
        const isCorrect = picked === q.answer;
        return `
        <div class="review-item">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <strong>प्र. ${i + 1}: ${escapeHTML(q.question)}</strong>
            <span class="badge ${isCorrect ? "badge-success" : "badge-danger"}">${isCorrect ? "सही" : "गलत"}</span>
          </div>
          <p style="margin:6px 0 4px;">
            आपका उत्तर: <strong>${keys[picked]} (${escapeHTML(q.options[picked])})</strong> |
            सही उत्तर: <strong>${keys[q.answer]} (${escapeHTML(q.options[q.answer])})</strong>
          </p>
          <small class="muted">${escapeHTML(q.explanation)}</small>
        </div>`;
      })
      .join("");

    const cardHtml = buildResultCardHTML({
      title: `मॉडल पेपर 2027 (OMR) — ${sub.name}`,
      score: correct,
      maxScore: state.omr.spec.maxAttempt,
      attempted,
      durationText: formatTime(usedSec),
      retakeBtnId: "retakeOmrPaperBtn"
    });

    summaryEl.innerHTML = `
      ${cardHtml}
      <h3 style="margin-bottom:10px;">📋 हल किए गए प्रश्नों की समीक्षा (${attempted} प्रश्न)</h3>
      <div>${reviewHtml || `<p class="muted">आपने कोई प्रश्न हल नहीं किया था।</p>`}</div>
    `;
  }

  // ==================== PYQ BANK ====================
  function initPyqYearDropdown() {
    const years = Array.from(new Set(DATA.pyqs.map((p) => p.year))).sort((a, b) => b - a);
    const select = document.getElementById("pyqYearFilter");
    select.innerHTML = `<option value="all">सभी वर्ष (2018 - 2025)</option>`;
    years.forEach((yr) => {
      const opt = document.createElement("option");
      opt.value = String(yr);
      opt.textContent = `बिहार बोर्ड ${yr}`;
      select.appendChild(opt);
    });
  }

  function renderPyqs() {
    const yearVal = document.getElementById("pyqYearFilter").value;
    const typeVal = document.getElementById("pyqTypeFilter").value;

    const filtered = DATA.pyqs.filter((p) => {
      const subOk = state.selectedSubject === "all" || p.subject === state.selectedSubject;
      const yrOk = yearVal === "all" || String(p.year) === yearVal;
      const typeOk = typeVal === "all" || p.type === typeVal;
      return subOk && yrOk && typeOk;
    });

    document.getElementById("pyqCountBadge").textContent = `${filtered.length} प्रश्न`;
    const list = document.getElementById("pyqList");

    if (filtered.length === 0) {
      list.innerHTML = `<div class="card"><p>चयनित फ़िल्टर के लिए कोई PYQ नहीं मिला।</p></div>`;
      return;
    }

    const typeLabel = { objective: "वस्तुनिष्ठ", short: "लघु उत्तरीय", long: "दीर्घ उत्तरीय" };

    list.innerHTML = filtered
      .map((p) => {
        const sub = getSubjectObj(p.subject);
        const saved = isBookmarked(p.id);
        return `
        <article class="pyq-card">
          <div class="question-meta">
            <div class="meta-tags">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              <span class="badge badge-warn">BSEB ${p.year}</span>
              <span class="badge badge-success">${typeLabel[p.type] || p.type} (${p.marks} अंक)</span>
            </div>
            <button class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark-id="${p.id}">
              ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
            </button>
          </div>
          <p class="pyq-question">${escapeHTML(p.question)}</p>
          <button class="btn btn-outline btn-sm" data-toggle-pyq="${p.id}">
            ${state.pyqExpandedAll ? "उत्तर छिपाएं ▲" : "आदर्श उत्तर देखें ▼"}
          </button>
          <div class="pyq-answer ${state.pyqExpandedAll ? "" : "hidden"}" id="ans-${p.id}">${escapeHTML(p.answer)}</div>
        </article>`;
      })
      .join("");
  }

  // ==================== SHORT NOTES ====================
  function refreshNoteFilters() {
    const unitSelect = document.getElementById("notesUnitFilter");
    const chapterSelect = document.getElementById("notesChapterFilter");

    const subNotes = DATA.notes.filter(
      (n) => state.selectedSubject === "all" || n.subject === state.selectedSubject
    );

    const units = Array.from(new Set(subNotes.map((n) => n.unit).filter(Boolean)));
    const prevUnit = unitSelect.value;
    unitSelect.innerHTML = `<option value="all">सभी भाग (${units.length})</option>` +
      units.map((u) => `<option value="${escapeHTML(u)}">${escapeHTML(u)}</option>`).join("");
    unitSelect.value = units.includes(prevUnit) ? prevUnit : "all";

    refreshNoteChapterDropdown();
  }

  function refreshNoteChapterDropdown() {
    const unitVal = document.getElementById("notesUnitFilter").value;
    const chapterSelect = document.getElementById("notesChapterFilter");

    const matching = DATA.notes.filter((n) => {
      const subOk = state.selectedSubject === "all" || n.subject === state.selectedSubject;
      const unitOk = unitVal === "all" || n.unit === unitVal;
      return subOk && unitOk;
    });

    const prevChapter = chapterSelect.value;
    chapterSelect.innerHTML = `<option value="all">सभी अध्याय (${matching.length})</option>` +
      matching.map((n) => `<option value="${escapeHTML(n.id)}">${escapeHTML(n.chapter)}</option>`).join("");
    chapterSelect.value = matching.some((n) => n.id === prevChapter) ? prevChapter : "all";
  }

  function renderNotes() {
    const unitVal = document.getElementById("notesUnitFilter").value;
    const chapterVal = document.getElementById("notesChapterFilter").value;

    const filtered = DATA.notes.filter((n) => {
      const subOk = state.selectedSubject === "all" || n.subject === state.selectedSubject;
      const unitOk = unitVal === "all" || n.unit === unitVal;
      const chapOk = chapterVal === "all" || n.id === chapterVal;
      return subOk && unitOk && chapOk;
    });

    document.getElementById("notesCountBadge").textContent = `${filtered.length} अध्याय`;
    const grid = document.getElementById("notesGrid");

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card"><p>इस विषय के लिए नोट्स उपलब्ध नहीं हैं।</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((n) => {
        const sub = getSubjectObj(n.subject);
        const saved = isBookmarked(n.id);
        return `
        <article class="note-card">
          <div class="question-meta">
            <div class="meta-tags">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              ${n.unit ? `<span class="badge badge-warn">${escapeHTML(n.unit)}</span>` : ""}
            </div>
            <button class="bookmark-btn no-print ${saved ? "saved" : ""}" data-bookmark-id="${n.id}">
              ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
            </button>
          </div>
          <h3>${escapeHTML(n.chapter)}</h3>
          <ul class="note-points">
            ${n.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
          </ul>
          ${
            n.formulas
              ? `<div class="note-formula-box"><strong>🔑 महत्वपूर्ण सूत्र / ट्रिक:</strong> ${escapeHTML(n.formulas)}</div>`
              : ""
          }
        </article>`;
      })
      .join("");
  }

  // ==================== BOOKMARKS VIEW ====================
  function renderBookmarks() {
    const list = document.getElementById("bookmarksList");
    if (state.bookmarks.length === 0) {
      list.innerHTML = `<div class="card"><p>अभी तक कोई प्रश्न या नोट सहेजा नहीं गया है। किसी भी MCQ, PYQ या शॉर्ट नोट पर "☆ सहेजें" दबाकर यहाँ जोड़ें।</p></div>`;
      return;
    }

    const allMcqs = [...window.BSEB_CLASSES["10"].mcqs, ...window.BSEB_CLASSES["12"].mcqs];
    const allPyqs = [...window.BSEB_CLASSES["10"].pyqs, ...window.BSEB_CLASSES["12"].pyqs];
    const allNotes = [...window.BSEB_CLASSES["10"].notes, ...window.BSEB_CLASSES["12"].notes];

    const cards = [];
    state.bookmarks.forEach((id) => {
      const mcq = allMcqs.find((m) => m.id === id);
      if (mcq) {
        const sub = getSubjectObj(mcq.subject);
        cards.push(`
          <div class="card">
            <div class="question-meta">
              <div class="meta-tags">
                <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • MCQ</span>
                <span class="badge badge-warn">${escapeHTML(mcq.chapter)}</span>
              </div>
              <button class="bookmark-btn saved" data-bookmark-id="${mcq.id}">✕ हटाएं</button>
            </div>
            <p class="pyq-question">${escapeHTML(mcq.question)}</p>
            <div class="explanation-box" style="margin-top:8px;">
              <strong>सही उत्तर:</strong> ${escapeHTML(mcq.options[mcq.answer])}
              <p style="margin:4px 0 0;">${escapeHTML(mcq.explanation)}</p>
            </div>
          </div>`);
        return;
      }

      const pyq = allPyqs.find((p) => p.id === id);
      if (pyq) {
        const sub = getSubjectObj(pyq.subject);
        cards.push(`
          <div class="card">
            <div class="question-meta">
              <div class="meta-tags">
                <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • PYQ ${pyq.year}</span>
              </div>
              <button class="bookmark-btn saved" data-bookmark-id="${pyq.id}">✕ हटाएं</button>
            </div>
            <p class="pyq-question">${escapeHTML(pyq.question)}</p>
            <div class="pyq-answer">${escapeHTML(pyq.answer)}</div>
          </div>`);
        return;
      }

      const note = allNotes.find((n) => n.id === id);
      if (note) {
        const sub = getSubjectObj(note.subject);
        cards.push(`
          <div class="card">
            <div class="question-meta">
              <div class="meta-tags">
                <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • शॉर्ट नोट</span>
              </div>
              <button class="bookmark-btn saved" data-bookmark-id="${note.id}">✕ हटाएं</button>
            </div>
            <h3 style="margin:6px 0;">${escapeHTML(note.chapter)}</h3>
            <ul class="note-points">${note.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}</ul>
          </div>`);
      }
    });

    list.innerHTML = cards.join("");
  }

  // ==================== GLOBAL SEARCH ====================
  function handleSearch(query) {
    const q = query.trim().toLowerCase();
    const panel = document.getElementById("searchResultsPanel");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (!q) {
      panel.classList.add("hidden");
      clearBtn.classList.add("hidden");
      return;
    }

    clearBtn.classList.remove("hidden");
    const results = [];

    DATA.mcqs.forEach((m) => {
      if (
        m.question.toLowerCase().includes(q) ||
        m.chapter.toLowerCase().includes(q) ||
        m.explanation.toLowerCase().includes(q)
      ) {
        results.push({ type: "mcq", subject: m.subject, title: m.question, sub: m.chapter });
      }
    });

    DATA.pyqs.forEach((p) => {
      if (p.question.toLowerCase().includes(q) || p.answer.toLowerCase().includes(q)) {
        results.push({ type: "pyq", subject: p.subject, title: p.question, sub: `PYQ ${p.year}` });
      }
    });

    DATA.notes.forEach((n) => {
      const joined = (n.chapter + " " + n.points.join(" ") + " " + (n.formulas || "")).toLowerCase();
      if (joined.includes(q)) {
        results.push({ type: "notes", subject: n.subject, title: n.chapter, sub: "शॉर्ट नोट्स" });
      }
    });

    document.getElementById("searchResultCount").textContent = results.length;
    const list = document.getElementById("searchResultsList");

    if (results.length === 0) {
      list.innerHTML = `<p class="muted">कोई मिलान नहीं मिला। कोई अन्य हिंदी/अंग्रेजी शब्द खोजें।</p>`;
    } else {
      list.innerHTML = results
        .slice(0, 20)
        .map((r) => {
          const sub = getSubjectObj(r.subject);
          return `
          <div class="search-result-item" data-search-tab="${r.type}" data-search-subject="${r.subject}">
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              <span class="badge badge-warn">${escapeHTML(r.sub)}</span>
            </div>
            <strong>${escapeHTML(r.title)}</strong>
          </div>`;
        })
        .join("");
    }

    panel.classList.remove("hidden");
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Nav tabs
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelector(".brand").addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("home");
    });

    // Mobile menu
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("navLinks").classList.toggle("open");
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
      updateThemeIcon(next);
    });

    // Class 10 / 12 Switcher (Navbar + Home Banner + Hero button)
    document.getElementById("classSwitcher").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-class]");
      if (btn && btn.dataset.class !== state.activeClass) {
        setActiveClass(btn.dataset.class);
      }
    });
    const homeClassBar = document.getElementById("homeClassSelectorBar");
    if (homeClassBar) {
      homeClassBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-class]");
        if (btn && btn.dataset.class !== state.activeClass) {
          setActiveClass(btn.dataset.class);
        }
      });
    }
    document.getElementById("heroSwitchClassBtn").addEventListener("click", () => {
      setActiveClass(state.activeClass === "10" ? "12" : "10");
    });

    // Hero jump buttons
    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jump));
    });

    // Subject pills
    document.getElementById("subjectPills").addEventListener("click", (e) => {
      const pill = e.target.closest(".subject-pill");
      if (pill) setSubject(pill.dataset.subject);
    });

    // Home subject card actions
    document.getElementById("homeSubjectsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-subject]");
      if (!btn) return;
      setSubject(btn.dataset.openSubject);
      switchTab(btn.dataset.openTab);
    });

    // Checklist
    document.getElementById("dailyChecklist").addEventListener("change", (e) => {
      const id = e.target.dataset.chkId;
      if (!id) return;
      state.checklist = state.checklist.map((c) => (c.id === id ? { ...c, done: e.target.checked } : c));
      saveJSON(STORAGE_KEYS.checklist, state.checklist);
      renderChecklist();
    });

    document.getElementById("resetChecklistBtn").addEventListener("click", () => {
      state.checklist = DEFAULT_CHECKLIST.map((c) => ({ ...c, done: false }));
      saveJSON(STORAGE_KEYS.checklist, state.checklist);
      renderChecklist();
    });

    // Quiz & Chapter Directory controls
    document.getElementById("mcqChapterCards").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-chap-start]");
      if (!btn) return;
      openMcqChapter(btn.dataset.chapStart, btn.dataset.chapMode, btn.dataset.chapSubject);
    });
    document.getElementById("startFullSubjectMcqBtn").addEventListener("click", () => {
      openMcqChapter("all", "practice");
    });
    document.getElementById("backToMcqChaptersBtn").addEventListener("click", showMcqDirectory);
    document.getElementById("mcqChapterFilter").addEventListener("change", startNewQuiz);
    document.getElementById("mcqModeSelect").addEventListener("change", startNewQuiz);
    document.getElementById("mcqCountSelect").addEventListener("change", startNewQuiz);
    document.getElementById("mcqVviOnly").addEventListener("change", startNewQuiz);
    document.getElementById("restartQuizBtn").addEventListener("click", startNewQuiz);

    document.getElementById("quizArea").addEventListener("click", (e) => {
      const optBtn = e.target.closest("[data-opt-index]");
      if (optBtn) {
        handleOptionClick(Number(optBtn.dataset.optIndex));
        return;
      }
      if (e.target.id === "prevQuestionBtn" && state.quiz.currentIndex > 0) {
        state.quiz.currentIndex -= 1;
        renderCurrentQuestion();
      } else if (e.target.id === "nextQuestionBtn" && state.quiz.currentIndex < state.quiz.questions.length - 1) {
        state.quiz.currentIndex += 1;
        renderCurrentQuestion();
      } else if (e.target.id === "submitExamBtn" || e.target.id === "finishPracticeBtn") {
        submitExamQuiz();
      }
    });

    document.getElementById("quizSummaryArea").addEventListener("click", (e) => {
      if (e.target.id === "retakeFromSummaryBtn") startNewQuiz();
    });

    // PYQ filters & toggles
    document.getElementById("pyqYearFilter").addEventListener("change", renderPyqs);
    document.getElementById("pyqTypeFilter").addEventListener("change", renderPyqs);

    document.getElementById("expandAllPyqBtn").addEventListener("click", () => {
      state.pyqExpandedAll = !state.pyqExpandedAll;
      renderPyqs();
    });

    document.getElementById("pyqList").addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-pyq]");
      if (toggleBtn) {
        const id = toggleBtn.dataset.togglePyq;
        const ansEl = document.getElementById(`ans-${id}`);
        const isHidden = ansEl.classList.toggle("hidden");
        toggleBtn.textContent = isHidden ? "आदर्श उत्तर देखें ▼" : "उत्तर छिपाएं ▲";
      }
    });

    // Notes Filters & Print
    document.getElementById("notesUnitFilter").addEventListener("change", () => {
      refreshNoteChapterDropdown();
      renderNotes();
    });
    document.getElementById("notesChapterFilter").addEventListener("change", renderNotes);
    document.getElementById("printNotesBtn").addEventListener("click", () => window.print());

    // Global Bookmark & Result Card Copy delegation
    document.body.addEventListener("click", (e) => {
      const bmBtn = e.target.closest("[data-bookmark-id]");
      if (bmBtn) {
        toggleBookmark(bmBtn.dataset.bookmarkId);
        return;
      }
      const copyBtn = e.target.closest("[data-copy-result]");
      if (copyBtn) {
        const txt = copyBtn.dataset.copyResult;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => {
            copyBtn.textContent = "✅ कॉपी हो गया!";
            setTimeout(() => { copyBtn.textContent = "📋 रिजल्ट कॉपी करें"; }, 2000);
          });
        }
      }
    });

    // Model Paper 2027 (OMR & Official PDF Viewer) Controls
    document.getElementById("openOfficialPdfViewerBtn").addEventListener("click", () => {
      const preferred =
        state.selectedSubject !== "all" && MODEL_PAPER_SPECS[state.selectedSubject]
          ? state.selectedSubject
          : state.activeClass === "10"
          ? "math"
          : "c12-physics";
      openOfficialPdfViewer(preferred);
    });
    document.getElementById("officialPdfQuickStrip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view-pdf]");
      if (btn) openOfficialPdfViewer(btn.dataset.viewPdf);
    });
    document.getElementById("officialPdfSubjectSelect").addEventListener("change", (e) => {
      openOfficialPdfViewer(e.target.value);
    });
    document.getElementById("pdfViewerModeBtn").addEventListener("click", () => {
      pdfViewerState.useGoogleDocs = !pdfViewerState.useGoogleDocs;
      if (pdfViewerState.subjectId) openOfficialPdfViewer(pdfViewerState.subjectId);
    });
    document.getElementById("closePdfViewerBtn").addEventListener("click", closeOfficialPdfViewer);
    document.getElementById("modelPaperSubjects").addEventListener("click", (e) => {
      const omrBtn = e.target.closest("[data-start-omr]");
      if (omrBtn) {
        startOmrPaper(omrBtn.dataset.startOmr);
        return;
      }
      const pdfBtn = e.target.closest("[data-view-pdf]");
      if (pdfBtn) openOfficialPdfViewer(pdfBtn.dataset.viewPdf);
    });
    document.getElementById("backToModelListBtn").addEventListener("click", showModelPaperList);
    document.getElementById("omrSubmitBtn").addEventListener("click", submitOmrPaper);
    document.getElementById("omrShowSecABtn").addEventListener("click", () => {
      if (state.omr.submitted) return;
      document.getElementById("omrSecAWrap").classList.remove("hidden");
      document.getElementById("omrSecBWrap").classList.add("hidden");
      document.getElementById("omrShowSecABtn").className = "btn btn-primary btn-sm";
      document.getElementById("omrShowSecBBtn").className = "btn btn-outline btn-sm";
    });
    document.getElementById("omrShowSecBBtn").addEventListener("click", () => {
      if (state.omr.submitted) return;
      document.getElementById("omrSecAWrap").classList.add("hidden");
      document.getElementById("omrSecBWrap").classList.remove("hidden");
      document.getElementById("omrShowSecABtn").className = "btn btn-outline btn-sm";
      document.getElementById("omrShowSecBBtn").className = "btn btn-primary btn-sm";
    });
    document.getElementById("omrQuestionArea").addEventListener("click", (e) => {
      const optBtn = e.target.closest("[data-omr-opt]");
      if (optBtn) {
        handleOmrOption(Number(optBtn.dataset.omrOpt));
        return;
      }
      if (e.target.id === "omrClearAnsBtn") {
        clearOmrOption();
      } else if (e.target.id === "omrPrevBtn" && state.omr.currentIndex > 0) {
        state.omr.currentIndex -= 1;
        state.omr.quotaWarning = false;
        renderOmrQuestion();
        renderOmrBubbleGrid();
      } else if (e.target.id === "omrNextBtn" && state.omr.currentIndex < state.omr.questions.length - 1) {
        state.omr.currentIndex += 1;
        state.omr.quotaWarning = false;
        renderOmrQuestion();
        renderOmrBubbleGrid();
      }
    });
    document.getElementById("omrBubbleGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-omr-jump]");
      if (!b) return;
      state.omr.currentIndex = Number(b.dataset.omrJump);
      state.omr.quotaWarning = false;
      renderOmrQuestion();
      renderOmrBubbleGrid();
    });
    document.getElementById("omrSubjectiveList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-toggle-omr-sub]");
      if (!btn) return;
      const ansEl = document.getElementById(`omr-sub-${btn.dataset.toggleOmrSub}`);
      const hidden = ansEl.classList.toggle("hidden");
      btn.textContent = hidden ? "आदर्श उत्तर देखें ▼" : "उत्तर छिपाएं ▲";
    });
    document.getElementById("omrSummaryArea").addEventListener("click", (e) => {
      if (e.target.id === "retakeOmrPaperBtn" && state.omr.subjectId) {
        startOmrPaper(state.omr.subjectId);
      }
    });

    document.getElementById("clearBookmarksBtn").addEventListener("click", () => {
      state.bookmarks = [];
      saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
      updateBookmarkBadge();
      renderBookmarks();
      renderCurrentQuestion();
      renderPyqs();
      renderNotes();
    });

    // Search
    const searchInput = document.getElementById("globalSearch");
    searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
    document.getElementById("clearSearchBtn").addEventListener("click", () => {
      searchInput.value = "";
      handleSearch("");
    });
    document.getElementById("closeSearchResults").addEventListener("click", () => {
      document.getElementById("searchResultsPanel").classList.add("hidden");
    });

    document.getElementById("searchResultsList").addEventListener("click", (e) => {
      const item = e.target.closest("[data-search-tab]");
      if (!item) return;
      setSubject(item.dataset.searchSubject);
      switchTab(item.dataset.searchTab);
      document.getElementById("searchResultsPanel").classList.add("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
