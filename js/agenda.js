/* Meeting paper content. Edit wording here; app.js builds the page.
   Each item: id, title, mins, decision (true if we need a decision on the day),
   background (HTML), suggest (HTML), ask (the decision in one line),
   inputs (optional small fields), and the comment box is added automatically. */

window.MEETING = {
  study: "ECHO or In-Person? Health professionals\u2019 preferences for scalable training in Ethiopia and Somaliland",
  title: "Study team meeting",
  dateLabel: "Monday 21 December 2026",
  start: "2026-12-21T09:00:00Z",           // 09:00 London, 12:00 Addis Ababa, 20:00 Sydney
  length: 60,
  where: "Zoom",
  people: ["Rocco Friebel", "Meskerem Kebede", "Mesfin Genie"],
  author: "Mesfin Genie",
  email: "mesfin.genie@newcastle.edu.au",
  zones: [
    { city: "London", tz: "Europe/London", offset: 0, abbr: "GMT" },
    { city: "Addis Ababa", tz: "Africa/Addis_Ababa", offset: 3, abbr: "EAT" },
    { city: "Sydney", tz: "Australia/Sydney", offset: 11, abbr: "AEDT" }
  ],
  intro: [
    "Thank you for making time on Monday. All three ethics approvals are now in place (LSE, Ethiopia and Somaliland), the expert scorecard is ready to send, and a working version of the survey is online. Before the scorecard goes out and the think-aloud interviews start, there are a few things I would like us to settle together.",
    "I have set out each item below with a short background and what I suggest. It would help a lot if you could read it before the call and add your view under each item, even a line. At the end of the page there is a button that sends everything you wrote to me by email. Nothing leaves your browser until you press it.",
    "If time is short, the items marked <b>decision needed</b> are the ones that hold up the scorecard, the think-aloud interviews or the translation."
  ],
  links: [
    { label: "Expert scorecard", url: "https://mesfingenie.com/dce-expert-scorecard/" },
    { label: "Survey (working version)", url: "https://mesfingenie.com/echo-training-dce-survey/" }
  ]
};

window.STAGES = [
  { label: "Ethics approvals", note: "LSE, Ethiopia, Somaliland", done: true },
  { label: "Team meeting", note: "21 December", now: true },
  { label: "Expert scorecard", note: "Rate 23 features" },
  { label: "NGENE design", note: "Final choice questions" },
  { label: "Think-aloud", note: "15 to 20 interviews" },
  { label: "Translation", note: "Amharic, Somali" },
  { label: "Pilot", note: "30 to 50 per country" },
  { label: "Main survey", note: "300 per country" }
];

