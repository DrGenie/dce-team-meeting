/* Meeting paper content. Edit wording here; app.js builds the page.
   Each item: id, title, decision (true if we need a decision on the day),
   background (HTML), suggest (HTML), ask (the decision in one line),
   inputs (optional small fields), and the comment box is added automatically. */

window.MEETING = {
  study: "ECHO or In-Person? Health professionals\u2019 preferences for scalable training in Ethiopia and Somaliland",
  title: "Study team meeting",
  dateLabel: "Monday 21 December 2026",
  start: "2026-12-21T09:00:00Z",           // 09:00 London, 12:00 Addis Ababa, 20:00 Sydney
  length: 40,
  where: "Zoom",
  people: ["Rocco Friebel", "Meskerem Kebede", "Mesfin Genie"],
  author: "Mesfin Genie",
  email: "mesfin.genie@newcastle.edu.au",
  zones: [
    { city: "London", tz: "Europe/London", offset: 0, abbr: "GMT" },
    { city: "Addis Ababa", tz: "Africa/Addis_Ababa", offset: 3, abbr: "EAT" },
    { city: "Sydney", tz: "Australia/Sydney", offset: 11, abbr: "AEDT" }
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

  { id: "status", title: "Where things stand",
    background: "<ul>" +
      "<li>Ethics approval is in place from LSE, Ethiopia and Somaliland.</li>" +
      "<li>QuestionPro has had an outage, so I have not been able to build the scorecard and the survey there yet. Until it is fixed, I have put both on my own GitHub site so you can see how they look: the <a href=\"https://mesfingenie.com/dce-expert-scorecard/\" target=\"_blank\" rel=\"noopener\">expert scorecard</a> and the <a href=\"https://mesfingenie.com/echo-training-dce-survey/\" target=\"_blank\" rel=\"noopener\">draft survey</a>. Both will move to QuestionPro before anything is sent out.</li>" +
      "<li>In the scorecard, experts rate 23 candidate features of a training programme, share 100 points between them, check the options under each feature, and give their view on what clinicians are likely to prefer.</li>" +
      "<li>The draft survey shows the structure and flow. Its choice questions were put together by hand for this purpose only. The final choice questions will be generated in NGENE once the scorecard results are in.</li>" +
      "<li>I have drafted an information sheet for the think-aloud interviews, with consent given verbally and recorded by the interviewer.</li></ul>",
    noView: true
  },

  { id: "experts", title: "The expert panel", decision: true,
    background: "<p>The scorecard does two jobs. The experts\u2019 ratings tell us which features to keep for the choice questions, and their views on what clinicians are likely to prefer give us starting values for the NGENE design.</p>" +
      "<p>Each expert rates every feature from 1 (not relevant) to 4 (highly relevant). A feature stays if at least 78% of experts rate it 3 or 4, which is the usual cut-off for a panel of six or more (Lynn, 1986; Polit et al., 2007). With 12 experts, for example, \u201cprotected time to attend\u201d stays if 10 or more rate it 3 or 4. If only 7 of the 12 do so for \u201cassessment at the end of the course\u201d (58%), it is dropped.</p>",
    suggest: "<p>One round only, so the timeline stays short and the task stays light for the experts. Any feature that lands close to the cut-off (rated 3 or 4 by between 50% and 78% of experts) we settle among ourselves in a short call, rather than going back to the panel.</p>" +
      "<p>Ten to fifteen experts, with at least four from each country. I would start with researchers who have worked on similar topics: health worker preference studies and DCEs in Ethiopia and the region (for example, the team behind Lamba et al., 2021), and studies of in-service and online training for health workers. Then add practising doctors, nurses and midwives, people who run CPD or in-service training, someone from each ministry, and ECHO organisers.</p>" +
      "<p>Experts reply to me at mesfin.genie@newcastle.edu.au. If the scorecard goes out before Christmas, a reply date in mid-January leaves room for the holidays.</p>",
    ask: "Each of us sends me names and email addresses of possible experts as soon as possible, so the scorecard can go out before Christmas.",
    inputs: [
      { id: "names", type: "textarea", label: "Possible experts (name, email, role, country)" },
      { id: "due", type: "date", label: "Reply date you would suggest" }
    ]
  },

  { id: "features", title: "Six or seven features, and how to show ECHO", decision: true,
    background: "<p>Each choice question shows two training programmes side by side. The more features each one has, the more likely people are to stop reading some of them and decide on one or two, especially on a phone (Mangham et al., 2009; Johnson et al., 2013). Six is comfortable; seven works if the wording is short.</p>" +
      "<p>The number depends partly on how ECHO is shown, which we have not yet discussed as a team.</p>",
    suggest: "<p>Describe ECHO through its parts rather than by name. In the survey, a programme would read, for example:</p>" +
      "<ul><li>Fully online, live sessions</li><li>Discussion of participants\u2019 own patient cases</li><li>A specialist answers questions between sessions</li><li>A moderated WhatsApp group with colleagues</li></ul>" +
      "<p>Each part is one feature with its own options (for example, \u201clecture only\u201d against \u201cshort lecture, then case discussion\u201d). People who have never heard of ECHO can still judge each part, and the analysis tells us which part matters most. We can then put the parts together as an ECHO-style programme and compare its predicted uptake with a standard workshop. A result might read (the figures are made up): \u201can ECHO-style programme with data support would be chosen by six in ten nurses, against four in ten for a three-day workshop with per diem\u201d, along with which part makes the difference.</p>" +
      "<p>Two other ways are possible. We could show \u201cECHO tele-mentoring\u201d as one option under delivery mode, next to in-person and blended. That is simpler for respondents, but only tells us whether ECHO as a whole is preferred, and case discussion and specialist support would have to come out as separate features, because they would overlap. Or we could use three named programmes in every question (workshop, blended, ECHO), each with its own features. That is closer to a real choice, but needs a larger sample and a more complex design.</p>" +
      "<p>Showing ECHO through its parts uses one or two extra places, which is why I think we may need seven features. If the think-aloud interviews show people skipping features, we go down to six.</p>",
    ask: "How ECHO is shown, and six or seven features.",
    inputs: [
      { id: "echo", type: "choice", label: "How to show ECHO", options: ["Through its parts", "As one delivery option", "Three named programmes"] },
      { id: "n", type: "choice", label: "Number of features", options: ["Six", "Seven", "Decide after the scorecard"] }
    ]
  },

  { id: "money", title: "Putting a money value on training", decision: true,
    background: "<p>Per diems strongly shape who attends in-person training in the region (Vian et al., 2013). Moving training online takes them away, so how much clinicians value the allowance they would give up is a policy question in its own right.</p>" +
      "<p>Ethiopia replaced its per diem rates in October 2025 (Directive No. 1111), but I have not been able to read the new rates. I found no published rate for Somaliland, where most training is paid for by partners. Fees for in-service training are rare in both countries.</p>",
    suggest: "<p>One money feature that runs from paying a fee, through free, to receiving an allowance. In Ethiopia its options might read: \u201cyou pay 500 birr\u201d, \u201cfree\u201d, \u201cyou receive 500 birr a day\u201d and \u201cyou receive 1,000 birr a day\u201d. These amounts only show the format; the real ones come from the rates below.</p>" +
      "<p>This lets the analysis put a money value on every other feature. A result might read (again, made-up figures): \u201cnurses would give up about 300 birr a day of allowance to have specialist advice between sessions\u201d, or \u201cfor doctors, evening sessions are worth as much as a 200 birr allowance\u201d. A ministry can set figures like these against what each feature costs to provide. It also lets us test whether losing an allowance weighs more than paying the same amount as a fee.</p>" +
      "<p>For the amounts, I suggest the government daily rate as the higher allowance and half of it as the lower one, using the usual partner rate in US dollars for Somaliland. A fee stays in only if you both think clinicians would find it believable; otherwise the options run from free to the two allowance levels.</p>" +
      "<p>Meskerem, could you find the current Ethiopian rate, and could we ask one or two Somaliland partners what they last paid?</p>",
    ask: "Allowance amounts in each country, and whether a fee stays in.",
    inputs: [
      { id: "etb", type: "text", label: "Ethiopia daily rate (birr), if you know it" },
      { id: "usd", type: "text", label: "Somaliland daily rate (US dollars), if you know it" },
      { id: "fee", type: "choice", label: "Would a fee be believable?", options: ["Yes", "No", "Not sure"] }
    ]
  },

  { id: "wording", title: "Recognition and language wording",
    background: "<p>Two features need wording that works in both countries.</p>" +
      "<p>Recognition: Ethiopia links CPD credits to licence renewal (30 credits a year, 90 over three years), but I found nothing that links CPD to promotion. Somaliland does not have a CPD link yet.</p>" +
      "<p>Language: teaching is in English in both countries, but discussing cases in a local language may help, particularly for nurses and midwives.</p>",
    suggest: "<p>Keep \u201cCPD credits accepted for licence renewal\u201d and drop \u201ccounts toward promotion\u201d unless one of you knows where it applies. In Somaliland, word the top level as \u201crecognised by the Ministry of Health Development\u201d.</p>" +
      "<p>For language, use \u201cthe local language of your region\u201d in Ethiopia and \u201cSomali\u201d in Somaliland, with \u201cEnglish teaching and local-language discussion\u201d in between.</p>",
    ask: "Agree the wording, or tell me what to change."
  },

  { id: "who", title: "Who we survey, and in which language", decision: true,
    background: "<p>The survey is for doctors, nurses and midwives. In Ethiopia, health officers do a large share of the clinical work in health centres, and an earlier Ethiopian DCE treated them as a separate group (Lamba et al., 2021).</p>" +
      "<p>We planned English and Amharic in Ethiopia and Somali in Somaliland.</p>",
    suggest: "<p>Include Ethiopian health officers as their own group, and add them to the amendment if our current wording does not cover them.</p>" +
      "<p>Offer English and Amharic in Ethiopia and English and Somali in Somaliland, chosen on the first page. Translate only once the think-aloud has settled the English, with one person translating and a second person, who has not seen the English, translating back (Wild et al., 2005).</p>",
    ask: "Health officers in or out, and the language versions.",
    inputs: [
      { id: "ho", type: "choice", label: "Ethiopian health officers", options: ["Include", "Leave out", "Not sure"] }
    ]
  },

  { id: "thinkaloud", title: "Think-aloud interviews", decision: true,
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

  { id: "pilot", title: "Pilot and sample size", decision: true,
    background: "<p>The final choice questions come from NGENE once the scorecard is back. The design works better when it starts from realistic values for what people prefer. Expert views usually get the direction right but not the size; a small pilot gives us both (Bliemer and Collins, 2016).</p>",
    suggest: "<p>A pilot of 30 to 50 people per country over one to two weeks. The first design uses the experts\u2019 views, and the final design uses the pilot results. The target stays at 300 completed surveys per country, which is enough to compare doctors, nurses and midwives.</p>",
    ask: "Pilot or no pilot.",
    inputs: [
      { id: "pilot", type: "choice", label: "Pilot", options: ["Yes", "No", "Not sure"] }
    ]
  },

  { id: "next", title: "Sending the survey, and what comes next",
    background: "<p>The link will go out through partners, professional associations and WhatsApp groups. Without a mailing list we cannot calculate a response rate, but we can see where answers come from and who is answering. Almost everything else waits on the scorecard: the design, the last round of interviews and the translation all follow from it.</p>",
    suggest: "<p>One partner sends the link in each country, with a separate link code for each channel and two reminders a week apart. Each week we check that doctors, nurses and midwives are all coming through.</p>" +
      "<p>My rough plan: scorecard out before Christmas and back by mid-January; NGENE design at the end of January; think-aloud interviews in February; translation and the pilot in March; main survey from April. After the meeting I will send one amendment to LSE covering what we agree, copy the Ethiopian and Somaliland committees where needed, and circulate the dates and actions.</p>",
    ask: "Which partner sends the link in each country, and the rough dates.",
    inputs: [
      { id: "eth", type: "text", label: "Partner sending in Ethiopia" },
      { id: "som", type: "text", label: "Partner sending in Somaliland" }
    ]
  },

  { id: "aob", title: "Anything else",
    background: "<p>Anything not covered above.</p>",
    noChoice: true
  }
];

window.SOURCES = [
  "Bliemer MCJ, Collins AT (2016). On determining priors for the generation of efficient stated choice experimental designs. Journal of Choice Modelling, 21:10-14.",
  "Diamond IR, et al. (2014). Defining consensus: a systematic review recommends methodologic criteria for reporting of Delphi studies. Journal of Clinical Epidemiology, 67(4):401-409.",
  "Federal Democratic Republic of Ethiopia (2025). Directive No. 1111 on per diem payment for government employees.",
  "Federal Ministry of Health, Ethiopia (2018). Directive on continuing professional development for health professionals.",
  "Johnson FR, et al. (2013). Constructing experimental designs for discrete-choice experiments. Value in Health, 16(1):3-13.",
  "Lamba S, et al. (2021). Stated job preferences of three health worker cadres in Ethiopia: a discrete choice experiment. Health Policy and Planning, 36(9):1418-1427.",
  "Lynn MR (1986). Determination and quantification of content validity. Nursing Research, 35(6):382-385.",
  "Mangham LJ, Hanson K, McPake B (2009). How to do (or not to do) \u2026 Designing a discrete choice experiment for application in a low-income country. Health Policy and Planning, 24(2):151-158.",
  "Polit DF, Beck CT, Owen SV (2007). Is the CVI an acceptable indicator of content validity? Research in Nursing and Health, 30(4):459-467.",
  "Vian T, et al. (2013). Perceptions of per diems in the health sector: evidence and implications. Health Policy and Planning, 28(3):237-246.",
  "Wild D, et al. (2005). Principles of good practice for the translation and cultural adaptation process for patient-reported outcomes measures. Value in Health, 8(2):94-104.",
  "Willis GB (2005). Cognitive Interviewing: A Tool for Improving Questionnaire Design. Sage."
];
