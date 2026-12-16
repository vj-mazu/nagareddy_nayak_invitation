// ============================================================================
//  ನಾಗರೆಡ್ಡಿ ❤ ಜಯಲಕ್ಷ್ಮಿ — wedding invitation
//  Edit the details in CONFIG. Save, then refresh the page.
//  Tip: add ?open to the address to skip the envelope while editing.
// ============================================================================

const CONFIG = {
  muhurta:   "2026-12-23T03:45:00+05:30", // countdown + calendar
  reception: "2026-12-23T11:15:00+05:30",
  mapQuery:  "Sri Anjaneya Swamy Temple, Singanodi, Raichur, Karnataka",

  // RSVP replies open WhatsApp to this number (country code + number, digits only)
  rsvpWhatsApp: "919731378252",
  phones: ["9731378252", "6366119098", "9731493570", "8095765517"],

  // Your photos: put them in assets/ with these names. Missing ones are skipped;
  // if there are none, "ನಮ್ಮ ಜೋಡಿ" stays hidden.
  photos: {
    couple: "assets/couple.jpg?v=2",
    gallery: ["assets/photo4.jpg?v=2", "assets/photo3.jpg?v=2"],
  },
  // Music: put a song at assets/music.mp3 and the speaker button appears.

  // Programme. icon: diya, sutra, akshate
  timeline: [
    { icon: "diya",
      kn: { time: "ಮಂಗಳವಾರ · 22-12-2026", t: "ದೇವತಾರಾಧನೆ", n: "ಮಾರ್ಗಶಿರ ಶು॥ 13" },
      en: { time: "TUE, 22 DEC 2026", t: "Devatharadhane", n: "Margashira Shuddha 13" } },
    { icon: "sutra",
      kn: { time: "ಬುಧವಾರ · 23-12-2026 · ಬೆಳಿಗ್ಗೆ 03:45", t: "ಮಾಂಗಲ್ಯಧಾರಣೆ", n: "ಬ್ರಾಹ್ಮಿ ಶುಭ ಮುಹೂರ್ತ · ಮಾರ್ಗಶಿರ ಶು॥ 14" },
      en: { time: "WED, 23 DEC · 3:45 AM", t: "Mangalya Dharane", n: "Brahmi Muhurta · Margashira Shuddha 14" } },
    { icon: "akshate",
      kn: { time: "ಬುಧವಾರ · 23-12-2026 · ಬೆಳಿಗ್ಗೆ 11:15", t: "ಆರತಕ್ಷತೆ", n: "ಶ್ರೀ ಆಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ, ಸಿಂಗನೋಡಿ" },
      en: { time: "WED, 23 DEC · 11:15 AM", t: "Aratakshate", n: "Sri Anjaneya Swamy Temple, Singanodi" } },
  ],

  hosts: [
    { kn: "ಶ್ರೀಮತಿ ನಾಗಮ್ಮ, ಶ್ರೀ ನಕ್ಕ ಗೋಕರಪ್ಪ ನಾಯಕ", en: "Smt. Nagamma & Sri Nakka Gokarappa Nayak" },
    { kn: "ಶ್ರೀಮತಿ ಶಾಂತಮ್ಮ, ಶ್ರೀ ನಕ್ಕ ಗೋವಿಂದು ನಾಯಕ", en: "Smt. Shantamma & Sri Nakka Govindu Nayak",
      role: { kn: "ಮಾಜಿ ಗ್ರಾ.ಪಂ. ಅಧ್ಯಕ್ಷರು", en: "Former Gram Panchayat President" } },
    { kn: "ಶ್ರೀಮತಿ ಪದ್ಮ, ಶ್ರೀ ಹನುಮಂತು ನಾಯಕ", en: "Smt. Padma & Sri Hanumantu Nayak",
      role: { kn: "ವಕೀಲರು", en: "Advocate" } },
  ],

  wishers: [
    "ಶ್ರೀ ಬಿ.ವಿ. ನಾಯಕ, ಮಾಜಿ ಲೋಕ ಸಭೆ ಸದಸ್ಯರು, ರಾಯಚೂರು",
    "ಶ್ರೀ ಎಸ್.ಎಸ್. ರವಿ ಬೋಸರಾಜು, ಕಾಂಗ್ರೇಸ್ ಮುಖಂಡರು",
    "ಶ್ರೀ ತಿಪ್ಪರಾಜ್ ಹವಲ್ದಾರ್, ಮಾಜಿ ಶಾಸಕರು, ರಾಯಚೂರು ಗ್ರಾಮೀಣ",
    "ಶ್ರೀ ಕೆ. ಚಂದ್ರಶೇಖರ ನಾಯಕ, ಪಂಚಮುಖಿ ಗ್ರೂಪ್, ಇಡಪನೂರು",
    "ಶ್ರೀ ಕೆ. ಉದಯ್ ಭಾಸ್ಕರ್ ನಾಯಕ, MSW, ಇಡಪನೂರು",
    "ಶ್ರೀ ಗಟ್ಟು ತಿಮ್ಮಪ್ಪ ಬಲೆಗೇರ, ಅಧ್ಯಕ್ಷರು ರಾಜ್ಯ ಆಹಾರ ನಿಗಮ, ತೆಲಂಗಾಣ",
    "ಶ್ರೀ ಎ. ವಸಂತಕುಮಾರ, ವಿಧಾನ ಪರಿಷತ್ ಸದಸ್ಯರು, ರಾ.",
    "ಶ್ರೀ ಬಷೀರುದ್ದೀನ್, ಮಾಜಿ ಜಿ.ಪಂ. ಸದಸ್ಯರು",
    "ಶ್ರೀ ರವಿ ಪಾಟೀಲ್, ಕಾಂಗ್ರೇಸ್ ಎಸ್.ಟಿ. ಘಟಕದ ರಾಜ್ಯಾಧ್ಯಕ್ಷರು, ರಾ.",
    "ಶ್ರೀ ಸಣ್ಣ ನರಸಿಂಹ ನಾಯಕ, ಜಿ.ಪಂ. ಸದಸ್ಯರು, ಇಡಪನೂರು",
    "ಶ್ರೀ ಮಾಡಗಿರಿ ನರಸಿಂಹಲು, ಮಾಜಿ ಮಹಾಪೌರರು, ಮಹಾನಗರಪಾಲಿಕೆ",
  ],

  welcome: [
    "ಶ್ರೀಮತಿ ಪಾರ್ವತಿ, ಶ್ರೀ ನಕ್ಕ ಹುಸೇನಪ್ಪ",
    "ಶ್ರೀಮತಿ ಮಹಾದೇವಿ, ಶ್ರೀ ನಕ್ಕ ಯಲ್ಲಪ್ಪ",
    "ಶ್ರೀಮತಿ ಪದ್ಮ, ಶ್ರೀ ನಕ್ಕ ನಲ್ಲಾರೆಡ್ಡಿ",
    "ಶ್ರೀಮತಿ ಈರಮ್ಮ, ಶ್ರೀ ಸಣ್ಣ ನಕ್ಕ ಗೋವಿಂದು",
    "ಶ್ರೀಮತಿ ಜಯಶ್ರೀ, ಶ್ರೀ ನಕ್ಕ ಹನುಮಂತು",
    "ಶ್ರೀಮತಿ ಶಿಲ್ಪಾ, ಶ್ರೀ ನಕ್ಕ ಚಂದ್ರಪ್ಪ",
    "ಶ್ರೀಮತಿ ನರಸಮ್ಮ, ಶ್ರೀ ನಕ್ಕ ನರಸಿಂಹಲು, ಬಾಪೂರು",
    "ಶ್ರೀಮತಿ ಪಾರ್ವತಿ, ಶ್ರೀ ನಾಗರಾಜ, ಗ್ರಾ.ಪಂ. ಸದಸ್ಯರು",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ತಿಮ್ಮಪ್ಪ, ಗ್ರಾ.ಪಂ. ಸದಸ್ಯರು, ಬಾಪೂರು",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ಶಿವನರಸಪ್ಪೋಳ್ ದೊಡ್ಡ ಹಾಗುಂಟಪ್ಪ",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ಶಿವನರಸಪ್ಪೋಳ್ ಸಣ್ಣ ಹಾಗುಂಟಪ್ಪ",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ಮೂಲಬುಡ್ಡ ನರಸಪ್ಪ",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ಮೂಲಬುಡ್ಡ ರಂಗಪ್ಪ",
    "ಶ್ರೀ ಮೂಲಬುಡ್ಡ ಚನ್ನಪ್ಪ",
    "ಶ್ರೀ ಫಕ್ರುದ್ದೀನ್ ನರಸಪ್ಪ",
    "ಶ್ರೀ ಘಾಲಪ್ಪೋಳ್ ರಂಗಪ್ಪ",
    "ಶ್ರೀ ಗುಡ್ಡಪ್ಪೋಳ ನರಸಿಂಹಲು",
    "ಶ್ರೀಮತಿ ಕರುವ್ವನಾಗಪ್ಪೋಳ ಭೀಮಕ್ಕ",
    "ಶ್ರೀ ಈ. ಸ್ವಾಮಿ ನಾಯಕ",
    "ಶ್ರೀಮತಿ ಕವಿತಾ, ಶ್ರೀ ಲಕ್ಷ್ಮಣ ನಾಯಕ, ರಾಯಚೂರು",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ಬುನಗ ಮಹೇಶ (ಫೈಲ್ವಾನ್)",
    "ಶ್ರೀಮತಿ, ಶ್ರೀ ಕಾಸಿಮಪ್ಪೋಳ ರಾಮು",
    "ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮೀ, ಶ್ರೀ ಭೀಮಯ್ಯ, ಗಾಣಧಾಳ",
    "ಶ್ರೀಮತಿ ನಾಗಮ್ಮ ದಿ॥ ಶ್ರೀ ತಿಪ್ಪಪ್ಪ, ಚಿಂತಲಕುಂಟಾ",
    "ಶ್ರೀಮತಿ ಗೋವಿಂದಮ್ಮ ದಿ॥ ಶ್ರೀ ತಿಮ್ಮಾರೆಡ್ಡಿ",
    "ಶ್ರೀಮತಿ ನರಸಮ್ಮ, ಶ್ರೀ ಬುನಗ ನಾಗರಾಜ",
    "ಶ್ರೀಮತಿ ನರಸಮ್ಮ ದಿ॥ ಶ್ರೀ ನಿಸ್ಸಪ್ಪ, ಸಿರವಾರ",
    "ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮೀ, ದಿ॥ ಶ್ರೀ ಗುವ್ವಲ ಗೋಪಿ, ಗಿಟ್ಟಿ",
    "ಶ್ರೀಮತಿ ಗೋವಿಂದಮ್ಮ ಶ್ರೀ ಗೋಕರಪ್ಪ, ಯಲ್ಲಂದೊಡ್ಡಿ",
    "ಶ್ರೀಮತಿ ಯಲ್ಲಮ್ಮ ಸರೋಜಮ್ಮ ಶ್ರೀ ಬೋಳಪ್ಪ, ನಂದಿನ್ನಿ",
    "ಶ್ರೀಮತಿ ಸಂಗೀತಾ, ಶ್ರೀ ಬುನಗ ರವಿ",
    "ಶ್ರೀಮತಿ ಸಂಗೀತ, ಶ್ರೀ ಈರೇಶ ಬುನಗ",
    "ಶ್ರೀಮತಿ ತಿಮ್ಮಕ್ಕ, ಶ್ರೀ ಗಾಲೆಪ್ಪೋಳ ಶಿವಪ್ಪ, ಯಕ್ಲಾಸಪೂರು",
    "ಶ್ರೀಮತಿ ನರಸಮ್ಮ ಶ್ರೀ ಶಿರನಗಲ್ಲ ಕರೆಪ್ಪ, ಬಲೆಗೇರ",
    "ಶ್ರೀಮತಿ ಗೋವಿಂದಮ್ಮ ಶ್ರೀ ಶಿರನಗಲ್ಲ ನಾಗಪ್ಪ, ಬಲೆಗೇರ",
    "ಶ್ರೀಮತಿ ರಂಗಮ್ಮ ಶ್ರೀ ಶಿರನಗಲ್ಲ ತಿಮ್ಮಪ್ಪ, ಬಲೆಗೇರ",
    "ಶ್ರೀಮತಿ ಮಲ್ಲಮ್ಮ ಶ್ರೀ ಶಿರನಗಲ್ಲ ಗೋವಿಂದು, ಬಲೆಗೇರ",
    "ಶ್ರೀ ಪಟೇಲ್ ಶಿವಾರೆಡ್ಡಿ ಅಂಡ್ ಬ್ರದರ್ಸ್, ಬಲೆಗೇರ",
    "ಶ್ರೀಮತಿ ಗೋವಿಂದಮ್ಮ ಶ್ರೀ ಮುನಿಸ್ವಾಮಿ, ಗಾಣಧಾಳ",
    "#ಊರಿನ ಗುರು ಹಿರಿಯರು ಹಾಗೂ ಬಂಧು - ಮಿತ್ರರು",
    "#ವಾಲ್ಮೀಕಿ ಸಮಾಜದ ಬಂಧುಗಳು, ಅಂಬೇಡ್ಕರ ಬಂಧುಗಳು, ಕುಂಬಾರ ಬಂಧುಗಳು, ಮಡಿವಾಳ ಬಂಧುಗಳು, ಲಿಂಗಾಯತ ಸಮಾಜ ಬಂಧುಗಳು, ಭೋವಿ ಸಮಾಜದ ಬಂಧುಗಳು, ಮುಸ್ಲಿಂ ಸಮಾಜದ ಬಂಧುಗಳು",
  ],

  // English versions of the two name lists — same order as the Kannada lists above
  wishersEn: [
    "Sri B.V. Nayak, Former Member of Parliament (Lok Sabha), Raichur",
    "Sri S.S. Ravi Bosaraju, Congress Leader",
    "Sri Tipparaj Havaldar, Former MLA, Raichur Rural",
    "Sri K. Chandrashekhara Nayak, Panchamukhi Group, Idapanur",
    "Sri K. Uday Bhaskar Nayak, MSW, Idapanur",
    "Sri Gattu Thimmappa Balegera, Chairman, State Food Corporation, Telangana",
    "Sri A. Vasanthakumar, Member of Legislative Council, Raichur",
    "Sri Basheeruddin, Former Zilla Panchayat Member",
    "Sri Ravi Patil, State President, Congress S.T. Cell, Raichur",
    "Sri Sanna Narasimha Nayak, Zilla Panchayat Member, Idapanur",
    "Sri Madagiri Narasimhalu, Former Mayor, City Corporation",
  ],
  welcomeEn: [
    "Smt. Parvathi & Sri Nakka Husenappa",
    "Smt. Mahadevi & Sri Nakka Yellappa",
    "Smt. Padma & Sri Nakka Nallareddy",
    "Smt. Eeramma & Sri Sanna Nakka Govindu",
    "Smt. Jayashree & Sri Nakka Hanumanthu",
    "Smt. Shilpa & Sri Nakka Chandrappa",
    "Smt. Narasamma & Sri Nakka Narasimhalu, Bapur",
    "Smt. Parvathi & Sri Nagaraja, Gram Panchayat Member",
    "Smt. & Sri Thimmappa, Gram Panchayat Member, Bapur",
    "Smt. & Sri Shivanarasappol Dodda Haguntappa",
    "Smt. & Sri Shivanarasappol Sanna Haguntappa",
    "Smt. & Sri Moolabudda Narasappa",
    "Smt. & Sri Moolabudda Rangappa",
    "Sri Moolabudda Channappa",
    "Sri Fakruddin Narasappa",
    "Sri Ghalappol Rangappa",
    "Sri Guddappola Narasimhalu",
    "Smt. Karuvvanagappola Bheemakka",
    "Sri E. Swamy Nayak",
    "Smt. Kavitha & Sri Lakshmana Nayak, Raichur",
    "Smt. & Sri Bunaga Mahesha (Pailwan)",
    "Smt. & Sri Kasimappola Ramu",
    "Smt. Lakshmi & Sri Bheemayya, Ganadhal",
    "Smt. Nagamma, w/o Late Sri Thippappa, Chintalakunta",
    "Smt. Govindamma, w/o Late Sri Thimmareddy",
    "Smt. Narasamma & Sri Bunaga Nagaraja",
    "Smt. Narasamma, w/o Late Sri Nissappa, Sirwar",
    "Smt. Lakshmi, w/o Late Sri Guvvala Gopi, Gitti",
    "Smt. Govindamma & Sri Gokarappa, Yellandoddi",
    "Smt. Yellamma, Smt. Sarojamma & Sri Bolappa, Nandinni",
    "Smt. Sangeetha & Sri Bunaga Ravi",
    "Smt. Sangeetha & Sri Eresha Bunaga",
    "Smt. Thimmakka & Sri Galeppola Shivappa, Yaklaspur",
    "Smt. Narasamma & Sri Shiranagalla Kareppa, Balegera",
    "Smt. Govindamma & Sri Shiranagalla Nagappa, Balegera",
    "Smt. Rangamma & Sri Shiranagalla Thimmappa, Balegera",
    "Smt. Mallamma & Sri Shiranagalla Govindu, Balegera",
    "Sri Patel Shivareddy & Brothers, Balegera",
    "Smt. Govindamma & Sri Muniswamy, Ganadhal",
    "#Elders, relatives and friends of our village",
    "#Our relatives from the Valmiki, Ambedkar, Kumbara, Madivala, Lingayat, Bhovi and Muslim communities",
  ],

  copy: {
    kn: {
      om: "॥ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ॥",
      familyTitle: "ನಕ್ಕ ಕುಟುಂಬದವರ", familySub: "ಮದುವೆ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ", familyCardSub: "ಮದುವೆಯ ಮಮತೆಯ ಕರೆಯೋಲೆ",
      title: "ನಾಗರೆಡ್ಡಿ ನಾಯಕ ❤ ಜಯಲಕ್ಷ್ಮಿ — ಮದುವೆ ಆಮಂತ್ರಣ",
      kidsAnnaNames: "ಈಶ್ವರ, ಇಂದು, ತಿರುಮಲೇಶ, ಜನಾರ್ಧನ, ಶ್ವೇತಾ, ಸುದೀಪ್, ಭರತ್, ಪರಶುರಾಮ್, ಹುಸೇನಿ, ಗೌತಮ, ಅಶೋಕ",
      kidsMavaNames: "ಭಾರತಿ, ಮಾನಶ್ರೀ, ಸಂಧ್ಯಾ, ಮಂಜುಳಾ, ವೆನ್ನೆಲಾ, ಸೋನಿ, ಸಿತಾರ, ಸಿದ್ಧಾರ್ಥ, ಇಂದುಶ್ರೀ",
      tapOpen: "ತೆರೆಯಲು ಸ್ಪರ್ಶಿಸಿ",
      toLabel: "ಗೆ,", toLine: "ನಿಮ್ಮ ಹೆಸರು ನಮ್ಮ ಮನದಲ್ಲಿದೆ\nನಿಮಗೂ ನಿಮ್ಮ ಕುಟುಂಬದವರಿಗೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
      dear: "ಆತ್ಮೀಯ", dockCall: "ಕರೆ", dockMap: "ನಕ್ಷೆ", dockRsvp: "ಉತ್ತರ", dockShare: "ಹಂಚಿ",
      shareText: "ಚಿ॥ ನಾಗರೆಡ್ಡಿ ನಾಯಕ ಜೊತೆ ಚಿ॥ಕು॥ಸೌ॥ ಜಯಲಕ್ಷ್ಮಿ ಅವರ ಶುಭ ವಿವಾಹ — ಬುಧವಾರ 23-12-2026, ಶ್ರೀ ಆಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ, ಸಿಂಗನೋಡಿ. ಆಮಂತ್ರಣ:",
      groom: "ನಾಗರೆಡ್ಡಿ ನಾಯಕ", bride: "ಜಯಲಕ್ಷ್ಮಿ", with: "ಜೊತೆ",
      invite: "ನಕ್ಕ ಕುಟುಂಬದವರ\nಮದುವೆಯ ಮಮತೆಯ ಕರೆಯೋಲೆ",
      month: "ಡಿಸೆಂಬರ್", weekday: "ಬುಧವಾರ",
      heldAt: "ಸ್ಥಳ",
      place: "ಶ್ರೀ ಆಂಜನೇಯ ಸ್ವಾಮಿ\nದೇವಸ್ಥಾನ, ಸಿಂಗನೋಡಿ",
      countdown: "Countdown",
      until: "ಶುಭ ಮುಹೂರ್ತ · 23 ಡಿಸೆಂಬರ್ 2026",
      days: "ದಿನಗಳು", hours: "ಗಂಟೆಗಳು", minutes: "ನಿಮಿಷಗಳು", seconds: "ಸೆಕೆಂಡುಗಳು",
      married: "ಶುಭ ವಿವಾಹ ನೆರವೇರಿದೆ.\nನಿಮ್ಮ ಆಶೀರ್ವಾದಕ್ಕೆ ಧನ್ಯವಾದಗಳು 🙏",
      storyTitle: "The Invitation",
      story: [
        "ಶ್ರೀಮತಿ ತಿಮ್ಮಕ್ಕ, ಶ್ರೀ ನಕ್ಕ ನರಸಪ್ಪ, ಮಾಜಿ ಗ್ರಾ.ಪಂ. ಅಧ್ಯಕ್ಷರು ಇವರ ಕೃಪಾಶೀರ್ವಾದದಿಂದ ನಮ್ಮ ಮನೆಯಲ್ಲಿ ಲಗ್ನ ನೇಮಿಸಿದ ವಿವರ.",
        "ಸ್ವಸ್ತಿ ಶ್ರೀ ಶಾಲಿವಾಹನ ಶಕೆ 1948 ಶ್ರೀ ಪರಾಭವನಾಮ ಸಂವತ್ಸರ ಮಾರ್ಗಶಿರ ಶು॥ 13 ಮಂಗಳವಾರ ದಿನಾಂಕ 22-12-2026 ದೇವತಾರಾಧನೆ, ಹಾಗೂ ಮಾರ್ಗಶಿರ ಶು॥ 14 ಬುಧವಾರ ದಿನಾಂಕ 23-12-2026 ರಂದು ಬೆಳಿಗ್ಗೆ 03-45 ನಿ.ಕ್ಕೆ ಸಲ್ಲುವ ಬ್ರಾಹ್ಮಿ ಶುಭ ಮುಹೂರ್ತದಲ್ಲಿ ಮಾಂಗಲ್ಯಧಾರಣೆ.",
        "@pair",
        "ಇವರ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವವು ಶ್ರೀ ಆಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ, ಸಿಂಗನೋಡಿ ಗ್ರಾಮದಲ್ಲಿ ಜರುಗುವಂತೆ ಗುರು ಹಿರಿಯರು ನಿಶ್ಚಯಿಸಿರುತ್ತಾರೆ. ಕಾರಣ ತಾವುಗಳು ಸಹ-ಕುಟುಂಬ ಸಹ-ಪರಿವಾರ ಸಮೇತವಾಗಿ ಆಗಮಿಸಿ ನೂತನ ವಧು-ವರರನ್ನು ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ಕೋರುವ,",
      ],
      pair: { son: "ನಮ್ಮ ಏಕೈಕ ಸುಪುತ್ರ", groom: "ಚಿ॥ ನಾಗರೆಡ್ಡಿ ನಾಯಕ", with: "ಜೊತೆ",
              bride: "ಚಿ॥ಕು॥ಸೌ॥ ಜಯಲಕ್ಷ್ಮಿ (ಲಕ್ಷ್ಮೀ)",
              parents: "ಶ್ರೀಮತಿ ಪದ್ಮಮ್ಮ ಶ್ರೀ ಬುನಗ ಕರೆಪ್ಪ ನಾಯಕ, ಸಿಂಗನೋಡಿ ತಾ॥ಜಿ॥ ರಾಯಚೂರು ಇವರ ಏಕೈಕ ಸುಪುತ್ರಿ" },
      signature: "",
      celebration: "The Celebration",
      ceremony: "ಮಾಂಗಲ್ಯಧಾರಣೆ ಮತ್ತು ಆರತಕ್ಷತೆ",
      venue: "ಶ್ರೀ ಆಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ",
      locality: "ಸಿಂಗನೋಡಿ, ತಾ॥ ಜಿ॥ ರಾಯಚೂರು",
      celebrationText: "",
      celebrationDate: "ಬುಧವಾರ, 23 ಡಿಸೆಂಬರ್ 2026",
      cerTime: "ಮುಹೂರ್ತ ಬೆಳಿಗ್ಗೆ 03:45\nಆರತಕ್ಷತೆ ಬೆಳಿಗ್ಗೆ 11:15",
      map: "ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ", calendar: "ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
      dayTitle: "Programme",
      program: "22 – 23 ಡಿಸೆಂಬರ್ 2026",
      daySub: "",
      coupleTitle: "The Couple", coupleSub: "ನಾಗರೆಡ್ಡಿ ನಾಯಕ ಜೊತೆ ಜಯಲಕ್ಷ್ಮಿ",
      hostsTitle: "Awaiting Your Presence", hostsSub: "",
      address: "ಸಾ॥ ಸಿಂಗನೋಡಿ. ತಾ॥ ಜಿ॥ ರಾಯಚೂರು",
      wishTitle: "ಶುಭ ಕೋರುವವರು", welcomeTitle: "ತಮ್ಮ ಸುಖಾಗಮನ ಬಯಸುವವರು",
      showAll: "ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನು ನೋಡಿ", showLess: "ಕಡಿಮೆ ತೋರಿಸಿ",
      kidsAnna: "ಬನ್ನಿ ಬನ್ನಿ ನಮ್ಮ ಅಣ್ಣನ ಮದುವೆಗೆ ಬನ್ನಿ..",
      kidsMava: "ಬನ್ನಿ ಬನ್ನಿ ನಮ್ಮ ಮಾವನ ಮದುವೆಗೆ ಬನ್ನಿ..",
      rsvpTitle: "Kindly Reply", rsvpSub: "ನಿಮ್ಮ ಉತ್ತರ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ನಮಗೆ ತಲುಪುತ್ತದೆ",
      name: "ನಿಮ್ಮ ಹೆಸರು", note: "ಶುಭಾಶಯ / ಸಂದೇಶ (ಐಚ್ಛಿಕ)",
      accept: "ಖಂಡಿತ ಬರುತ್ತೇವೆ", decline: "ಬರಲಾಗುತ್ತಿಲ್ಲ",
      guests: "ಎಷ್ಟು ಜನ", send: "ಉತ್ತರ ಕಳುಹಿಸಿ",
      saved: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಉತ್ತರ ದಾಖಲಾಗಿದೆ.", change: "ಉತ್ತರ ಬದಲಾಯಿಸಿ",
      footNames: "ನಾಗರೆಡ್ಡಿ ನಾಯಕ ಮತ್ತು ಜಯಲಕ್ಷ್ಮಿ", replay: "ಮತ್ತೆ ತೆರೆಯಿರಿ",
      waYes: "ನಮಸ್ಕಾರ 🙏 ನಾನು {name}. ನಾಗರೆಡ್ಡಿ ನಾಯಕ ಮತ್ತು ಜಯಲಕ್ಷ್ಮಿ ಅವರ ಮದುವೆಗೆ ಖಂಡಿತ ಬರುತ್ತೇವೆ. ಒಟ್ಟು {n} ಜನ.",
      waNo: "ನಮಸ್ಕಾರ 🙏 ನಾನು {name}. ಮದುವೆಗೆ ಬರಲಾಗುತ್ತಿಲ್ಲ, ನವದಂಪತಿಗಳಿಗೆ ಶುಭಾಶಯಗಳು.",
    },
    en: {
      om: "|| Shri Ganeshaya Namah ||",
      familyTitle: "ನಕ್ಕ ಕುಟುಂಬದವರ", // family name stays in Kannada in both languages
      familySub: "Wedding Invitation", familyCardSub: "Wedding Invitation",
      title: "Nagareddy Nayak & Jayalakshmi — Wedding Invitation",
      kidsAnnaNames: "Eshwara, Indu, Thirumalesha, Janardhana, Shwetha, Sudeep, Bharath, Parashuram, Huseni, Gowtham, Ashoka",
      kidsMavaNames: "Bharathi, Manashree, Sandhya, Manjula, Vennela, Soni, Sitara, Siddhartha, Indushree",
      tapOpen: "Tap to open",
      toLabel: "To,", toLine: "Your name is in our hearts — a warm\ninvitation to you and your family",
      dear: "Dear", dockCall: "Call", dockMap: "Map", dockRsvp: "Reply", dockShare: "Share",
      shareText: "Wedding of Chi. Nagareddy Nayak & Chi. Ku. Sow. Jayalakshmi — Wednesday, 23 December 2026, Sri Anjaneya Swamy Temple, Singanodi. Invitation:",
      groom: "Nagareddy Nayak", bride: "Jayalakshmi", with: "&",
      invite: "The Nakka family lovingly\ninvites you to the wedding",
      month: "December", weekday: "Wednesday",
      heldAt: "To be held at",
      place: "Sri Anjaneya Swamy Temple,\nSinganodi",
      countdown: "Countdown",
      until: "Until 23 December 2026",
      days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
      married: "The wedding has been solemnised.\nThank you for your blessings 🙏",
      storyTitle: "The Invitation",
      story: [
        "With the blessings of Smt. Thimmakka & Sri Nakka Narasappa, Former Gram Panchayat President, we are happy to share the details of the marriage fixed in our home.",
        "Swasti Shri Shalivahana Shaka 1948, Parabhava Samvatsara. Devatharadhane on Margashira Shuddha 13, Tuesday, 22 December 2026, and Mangalya Dharane in the auspicious Brahmi Muhurta at 3:45 AM on Margashira Shuddha 14, Wednesday, 23 December 2026.",
        "@pair",
        "The elders have decided that this auspicious wedding will take place at Sri Anjaneya Swamy Temple, Singanodi village. We therefore request you to attend with your family and loved ones and bless the newly-wed couple.",
      ],
      pair: { son: "Our only son", groom: "Chi. Nagareddy Nayak", with: "with",
              bride: "Chi. Ku. Sow. Jayalakshmi (Lakshmi)",
              parents: "only daughter of Smt. Padmamma & Sri Bunaga Kareppa Nayak, Singanodi, Tq. & Dist. Raichur" },
      signature: "",
      celebration: "The Celebration",
      ceremony: "Muhurta & Aratakshate",
      venue: "Sri Anjaneya Swamy Temple",
      locality: "Singanodi, Tq. & Dist. Raichur",
      celebrationText: "",
      celebrationDate: "Wednesday, 23 December 2026",
      cerTime: "Muhurta 3:45 AM\nAratakshate 11:15 AM",
      map: "View on map", calendar: "Add to calendar",
      dayTitle: "Programme",
      program: "22 – 23 December 2026",
      daySub: "",
      coupleTitle: "The Couple", coupleSub: "Nagareddy Nayak & Jayalakshmi",
      hostsTitle: "Awaiting Your Presence", hostsSub: "",
      address: "Singanodi, Tq. & Dist. Raichur",
      wishTitle: "With Best Wishes", welcomeTitle: "Eagerly Welcoming You",
      showAll: "Show all names", showLess: "Show less",
      kidsAnna: "Come, come to our big brother's wedding!",
      kidsMava: "Come, come to our uncle's wedding!",
      rsvpTitle: "Kindly Reply", rsvpSub: "Your reply reaches us on WhatsApp",
      name: "Your full name", note: "Wishes or a message",
      accept: "Joyfully accepts", decline: "Regretfully declines",
      guests: "Guests", send: "Send reply",
      saved: "Thank you. Your reply is noted.", change: "Change reply",
      footNames: "Nagareddy Nayak & Jayalakshmi", replay: "Replay envelope",
      waYes: "Namaskara 🙏 This is {name}. We will attend Nagareddy Nayak & Jayalakshmi's wedding. Total {n} guests.",
      waNo: "Namaskara 🙏 This is {name}. Sorry, we can't attend. Best wishes to the couple.",
    },
  },
};