window.ITEMS = [

  { id: "status", title: "Where we are", mins: 5,
    background: "<p>A quick update so we start from the same place.</p><ul>" +
      "<li>Ethics approval is in place from LSE, and from Ethiopia and Somaliland.</li>" +
      "<li>The expert scorecard is built as a website. Experts rate 23 candidate features of a training programme, share 100 points between them, check the options under each feature, and say what they expect clinicians to prefer.</li>" +
      "<li>The survey is online as a working version. Its choice questions were put together by hand to show how the survey will look and flow. The final choice questions will be generated in NGENE once the scorecard results are in.</li>" +
      "<li>Since we last met, I drafted an information sheet for the think-aloud interviews and changed their consent to verbal consent recorded by the interviewer.</li></ul>",
    noView: true
  },

  { id: "experts", title: "Expert panel and the scorecard", mins: 8, decision: true,
    background: "<p>The scorecard does two jobs. Expert ratings tell us which features to keep for the choice questions, and their guesses about what clinicians will prefer give us starting values for the NGENE design.</p>" +
      "<p>For this kind of rating, a panel of six or more lets us use the usual rule of keeping a feature when at least 78% of experts rate it 3 or 4 out of 4 (Lynn, 1986; Polit et al., 2007). Agreement studies of this type usually stop after two rounds, and the rule should be fixed before the ratings come back (Diamond et al., 2014).</p>",
    suggest: "<p>Ten to sixteen experts, with at least four from each country: practising doctors, nurses and midwives, people who run CPD or in-service training, someone from each ministry or regulator, ECHO organisers, and one person with DCE experience.</p>" +
      "<p>Two rounds. The second round goes back only for the features where the panel is split, so it should take ten minutes. Experts reply to me at mesfin.genie@newcastle.edu.au. If we send before Christmas, a reply date in mid-January gives people time around the holidays.</p>",
    ask: "Who we invite, one round or two, and the reply date.",
    inputs: [
      { id: "names", type: "textarea", label: "People you would invite (name, role, country)" },
      { id: "rounds", type: "choice", label: "Rounds", options: ["One", "Two"] },
      { id: "due", type: "date", label: "Reply date" }
    ]
  },

  { id: "features", title: "How many features in each choice question", mins: 5, decision: true,
    background: "<p>Each choice question shows two training programmes side by side. The more features each programme has, the more likely people are to stop reading some of them and decide on one or two, especially on a phone (Mangham et al., 2009; Johnson et al., 2013).</p>" +
      "<p>Our protocol and sample size calculation allow up to six features. The working survey shows seven, because we agreed to describe ECHO through its parts (case discussion, specialist support between sessions, a peer group) rather than as a single label.</p>",
    suggest: "<p>Keep the number open until the scorecard results are in, then test it in the think-aloud interviews. If people tell us they skipped features, we go down to six. If we keep seven, I will include the change in the LSE amendment.</p>",
    ask: "Six, seven, or decide after the scorecard.",
    inputs: [
      { id: "n", type: "choice", label: "Your preference", options: ["Six", "Seven", "Decide after the scorecard"] }
    ]
  },

  { id: "money", title: "Money: allowance, fee or both", mins: 8, decision: true,
    background: "<p>We agreed to use one money feature that runs from paying a fee, through free, to receiving an allowance. It lets us put a money value on each feature, and see whether people treat an allowance they receive differently from a fee they pay. Per diems strongly shape who attends in-person training in the region (Vian et al., 2013), and moving training online takes them away, so this is a real policy question.</p>" +
      "<p>Ethiopia replaced its per diem rates in October 2025 (Directive No. 1111), but I have not been able to read the new rates. I found no published rate for Somaliland, where most training is paid for by partners. Fees for in-service training are rare in both countries.</p>",
    suggest: "<p>Use the government daily rate in Ethiopia, and the rate partners usually pay in Somaliland (in US dollars), as the higher allowance, with half of each as the lower one. Keep a fee only if you both think clinicians would find it believable; otherwise the feature runs from free to the two allowance levels.</p>" +
      "<p>Meskerem, could you find the current Ethiopian rate, and could we ask one or two Somaliland partners what they last paid?</p>",
    ask: "Allowance amounts in each country, and whether a fee stays in.",
    inputs: [
      { id: "etb", type: "text", label: "Ethiopia daily rate (birr), if you know it" },
      { id: "usd", type: "text", label: "Somaliland daily rate (US dollars), if you know it" },
      { id: "fee", type: "choice", label: "Would a fee be believable?", options: ["Yes", "No", "Not sure"] }
    ]
  },

  { id: "wording", title: "Wording for recognition and language", mins: 5,
    background: "<p>Two features need wording that works in both countries.</p>" +
      "<p>Recognition: Ethiopia links CPD credits to licence renewal (30 credits a year, 90 over three years), but I found nothing that links CPD to promotion. Somaliland does not have a CPD link yet.</p>" +
      "<p>Language: teaching is in English in both countries, but discussing cases in a local language may help, particularly for nurses and midwives.</p>",
    suggest: "<p>Keep \u201cCPD credits accepted for licence renewal\u201d and drop \u201ccounts toward promotion\u201d unless one of you knows where it applies. In Somaliland, word the top level as \u201crecognised by the Ministry of Health Development\u201d.</p>" +
      "<p>For language, use \u201cthe local language of your region\u201d in Ethiopia and \u201cSomali\u201d in Somaliland, with \u201cEnglish teaching and local-language discussion\u201d in between.</p>",
    ask: "Agree the wording, or tell me what to change."
  },

  { id: "who", title: "Who takes part, and in which language", mins: 6, decision: true,
    background: "<p>The survey is for doctors, nurses and midwives. In Ethiopia, health officers do a large share of the clinical work in health centres, and an earlier Ethiopian DCE treated them as a separate group (Lamba et al., 2021).</p>" +
      "<p>We planned English and Amharic in Ethiopia and Somali in Somaliland.</p>",
    suggest: "<p>Include Ethiopian health officers as their own group, and add them to the amendment if our current wording does not cover them.</p>" +
      "<p>Offer English and Amharic in Ethiopia and English and Somali in Somaliland, chosen on the first page. Translate only once the think-aloud has settled the English, with one person translating and a second person, who has not seen the English, translating back (Wild et al., 2005).</p>",
    ask: "Health officers in or out, and the language versions.",
    inputs: [
      { id: "ho", type: "choice", label: "Ethiopian health officers", options: ["Include", "Leave out", "Not sure"] }
    ]
  },

  { id: "thinkaloud", title: "Think-aloud interviews", mins: 6, decision: true,
    background: "<p>We plan 15 to 20 one-to-one interviews across both countries. Each person goes through the survey and says what they are thinking, so we can see where wording or choices are unclear. The information sheet still needs the interviewers\u2019 names and the thank-you amount.</p>",
    suggest: "<p>Three small rounds, fixing the survey after each one: about five per country in English, then three or four per country, then three per country in the translated versions (Willis, 2005).</p>" +
      "<p>One interviewer per country who speaks the local language. I will join the first two interviews in each country. Participants receive airtime or mobile money (telebirr in Ethiopia, Zaad in Somaliland) on the day, of the same value in both countries.</p>",
    ask: "Interviewers, and the thank-you amount.",
    inputs: [
      { id: "eth", type: "text", label: "Interviewer in Ethiopia" },
      { id: "som", type: "text", label: "Interviewer in Somaliland" },
      { id: "amount", type: "text", label: "Thank-you amount" }
    ]
  },

  { id: "pilot", title: "Pilot and the final design", mins: 5, decision: true,
    background: "<p>The final choice questions will come from NGENE once the scorecard is back. The design works better when it starts from realistic guesses about what people prefer. Expert guesses usually get the direction right but not the size; a small pilot gives us both (Bliemer and Collins, 2016).</p>" +
      "<p>While working on this I also noticed that our protocol attributes the minimum of 125 respondents to Louviere\u2019s formula. That number comes from the Johnson and Orme rule of thumb, so I will correct the wording.</p>",
    suggest: "<p>A pilot of 30 to 50 people per country over one to two weeks. The first design uses the experts\u2019 guesses, and the final design uses the pilot results. We keep the target of 300 per country.</p>",
    ask: "Pilot or no pilot.",
    inputs: [
      { id: "pilot", type: "choice", label: "Pilot", options: ["Yes", "No", "Not sure"] }
    ]
  },

  { id: "recruit", title: "Sending the survey", mins: 4,
    background: "<p>The link will go out through partners, professional associations and WhatsApp groups. Without a mailing list we cannot calculate a response rate, but we can see where answers come from and who is answering.</p>",
    suggest: "<p>One partner sends in each country. Each channel gets its own link code, and we send two reminders a week apart. Each week we check that doctors, nurses and midwives are all coming through, and if one group lags we ask its association to help.</p>",
    ask: "Which partner sends in each country.",
    inputs: [
      { id: "eth", type: "text", label: "Ethiopia" },
      { id: "som", type: "text", label: "Somaliland" }
    ]
  },

  { id: "plan", title: "Timeline and next steps", mins: 5,
    background: "<p>Almost everything waits on the scorecard: the design, the last round of think-aloud interviews and the translation all follow from it.</p>",
    suggest: "<p>My rough plan: scorecard out before Christmas and back by mid-January; NGENE design at the end of January; think-aloud interviews through February; translation and the pilot in March; main survey from April.</p>" +
      "<p>After the meeting I will send one amendment to LSE covering what we agree today (health officers, the number of features, the pilot, the translated versions), copy the Ethiopian and Somaliland committees where they need it, and circulate the dates and actions.</p>",
    ask: "Agree the order and rough dates."
  },

  { id: "aob", title: "Anything else", mins: 3,
    background: "<p>Anything you would like to raise that is not covered above.</p>",
    noChoice: true
  }
];

