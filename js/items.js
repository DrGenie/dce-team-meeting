/* Meeting content: sections, questions, background, recommended answers and the
   fields the note-taker fills in. Edit wording here; app.js builds the page.

   Field types: single, multi, text, number, date, textarea, calc.
   showIf: { f: "fieldId", in: [values] }  shows the field only for those answers
           (for multi fields, shows it when any listed value is ticked).
   other: true  adds an "Other" option that opens a text box.
   check(v, all): returns a warning string (or "") from the item's answers v. */

(function () {

  function ref(text, url) { return url ? '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>' : text; }

  var ETB_USD_NOTE = "Write amounts as numbers. Leave blank if unknown.";

  window.MEETING = {
    title: "Team meeting: decisions before the expert round and the survey",
    study: "ECHO or In-Person? Health Professionals\u2019 Preferences for Scalable Training in Ethiopia and Somaliland",
    date: "2026-12-18",
    purpose: "One hour on Zoom with Rocco, Mesfin and Meskerem. LSE ethics approval is in place; these are the decisions we need before the expert scorecard goes out, the survey is translated and the think-aloud interviews start. Each point has the question, a suggested answer with its evidence, and space for what we agree."
  };

  window.SECTIONS = [

  /* ------------------------------------------------------------------ */
  { id: "gov", title: "Approvals and governance",
    intro: "These items set the earliest date the survey can open, so they come first.",
    items: [

    { id: "G1", urgent: true, title: "Local ethics approval in Ethiopia and Somaliland",
      ask: "Do we need ethics or research approval in Ethiopia and in Somaliland on top of the LSE approval, and who submits it?",
      why: "<p>LSE approval covers LSE\u2019s responsibility as sponsor. It does not replace review in the host country. In Ethiopia, the EPHI Institutional Review Board states that human participants research and international collaborations that transfer data need its review, or the review of another accredited institutional board; it lists a pre-review of about 5 to 10 working days, expedited review of 10 to 20 working days, and full board decisions in 30 to 45 days (" + ref("EPHI IRB procedures", "https://irb.ephi.gov.et/en/proceedures") + "). It asks for collaboration agreements, data transfer agreements and letters of support with the protocol.</p><p>In Somaliland, published studies report approval from the Ministry of Health Development, for example approval MOHD/DG/2/1034/2023 in a study of hypertension clinics (" + ref("Pan African Medical Journal", "https://www.panafrican-med-journal.com/content/article/54/82/full/") + ").</p>",
      rec: "<p>Treat both as required unless a partner confirms in writing that they are not. In Ethiopia, submit through the partner university\u2019s board (usually faster than EPHI) and ask for expedited review as an anonymous, minimal-risk survey. In Somaliland, send a letter with the protocol and LSE approval to the Ministry of Health Development research directorate. Submit both in the first week of January, using the LSE-approved documents so the content matches.</p>",
      fields: [
        { id: "eth_route", type: "single", label: "Ethiopia: which route?", other: true,
          options: ["Partner university institutional review board", "EPHI institutional review board", "Regional health bureau permission letter only", "Not needed (partner confirms in writing)"] },
        { id: "eth_board", type: "text", label: "Name of the board or university", showIf: { f: "eth_route", in: ["Partner university institutional review board"] } },
        { id: "eth_confirm", type: "text", label: "Who confirmed it is not needed, and where is that in writing?", showIf: { f: "eth_route", in: ["Not needed (partner confirms in writing)"] } },
        { id: "eth_status", type: "single", label: "Ethiopia: status", inline: true, options: ["Not started", "Being prepared", "Submitted", "Approved"],
          showIf: { f: "eth_route", in: ["Partner university institutional review board", "EPHI institutional review board", "Regional health bureau permission letter only", "__other"] } },
        { id: "som_route", type: "single", label: "Somaliland: which route?", other: true,
          options: ["Ministry of Health Development research approval", "Partner university ethics committee", "Not needed (partner confirms in writing)"] },
        { id: "som_confirm", type: "text", label: "Who confirmed it is not needed, and where is that in writing?", showIf: { f: "som_route", in: ["Not needed (partner confirms in writing)"] } },
        { id: "som_status", type: "single", label: "Somaliland: status", inline: true, options: ["Not started", "Being prepared", "Submitted", "Approved"],
          showIf: { f: "som_route", in: ["Ministry of Health Development research approval", "Partner university ethics committee", "__other"] } },
        { id: "lead", type: "text", label: "Who prepares the submissions?" }
      ]
    },

    { id: "G2", title: "One LSE amendment for all changes since approval",
      ask: "Which changes go into an amendment to the LSE Research Ethics Review Board, and when do we send it?",
      why: "<p>Since approval we have drafted a think-aloud information sheet (there was none), changed the think-aloud consent to verbal consent recorded by the interviewer, and added a thank-you payment. Other items on this agenda may add more: health officers as a cadre, a Somali version, a pilot wave, a respondent incentive. The protocol says major changes go back to the LSE board.</p>",
      rec: "<p>Send one amendment after this meeting that covers everything decided today, rather than several small ones. Translated documents can follow as a minor amendment once the back translation is done. Changes to wording that do not alter what participants are told or what data are collected do not need an amendment.</p>",
      fields: [
        { id: "items", type: "multi", label: "What goes into the amendment?", other: true,
          options: ["Think-aloud information sheet", "Verbal consent for think-aloud", "Think-aloud thank-you payment", "Health officers as an eligible cadre", "Somali and Amharic versions", "Pilot wave before the main survey", "Respondent incentive or prize draw", "Extra background questions"] },
        { id: "send_by", type: "date", label: "Send by" },
        { id: "who", type: "text", label: "Who sends it?" }
      ]
    },

    { id: "G3", title: "Data protection and where the data sit",
      ask: "Are we sure the survey is anonymous in practice, and does our plan meet Ethiopian data protection law?",
      why: "<p>The PIS says the survey is anonymous. Survey platforms can still record IP addresses, location and device details unless these are switched off, which would make the data identifiable under most definitions. Ethiopia passed the Personal Data Protection Proclamation No. 1321/2024, which sets rules for processing and transferring personal data out of the country (" + ref("summary", "https://cipit.strathmore.edu/?p=4868") + "). Anonymous data fall outside most of it, which is another reason to make sure the data really are anonymous.</p><p>Free-text boxes are the other risk: people sometimes type their name, facility or phone number.</p>",
      rec: "<p>Switch off IP address and location capture in QuestionPro and say so in the data management plan. Keep the recruitment channel code (for example <code>?src=whatsapp_eth</code>) because it identifies a channel, not a person. Before analysis, one person screens free text and removes names, numbers and facility names. Store data on the LSE server as the protocol says. The GitHub Pages versions are for demonstration only and must never be used to collect real responses.</p>",
      fields: [
        { id: "ip", type: "single", label: "IP and location capture switched off in QuestionPro?", inline: true, options: ["Yes, checked", "Not yet", "Not sure"] },
        { id: "ip_who", type: "text", label: "Who checks the QuestionPro settings?", showIf: { f: "ip", in: ["Not yet", "Not sure"] } },
        { id: "free", type: "single", label: "Free-text screening before analysis?", inline: true, options: ["Yes", "No"] },
        { id: "dmp", type: "text", label: "Who owns the data management plan?" }
      ]
    },

    { id: "G4", title: "Partner agreements and roles",
      ask: "Which partner leads in each country, and do we need a written collaboration or data sharing agreement?",
      why: "<p>The protocol names LSE as lead and the University of Newcastle as a partner, but does not name the partner institution in each country. Ethiopian review boards ask for collaboration agreements and letters of support, and authorship is easier to settle before fieldwork than after.</p>",
      rec: "<p>Name one lead partner per country. Sign a short collaboration agreement that covers roles, who can access the anonymous data, and authorship. Agree authorship principles now (ICMJE criteria, with country co-leads on every paper from their country\u2019s data).</p>",
      fields: [
        { id: "eth_partner", type: "text", label: "Ethiopia lead partner" },
        { id: "som_partner", type: "text", label: "Somaliland lead partner" },
        { id: "agree", type: "single", label: "Written agreement needed?", inline: true, options: ["Yes", "No", "Already in place"] },
        { id: "agree_who", type: "text", label: "Who drafts it?", showIf: { f: "agree", in: ["Yes"] } }
      ]
    }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "attr", title: "Attributes and levels",
    intro: "The expert scorecard narrows 23 candidate features to the six or seven shown in each choice. These items fix the facts the scorecard and survey still need.",
    items: [

    { id: "A1", title: "Confirm the delivery mode decision",
      ask: "Does the whole team accept that ECHO is built from its parts rather than shown as one label?",
      why: "<p>On 17 December the core team chose Option A: delivery mode has three levels (in-person, blended, fully online), and an ECHO-style programme is described by its parts (case discussion, specialist support, peer network). Option B kept \u201cECHO\u201d as a level of delivery mode, but then the ECHO coefficient would absorb the effect of case discussion and specialist input, and the two could not be separated.</p>",
      rec: "<p>Keep Option A. It answers the protocol\u2019s third aim directly: the analysis can simulate uptake of an ECHO bundle against a standard workshop, and it shows which part of ECHO drives the difference. Respondents who have never joined an ECHO programme can judge its parts, but not a brand name they do not know.</p>",
      fields: [] },

    { id: "A2", urgent: true, title: "How many features in each choice",
      ask: "Do we show six features in each choice, as the protocol says, or seven, as in the survey draft?",
      why: "<p>The protocol\u2019s sample size section assumes \u201cup to six\u201d features per task. The survey demo uses seven. Guidance for low-income settings advises keeping the number low because respondents start to ignore features as the count rises (Mangham et al., 2009). Most health DCEs use five to eight, and the ISPOR task force does not set a maximum but warns that more features raise the chance that people use simple rules (Johnson et al., 2013).</p>",
      rec: "<p>Aim for seven at most and check in the think-aloud whether people read all of them. If several people say they only looked at two or three, cut to six. Either way, change the protocol wording to match the final number in the amendment.</p>",
      fields: [
        { id: "n", type: "number", label: "Number of features per choice", min: 3, max: 10,
          check: function (v) {
            var n = +v.n; if (!v.n) return "";
            if (n > 7) return "More than seven is above what guidance for low-income settings recommends. Expect more people to ignore features.";
            if (n === 7) return "Seven is above the protocol\u2019s \u201cup to six\u201d. Add the wording change to the LSE amendment (item G2).";
            if (n < 5) return "Fewer than five may leave out features that the review found important.";
            return "";
          } }
      ] },

    { id: "A3", urgent: true, title: "Per diem for in-service training in Ethiopia",
      ask: "What daily per diem does a health professional receive for in-service training under Ethiopia\u2019s new directive (No. 1111, October 2025), and do NGO partners pay above it?",
      why: "<p>Per diems shape attendance at in-person training across sub-Saharan Africa, and stopping them can empty a training room (Vian et al., 2013; S\u00f8reide et al., 2012). A digital programme takes the per diem away, so how much clinicians value what they give up is a policy question in itself. Ethiopia replaced its per diem rates in October 2025 after more than twelve years. We could not read the rate annex.</p>",
      rec: "<p>Use the government rate as the higher allowance level and half of it as the lower level, so both are believable. If partners pay much more, record that, but do not use the NGO rate in the design: a very large amount would dominate the choice and tell us little about the other features.</p>",
      fields: [
        { id: "paid", type: "single", label: "Is a per diem usually paid for in-service training?", options: ["Yes, always", "Yes, but it depends on who funds the training", "No"] },
        { id: "gov_rate", type: "number", label: "Government daily rate", unit: "ETB", hint: ETB_USD_NOTE, showIf: { f: "paid", in: ["Yes, always", "Yes, but it depends on who funds the training"] } },
        { id: "ngo_rate", type: "number", label: "Typical NGO or donor daily rate", unit: "ETB", showIf: { f: "paid", in: ["Yes, always", "Yes, but it depends on who funds the training"] } },
        { id: "payer", type: "multi", label: "Who pays it?", other: true, options: ["Federal Ministry of Health", "Regional health bureau", "NGO or donor partner", "The facility"], showIf: { f: "paid", in: ["Yes, always", "Yes, but it depends on who funds the training"] } },
        { id: "online", type: "single", label: "Is anything paid for online training?", inline: true, options: ["Yes", "No", "Not sure"] },
        { id: "online_amt", type: "text", label: "What is paid, and how much?", showIf: { f: "online", in: ["Yes"] } },
        { id: "source", type: "text", label: "Source for these figures (document, person)", showIf: { f: "paid", in: ["Yes, always", "Yes, but it depends on who funds the training"] } }
      ],
      check: function (v) {
        if (v.gov_rate && v.ngo_rate && +v.ngo_rate < +v.gov_rate) return "The NGO rate is lower than the government rate. Check that the two were not swapped.";
        return "";
      } },

    { id: "A4", urgent: true, title: "Allowance for in-service training in Somaliland",
      ask: "In Somaliland, what daily allowance is usual for in-service training, in US dollars, who pays it, and is anything paid for online training?",
      why: "<p>We found no published rate. Training run by the Ministry of Health Development is largely donor-funded, so the rate likely depends on the partner. Prices in Somaliland are commonly quoted in US dollars, which is why the survey uses dollars there.</p>",
      rec: "<p>Ask two or three partners for the rate they paid in their last training and use the most common one as the higher level, with half as the lower level. Keep the same shares of the higher level in both countries so the two money attributes are comparable after conversion.</p>",
      fields: [
        { id: "paid", type: "single", label: "Is an allowance usually paid?", options: ["Yes, always", "Yes, but it depends on who funds the training", "No"] },
        { id: "rate", type: "number", label: "Usual daily rate", unit: "USD", hint: ETB_USD_NOTE, showIf: { f: "paid", in: ["Yes, always", "Yes, but it depends on who funds the training"] } },
        { id: "payer", type: "multi", label: "Who pays it?", other: true, options: ["Ministry of Health Development", "NGO or donor partner", "The facility"], showIf: { f: "paid", in: ["Yes, always", "Yes, but it depends on who funds the training"] } },
        { id: "online", type: "single", label: "Is anything paid for online training?", inline: true, options: ["Yes", "No", "Not sure"] },
        { id: "online_amt", type: "text", label: "What is paid, and how much?", showIf: { f: "online", in: ["Yes"] } },
        { id: "who", type: "text", label: "Who will ask the partners?" }
      ] },

    { id: "A5", title: "Would a participant fee be believable?",
      ask: "Would anyone believe a fee for in-service training? If so, what amount is noticeable but payable for a three-month course?",
      why: "<p>Fees for in-service training are rare in both countries. A Chinese CME study left cost out for that reason (Cai et al., 2025). Another found learning expenses mattered most when people did pay them (Yan et al., 2023). A level that respondents do not believe leads them to ignore it or protest, which biases the money coefficient.</p>",
      rec: "<p>Keep one fee level only if both country teams find it believable, for example for accredited CPD courses that already charge. If either team says no, drop the fee and run the money attribute from free to the two allowance levels. That still gives a value in money for each feature, as a willingness to accept.</p>",
      fields: [
        { id: "fee", type: "single", label: "Is a fee believable?", options: ["Yes, in both countries", "Only in Ethiopia", "Only in Somaliland", "No"] },
        { id: "eth_fee", type: "number", label: "Ethiopia: fee for a three-month course", unit: "ETB", showIf: { f: "fee", in: ["Yes, in both countries", "Only in Ethiopia"] } },
        { id: "som_fee", type: "number", label: "Somaliland: fee for a three-month course", unit: "USD", showIf: { f: "fee", in: ["Yes, in both countries", "Only in Somaliland"] } }
      ],
      check: function (v) {
        if (v.fee === "No") return "Money attribute becomes: free, lower allowance, higher allowance (three levels).";
        if (v.fee === "Only in Ethiopia" || v.fee === "Only in Somaliland") return "Different money levels by country are possible, but the two countries can then only be compared on value ratios, not on the raw money coefficient. See item N2.";
        return "";
      } },

    { id: "A6", title: "One money attribute from fee to allowance",
      ask: "Do we keep one money attribute that runs from paying a fee, through free, to receiving an allowance?",
      why: "<p>One attribute covers both sides of the money question and lets us test whether paying and receiving the same amount are valued the same. We have not found this tested in any health worker DCE. It also gives a money value for each feature, which a ministry can use when choosing between paying per diems for workshops and paying for data bundles for online courses.</p><p>The risk is that the allowance dominates. If many people always pick the programme with the larger allowance, the other features are poorly estimated.</p>",
      rec: "<p>Keep it, with four levels if a fee is believable (fee, free, lower allowance, higher allowance) and three if not. Code it as dummies in the first model so the gain and loss sides can differ, then test whether a linear term fits. Watch for allowance-only choosers in the think-aloud and the pilot.</p>",
      fields: [
        { id: "keep", type: "single", label: "Decision", options: ["Keep one attribute from fee to allowance", "Allowance only (no fee)", "Fee only", "Leave money out"] },
        { id: "why_out", type: "textarea", label: "Why leave money out? (This removes the money value of each feature.)", showIf: { f: "keep", in: ["Leave money out"] } }
      ] },

    { id: "A7", title: "Language of the training sessions",
      ask: "In Ethiopia, should the language option name Amharic only, or also Afaan Oromo, Somali or Tigrinya? In Somaliland, Somali?",
      why: "<p>Health professional education in both countries is taught in English. Discussion in a local language may make case discussion easier, especially for nurses and midwives. Naming only Amharic in Ethiopia may read as excluding people in Oromia, Somali region or Tigray.</p>",
      rec: "<p>In Ethiopia, word the level as \u201cthe local language of your region\u201d rather than naming one language, so it works in every region. In Somaliland, name Somali. Keep \u201cEnglish teaching with local-language discussion\u201d as the middle level.</p>",
      fields: [
        { id: "eth", type: "single", label: "Ethiopia wording", other: true, options: ["The local language of your region", "Amharic", "Amharic or Afaan Oromo"] },
        { id: "som", type: "single", label: "Somaliland wording", other: true, options: ["Somali"] },
        { id: "keep", type: "single", label: "Keep language as a candidate feature for the experts?", inline: true, options: ["Yes", "No"] }
      ] },

    { id: "A8", title: "Does CPD count toward promotion?",
      ask: "In Ethiopia, does CPD in the annual appraisal actually affect promotion? In Somaliland, does any employer reward CPD?",
      why: "<p>Ethiopia\u2019s 2018 CPD directive requires 30 credit units a year and 90 over three years for relicensing. It tells employers to include CPD in the annual appraisal but does not link it to promotion. By 2023, eight regional bureaus enforced the licence link (Jhpiego, 2024). Somaliland has no working CPD link yet; it is a national priority (Global Health Partnerships, 2024). A level that promises something no one can deliver is not actionable.</p>",
      rec: "<p>Keep \u201cCPD credits accepted for licence renewal\u201d in Ethiopia. Drop \u201ccounts toward promotion\u201d unless a country team can name a ladder where it happens in practice. In Somaliland, word the certificate level as \u201crecognised by the Ministry\u201d if licence renewal does not yet apply. Different wording by country is fine as long as the level\u2019s meaning is the same.</p>",
      fields: [
        { id: "eth_promo", type: "single", label: "Ethiopia: does CPD affect promotion in practice?", options: ["Yes", "Only through appraisal scores", "No", "Not sure"] },
        { id: "eth_detail", type: "text", label: "Which ladder or rule?", showIf: { f: "eth_promo", in: ["Yes", "Only through appraisal scores"] } },
        { id: "som_promo", type: "single", label: "Somaliland: does any employer reward CPD?", options: ["Yes", "No", "Not sure"] },
        { id: "som_detail", type: "text", label: "Which employer, and how?", showIf: { f: "som_promo", in: ["Yes"] } }
      ],
      check: function (v) {
        if ((v.eth_promo === "No" || v.eth_promo === "Not sure") && (v.som_promo === "No" || v.som_promo === "Not sure")) return "Neither country has a clear link: drop the \u201ccounts toward promotion\u201d level from attribute 23.";
        return "";
      } },

    { id: "A9", title: "How to show the time a programme takes",
      ask: "Do we show time as one feature (hours needed each month), or as separate features for session length, frequency and programme length?",
      why: "<p>Time is the main cost of training for clinicians. In Ethiopia, nurses and midwives valued five training days a year but disliked ten more than none (Lamba et al., 2021). In China, timing, frequency and location explained most of the choice in a CME study (Cai et al., 2025). Three separate time features would use three of our six or seven places and invite odd combinations, such as weekly 90-minute sessions for six months.</p>",
      rec: "<p>Use one feature for time each month (for example 2, 4 or 8 hours), keep timing (working hours, evening, weekend) as its own feature, and fix programme length at three months in the task instructions. This keeps the design small and lets us read the effect of more hours directly. Code hours as dummies first, because the Ethiopian evidence suggests the effect is not linear.</p>",
      fields: [
        { id: "form", type: "single", label: "Decision", other: true, options: ["One feature: hours each month; programme length fixed", "Separate session length and frequency", "Keep all three time features for the experts to judge"] },
        { id: "levels", type: "text", label: "Hour levels", showIf: { f: "form", in: ["One feature: hours each month; programme length fixed"] } },
        { id: "fixed", type: "text", label: "Fixed programme length shown in the instructions", showIf: { f: "form", in: ["One feature: hours each month; programme length fixed"] } }
      ] },

    { id: "A10", title: "Combinations that should never appear",
      ask: "Which combinations of levels do we block in the design?",
      why: "<p>Some features only make sense for some delivery modes. A choice that shows an in-person workshop with a WhatsApp link, or a fully online course with travel to the capital, tells respondents the task is not serious. Blocking too many pairs, though, reduces design efficiency and can create correlations between features (Johnson et al., 2013).</p>",
      rec: "<p>Block only the pairs that are impossible, not those that are just unusual. Let the experts judge the unusual ones in Part E of the scorecard. If more than three pairs need blocking, consider dropping the mode-specific features instead.</p>",
      fields: [
        { id: "block", type: "multi", label: "Block these pairs", other: true,
          options: ["In-person workshop with online joining features (WhatsApp link, recordings, data bundle)", "Fully online with travel to the capital", "Recorded only with live case discussion or specialist mentoring", "Allowance with a fully online course", "Weekend timing with during-working-hours protected time"] }
      ],
      check: function (v) {
        var n = (v.block || []).length + (v.block__other ? 1 : 0);
        return n > 3 ? "More than three blocked pairs. Consider dropping the mode-specific features instead (see the rationale above)." : "";
      } },

    { id: "A11", title: "Rule for the final shortlist",
      ask: "What rule turns the expert scores into the final list of features?",
      why: "<p>The scorecard asks experts to rate each feature 1 to 4 on relevance, whether policy can change it, and realism, then to share 100 points. Content validity work keeps an item when at least 78% of six or more experts rate it 3 or 4 (Lynn, 1986; Polit et al., 2007). Consensus studies should set the rule before the round, not after (Diamond et al., 2014).</p>",
      rec: "<p>Agree now: keep a feature when its relevance I-CVI is at least 0.78 and its realism I-CVI is at least 0.78 in both countries; rank the survivors by mean points; the team picks the top six or seven, and may swap one in or out only with a written reason. Record the rule in the methods before the scores come back.</p>",
      fields: [
        { id: "rule", type: "single", label: "Decision", other: true, options: ["As recommended", "Relevance I-CVI only, then points", "Points only"] },
        { id: "cut", type: "number", label: "I-CVI cut-off", min: 0.5, max: 1, step: 0.01,
          check: function (v) { return v.cut && +v.cut < 0.78 ? "Below the 0.78 usually used with six or more experts." : ""; } }
      ] }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "exp", title: "Expert panel",
    items: [

    { id: "E1", urgent: true, title: "Who sits on the expert panel",
      ask: "Who are the experts, and how many from each group?",
      why: "<p>Content validity needs at least three experts; with six or more, the 0.78 rule applies (Lynn, 1986). Our scorecard also collects expected preferences, which become design priors, so a mix of people who know how clinicians choose is as useful as senior names. Two countries with different CPD systems mean each needs its own voices.</p>",
      rec: "<p>Ten to sixteen people across both countries: practising clinicians (doctors, nurses, midwives), educators or CPD providers, regulators or ministry staff, ECHO organisers, and one DCE methodologist. At least four per country.</p>",
      fields: [
        { id: "n_clin", type: "number", label: "Practising clinicians", min: 0 },
        { id: "n_edu", type: "number", label: "Educators or CPD providers", min: 0 },
        { id: "n_reg", type: "number", label: "Regulators or ministry staff", min: 0 },
        { id: "n_echo", type: "number", label: "ECHO organisers", min: 0 },
        { id: "n_dce", type: "number", label: "DCE methodologists", min: 0 },
        { id: "total", type: "calc", label: "Total",
          calc: function (v) { return ["n_clin", "n_edu", "n_reg", "n_echo", "n_dce"].reduce(function (s, k) { return s + (+v[k] || 0); }, 0); } },
        { id: "eth_n", type: "number", label: "Of these, from Ethiopia", min: 0 },
        { id: "som_n", type: "number", label: "Of these, from Somaliland", min: 0 },
        { id: "names", type: "textarea", label: "Names, roles and who invites them" }
      ],
      check: function (v) {
        var t = ["n_clin", "n_edu", "n_reg", "n_echo", "n_dce"].reduce(function (s, k) { return s + (+v[k] || 0); }, 0);
        var w = [];
        if (t && t < 6) w.push("Fewer than six experts: the 0.78 rule does not apply; with three to five, all must agree.");
        if (t > 16) w.push("More than sixteen: fine, but the second round gets harder to run.");
        if (v.eth_n !== undefined && v.eth_n !== "" && v.som_n !== undefined && v.som_n !== "" && t && (+v.eth_n + +v.som_n) > t) w.push("The country numbers add up to more than the total.");
        if ((v.eth_n !== "" && v.eth_n !== undefined && +v.eth_n < 4) || (v.som_n !== "" && v.som_n !== undefined && +v.som_n < 4)) w.push("Fewer than four experts from one country.");
        return w.join(" ");
      } },

    { id: "E2", title: "One round or two",
      ask: "Do we run one scoring round or two?",
      why: "<p>Consensus studies usually stop after two or three rounds (Diamond et al., 2014). A second round lets experts see the group result and reconsider, which mainly helps features near the cut-off.</p>",
      rec: "<p>Two rounds. Round 2 sends back the group median only for features with an I-CVI between 0.50 and 0.78, so it takes ten minutes. Features above 0.78 are in; below 0.50 are out.</p>",
      fields: [
        { id: "rounds", type: "single", label: "Decision", inline: true, options: ["One round", "Two rounds"] },
        { id: "r2", type: "text", label: "Which features go to round 2?", showIf: { f: "rounds", in: ["Two rounds"] } }
      ] },

    { id: "E3", title: "Return contact and deadline for the scorecard",
      ask: "Who is the return contact for the scorecard, and by what date should experts reply?",
      why: "<p>The scorecard site has placeholders for the contact name, email and return date (in <code>config.js</code>). The return date sets when the NGENE design can be built.</p>",
      rec: "<p>Use a study mailbox rather than a personal one, and give experts two weeks. Sending before the holidays and asking for replies by mid-January allows for the break.</p>",
      fields: [
        { id: "name", type: "text", label: "Contact name" },
        { id: "email", type: "text", label: "Contact email" },
        { id: "send", type: "date", label: "Date the scorecard goes out" },
        { id: "due", type: "date", label: "Return date" }
      ],
      check: function (v) {
        var w = [];
        if (v.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) w.push("The email address does not look complete.");
        if (v.send && v.due && v.due <= v.send) w.push("The return date is not after the date it goes out.");
        else if (v.send && v.due && (new Date(v.due) - new Date(v.send)) / 864e5 < 10) w.push("Less than ten days to reply.");
        return w.join(" ");
      } }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "des", title: "Experimental design",
    items: [

    { id: "D1", title: "Design type and where the priors come from",
      ask: "Do we agree on a D-efficient design in NGENE with priors from the experts first, then from a pilot?",
      why: "<p>An efficient design uses what we expect about the coefficients (priors) to choose tasks that give the most information. Zero priors give a design close to orthogonal; small signed priors are better than none; Bayesian priors protect against getting the size wrong (Rose and Bliemer, 2009; Bliemer and Collins, 2016). Our scorecard asks experts which level they expect clinicians to prefer and how strongly. The protocol already specifies a modified Fedorov algorithm and three candidate designs.</p>",
      rec: "<p>Build the pilot design with small signed priors from the expert answers (for example \u00b10.1 to \u00b10.3), as Bayesian normal priors. After the pilot wave, estimate an MNL and use those coefficients and standard errors as priors for the main design. Compare candidates on D-error, level balance and correlation, as the protocol says, and keep the NGENE syntax with the paper.</p>",
      fields: [
        { id: "ok", type: "single", label: "Decision", other: true, options: ["As recommended", "Zero priors (near orthogonal)", "Expert priors only, no update"] },
        { id: "who", type: "text", label: "Who builds the NGENE design?" }
      ] },

    { id: "D2", urgent: true, title: "A pilot wave before the main launch",
      ask: "Is there time for a small pilot wave (about 30 to 50 respondents per country) to set the NGENE priors?",
      why: "<p>Expert guesses get signs right but sizes wrong. A pilot of 30 to 50 people gives priors for the main design and catches problems the think-aloud missed: tasks that are too easy, a dominating feature, people who always choose \u201cneither\u201d (Johnson et al., 2013; Bliemer and Collins, 2016). If the design does not change much, pilot data can often be pooled with the main data.</p>",
      rec: "<p>Yes. Run it for one to two weeks with the same survey and channels. Decide in advance that pilot data will be pooled only if the attributes and levels did not change.</p>",
      fields: [
        { id: "pilot", type: "single", label: "Decision", inline: true, options: ["Yes", "No"] },
        { id: "eth_n", type: "number", label: "Ethiopia pilot size", min: 0, showIf: { f: "pilot", in: ["Yes"] } },
        { id: "som_n", type: "number", label: "Somaliland pilot size", min: 0, showIf: { f: "pilot", in: ["Yes"] } },
        { id: "pool", type: "single", label: "Pool pilot data with the main data?", options: ["Only if attributes and levels do not change", "Never", "Always"], showIf: { f: "pilot", in: ["Yes"] } },
        { id: "nopilot", type: "textarea", label: "Without a pilot, where do the main design priors come from?", showIf: { f: "pilot", in: ["No"] } }
      ],
      check: function (v) {
        if (v.pilot === "Yes" && ((v.eth_n && +v.eth_n < 30) || (v.som_n && +v.som_n < 30))) return "Under 30 in a country gives unstable priors.";
        return "";
      } },

    { id: "D3", title: "Number of tasks, blocks and alternatives",
      ask: "How many choice tasks does the design have in total, and how many blocks of eight?",
      why: "<p>The protocol fixes two unlabelled programmes per task and no more than eight tasks per person. The design needs at least as many tasks as parameters divided by (alternatives minus one), and level balance needs a total divisible by the number of levels of each feature. With dummy coding, each feature uses (levels \u2212 1) parameters. The demo survey uses 16 tasks in two blocks as an illustration only.</p>",
      rec: "<p>Use the calculator below once the features are fixed. With six three-level features and one four-level money feature there are 15 parameters, so at least 15 tasks; 24 tasks in three blocks of eight gives balance for three and four levels. Randomise task order within each block, as the protocol says. Keep the order of features fixed so respondents can find them quickly.</p>",
      tool: "design",
      fields: [
        { id: "levels", type: "text", label: "Levels of each feature, separated by commas (for example 3,3,3,3,3,3,4)", placeholder: "3,3,3,3,3,3,4" },
        { id: "tasks", type: "number", label: "Total tasks in the design", min: 1 },
        { id: "blocks", type: "number", label: "Number of blocks", min: 1 }
      ],
      check: function (v) {
        var w = [];
        if (v.tasks && v.blocks) {
          var per = +v.tasks / +v.blocks;
          if (per !== Math.round(per)) w.push("Tasks do not divide evenly into blocks, so people would get different numbers of tasks.");
          else if (per > 8) w.push("That is " + per + " tasks per person, above the protocol\u2019s eight.");
        }
        return w.join(" ");
      } },

    { id: "D4", title: "How we analyse the dual response",
      ask: "How will the dual-response follow-up (\u201cwould you sign up for the one you chose, or neither?\u201d) be used in the analysis?",
      why: "<p>The team chose a dual-response format. The forced choice keeps the data needed to estimate trade-offs; the follow-up gives a participation rate for uptake prediction (Veldwijk et al., 2014; Campbell and Erdem, 2019). The two answers can be modelled separately or together, with an alternative-specific constant for \u201cneither\u201d.</p>",
      rec: "<p>Main model on the forced choice. Second model on the combined data with an opt-out constant, used for the uptake predictions. Report both, and the share who chose \u201cneither\u201d in every task, because that group may be telling us something about training in general rather than these programmes.</p>",
      fields: [
        { id: "ok", type: "single", label: "Decision", other: true, options: ["As recommended", "Forced choice only", "Combined model only"] }
      ] },

    { id: "D5", title: "Practice task, checks and who is excluded",
      ask: "Do we exclude people who fail the practice task, or who answer very fast?",
      why: "<p>The practice task shows one programme that is better on every feature that differs. Failing it is common in health DCEs and is not a reliable sign of an irrational person: some respondents have good reasons, and excluding them can bias the sample (Tervonen et al., 2018). Very fast answers are a better sign of low effort in online surveys, but cut-offs vary (Greszki et al., 2015).</p>",
      rec: "<p>Keep everyone in the main analysis. Flag people who fail the practice task and people who finish in less than a third of the median time, and run a sensitivity analysis without them. Write these rules into the analysis plan before launch.</p>",
      fields: [
        { id: "dom", type: "single", label: "Failing the practice task", options: ["Keep, flag and test in sensitivity analysis", "Exclude from the main analysis"] },
        { id: "speed", type: "single", label: "Very fast responses", options: ["Keep, flag and test in sensitivity analysis", "Exclude from the main analysis"] },
        { id: "speed_cut", type: "text", label: "Cut-off for \u201cvery fast\u201d", placeholder: "Less than one third of the median time" }
      ] },

    { id: "D6", title: "Sample size",
      ask: "Is 300 completed responses per country the right target, and is the protocol\u2019s sample size text correct?",
      why: "<p>The protocol says Louviere\u2019s formula gives a minimum of 125. With the stated inputs (50% choice probability, 10% accuracy, 95% confidence, eight tasks), Louviere\u2019s formula gives about 49. The figure 125 is what the Johnson and Orme rule of thumb gives for four-level features: 500 \u00d7 4 \u00f7 (8 \u00d7 2). The rule of thumb applies to each subgroup we want to compare, such as doctors, nurses and midwives (de Bekker-Grob et al., 2015).</p>",
      rec: "<p>Treat 300 per country as the floor. If money has three levels, the rule gives 94 per group (500 \u00d7 3 \u00f7 16), so 300 covers three cadres. If money keeps four levels, it gives 125 per cadre, so aim for about 375 or accept wider intervals for the smallest cadre. Correct the protocol text to name the Johnson and Orme rule for 125, and say that 300 allows comparisons by cadre. If the pilot gives priors, a power calculation for the main effects (de Bekker-Grob et al., 2015) is a stronger basis for the paper.</p>",
      tool: "sample",
      fields: [
        { id: "target", type: "number", label: "Target completed responses per country", min: 0 },
        { id: "fix", type: "single", label: "Correct the protocol sample size text?", inline: true, options: ["Yes", "No"] }
      ],
      check: function (v) { return v.target && +v.target < 125 ? "Below the protocol minimum of 125." : ""; } }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "srv", title: "Survey questions and logic",
    items: [

    { id: "S1", urgent: true, title: "Are Ethiopian health officers eligible?",
      ask: "Are Ethiopian health officers eligible for the survey?",
      why: "<p>Health officers do much frontline clinical work in Ethiopian health centres. The protocol\u2019s inclusion criteria name doctors, nurses and midwives \u201cand closely related clinical cadres where applicable\u201d, so they may already be covered. The PIS mentions only doctors, nurses and midwives. Lamba et al. (2021) included health officers as a separate cadre in their Ethiopian DCE.</p>",
      rec: "<p>Include them as a separate cadre in Ethiopia, analysed on their own if numbers allow. Check with the LSE board whether the inclusion wording covers them; if not, add them to the amendment (G2) and to the PIS. The survey demo already shows the option only to people working in Ethiopia.</p>",
      fields: [
        { id: "elig", type: "single", label: "Decision", options: ["Eligible, analysed as a separate cadre", "Eligible, grouped with another cadre", "Not eligible"] },
        { id: "group", type: "text", label: "Grouped with which cadre?", showIf: { f: "elig", in: ["Eligible, grouped with another cadre"] } },
        { id: "amend", type: "single", label: "Needs an LSE amendment?", inline: true, options: ["Yes", "No", "Ask the board"], showIf: { f: "elig", in: ["Eligible, analysed as a separate cadre", "Eligible, grouped with another cadre"] } }
      ],
      check: function (v) { return v.elig === "Not eligible" ? "Remove the health officer option from the survey screening question (S3) so they are screened out." : ""; } },

    { id: "S2", urgent: true, title: "Survey languages and translation",
      ask: "Which language versions do we build, and how do we translate them?",
      why: "<p>The protocol says the survey will be in English and/or Amharic in Ethiopia and Somali in Somaliland, with forward and back translation and think-aloud checks of the translated version. Earlier notes asked whether English alone is enough in Somaliland. Good practice for translated instruments uses two independent forward translations, reconciliation, back translation, review and cognitive testing (Wild et al., 2005). DCE terms such as \u201cprotected time\u201d and \u201ccase discussion\u201d are the hardest to translate.</p>",
      rec: "<p>Follow the protocol: English plus Amharic in Ethiopia, English plus Somali in Somaliland, with the language chosen on the first page. Translate only after the think-aloud has fixed the English wording, so translation is done once. Run at least three think-aloud interviews in each translated version.</p>",
      fields: [
        { id: "eth", type: "multi", label: "Ethiopia versions", other: true, options: ["English", "Amharic", "Afaan Oromo"] },
        { id: "som", type: "multi", label: "Somaliland versions", other: true, options: ["English", "Somali"] },
        { id: "fwd", type: "text", label: "Forward translators" },
        { id: "back", type: "text", label: "Back translators (must not have seen the English)" }
      ],
      check: function (v) {
        var w = [];
        if (v.eth && v.eth.length && v.eth.indexOf("English") < 0) w.push("Ethiopia without English goes against the protocol\u2019s language criterion.");
        if (v.som && v.som.length && v.som.indexOf("Somali") < 0) w.push("The protocol promises Somali in Somaliland: dropping it needs an amendment.");
        if (v.fwd && v.back && v.fwd.trim().toLowerCase() === v.back.trim().toLowerCase()) w.push("Forward and back translators should be different people.");
        return w.join(" ");
      } },

    { id: "S3", title: "Survey logic: what we checked",
      ask: "Has someone tested every branch of the survey, and do the answers follow each other sensibly?",
      why: "<p>Errors in skip logic are the most common avoidable fault in online surveys and cannot be fixed after data collection. Examples in our survey: choosing Addis Ababa or Dire Dawa as the region should not then ask for a zone or town, because both are city administrations; choosing Maroodi Jeex in Somaliland should offer Hargeisa first; a midwife should not be asked about specialist training; someone who has never taken online training should not be asked how it went; \u201cOther\u201d should always open a text box; screening exits should end the survey politely.</p>",
      rec: "<p>Two people outside the core team each go through the survey as a set of test personas (for example: Ethiopian nurse in Addis Ababa with no online experience; Somaliland doctor in Hargeisa; Ethiopian health officer in Oromia; someone who says no to consent; someone aged under 18). Use the survey\u2019s preview mode and record each fault with the page and question code.</p>",
      fields: [
        { id: "checked", type: "multi", label: "Logic checks done",
          options: ["Region to city or zone (Addis Ababa and Dire Dawa skip the town question)", "Somaliland region to town (Maroodi Jeex offers Hargeisa)", "Country-specific options (health officer, facility types, currency)", "Cadre-specific questions", "Questions that depend on online training experience", "Every \u201cOther\u201d opens a text box", "Consent \u201cNo\u201d and screening exits end the survey", "Money shown in birr for Ethiopia and dollars for Somaliland"] },
        { id: "testers", type: "text", label: "Who tests it?" },
        { id: "faults", type: "textarea", label: "Faults found (page, question code, what happens)" }
      ],
      check: function (v) { var n = (v.checked || []).length; return n && n < 8 ? (8 - n) + " logic checks not yet done." : ""; } },

    { id: "S4", title: "Length and use on a phone",
      ask: "What is the longest the survey can take, and has it been tried on a basic Android phone on a slow connection?",
      why: "<p>Most respondents will open the link from WhatsApp on a phone. In Ethiopia, smartphones are the main device for 67% of health workers (Rossner et al., 2025). Response and completion rates fall as surveys get longer, especially among health professionals (Cho et al., 2013).</p>",
      rec: "<p>Aim for a median of 15 to 20 minutes. Time it in the think-aloud and cut background questions first if it runs over. Test on a low-cost Android phone over mobile data before launch.</p>",
      fields: [
        { id: "max", type: "number", label: "Target median time", unit: "minutes", min: 5, max: 60 },
        { id: "phone", type: "single", label: "Tested on a basic Android phone?", inline: true, options: ["Yes", "Not yet"] },
        { id: "phone_who", type: "text", label: "Who tests it?", showIf: { f: "phone", in: ["Not yet"] } }
      ],
      check: function (v) { return v.max && +v.max > 25 ? "Over 25 minutes is long for a phone survey of busy clinicians; expect more drop-out." : ""; } },

    { id: "S5", title: "Duplicates and fake responses",
      ask: "How do we stop people answering twice and spot automated responses on an open link?",
      why: "<p>An open link shared on WhatsApp can be answered more than once, and links posted in large groups attract automated or careless responses. The survey asks \u201chave you already completed this survey?\u201d, which helps but relies on honesty. Platforms offer cookie-based duplicate blocking and CAPTCHA.</p>",
      rec: "<p>Turn on QuestionPro\u2019s duplicate protection and a CAPTCHA on the first page. Keep the channel code in each link so an unusual spike can be traced. Check daily for bursts of very fast, identical responses.</p>",
      fields: [
        { id: "dup", type: "multi", label: "Agreed protections", other: true, options: ["Duplicate protection (cookie)", "CAPTCHA on the first page", "Channel code in each link", "Daily check for bursts and very fast responses"] }
      ] },

    { id: "S6", title: "Thank-you for survey respondents",
      ask: "Do we offer anything to survey respondents, such as airtime or a prize draw?",
      why: "<p>Incentives raise response among health professionals, and upfront small payments work better than prize draws (VanGeest et al., 2007; Cho et al., 2013). But paying anyone in an anonymous survey needs a phone number, which must be collected in a separate form that cannot be linked to the answers. The current ethics approval covers an anonymous survey without payment.</p>",
      rec: "<p>No payment in the main survey, to keep it fully anonymous and within the approval. Rely on partner endorsement, short length and a promise to share results. Revisit after two weeks if responses are slow; then a separate, unlinked airtime form would need an amendment.</p>",
      fields: [
        { id: "inc", type: "single", label: "Decision", options: ["No incentive", "Airtime for everyone (separate unlinked form)", "Prize draw (separate unlinked form)"] },
        { id: "amt", type: "text", label: "Amount and form", showIf: { f: "inc", in: ["Airtime for everyone (separate unlinked form)", "Prize draw (separate unlinked form)"] } }
      ],
      check: function (v) { return v.inc && v.inc !== "No incentive" ? "This needs an LSE amendment (add to G2) and a separate form that cannot be linked to survey answers." : ""; } }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "ta", title: "Think-aloud interviews",
    items: [

    { id: "T1", urgent: true, title: "Who conducts the interviews",
      ask: "Who will conduct the think-aloud interviews in each country?",
      why: "<p>The interviewer\u2019s name goes on the information sheet. Interviewers who speak the local language can run the interviews in the translated version too. Think-aloud interviews need some practice: the interviewer must prompt without leading (Willis, 2005).</p>",
      rec: "<p>One interviewer per country who speaks the local language, plus Mesfin for the first two in each country. A one-hour practice session with the interview guide before the first real interview.</p>",
      fields: [
        { id: "eth", type: "text", label: "Ethiopia interviewer(s)" },
        { id: "som", type: "text", label: "Somaliland interviewer(s)" },
        { id: "train", type: "date", label: "Practice session date" }
      ] },

    { id: "T2", title: "Thank-you payment for think-aloud participants",
      ask: "How much will think-aloud participants receive, and in what form?",
      why: "<p>The draft information sheet says participants get a thank-you payment even if they stop early, for an interview of 45 to 60 minutes. The amount and form are blank. It should be enough to cover an hour\u2019s data and time without becoming a reason to take part.</p>",
      rec: "<p>Airtime or mobile money (telebirr in Ethiopia, Zaad in Somaliland), sent the same day. Something close to an hour of a clinician\u2019s time, and the same in both countries after conversion.</p>",
      fields: [
        { id: "form", type: "multi", label: "Form", other: true, options: ["Airtime", "Mobile data bundle", "Mobile money", "Cash"] },
        { id: "eth_amt", type: "number", label: "Ethiopia amount", unit: "ETB", min: 0 },
        { id: "som_amt", type: "number", label: "Somaliland amount", unit: "USD", min: 0 },
        { id: "budget", type: "text", label: "Budget line" }
      ] },

    { id: "T3", title: "How many interviews, in how many rounds",
      ask: "How many think-aloud interviews do we run, and do we revise the survey between rounds?",
      why: "<p>The protocol says 15 to 20 across both countries, or until no new problems appear. Cognitive interviewing works best in small rounds with revisions between them, because the second round tests whether the fixes worked (Willis, 2005). Qualitative work for DCEs should be reported in enough detail for readers to judge it (Vass et al., 2017).</p>",
      rec: "<p>Three rounds: round 1 with four or five per country in English, revise; round 2 with three or four per country, revise; round 3 with three per country in the translated versions. Keep a change log of every edit and why it was made, for the paper.</p>",
      fields: [
        { id: "eth_n", type: "number", label: "Ethiopia interviews", min: 0 },
        { id: "som_n", type: "number", label: "Somaliland interviews", min: 0 },
        { id: "rounds", type: "number", label: "Rounds", min: 1, max: 5 },
        { id: "total", type: "calc", label: "Total", calc: function (v) { return (+v.eth_n || 0) + (+v.som_n || 0); } }
      ],
      check: function (v) {
        var t = (+v.eth_n || 0) + (+v.som_n || 0);
        if (!t) return "";
        if (t < 15) return "Fewer than the 15 in the protocol.";
        if (t > 20) return "More than the protocol\u2019s 20. Fine if new problems keep coming up, but say so in the amendment.";
        return "";
      } },

    { id: "T4", title: "Interview platform",
      ask: "Do we run the interviews on MS Teams only, or allow WhatsApp?",
      why: "<p>The protocol names MS Teams or an equivalent secure platform, and allows a local alternative when connections are poor. In SPACES-ECHO, a WhatsApp link worked where other apps did not.</p>",
      rec: "<p>Teams first, with WhatsApp video or audio as the fallback. The participant opens the test copy of the survey on their own phone and reads aloud; the interviewer follows on the same test copy.</p>",
      fields: [
        { id: "plat", type: "multi", label: "Allowed platforms", other: true, options: ["MS Teams", "WhatsApp video", "WhatsApp audio", "Phone call"] }
      ] }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "rec", title: "Recruitment and timeline",
    items: [

    { id: "R1", title: "Who sends the invitations, and through which channels",
      ask: "Which partner sends the survey invitations in each country, and through which lists or channels?",
      why: "<p>Response among health professionals rises when the invitation comes from a body they know, and with reminders (Cho et al., 2013). WhatsApp groups reach many people quickly but give no denominator, so we cannot report a response rate.</p>",
      rec: "<p>One sending partner per country, with a different channel code in each link so we can report where responses came from. Two reminders, one and two weeks after the first message. Report the number of people reached where a list exists.</p>",
      fields: [
        { id: "eth_ch", type: "multi", label: "Ethiopia channels", other: true, options: ["Professional association", "Regional health bureau", "CPD provider list", "WhatsApp groups", "Hospitals and health centres"] },
        { id: "eth_who", type: "text", label: "Ethiopia sending partner" },
        { id: "som_ch", type: "multi", label: "Somaliland channels", other: true, options: ["Professional association", "Ministry of Health Development", "SPACES-ECHO network", "WhatsApp groups", "Hospitals and health centres"] },
        { id: "som_who", type: "text", label: "Somaliland sending partner" },
        { id: "rem", type: "number", label: "Number of reminders", min: 0, max: 5 }
      ] },

    { id: "R2", title: "Monitoring who responds",
      ask: "Do we set minimum numbers by cadre or region, and how do we check the sample against the workforce?",
      why: "<p>Open-link surveys over-represent people who are online, urban and in large groups. We want to compare cadres, so a sample that is mostly doctors would weaken the main secondary aim.</p>",
      rec: "<p>Soft targets of at least 100 doctors, 100 nurses and 100 midwives per country (see D6), watched weekly. If one group lags, ask the partner to send to that group\u2019s association. In the paper, compare the sample with national workforce figures by cadre and region and weight in a sensitivity analysis if they differ a lot.</p>",
      fields: [
        { id: "min", type: "number", label: "Minimum per cadre per country", min: 0 },
        { id: "weekly", type: "text", label: "Who checks the numbers each week?" }
      ] },

    { id: "R3", title: "Timeline",
      ask: "What are the dates for each step from now to the end of data collection?",
      why: "<p>The steps depend on each other: local approvals and the expert round must finish before the design is built; the think-aloud must finish before translation; the pilot must finish before the main design.</p>",
      rec: "<p>Agree dates for each step today and check they are in order. The site warns you if a later step is set before an earlier one.</p>",
      fields: [
        { id: "expert", type: "date", label: "Expert scorecard returned" },
        { id: "approval", type: "date", label: "Local approvals in place" },
        { id: "ta_end", type: "date", label: "Think-aloud finished" },
        { id: "transl", type: "date", label: "Translations finished" },
        { id: "pilot", type: "date", label: "Pilot wave finished" },
        { id: "launch", type: "date", label: "Main survey opens" },
        { id: "close", type: "date", label: "Main survey closes" }
      ],
      check: function (v) {
        var names = { expert: "expert scorecard", approval: "local approvals", ta_end: "think-aloud", transl: "translations", pilot: "pilot wave", launch: "main launch", close: "survey close" };
        var w = [];
        [["expert", "pilot"], ["approval", "pilot"], ["ta_end", "transl"], ["transl", "pilot"], ["pilot", "launch"], ["approval", "launch"], ["launch", "close"]].forEach(function (p) {
          if (v[p[0]] && v[p[1]] && v[p[1]] < v[p[0]]) w.push("The " + names[p[1]] + " is set before the " + names[p[0]] + ".");
        });
        if (v.launch && v.close && (new Date(v.close) - new Date(v.launch)) / 864e5 < 21) w.push("Less than three weeks of data collection leaves little time for reminders.");
        return w.join(" ");
      } }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "ana", title: "Analysis and outputs",
    items: [

    { id: "N1", title: "Publish an analysis plan before launch",
      ask: "Do we register the analysis plan (for example on OSF) before the main survey opens?",
      why: "<p>Few DCEs register a plan, which leaves readers unsure which models were chosen after seeing the data. Registering the plan, the exclusion rules (D5) and the main uptake scenarios adds credibility at little cost. The DIRECT reporting checklist for DCEs in health covers what the paper must report (Ride et al., 2024).</p>",
      rec: "<p>Yes. Register on OSF after the pilot and before the main launch, with the models, coding, exclusion rules, subgroup analyses and the uptake scenarios.</p>",
      fields: [
        { id: "reg", type: "single", label: "Decision", inline: true, options: ["Yes, on OSF", "Yes, elsewhere", "No"] },
        { id: "who", type: "text", label: "Who drafts it?", showIf: { f: "reg", in: ["Yes, on OSF", "Yes, elsewhere"] } }
      ] },

    { id: "N2", title: "Comparing the two countries fairly",
      ask: "How do we compare preferences between Ethiopia and Somaliland, given the first secondary aim?",
      why: "<p>Coefficients from separate logit models are scaled by the error variance in each sample, so a larger coefficient in one country may only mean less noise there (Swait and Louviere, 1993). The money attribute also uses different currencies. Comparing raw coefficients would give wrong answers.</p>",
      rec: "<p>Compare ratios, which cancel the scale: money values for each feature (converted at one stated exchange rate), or each feature\u2019s importance relative to another. Test for scale differences with a pooled model that allows a country scale parameter before testing for preference differences.</p>",
      fields: [
        { id: "ok", type: "single", label: "Decision", other: true, options: ["As recommended", "Separate models, compare money values only"] },
        { id: "fx", type: "text", label: "Exchange rate and date used to convert ETB to USD" }
      ] },

    { id: "N3", title: "Models and the uptake scenarios",
      ask: "Which models do we fit, and which programme bundles do we simulate?",
      why: "<p>The protocol plans MNL and mixed logit, with differences by cadre and setting. Latent class models show groups with different preferences, which ministries find easier to act on. Money values from mixed logit are more stable when estimated directly in money terms (Train and Weeks, 2005). Good practice for analysis and reporting is set out by Hauber et al. (2016).</p>",
      rec: "<p>MNL, then mixed logit with correlated random coefficients, then a latent class model. Fit in Apollo for R (Hess and Palma, 2019) or Stata. Fix four to six bundles now, for example: standard in-person workshop with per diem; ECHO bundle (case discussion, specialist support, peer group) with no support; the same ECHO bundle with data and protected time; a recorded course with certificate only.</p>",
      fields: [
        { id: "models", type: "multi", label: "Models", other: true, options: ["MNL", "Mixed logit", "Latent class", "Money values estimated directly (WTP space)"] },
        { id: "soft", type: "single", label: "Software", inline: true, other: true, options: ["Apollo (R)", "Stata", "Biogeme"] },
        { id: "bundles", type: "textarea", label: "Bundles to simulate" }
      ] },

    { id: "N4", title: "Papers, authorship and sharing results",
      ask: "Which papers and outputs do we plan, who leads each, and how do results go back to ministries and respondents?",
      why: "<p>The protocol promises evidence for policymakers. Respondents were told results would be used; the survey asks whether they believe that. A short brief in each country is the most direct way to deliver on both.</p>",
      rec: "<p>Plan at least: a main DCE paper; a methods paper on attribute development and the expert round; a two-page policy brief per country, translated, shared with the ministries and through the same channels as the survey. Country co-leads on each paper from their data.</p>",
      fields: [
        { id: "outputs", type: "textarea", label: "Outputs and leads" },
        { id: "journal", type: "text", label: "First target journal" }
      ] }
  ]},

  /* ------------------------------------------------------------------ */
  { id: "aob", title: "Any other business",
    items: [
    { id: "X1", title: "Other points raised", ask: "Anything else raised.", why: "", rec: "",
      fields: [{ id: "points", type: "textarea", label: "Points raised", rows: 6 }] }
  ]}
  ];

  /* The meeting itself: timed blocks and the items raised in each.
     Items not listed here appear at the end under "For later, by email". */
  window.AGENDA = [
    { id: "b1", title: "Approvals", mins: 10, items: ["G1", "G2"] },
    { id: "b2", title: "Money, language and recognition", mins: 15, items: ["A2", "A3", "A4", "A5", "A7", "A8"] },
    { id: "b3", title: "Expert panel", mins: 10, items: ["E1", "E2", "E3"] },
    { id: "b4", title: "Survey and think-aloud", mins: 15, items: ["S1", "S2", "D2", "T1", "T2"] },
    { id: "b5", title: "Invitations, dates and anything else", mins: 10, items: ["R1", "R3", "X1"] }
  ];
  window.PEOPLE = ["Rocco", "Mesfin", "Meskerem", "Country partner"];

  window.REFERENCES = [
    "Bliemer MCJ, Collins AT (2016). On determining priors for the generation of efficient stated choice experimental designs. Journal of Choice Modelling, 21:10-14.",
    "Cai S, et al. (2025). Discrete choice experiment on the preferences for continuing medical education training programs among primary health care physicians in China. BMC Medical Education, 25:315.",
    "Campbell D, Erdem S (2019). Including opt-out options in discrete choice experiments: issues to consider. The Patient, 12(1):1-14.",
    "Cho YI, Johnson TP, VanGeest JB (2013). Enhancing surveys of health care professionals: a meta-analysis of techniques to improve response. Evaluation and the Health Professions, 36(3):382-407.",
    "de Bekker-Grob EW, Donkers B, Jonker MF, Stolk EA (2015). Sample size requirements for discrete-choice experiments in healthcare: a practical guide. The Patient, 8(5):373-384.",
    "Diamond IR, et al. (2014). Defining consensus: a systematic review recommends methodologic criteria for reporting of Delphi studies. Journal of Clinical Epidemiology, 67(4):401-409.",
    "EPHI Institutional Review Board. Protocol submission guideline and procedure. <a href=\"https://irb.ephi.gov.et/en/proceedures\" target=\"_blank\" rel=\"noopener\">irb.ephi.gov.et</a>",
    "Federal Democratic Republic of Ethiopia (2024). Personal Data Protection Proclamation No. 1321/2024.",
    "Federal Democratic Republic of Ethiopia (2025). Directive No. 1111 on per diem payment for government employees.",
    "Federal Ministry of Health, Ethiopia (2018). Directive on continuing professional development for health professionals.",
    "Global Health Partnerships (2024). Somaliland summary scoping report.",
    "Greszki R, Meyer M, Schoen H (2015). Exploring the effects of removing \u201ctoo fast\u201d responses and respondents from web surveys. Public Opinion Quarterly, 79(2):471-503.",
    "Hauber AB, et al. (2016). Statistical methods for the analysis of discrete choice experiments: a report of the ISPOR Conjoint Analysis Good Research Practices Task Force. Value in Health, 19(4):300-315.",
    "Hess S, Palma D (2019). Apollo: a flexible, powerful and customisable freeware package for choice model estimation and application. Journal of Choice Modelling, 32:100170.",
    "Jhpiego (2024). Strengthening continuing professional development in Ethiopia. HWIP Newsletter 2.",
    "Johnson FR, et al. (2013). Constructing experimental designs for discrete-choice experiments: report of the ISPOR Conjoint Analysis Experimental Design Good Research Practices Task Force. Value in Health, 16(1):3-13.",
    "Lamba S, et al. (2021). Stated job preferences of three health worker cadres in Ethiopia: a discrete choice experiment. Health Policy and Planning, 36(9):1418-1427.",
    "Lynn MR (1986). Determination and quantification of content validity. Nursing Research, 35(6):382-385.",
    "Mangham LJ, Hanson K, McPake B (2009). How to do (or not to do) ... Designing a discrete choice experiment for application in a low-income country. Health Policy and Planning, 24(2):151-158.",
    "Polit DF, Beck CT, Owen SV (2007). Is the CVI an acceptable indicator of content validity? Research in Nursing and Health, 30(4):459-467.",
    "Ride J, et al. (2024). A reporting checklist for discrete choice experiments in health: the DIRECT checklist. PharmacoEconomics, 42(10):1161-1175.",
    "Rose JM, Bliemer MCJ (2009). Constructing efficient stated choice experimental designs. Transport Reviews, 29(5):587-617.",
    "Rossner SS, et al. (2025). Health care professionals\u2019 knowledge, attitude, practice, and infrastructure accessibility for e-learning in Ethiopia: cross-sectional study. JMIR Medical Education, 11:e65598.",
    "Ryan M, Kolstad JR, Rockers PC, Dolea C (2012). How to conduct a discrete choice experiment for health workforce recruitment and retention in remote and rural areas: a user guide with case studies. World Bank, WHO and USAID.",
    "S\u00f8reide T, Tostensen A, Skage IA (2012). Hunting for per diem: the uses and abuses of travel compensation in three developing countries. Norad.",
    "Swait J, Louviere J (1993). The role of the scale parameter in the estimation and comparison of multinomial logit models. Journal of Marketing Research, 30(3):305-314.",
    "Tervonen T, et al. (2018). Assessing rationality in discrete choice experiments in health: an investigation into the use of dominance tests. Value in Health, 21(10):1192-1197.",
    "Train K, Weeks M (2005). Discrete choice models in preference space and willingness-to-pay space. In Scarpa R, Alberini A (eds), Applications of Simulation Methods in Environmental and Resource Economics. Springer.",
    "VanGeest JB, Johnson TP, Welch VL (2007). Methodologies for improving response rates in surveys of physicians: a systematic review. Evaluation and the Health Professions, 30(4):303-321.",
    "Vass C, Rigby D, Payne K (2017). The role of qualitative research methods in discrete choice experiments: a systematic review and survey of authors. Medical Decision Making, 37(3):298-313.",
    "Veldwijk J, et al. (2014). The effect of including an opt-out option in discrete choice experiments. PLoS ONE, 9(11):e111805.",
    "Vian T, et al. (2013). Perceptions of per diems in the health sector: evidence and implications. Health Policy and Planning, 28(3):237-246.",
    "Wild D, et al. (2005). Principles of good practice for the translation and cultural adaptation process for patient-reported outcomes measures: report of the ISPOR Task Force. Value in Health, 8(2):94-104.",
    "Willis GB (2005). Cognitive Interviewing: A Tool for Improving Questionnaire Design. Sage.",
    "Yan H, et al. (2023). Continuing medical education in China: evidence from primary health workers\u2019 preferences. BMC Health Services Research, 23."
  ];
})();