// ============================================================================
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  let lang = "kn";
  let uid = 0;
  const id = (p) => `${p}${++uid}`;
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  /* ---------- shared drawing helpers ----------------------------------- */
  const leaf = (x, y, a, s = 1, c = "#5f7355") =>
    `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0Q7-6 15 0Q7 6 0 0Z" fill="${c}"/>`;
  const mango = (x, y, a, s = 1, c = "#3f6b3a") =>
    `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q14-7 40 0Q14 7 0 0Z" fill="${c}"/><path d="M2 0H37" stroke="#2c4a28" stroke-width=".8"/></g>`;
  const bloom = (x, y, r, c = "#d98d96", h = "#9c3f57") =>
    [0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - r * .62}" rx="${r * .52}" ry="${r * .66}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join("") +
    `<circle cx="${x}" cy="${y}" r="${r * .34}" fill="${h}"/>`;
  const marigold = (x, y, r) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8892b"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="#f6b343" stroke-width="${r * .35}" stroke-dasharray="${r * .3} ${r * .25}"/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="#c8641c"/>`;
  const jasmine = (x, y, r) => bloom(x, y, r, "#fbf8ef", "#e9c95a") +
    `<circle cx="${x}" cy="${y}" r="${r * 1.02}" fill="none" stroke="#d9d2bd" stroke-width=".5" opacity=".7"/>`;
  const HEART = "M12 21C5 15.5 1 11.8 1 7.2 1 4 3.6 2 6.4 2c2.4 0 4.4 1.3 5.6 3.6C13.2 3.3 15.2 2 17.6 2 20.4 2 23 4 23 7.2c0 4.6-4 8.3-11 13.8Z";

  // soft "stitched" texture + organic edges so the art feels painted, not vector
  const stitchDefs = (f, p) => `
    <filter id="${f}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="3" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.5" result="shape"/>
      <feTurbulence type="fractalNoise" baseFrequency=".11 .62" numOctaves="2" seed="9" result="thread"/>
      <feDiffuseLighting in="thread" surfaceScale="2.6" lighting-color="#fff" result="relief"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting>
      <feComponentTransfer in="relief" result="soft"><feFuncR type="linear" slope=".42" intercept=".66"/><feFuncG type="linear" slope=".42" intercept=".66"/><feFuncB type="linear" slope=".42" intercept=".66"/></feComponentTransfer>
      <feBlend in="shape" in2="soft" mode="multiply" result="lit"/>
      <feComposite in="lit" in2="shape" operator="in"/></filter>
    <pattern id="${p}" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M0 1.5h4.5M3 4h3.5" stroke="#fff" stroke-opacity=".16" stroke-width="1"/></pattern>`;

  const cloud = (x, y, s, tint = "#c8c3dc") => {
    const parts = [[0, 0, 34, 15], [-28, 6, 24, 11], [30, 5, 26, 12], [8, -10, 22, 13], [-10, -6, 18, 10]];
    return `<g transform="translate(${x} ${y}) scale(${s})">` +
      parts.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy + 6}" rx="${rx}" ry="${ry}" fill="${tint}"/>`).join("") +
      parts.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fbfaf7"/>`).join("") + `</g>`;
  };
  const palm = (x, y, h, lean = 1) => {
    const tx = x + lean * h * .25, ty = y - h;
    let s = `<path d="M${x} ${y}Q${x + lean * h * .05} ${y - h * .6} ${tx} ${ty}" stroke="#7b5a3c" stroke-width="${h * .045}" fill="none" stroke-linecap="round"/>`;
    [-150, -120, -80, -40, -10, 25, 60, 200].forEach((a, i) => {
      const L = h * (.42 + (i % 2) * .08);
      s += `<path transform="translate(${tx} ${ty}) rotate(${a})" d="M0 0Q${L * .5} ${-L * .22} ${L} ${L * .18}Q${L * .5} ${-L * .05} 0 0Z" fill="${i % 2 ? "#3d6b3c" : "#4f7f45"}"/>`;
    });
    return s + `<circle cx="${tx}" cy="${ty + 3}" r="${h * .035}" fill="#8b6a2f"/>`;
  };
  const bush = (x, y, w, r) => {
    let s = "";
    for (let i = 0; i < 6; i++) s += `<ellipse cx="${x + (i - 2.5) * w / 6}" cy="${y - (i % 2) * 6}" rx="${w / 5}" ry="${w / 7}" fill="${i % 2 ? "#3f6b3a" : "#557f45"}"/>`;
    for (let i = 0; i < 7; i++) s += i % 3 === 0 ? marigold(x + (r() - .5) * w * .9, y - 6 - r() * 10, 4 + r() * 2) : bloom(x + (r() - .5) * w * .9, y - 4 - r() * 12, 4 + r() * 2, "#e58aa0", "#a33a5a");
    return s;
  };

  /* ---------- hero / envelope scene ------------------------------------ */
  // Raichur granite boulders (the rocky hills around Raichur)
  const boulders = (x, y, w, r) => {
    let b = "";
    for (let i = 0; i < 7; i++) {
      const bx = x + (r() - .5) * w, by = y - r() * 18, rx = 9 + r() * 14, ry = 7 + r() * 9;
      b += `<ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${["#b3a184", "#a3906f", "#c2b193"][i % 3]}"/>` +
           `<ellipse cx="${bx - rx * .3}" cy="${by - ry * .35}" rx="${rx * .45}" ry="${ry * .3}" fill="#d8ccb3" opacity=".7"/>`;
    }
    return b;
  };

  // base painting. opts.still = true adds clouds + palms (used inside the envelope, which never moves)
  function sceneSVG(opts = {}) {
    const g = id("sky"), f = id("st"), p = id("sp"), r = rng(11);
    let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6f97c9"/><stop offset=".45" stop-color="#a9c3e2"/><stop offset=".72" stop-color="#f1d9bd"/><stop offset="1" stop-color="#f6e3c4"/></linearGradient>${stitchDefs(f, p)}</defs>
      <g filter="url(#${f})"><rect width="400" height="800" fill="url(#${g})"/>
      <circle cx="300" cy="520" r="34" fill="#fde7ae" opacity=".9"/>`;
    if (opts.still) [[70, 90, 1.3], [250, 60, 1.1], [360, 160, .9], [120, 230, 1.2], [300, 300, 1.4], [40, 380, 1], [200, 420, .9], [350, 450, .8]]
      .forEach(([x, y, k]) => (s += cloud(x, y, k)));
    s += `<path d="M0 575Q50 540 100 560T210 548T320 556T400 540V800H0Z" fill="#9fb4c4"/>`;
    s += boulders(70, 572, 90, r) + boulders(250, 566, 70, r);
    s += `<path d="M0 600Q60 575 130 592T260 585T400 580V800H0Z" fill="#7f9e75"/>
      <path d="M0 628Q100 612 200 624T400 616V800H0Z" fill="#9dbb5e"/>`;
    for (let y = 640; y < 800; y += 11) s += `<path d="M0 ${y}Q200 ${y - 8} 400 ${y + 2}" stroke="#7fa04a" stroke-width="2.2" fill="none" opacity=".7"/>`;
    if (opts.still) s += palm(330, 640, 150, 1) + palm(372, 652, 120, -1) + palm(300, 650, 95, -1);
    s += bush(360, 700, 90, r) + `</g>`;
    return `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">${s}</svg>`;
  }
  // drifting cloud band (two copies side by side, slid by CSS so it loops seamlessly)
  function cloudBandSVG() {
    const f = id("st"), p = id("sp");
    let s = `<defs>${stitchDefs(f, p)}</defs><g filter="url(#${f})">`;
    [[60, 70, 1.2], [220, 40, 1], [330, 150, .9], [120, 210, 1.1], [300, 280, 1.3], [40, 340, .9], [200, 380, .8], [370, 60, .8],
     [150, 120, .7], [260, 220, .75], [20, 260, .8], [380, 330, .9], [110, 300, .6]]
      .forEach(([x, y, k], i) => (s += cloud(x, y, k, ["#c8c3dc", "#d9c3d3", "#b9c4e0"][i % 3])));
    s += `</g>`;
    return `<svg viewBox="0 0 400 440" preserveAspectRatio="none">${s}</svg>`;
  }
  function palmsSVG() {
    const f = id("st");
    return `<svg viewBox="0 0 200 260"><defs>${stitchDefs(f, id("sp"))}</defs><g filter="url(#${f})">${palm(120, 258, 170, 1) + palm(170, 258, 135, -1) + palm(80, 258, 105, -1)}</g></svg>`;
  }

  function templeSVG() {
    const f = id("st"), p = id("sp"), r = rng(5);
    let s = `<defs>${stitchDefs(f, p)}</defs><g filter="url(#${f})">`;
    // peepal tree behind
    s += `<path d="M38 360V210" stroke="#6b4c33" stroke-width="9"/>`;
    for (let i = 0; i < 26; i++) s += `<ellipse cx="${38 + (r() - .5) * 90}" cy="${150 + (r() - .5) * 110}" rx="${16 + r() * 10}" ry="${12 + r() * 8}" fill="${["#3f6b3a", "#4f7f45", "#5f8c4f"][i % 3]}"/>`;
    // gopura tiers
    const tiers = [[96, 214, 250], [106, 204, 214], [114, 196, 180], [122, 188, 148], [130, 180, 118]];
    s += `<rect x="70" y="250" width="160" height="80" fill="#efe2c4"/><rect x="70" y="250" width="160" height="7" fill="#c8913e"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${78 + i * 17}" y="${266}" width="5" height="64" fill="#e3cfa3"/>`;
    s += `<path d="M132 330V292Q150 272 168 292V330Z" fill="#5a1a22"/><path d="M136 330V295Q150 279 164 295V330" fill="none" stroke="#d8a64a" stroke-width="2"/>`;
    tiers.forEach(([x1, x2, y], i) => {
      const h = 34, inset = 6;
      s += `<path d="M${x1 - 12} ${y}H${x2 + 12}L${x2 + 12 - inset} ${y - h}H${x1 - 12 + inset}Z" fill="${i % 2 ? "#f3e6c8" : "#ead8b0"}"/>`;
      s += `<rect x="${x1 - 12}" y="${y - 5}" width="${x2 - x1 + 24}" height="5" fill="#c8913e"/>`;
      const n = Math.max(2, 6 - i);
      for (let k = 0; k < n; k++) {
        const cx = x1 - 4 + (k + .5) * (x2 - x1 + 8) / n;
        s += `<path d="M${cx - 4} ${y - 8}V${y - 22}Q${cx} ${y - 28} ${cx + 4} ${y - 22}V${y - 8}Z" fill="#9b3b2e"/>`;
      }
    });
    s += `<path d="M120 84Q150 52 180 84Z" fill="#e1c48a"/><rect x="116" y="82" width="68" height="6" fill="#c8913e"/>`;
    for (let k = 0; k < 3; k++) s += `<path d="M${135 + k * 15} 58V50" stroke="#b7862f" stroke-width="2"/><circle cx="${135 + k * 15}" cy="47" r="4" fill="#d9a63c"/>`;
    s += `<path d="M150 50V18" stroke="#6b4c33" stroke-width="2"/><path d="M150 18L176 25L150 32Z" fill="#e8742b"/>`;
    // steps + wall
    s += `<rect x="58" y="330" width="184" height="10" fill="#d8c8a4"/><rect x="48" y="340" width="204" height="10" fill="#cbb991"/>`;
    s += `<rect x="0" y="318" width="70" height="32" fill="#efe2c4"/><rect x="0" y="318" width="70" height="5" fill="#c8913e"/>`;
    // toran across door
    for (let k = 0; k < 7; k++) s += mango(134 + k * 5, 262, 90, .35, k % 2 ? "#3f6b3a" : "#57864a");
    // bushes in front
    s += bush(40, 360, 110, r) + bush(250, 362, 110, r) + bush(150, 372, 120, r);
    s += `</g>`;
    return `<svg viewBox="0 0 300 380">${s}</svg>`;
  }

  function branchSVG() {
    const r = rng(7), f = id("st"), p = id("sp");
    let s = `<defs>${stitchDefs(f, p)}</defs><g filter="url(#${f})">`;
    s += `<path d="M-10 18Q120 30 250 6M60 24Q90 110 40 250M160 20Q190 80 175 150" stroke="#5c4330" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const along = (x0, y0, cx, cy, x1, y1, n, fn) => {
      for (let i = 1; i <= n; i++) {
        const t = i / (n + 1), x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
        fn(x, y, i);
      }
    };
    const leaves = (x, y, i) => {
      s += mango(x, y, 40 + r() * 90, .9 + r() * .3, i % 2 ? "#3f6b3a" : "#2f5a33");
      s += mango(x, y, -20 - r() * 60 + 180, .8 + r() * .3, i % 2 ? "#4f7f45" : "#3f6b3a");
    };
    along(-10, 18, 120, 30, 250, 6, 9, leaves);
    along(60, 24, 90, 110, 40, 250, 8, leaves);
    along(160, 20, 190, 80, 175, 150, 4, leaves);
    const flowers = (x, y, i) => {
      const k = i % 4;
      if (k === 1) s += marigold(x + 6, y + 10, 9);
      else s += jasmine(x + (r() - .5) * 18, y + 8 + r() * 10, 9 + r() * 3) + jasmine(x + 14, y + 22, 7);
    };
    along(-10, 18, 120, 30, 250, 6, 6, flowers);
    along(60, 24, 90, 110, 40, 250, 6, flowers);
    along(160, 20, 190, 80, 175, 150, 2, flowers);
    s += `</g>`;
    return `<svg viewBox="0 0 330 300">${s}</svg>`;
  }

  function bowSVG() {
    const g = id("silk"), e = id("edge");
    return `<svg viewBox="0 0 760 560"><defs>
      <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f1eee8"/><stop offset=".8" stop-color="#d9d4cb"/><stop offset="1" stop-color="#c7c1b6"/></linearGradient>
      <linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e5de"/><stop offset="1" stop-color="#bdb6aa"/></linearGradient>
      <filter id="${g}t" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".02 .5" numOctaves="2" seed="2" result="n"/><feDiffuseLighting in="n" surfaceScale="1.6" lighting-color="#fff" result="l"><feDistantLight azimuth="240" elevation="55"/></feDiffuseLighting><feComponentTransfer in="l" result="s"><feFuncR type="linear" slope=".3" intercept=".75"/><feFuncG type="linear" slope=".3" intercept=".75"/><feFuncB type="linear" slope=".3" intercept=".75"/></feComponentTransfer><feBlend in="SourceGraphic" in2="s" mode="multiply" result="b"/><feComposite in="b" in2="SourceGraphic" operator="in"/></filter></defs><g filter="url(#${g}t)">
      <g stroke="url(#${e})" stroke-width="9" stroke-linejoin="round">
        <path d="M372 272L250 505L302 484L318 536L404 292Z" fill="url(#${g})"/>
        <path d="M388 272L510 505L458 484L442 536L356 292Z" fill="url(#${g})"/>
        <path d="M380 240C300 120 60 60 70 230C80 360 300 330 380 270Z" fill="url(#${g})"/>
        <path d="M380 240C460 120 700 60 690 230C680 360 460 330 380 270Z" fill="url(#${g})"/>
      </g>
      <path d="M380 245C300 150 120 120 120 228C125 310 300 300 380 262" fill="none" stroke="#8f887c" stroke-opacity=".35" stroke-width="7"/>
      <path d="M380 245C460 150 640 120 640 228C635 310 460 300 380 262" fill="none" stroke="#8f887c" stroke-opacity=".35" stroke-width="7"/>
      <path d="M300 170Q340 210 372 240M460 170Q420 210 388 240" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none"/>
      <ellipse cx="380" cy="256" rx="46" ry="52" fill="url(#${g})" stroke="url(#${e})" stroke-width="6"/>
      <path d="M358 236Q380 224 402 236" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/></g></svg>`;
  }

  const sprigSVG = () => `<svg viewBox="0 0 50 40">${mango(4, 26, -28, .55, "#5f7355")}${mango(6, 28, 12, .5, "#3f6b3a")}${marigold(30, 18, 8)}${marigold(42, 26, 5)}${bloom(20, 30, 4, "#e58aa0", "#a33a5a")}</svg>`;

  function cloudsHeadSVG() {
    const f = id("st"), p = id("sp");
    let s = `<defs>${stitchDefs(f, p)}</defs><g filter="url(#${f})">`;
    // clouds frame the heading: a row above, a row below, two peeking in at the sides; the middle band (y 45-130) stays clear
    [[75, 24, .8], [205, 14, .62], [345, 18, .68], [485, 26, .8], [22, 92, .95], [540, 96, .9], [125, 170, .95], [285, 180, 1.1], [445, 168, .9]]
      .forEach(([x, y, k], i) => (s += cloud(x, y, k, i % 2 ? "#a9b6dc" : "#c4bfe0")));
    s += `</g>`;
    return `<svg viewBox="0 0 560 200" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
  }

  // landscape strip with torn top/bottom edges (bleeds into the green section)
  function landSVG(v) {
    const r = rng(v * 31), f = id("st"), p = id("sp"), c = id("tear"), g = id("sky");
    const edge = (y0, dir) => { let d = ""; for (let x = 0; x <= 400; x += 5) d += `L${x} ${y0 + dir * r() * 9}`; return d; };
    const top = edge(14, 1), bot = edge(286, -1).split("L").slice(1).reverse().map((q) => "L" + q).join("");
    let s = `<defs><clipPath id="${c}"><path d="M0 14${top}${bot}Z"/></clipPath>
      <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v === 1 ? "#b6cbe4" : "#f3d7b5"}"/><stop offset="1" stop-color="#f4e6cf"/></linearGradient>${stitchDefs(f, p)}</defs>
      <g clip-path="url(#${c})"><g filter="url(#${f})"><rect width="400" height="300" fill="url(#${g})"/>`;
    s += cloud(80, 50, .8) + cloud(300, 40, .7);
    s += `<path d="M0 120Q80 95 160 112T320 100T400 108V300H0Z" fill="#8fa6a0"/><path d="M0 150Q100 128 200 146T400 136V300H0Z" fill="#7f9e75"/>`;
    if (v === 1) {
      // small temple with lamp posts among fields
      s += `<g transform="translate(150 70) scale(.42)">` + templeSVG().replace(/^<svg[^>]*>|<\/svg>$/g, "") + `</g>`;
      s += palm(60, 210, 110, 1) + palm(345, 205, 120, -1) + palm(385, 215, 90, -1);
    } else {
      // village: huts, haystacks, palms
      for (const [x, y, k] of [[70, 190, 1], [140, 200, .8], [300, 188, 1.1]]) {
        s += `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-22" y="-20" width="44" height="26" fill="#e6d3ad"/><path d="M-30 -18L0 -42L30 -18Z" fill="#a8743f"/><rect x="-6" y="-10" width="12" height="16" fill="#6b3a26"/></g>`;
      }
      s += `<path d="M215 205q14-34 28 0z M240 208q12-28 24 0z" fill="#d9b458"/>`;
      s += palm(30, 215, 120, 1) + palm(250, 205, 100, -1) + palm(380, 220, 130, -1);
    }
    s += `<path d="M0 200Q200 186 400 198V300H0Z" fill="#9dbb5e"/>`;
    for (let y = 210; y < 300; y += 10) s += `<path d="M0 ${y}Q200 ${y - 6} 400 ${y + 2}" stroke="#7fa04a" stroke-width="2" fill="none" opacity=".7"/>`;
    s += bush(60, 270, 120, r) + bush(200, 285, 140, r) + bush(345, 272, 120, r);
    s += `</g></g>`;
    return `<svg viewBox="0 0 400 300">${s}</svg>`;
  }

  /* ---------- timeline icons (72 x 64) --------------------------------- */
  const art = {
    diya:
      `<g class="flame"><path d="M36 8Q45 22 36 32Q27 22 36 8Z" fill="#e8892b"/><path d="M36 16Q40 23 36 30Q32 23 36 16Z" fill="#f7d046"/></g>` +
      `<path d="M14 36H58Q56 50 36 50Q16 50 14 36Z" fill="#d7a44a" stroke="#8d6a2f" stroke-width="1.2"/><path d="M20 39H52" stroke="#9c3f2e" stroke-width="1.5"/>` +
      leaf(14, 52, 200, 1.1) + leaf(58, 52, -20, 1.1) + marigold(18, 56, 5) + marigold(54, 56, 5) + bloom(36, 56, 4, "#e58aa0", "#a33a5a"),
    sutra:
      `<path d="M12 10Q36 62 60 10" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-dasharray="2 2.2"/>` +
      `<path d="M12 10Q36 58 60 10" fill="none" stroke="#c9973e" stroke-width="1"/>` +
      `<circle cx="31" cy="43" r="5.5" fill="#e2b54d" stroke="#8d6a2f"/><circle cx="41" cy="43" r="5.5" fill="#e2b54d" stroke="#8d6a2f"/>` +
      leaf(8, 14, 210) + leaf(64, 14, -30) + bloom(10, 10, 5) + bloom(62, 10, 5) + marigold(36, 56, 4.5),
    akshate:
      `<path d="M12 34H60Q58 54 36 54Q14 54 12 34Z" fill="#c9973e" stroke="#8d6a2f" stroke-width="1.2"/><ellipse cx="36" cy="34" rx="24" ry="6" fill="#f4e9c9"/>` +
      Array.from({ length: 22 }, (_, i) => `<ellipse cx="${18 + (i * 37 % 36)}" cy="${31 + (i * 13 % 6)}" rx="1.6" ry="1" fill="${i % 4 ? "#e9c95a" : "#c0182b"}"/>`).join("") +
      bloom(24, 22, 6, "#e58aa0", "#a33a5a") + marigold(44, 22, 6) + leaf(34, 22, -70) + leaf(34, 22, 250),
  };

  /* ---------- filigree frame (celebration) + tile ---------------------- */
  // one leaf: base at (0,0), pointing along +x; .lf parts pop in after the stems have drawn
  let leafN = 0;
  const leafAt = (x, y, a, sc = 1) => {
    const d = (1 + Math.min(leafN++, 40) * .035).toFixed(2);
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${sc})">` +
      `<path class="lf" style="--d:${d}s" d="M0 0C3-4.2 9-5.2 14 0C9 5.2 3 4.2 0 0Z"/>` +
      `<path class="lf rib" style="--d:${d}s" d="M1.5 0Q7 .6 12 0"/></g>`;
  };
  const bloom4 = (x, y, r) => {
    let f = "";
    for (let k = 0; k < 4; k++) f += `<g transform="rotate(${45 + k * 90} ${x} ${y})"><ellipse class="lf fl" style="--d:2.2s" cx="${x}" cy="${y - r * .55}" rx="${r * .38}" ry="${r * .6}"/></g>`;
    return f + `<circle class="lf fc" style="--d:2.3s" cx="${x}" cy="${y}" r="${r * .3}"/>`;
  };
  // quadratic bezier point + tangent angle
  const qb = (p0, p1, p2, t) => {
    const u = 1 - t;
    return { x: u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], y: u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
      a: Math.atan2(2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]), 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])) * 180 / Math.PI };
  };
  // a vine along a quadratic curve, leaves alternating either side and pointing the way it grows
  const vine = (p0, p1, p2, n, sc = .8) => {
    let v = `<path class="st" d="M${p0}Q${p1} ${p2}"/>`;
    for (let k = 1; k <= n; k++) {
      const q = qb(p0, p1, p2, k / (n + .6));
      v += leafAt(q.x, q.y, q.a + (k % 2 ? -38 : 38), sc * (1 - k * .04));
    }
    const tip = qb(p0, p1, p2, 1);
    return v + leafAt(tip.x, tip.y, tip.a, sc * .8);
  };
  function filigree() {
    let out = "";
    leafN = 0;
    // double frame with concave corners
    for (const [i, n] of [[20, 20], [27, 17]]) {
      const x1 = i, y1 = i + 6, x2 = 320 - i, y2 = 434 - i;
      out += `<path class="st" d="M${x1 + n} ${y1}H${x2 - n}Q${x2 - n} ${y1 + n} ${x2} ${y1 + n}V${y2 - n}Q${x2 - n} ${y2 - n} ${x2 - n} ${y2}H${x1 + n}Q${x1 + n} ${y2 - n} ${x1} ${y2 - n}V${y1 + n}Q${x1 + n} ${y1 + n} ${x1 + n} ${y1}Z"/>`;
    }
    // corner ornament, drawn once for the top-left corner (corner point at 0,0) and mirrored exactly to the others
    const corner = `<path class="st" d="M0 0C-3-3-9-3-10-8C-11-13-5-15-3-11C-2-9-4-7-6-8"/>` +
      vine([2, -4], [16, -9], [34, -5], 3, .72) + vine([-4, 2], [-9, 16], [-5, 34], 3, .72) + bloom4(0, 0, 7);
    for (const [tx, ty, sx, sy] of [[20, 26, 1, 1], [300, 26, -1, 1], [20, 414, 1, -1], [300, 414, -1, -1]])
      out += `<g transform="translate(${tx} ${ty}) scale(${sx} ${sy})">${corner}</g>`;
    // mid-side sprays (left drawn, right mirrored)
    const side = vine([-9, 0], [-14, -18], [-9, -36], 3, .66) + vine([-9, 0], [-14, 18], [-9, 36], 3, .66) + bloom4(-9, 0, 5.5);
    out += `<g transform="translate(20 220)">${side}</g><g transform="translate(300 220) scale(-1 1)">${side}</g>`;
    // kalasha (top) and diya (bottom), each with a leaf garland either side
    for (const [y, f] of [[26, 1], [414, -1]]) {
      out += `<g transform="translate(160 ${y}) scale(1 ${f})">`;
      out += f > 0
        ? `<path class="st" d="M-11 -2Q-14 8 -8 12Q0 16 8 12Q14 8 11 -2Z"/><path class="st" d="M-9 -2H9M-6 -6Q0 -14 6 -6M0 -14V-19"/><path class="st" d="M-6 -7Q-14 -14 -18 -10M6 -7Q14 -14 18 -10"/>`
        : `<path class="st" d="M-14 -2H14Q12 8 0 8Q-12 8 -14 -2Z"/><path class="st" d="M0 -4Q5 -11 0 -17Q-5 -11 0 -4Z"/>`;
      const g = vine([20, 2], [52, -9], [86, 1], 5, .7);
      out += g + `<g transform="scale(-1 1)">${g}</g></g>`;
    }
    $("#filigree").innerHTML = out.replace(/<path class="st"/g, '<path class="st" pathLength="1"');

    let tile = `<rect x="2" y="2" width="296" height="88" fill="#f4ecdc" stroke="#b58a47" stroke-width="3"/><rect x="8" y="8" width="284" height="76" fill="none" stroke="#b58a47"/>` +
      `<path d="M16 50C46 16 76 22 104 46S164 76 196 46 254 20 284 42" fill="none" stroke="#7a1e2c" stroke-width="2.2"/>`;
    [[36, 40, -130], [60, 27, -50], [88, 34, 80], [122, 58, -110], [150, 62, 60], [180, 56, -70], [214, 32, -120], [244, 28, 70], [270, 34, -40]]
      .forEach(([x, y, a], i) => (tile += leaf(x, y, a, 1.1, i % 2 ? "#4d7a54" : "#3f6b3a")));
    [[34, 62, 11], [74, 54, 9], [106, 28, 10], [140, 45, 8], [168, 34, 11], [196, 66, 9], [228, 52, 9], [258, 50, 11]]
      .forEach(([x, y, rr], i) => (tile += i % 2 ? bloom(x, y, rr, "#d9707f", "#7a1e2c") : marigold(x, y, rr * .8)));
    $("#tile").innerHTML = tile;
  }

  // arched "Nakka Kutumbadavaru" title around a gold kalasha emblem (as on the printed cover)
  function archSVG() {
    const arc = id("arc"), gold = id("gold");
    let em = `<g transform="translate(150 92)">
      <circle r="31" fill="none" stroke="url(#${gold})" stroke-width="1.6"/>
      <circle r="26" fill="none" stroke="#c9973e" stroke-width=".8" stroke-dasharray="1.5 2.5"/>`;
    for (let i = 0; i < 24; i++) em += `<path d="M0 -34V-38" stroke="#c9973e" stroke-width="1.2" transform="rotate(${i * 15})"/>`;
    em += mango(-3, -6, -150, .42, "#3f6b3a") + mango(3, -6, -30, .42, "#3f6b3a") + mango(-2, -8, -115, .36, "#57864a") + mango(2, -8, -65, .36, "#57864a");
    em += `<circle cy="-9" r="6.5" fill="#9a6a32"/><path d="M-4 -12q4-3 8 0" stroke="#6b4723" fill="none"/>
      <path d="M-11 -2H11L9 1Q17 6 14 13Q11 20 0 20Q-11 20 -14 13Q-17 6 -9 1Z" fill="url(#${gold})" stroke="#8d6a2f" stroke-width=".8"/>
      <path d="M-13 9H13" stroke="#7a1e2c" stroke-width="1.6"/><circle cy="14" r="2" fill="#c0182b"/></g>`;
    return `<svg viewBox="0 0 300 132"><defs>
      <linearGradient id="${gold}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d48a"/><stop offset=".55" stop-color="#c9973e"/><stop offset="1" stop-color="#9a6d22"/></linearGradient>
      <path id="${arc}" d="M18 128A140 140 0 0 1 282 128"/>
      <path id="${arc}k" d="M14 64A300 300 0 0 1 286 64"/></defs>
      <text class="arch-text arch-en"><textPath href="#${arc}" startOffset="50%" text-anchor="middle" data-t="familyTitle"></textPath></text>
      <text class="arch-text arch-kn"><textPath href="#${arc}k" startOffset="50%" text-anchor="middle" data-t="familyTitle"></textPath></text>${em}</svg>`;
  }

  /* ---------- paint all artwork ---------------------------------------- */
  $$(".scene-art").forEach((el) => (el.innerHTML = sceneSVG()));
  $$(".env-art").forEach((el) => (el.innerHTML = sceneSVG({ still: true }) + `<div class="temple-art">${templeSVG()}</div>`));
  const band = cloudBandSVG();
  $$(".cloud-drift").forEach((el) => (el.innerHTML = `<div>${band}</div><div>${band}</div>`));
  $$(".palms-art").forEach((el) => (el.innerHTML = palmsSVG()));
  $$(".temple-art:empty").forEach((el) => (el.innerHTML = templeSVG()));
  $$(".branch-art").forEach((el) => (el.innerHTML = branchSVG()));
  $$(".sprig-art").forEach((el) => (el.innerHTML = sprigSVG()));
  $$(".arch").forEach((el) => (el.innerHTML = archSVG()));
  $$(".bow-art").forEach((el) => (el.innerHTML = bowSVG()));
  $$(".clouds-art").forEach((el) => (el.innerHTML = cloudsHeadSVG()));
  $$(".land-art").forEach((el) => (el.innerHTML = landSVG(+el.dataset.v)));

  /* ---------- marigold toran: strands of genda flowers that sway ------- */
  const genda = (y, r, c) => `<g transform="translate(15 ${y})">
      <circle r="${r + 1.6}" fill="${c[0]}" stroke="${c[0]}" stroke-width="2.4" stroke-dasharray="1.6 1.4" filter="url(#genda-emb)"/>
      <circle r="${r}" fill="url(#mg-${c[2]})"/>
      <circle r="${r * .62}" fill="none" stroke="${c[0]}" stroke-width="1" stroke-dasharray="1.2 1.3" opacity=".7"/>
      <circle r="${r * .3}" fill="${c[1]}" opacity=".85"/></g>`;
  const ORANGE = ["#d9640f", "#f39a1d", "o"], YELLOW = ["#d99a06", "#ffd23a", "y"];
  const strand = (n) => {
    let s = `<line x1="15" y1="0" x2="15" y2="${n * 19 + 6}" stroke="#7a5a2a" stroke-width=".8"/>`;
    for (let k = 0; k < n; k++) s += genda(12 + k * 19, 8, k % 2 ? YELLOW : ORANGE);
    const ly = n * 19 + 4;
    s += `<path d="M15 ${ly}c7 6 7 18 0 28c-7-10-7-22 0-28z" fill="#3f7a2c" stroke="#2c5a1d" stroke-width=".7"/>
          <path d="M15 ${ly + 2}v24" stroke="#8fc46b" stroke-width=".6"/>`;
    return `<svg viewBox="0 0 30 ${ly + 34}" style="width:100%">${s}</svg>`;
  };
  const toranDefs = `<svg width="0" height="0" style="position:absolute"><defs>
      <radialGradient id="mg-o" cx=".4" cy=".35"><stop offset="0" stop-color="#ffc24a"/><stop offset=".6" stop-color="#f3861a"/><stop offset="1" stop-color="#c9520c"/></radialGradient>
      <radialGradient id="mg-y" cx=".4" cy=".35"><stop offset="0" stop-color="#fff2a0"/><stop offset=".6" stop-color="#ffcc2e"/><stop offset="1" stop-color="#d69a05"/></radialGradient>
      <filter id="genda-emb"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
    </defs></svg>`;
  $$(".toran").forEach((el) => {
    const N = 11;
    let html = toranDefs + `<svg class="rope" viewBox="0 0 110 8" preserveAspectRatio="none"><path d="M0 1Q27.5 7 55 1T110 1" fill="none" stroke="#b8862e" stroke-width="1.3" vector-effect="non-scaling-stroke"/></svg>`;
    for (let i = 0; i < N; i++) {
      const len = i % 2 ? 3 : 5;
      const sag = Math.sin((i / (N - 1)) * Math.PI * 2) ** 2; // matches the rope's two swags
      html += `<span class="strand" style="left:${(i / (N - 1)) * 100}%;top:${sag * 3.75}px;--d:${(i * .37) % 2.4}s">${strand(len)}</span>`;
    }
    el.innerHTML = html;
  });
  filigree();

  /* ---------- static content ------------------------------------------- */
  $("#strip").innerHTML = [21, 22, 23, 24, 25].map((d) =>
    d === 23 ? `<span class="heart"><svg viewBox="0 0 24 23"><path d="${HEART}"/></svg><b>${d}</b></span>` : `<span>${d}</span>`).join("");
  const li = (s) => (s.startsWith("#") ? `<li class="grp">${s.slice(1)}</li>` : `<li>${s}</li>`);
  $("#phones").innerHTML = CONFIG.phones.map((p) => `<a href="tel:+91${p}">${p}</a>`).join("");
  $("#map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.mapQuery);

  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const vevent = (key, iso, hrs, title) => {
    const st = new Date(iso);
    return ["BEGIN:VEVENT", `UID:${key}@nagareddy-jayalakshmi`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(st)}`,
      `DTEND:${stamp(new Date(+st + hrs * 36e5))}`, `SUMMARY:${title}`, `LOCATION:${CONFIG.mapQuery.replace(/,/g, "\\,")}`, "END:VEVENT"];
  };
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding//EN",
    ...vevent("muhurta", CONFIG.muhurta, 2, "Nagareddy Nayak & Jayalakshmi - Muhurta"),
    ...vevent("reception", CONFIG.reception, 4, "Nagareddy Nayak & Jayalakshmi - Aratakshate"),
    "END:VCALENDAR"].join("\r\n");
  if (/android/i.test(navigator.userAgent)) {
    const g = (iso, h = 0) => stamp(new Date(+new Date(iso) + h * 36e5));
    $("#ics").removeAttribute("download");
    $("#ics").target = "_blank";
    $("#ics").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Nagareddy Nayak & Jayalakshmi - Wedding (Muhurta 3:45 AM, Aratakshate 11:15 AM)") +
      "&dates=" + g(CONFIG.muhurta) + "/" + g(CONFIG.reception, 4) +
      "&location=" + encodeURIComponent(CONFIG.mapQuery);
  } else {
    $("#ics").href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  }

  // photos: show only the ones that exist
  const load = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(src); i.onerror = () => res(null); i.src = src; });
  let photosStarted = false;
  const loadPhotos = () => {
  if (photosStarted) return; photosStarted = true;
  Promise.all([CONFIG.photos.couple, ...CONFIG.photos.gallery].map(load)).then(([couple, ...gal]) => {
    const ok = gal.filter(Boolean);
    if (couple) { $("#couple-photo").src = couple; $("#portrait").hidden = false; }
    $("#gallery").innerHTML = ok.map((s, i) =>
      `<figure class="reveal" style="--i:${i};--fx:${i % 2 ? 70 : -70}px;--fr:${i % 2 ? 7 : -7}deg"><img src="${s}" alt="" loading="lazy"></figure>`).join("");
    // twinkling sparkles around the arched portrait
    if (couple) $("#portrait").insertAdjacentHTML("beforeend",
      [[-4, 12], [104, 22], [-6, 58], [103, 70], [8, -3], [92, 2], [50, -5]].map(([x, y], i) =>
        `<i class="spark" style="left:${x}%;top:${y}%;--d:${i * .45}s"></i>`).join(""));
    if (couple || ok.length) { $("#couple").hidden = false; $$("#couple .reveal").forEach((el) => io.observe(el)); }

    // full-screen viewer: tap a photo, swipe / arrows to move, tap outside or × to close
    const pics = [couple, ...ok].filter(Boolean);
    const lb = $("#lightbox"), lbImg = $("#lb-img");
    let at = 0;
    const show = (i) => {
      at = (i + pics.length) % pics.length;
      lbImg.classList.remove("show"); void lbImg.offsetWidth;
      lbImg.src = pics[at]; lbImg.classList.add("show");
      $("#lb-count").textContent = `${at + 1} / ${pics.length}`;
    };
    const openLb = (src) => { lb.hidden = false; requestAnimationFrame(() => lb.classList.add("on")); show(pics.indexOf(src)); document.body.style.overflow = "hidden"; };
    const closeLb = () => { lb.classList.remove("on"); setTimeout(() => (lb.hidden = true), 350); document.body.style.overflow = ""; };
    $$("#couple img").forEach((img) => img.addEventListener("click", () => openLb(img.getAttribute("src"))));
    $(".lb-close").addEventListener("click", closeLb);
    $(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(at - 1); });
    $(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(at + 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
    });
  });
  };
  addEventListener("load", () => setTimeout(loadPhotos, 4000));

  /* ---------- language ------------------------------------------------- */
  // animations replay every time a block comes into view, scrolling down or back up:
  // play once 12% is visible, reset only when it is completely off-screen (so nothing blinks at the edge)
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.intersectionRatio >= .12) e.target.classList.add("in");
    else if (!e.isIntersecting) e.target.classList.remove("in");
  }), { threshold: [0, .12] });

  // "date · time" → date on one line, the time on the next, so nothing runs into the centre line
  const clock = (t) => { const i = t.lastIndexOf(" · "); return i > 0 && t.slice(i).includes(":") ? `<span>${t.slice(0, i)}</span><span class="clk">${t.slice(i + 3)}</span>` : `<span>${t}</span>`; };
  const setLang = (next) => {
    lang = next;
    const t = CONFIG.copy[lang];
    document.documentElement.lang = lang;
    document.body.classList.toggle("kn", lang === "kn");
    document.body.classList.toggle("en", lang === "en");
    // the opening envelope and the card's heading lines always stay in English
    $$("[data-t]").forEach((el) => (el.textContent = (el.closest(".en-lock") ? CONFIG.copy.en : t)[el.dataset.t]));
    $$("[data-ph]").forEach((el) => { el.placeholder = t[el.dataset.ph]; el.setAttribute("aria-label", t[el.dataset.ph]); });

    const seen = $$("#story p.in").length > 0, cls = (c = "") => ` class="${c}${seen ? " in" : ""}"`;
    const P = t.pair;
    $("#story").innerHTML = t.story.map((p) => p === "@pair"
      ? `<p${cls("pair")}><small>${P.son}</small><b>${P.groom}</b><span class="tag">PACS SECRETARY SINGANODI</span><span class="jote">${P.with}</span><b>${P.bride}</b><small>(${P.parents})</small></p>`
      : `<p${cls()}>${p.replace(/(\d{2}-\d{2}-\d{4}|\d{2}-\d{2} ನಿ\.ಕ್ಕೆ)/g, '<span class="nw">$1</span>')}</p>`).join("");

    const shown = $$(".timeline li.in").length > 0;
    $("#timeline").innerHTML = CONFIG.timeline.map((e) => `
      <li${shown ? ' class="in"' : ""}>
        <svg class="mark" viewBox="0 0 24 23" aria-hidden="true"><path d="${HEART}"/></svg>
        <div class="t-text"><time>${clock(e[lang].time)}</time><p>${e[lang].t}</p><small>${e[lang].n}</small></div>
        <div class="t-icon" aria-hidden="true"><svg viewBox="0 0 72 64">${art[e.icon]}</svg></div>
      </li>`).join("");

    document.title = t.title;
    $("#hosts").innerHTML = CONFIG.hosts.map((h) => `<li>${h[lang]}${h.role ? `<small>${h.role[lang]}</small>` : ""}</li>`).join("");
    $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    $$("#story p, .timeline li").forEach((el) => io.observe(el));
  };
  // the invitation always opens in ಕನ್ನಡ; guests can switch to English with the button
  lang = "kn";
  setLang(lang);
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  $$(".reveal").forEach((el) => io.observe(el));
  io.observe($("#timeline"));


  /* ---------- personal invitation: add ?to=Name to the link ------------ */
  const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60);
  if (guest) {
    $$(".guest-name").forEach((el) => (el.textContent = guest));
    $$(".to").forEach((el) => (el.hidden = false));
  }

  /* ---------- quick actions (bottom bar) ------------------------------- */
  $("#dock-call").href = "tel:+91" + CONFIG.phones[0];
  $("#dock-map").href = $("#map").href;
  // middle button of the bottom bar: each tap glides to the next part of the invitation; at the end it returns to the top
  const nextBtn = $("#dock-next"), nextLabel = $("#dock-next .nx-label");
  let atEnd = false;
  nextBtn.addEventListener("click", () => {
    if (atEnd) return scrollTo({ top: 0, behavior: "smooth" });
    const parts = $$("main > section").filter((el) => !el.hidden && el.offsetHeight > 120);
    const next = parts.find((el) => el.getBoundingClientRect().top > 12);
    if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
    else scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  });
  const prog = $("#progress");
  addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    document.body.classList.toggle("scrolled", scrollY > 60);
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 60;
    if (end !== atEnd) { atEnd = end; nextBtn.classList.toggle("top", end); nextLabel.textContent = end ? "Top" : "Scroll"; }
  }, { passive: true });

  /* ---------- falling petals (marigold + jasmine) ---------------------- */
  const petalBox = $("#petals");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const petal = () => {
    if (reduce || document.hidden) return;
    const el = document.createElement("i");
    const kind = Math.random();
    el.className = "petal " + (kind < .45 ? "mg" : kind < .8 ? "js" : "rs");
    el.style.left = Math.random() * 100 + "vw";
    el.style.setProperty("--dx", (Math.random() * 140 - 70) + "px");
    el.style.setProperty("--r", (Math.random() * 540 - 270) + "deg");
    el.style.setProperty("--s", .6 + Math.random() * .7);
    el.style.animationDuration = 7 + Math.random() * 6 + "s";
    el.addEventListener("animationend", () => el.remove());
    petalBox.appendChild(el);
  };
  const shower = (n) => { for (let i = 0; i < n; i++) setTimeout(petal, i * 70); };
  setInterval(() => { if (!document.body.classList.contains("locked")) petal(); }, 2600);

  /* ---------- countdown ------------------------------------------------ */
  const start = new Date(CONFIG.muhurta);
  const tick = () => {
    const s = Math.max(0, Math.floor((start - Date.now()) / 1000));
    if (s === 0) { $("#units").hidden = true; $("#married").hidden = false; return; }
    const set = (sel, v) => {
      const el = $(sel), txt = String(v);
      if (el.textContent === txt) return;
      el.textContent = txt;
      el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
    };
    set("#cd-d", Math.floor(s / 86400));
    set("#cd-h", Math.floor(s / 3600) % 24);
    set("#cd-m", Math.floor(s / 60) % 60);
    set("#cd-s", s % 60);
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- envelope + music ----------------------------------------- */
  const gate = $("#gate"), music = $("#music"), sound = $("#sound");
  music.preload = "metadata";
  music.addEventListener("error", () => (sound.hidden = true));
  music.load();
  const playing = (on) => { sound.classList.toggle("playing", on); sound.setAttribute("aria-pressed", String(on)); };
  const play = () => { music.volume = .5; music.play().then(() => playing(true)).catch(() => playing(false)); };
  sound.addEventListener("click", () => { if (music.paused) return play(); music.pause(); playing(false); });

  let timers = [];
  const openGate = () => {
    if (gate.classList.contains("open")) return;
    gate.classList.add("open");
    play();
    loadPhotos();
    setTimeout(() => shower(46), 1400);
    timers = [
      setTimeout(() => document.body.classList.remove("locked"), 1900),
      setTimeout(() => gate.classList.add("gone"), 3100),
    ];
  };
  gate.addEventListener("click", openGate);

  $("#replay").addEventListener("click", () => {
    timers.forEach(clearTimeout);
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.classList.add("locked");
    gate.classList.add("instant");
    gate.classList.remove("gone", "open");
    gate.offsetWidth;
    gate.classList.remove("instant");
  });

  if (new URLSearchParams(location.search).has("open")) {
    gate.classList.add("open", "gone");
    document.body.classList.remove("locked");
  }

})();