window.SOURCES = [
  "Bliemer MCJ, Collins AT (2016). On determining priors for the generation of efficient stated choice experimental designs. Journal of Choice Modelling, 21:10\u201314.",
  "Diamond IR, et al. (2014). Defining consensus: a systematic review recommends methodologic criteria for reporting of Delphi studies. Journal of Clinical Epidemiology, 67(4):401\u2013409.",
  "Federal Democratic Republic of Ethiopia (2025). Directive No. 1111 on per diem payment for government employees.",
  "Federal Ministry of Health, Ethiopia (2018). Directive on continuing professional development for health professionals.",
  "Johnson FR, et al. (2013). Constructing experimental designs for discrete-choice experiments. Value in Health, 16(1):3\u201313.",
  "Lamba S, et al. (2021). Stated job preferences of three health worker cadres in Ethiopia: a discrete choice experiment. Health Policy and Planning, 36(9):1418\u20131427.",
  "Lynn MR (1986). Determination and quantification of content validity. Nursing Research, 35(6):382\u2013385.",
  "Mangham LJ, Hanson K, McPake B (2009). How to do (or not to do) \u2026 Designing a discrete choice experiment for application in a low-income country. Health Policy and Planning, 24(2):151\u2013158.",
  "Polit DF, Beck CT, Owen SV (2007). Is the CVI an acceptable indicator of content validity? Research in Nursing and Health, 30(4):459\u2013467.",
  "Vian T, et al. (2013). Perceptions of per diems in the health sector: evidence and implications. Health Policy and Planning, 28(3):237\u2013246.",
  "Wild D, et al. (2005). Principles of good practice for the translation and cultural adaptation process for patient-reported outcomes measures. Value in Health, 8(2):94\u2013104.",
  "Willis GB (2005). Cognitive Interviewing: A Tool for Improving Questionnaire Design. Sage."
];
