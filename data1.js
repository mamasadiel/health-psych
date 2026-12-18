/* Health Psychology review — content, Topics 1–2 */
window.ISSUES = {
  app: "Application to everyday life",
  ivs: "Individual vs situational",
  nn: "Nature vs nurture",
  kids: "Use of children in research",
  cult: "Cultural differences",
  red: "Reductionism vs holism",
  det: "Determinism vs free will",
  idio: "Idiographic vs nomothetic"
};

window.TOPICS = [
{ n: 1, name: "The patient–practitioner relationship", short: "Patient–practitioner", subs: [

{ id: "1.1", name: "Interpersonal skills",
  terms: [
    ["Non-verbal communication", "Wordless (mostly visual) messages between practitioner and patient: appearance and clothing, facial expressions, eye contact, gestures, personal space and paralanguage (tone, speed, volume of speech). Argyle (1975): non-verbal communication is about 4× more powerful than verbal, and the two should match. Example: a doctor nodding and keeping eye contact shows she is listening."],
    ["Practitioner clothing", "A type of non-verbal communication. What the doctor wears (suit, white coat, jeans) changes how confident and happy patients feel before a word is said (McKinstry and Wang, 1991)."],
    ["Verbal communication", "The words a practitioner uses to get information from the patient and explain the diagnosis and treatment. The main problem is medical terms the patient does not understand. Example: saying 'myocardial infarction' instead of 'heart attack' leaves the patient confused, so they may not follow the advice."],
    ["Patient deficiencies (Samora et al., 1961)", "Old research blamed the patient for communication problems: unwillingness to hear bad news, poor memory, differences in status, age or ethnicity, and not understanding medical terms. Modern view: the practitioner should check the patient understands."]
  ],
  studies: [
    { n: "McKinstry and Wang (1991)", a: "To see whether a doctor's clothing (non-verbal communication) affects patients' confidence and how happy they would be to see that doctor.",
      m: "Questionnaire/interview. Patients rated 8 photos: 5 of the same man and 3 of the same woman in different clothes (suit, white coat, jeans etc.) on a 0–5 scale: who they would be happiest to see, who they'd have most confidence in, who they'd be unhappy to see, who looks most like their own doctor. Plus general questions on dress.",
      s: "475 patients seeing 30 doctors at 5 general practices in Scotland; sampled at different times of day (over 70% of available patients).",
      r: "Male doctor in a smart suit was most popular; male doctor in jeans lowest. Female doctor in a jumper and skirt was most popular, then the white coat. Older patients preferred the white coat for both sexes. 64% said a doctor's dress was very or quite important.",
      c: "Clothing matters: formal dress gives patients more confidence, especially older patients, so doctors should think about what they wear.",
      hook: "475 patients · suit wins, jeans lose · 64% say dress matters" },
    { n: "McKinlay (1975)", a: "To compare how well lower working-class mothers actually understood medical terms with how well doctors thought they understood them.",
      m: "Researcher joined maternity ward rounds for 1 month and listed 57 words doctors used; doctors cut this to 13 common words (e.g. breech, protein, antibiotic, mucus). In an interview each word was said aloud and used in a sentence, and the mother explained it. Two doctors scored each answer independently. 18 other doctors predicted how well the average mother would understand each word.",
      s: "Lower working-class pregnant women in Scotland: 'utilisers' (attended antenatal care) and 'under-utilisers' (did not attend regularly).",
      r: "Utilisers understood 11 of the 13 words better than under-utilisers; mothers who had had a baby before understood more. Doctors greatly underestimated understanding: 'breech' was understood by 84% of under-utilisers and 100% of utilisers, but doctors predicted only 22%.",
      c: "Doctors use medical terms without expecting patients to understand them, and they underestimate patients. Experience increases understanding.",
      hook: "57 → 13 words · breech: 84–100% understood vs doctors guessed 22%" }
  ],
  ev: {
    s: [["Standardised photos: McKinstry and Wang used the same models in every photo, only changing clothes.", "So clothing was the only thing that varied, which makes the study reliable and the results valid for clothing."],
        ["Inter-rater reliability: in McKinlay two doctors scored each mother's answer blindly and independently, and their scores closely matched.", "So the comprehension scores are consistent and not one person's opinion."]],
    w: [["Self-report: patients may answer in a socially desirable way or guess what the researcher wants (demand characteristics).", "This lowers validity: what they say they prefer may not match how they feel in a real consultation."],
        ["Limited samples: both studies used only Scottish patients; McKinlay used only lower working-class mothers.", "So the findings may not generalise to other countries, classes or to men."]]
  },
  ids: [
    { i: "idio", t: "Both studies are nomothetic: large samples and rating scales find general rules, e.g. 'patients prefer a doctor in a suit'. This ignores individuals – one patient may feel more relaxed with a casual doctor – so a general rule may not fit every patient." },
    { i: "cult", t: "McKinstry and Wang only studied Scotland in 1991. Clothing norms differ by culture and era (e.g. white coats are expected in some countries, casual dress in others), so the 'best' clothing may not be the same everywhere." },
    { i: "app", t: "Practices can advise doctors to dress smartly or wear a white coat with older patients, and doctors can avoid jargon and check understanding (McKinlay showed they underestimate patients), which improves trust and adherence." }
  ],
  methods: [["Experiments / questionnaires", "Closed rating scales give quantitative data that is easy to compare, but no qualitative 'why'."], ["Generalisations", "Large sample of 475 across 5 practices is a strength; one country and more women is a weakness."]]
},

{ id: "1.2", name: "Diagnosis and style", key: "savage",
  terms: [
    ["Making a diagnosis – disclosure", "The patient must give full, honest information. Sarafino (2006): patients disclose poorly when they are angry or critical, ignore the doctor's questions, insist on unnecessary tests, want a sick note for an illness they don't have, or make inappropriate remarks. Robinson and West (1992): 69 patients disclosed more in a computerised interview than a paper questionnaire, and both gave more than face to face with the doctor."],
    ["False positive (type 1 error)", "The patient is healthy but the doctor diagnoses them as ill. Why it happens: the patient exaggerates symptoms, or the doctor plays safe. Problem: unnecessary treatment and anxiety."],
    ["False negative (type 2 error)", "The patient is ill but the doctor says they are healthy. Why it happens: the patient minimises or hides symptoms (embarrassment). Problem: the illness goes untreated and gets worse."],
    ["Presenting a diagnosis", "Face to face is traditional but not always best. Cooke and Colver (2016): 77 suspected skin cancer patients chose face to face, phone or letter; 94% were happy with their choice, 80% kept it in hindsight and only 5% would have switched to face to face."],
    ["Coping with a diagnosis", "Schofield et al. (2003): 131 skin cancer patients, 32% told by phone. No significant difference in satisfaction, anxiety or depression between phone and face to face. Clarity of information and meeting individual needs mattered, not the method."],
    ["Doctor-centred (directing) style", "Doctor in control, patient passive. Closed questions, firm statements ('This is a serious problem', 'You should be better in … days'). Impersonal, authoritarian (Inglefinger, 1980)."],
    ["Patient-centred (sharing) style", "Patient is an active participant; decisions are made jointly. Open questions ('What do you think is wrong?', 'What do these symptoms mean to you?') (Katon and Kleinman, 1980)."]
  ],
  studies: [],
  ev: {
    s: [["Savage and Armstrong was a field experiment in a real surgery with random allocation of style and standard prompt cards.", "High ecological validity, and the style is the only thing that changes, so we can say style caused the difference in satisfaction."]],
    w: [["One doctor, one practice, four months.", "The results may be due to that doctor's personality and may not generalise to other doctors, practices or countries."],
        ["Satisfaction was measured by self-report questionnaire.", "Patients may give socially desirable answers to the doctor's own study, lowering validity."]]
  },
  ids: [
    { i: "ivs", t: "If the situation (the style) decided satisfaction, one style would always win. Instead some patients prefer directing and others sharing (e.g. directing suited patients with physical problems who rarely attend), so individual differences between patients explain satisfaction better." },
    { i: "cult", t: "Most research on diagnosis and style was done in the UK, USA and Europe. Patients in more collectivist or hierarchical cultures may expect a directing doctor, so results cannot simply be generalised to all cultures." },
    { i: "app", t: "Clinics can train doctors to adapt their style to the patient and allow patients to choose phone or face-to-face diagnosis (Cooke and Colver), raising satisfaction and confidence." },
    { i: "det", t: "Savage and Armstrong suggests a patient's satisfaction is determined by the doctor's style (deterministic). But patients who can choose how they receive a diagnosis (Cooke and Colver) show free will, and 80% stayed happy with their choice." }
  ],
  methods: [["Validity", "Independent observer confirmed the intended style in 39 of 40 recordings, so the IV was carried out properly."]]
},

{ id: "1.3", name: "Misusing health services",
  terms: [
    ["Delay in seeking treatment", "The time between first noticing a symptom and getting medical care. It can let illness get worse. Factors: emotions (fear), behaviour, beliefs about the symptom, type of symptom (pain), and sociodemographics (age)."],
    ["Safer et al.'s three stages of delay", "Appraisal delay: noticing a symptom → deciding you are ill. Illness delay: deciding you're ill → deciding to get help. Utilisation delay: deciding to get help → actually getting care (e.g. cost, time, a competing problem)."],
    ["Health Belief Model (alternative explanation)", "People delay (or seek help) because of their health beliefs: perceived severity (how serious?), perceived susceptibility (am I at risk?), perceived benefits (will treatment work?), perceived barriers (cost, time), cues to action (a friend's diagnosis, an advert) and self-efficacy (added 1988: can I go through with it?)."],
    ["Munchausen syndrome", "A factitious disorder in the ICD and DSM: the person lies about, fakes or deliberately causes illness for the psychological benefit of being in the 'sick role', with NO external reward."],
    ["Munchausen – essential features", "Pathological lying; peregrination (travelling between hospitals); recurrent feigned or simulated illness."],
    ["Munchausen – supporting features", "Borderline/antisocial traits; deprivation in childhood; equanimity (calm) about tests and operations; evidence of self-induced signs; medical knowledge; more likely male; many hospital admissions; multiple (often abdominal) scars; police record; dramatic presentation."],
    ["Malingering", "Faking or causing illness for an obvious external incentive: avoiding prosecution, getting compensation or disability allowance. This incentive is what separates it from Munchausen syndrome."]
  ],
  studies: [
    { n: "Safer et al. (1979)", a: "To find the reasons for delay in seeking medical care and which factors predict each of the three stages of delay.",
      m: "45-minute questionnaire and interview with open questions and Likert-type closed questions, measuring the length of each delay stage and possible predictors (pain, reading about the symptom, emotions, imagined consequences, cost).",
      s: "93 patients attending one of four clinics for the first time with a particular illness; wide range of ages and ethnicities, slightly more females.",
      r: "Lengths of the three stages were not correlated. Mean total delay 57 days but median only 8 days (a few extreme cases). Six factors correlated with longer total delay: a competing life problem, less pain, reading about the symptom, older age, waiting to see if it would go away, and believing the symptom could not be cured.",
      c: "Delay is not one period but three separate stages with different causes, so different help is needed at each stage.",
      hook: "93 patients · 3 stages · mean 57 days vs median 8" },
    { n: "Aleem and Ajarim (1995)", a: "To report a case of Munchausen syndrome.",
      m: "Case study using medical records and observation in hospital.",
      s: "One 22-year-old female university student (reported in Saudi Arabia).",
      r: "She had recurrent deep vein thrombosis and painful swellings needing about 20 operations. A nurse found needles and a syringe containing faecal matter under her bed. When confronted she was very defensive and left hospital against medical advice.",
      c: "She was deliberately causing her own illness (self-injecting) for the sick role, showing how hard Munchausen syndrome is to diagnose and treat, because patients leave once found out.",
      hook: "22-year-old · ~20 operations · syringe under the bed" }
  ],
  ev: {
    s: [["Safer et al. used a mix of open and closed questions.", "This gives quantitative data to correlate with delay plus qualitative detail about why each person delayed."],
        ["Munchausen essential/supporting features give doctors a clear checklist.", "This helps spot the disorder early and avoid unnecessary operations."]],
    w: [["Safer's patients had to remember how long they delayed (retrospective self-report).", "Memory may be inaccurate, lowering validity of the delay times."],
        ["Aleem and Ajarim is one person.", "A single case cannot be generalised; also Munchausen features overlap with malingering and real illness, so diagnosis is subjective."]]
  },
  ids: [
    { i: "red", t: "The Health Belief Model reduces delay to six beliefs, ignoring emotions and life situation. Safer et al. is more holistic: it looks at sensory, emotional, situational (competing problems, cost) and demographic factors together, which explains delay better." },
    { i: "idio", t: "Aleem and Ajarim is idiographic: an in-depth case study of one woman gives rich detail but no general law. Safer et al. is nomothetic: it correlates factors across 93 patients to find general predictors of delay." },
    { i: "ivs", t: "Delay can be individual (age, beliefs, fear) or situational (cost of care, a competing life problem). Safer found both, so both kinds of explanation are needed." }
  ],
  methods: [["Case study", "Rich detail about a rare disorder, but not generalisable and relies on the honesty of records."], ["Interviews", "Safer's 45-minute interview gave detail but could be affected by social desirability."]]
}
]},

{ n: 2, name: "Adherence to medical advice", short: "Adherence", subs: [

{ id: "2.1", name: "Types of and reasons for non-adherence",
  terms: [
    ["Adherence (WHO)", "'The degree to which the person's behaviour corresponds with the agreed recommendations from a health care provider.'"],
    ["Failure to follow treatment", "Three types: primary non-adherence (prescription never collected); non-persistence (starts the medicine then stops without being told to); non-conforming (takes it but not as prescribed – wrong dose or time)."],
    ["Failure to attend appointments", "Missing appointments: UK GP non-attendance 2.9–11.7%; USA 5–55%."],
    ["How common is non-adherence?", "Studies range from 10% to 92%. WHO (2003): about 50% non-adherence to medication in developed countries; about half of this is intentional; more common in chronic than acute illness."],
    ["Problems caused by non-adherence", "Wasted medication; lost appointments (17 million GP and 5.5 million nurse appointments missed in the UK in 2000, about £150 million); illness gets worse; more hospital resources; reduced ability to work; lower quality of life; harder to judge a drug's true value in research."],
    ["Rational non-adherence", "A deliberate, reasoned choice not to follow advice, e.g. because of side effects, cost, or believing the medicine doesn't work."],
    ["Health Belief Model (applied to adherence)", "Less likely to adhere if: illness seems minor (severity), they don't feel at risk (susceptibility), treatment seems ineffective (benefits), barriers like cost or discomfort. More likely with cues to action (a relative dying of the illness) and self-efficacy (confidence they can keep it up)."]
  ],
  studies: [
    { n: "Laba et al. (2012)", a: "To find which factors contribute most to rational non-adherence, and whether medicine and patient characteristics matter.",
      m: "Online survey with a Discrete Choice Experiment (DCE): participants imagined taking 2 medicines for long-term conditions and chose which they'd be happiest to continue in 10 hypothetical situations. Each medicine varied on 8 factors (symptom severity, symptom frequency, risk of early death, side-effect severity, future side effects, how it's taken, alcohol restriction, monthly cost). 32 choice sets split into 4 versions, plus a repeated set to check consistency.",
      s: "161 Australians recruited through an online sampling system, representative for age and gender, with a range of education and income.",
      r: "6 of the 8 factors significantly affected choices (not symptom severity or alcohol restriction). People preferred once-daily over 4-times-daily dosing – but would accept 4 times a day if it cut future side effects by 20%. 58% weighed harms as more important than benefits. Cost mattered only for those paying out of pocket. Current side effects mattered more than future ones; reducing risk of death mattered more than reducing symptoms.",
      c: "Non-adherence is often rational: patients weigh costs and benefits of a medicine and trade factors off against each other.",
      hook: "161 online Australians · 6/8 factors · 58% put harms over benefits" }
  ],
  ev: {
    s: [["Laba's DCE was standardised, with 4 versions and a repeated choice set.", "The repeated set checked consistency, so the data are reliable; standard choices give comparable quantitative data."]],
    w: [["The choices were hypothetical.", "What people choose in a survey may differ from what they actually do with real medicine, lowering ecological validity."],
        ["Only quantitative choices.", "We don't learn why people chose, so there's no qualitative insight; and an online sample excludes people without internet access."]]
  },
  ids: [
    { i: "ivs", t: "The HBM is an individual explanation (beliefs about severity, susceptibility, self-efficacy). Laba shows situational factors too: cost mattered for uninsured patients and how often the drug is taken. Non-adherence needs both." },
    { i: "red", t: "The HBM reduces adherence to a few beliefs and ignores emotions, habit and social support. Laba considers 8 factors at once and the trade-offs between them, which is more holistic." },
    { i: "app", t: "Doctors can reduce rational non-adherence by simplifying doses (once a day), explaining side effects honestly and considering cost – exactly the factors Laba found people weigh up." },
    { i: "idio", t: "Laba is nomothetic: 161 people's choices give general rules about what patients value. It cannot tell us one patient's personal reasons, which a clinical interview would." }
  ],
  methods: [["Generalisations", "Representative online sample of Australians – but only Australia, and only people online."]]
},

{ id: "2.2", name: "Measuring non-adherence",
  terms: [
    ["Subjective measure – clinical interview", "The patient is asked about their adherence. The Medical Adherence Measure (MAM) is a semi-structured interview covering: knowledge of the treatment, self-reported adherence, systems used (dispensers, reminders) and perceived barriers. Strength: insight into thoughts and feelings. Weakness: patients may lie from embarrassment or fear of trouble."],
    ["Objective – pill counting", "Patient brings all their medicine to each review; the remaining pills are counted to work out the % taken. Problems: they must bring everything; you can't know pills were swallowed (pill dumping); no pattern of when they were taken."],
    ["Objective – medication dispensers / electronic", "Simple dispensers have a slot per day so leftovers are easy to see. Electronic devices like the TrackCap (MEMS) record the date and time every time the bottle is opened. Problem: opening ≠ swallowing; expensive, so not large scale."],
    ["Biological measures – blood and urine samples", "A blood or urine sample is tested to detect the presence and level of the drug (or what it breaks down into) in the body. This shows whether the patient has actually taken it. Most accurate and objective, doesn't rely on honesty – but expensive, time-consuming and invasive."],
    ["Compliance vs adherence (Chung and Naya)", "Compliance = passively taking the right number of tablets. Adherence = taking them exactly as agreed, at the right time and amount (one tablet morning and evening, about 12 hours apart)."]
  ],
  studies: [
    { n: "Riekert and Drotar (1999)", a: "To see whether adolescents who don't take part in adherence research are less adherent than those who do.",
      m: "Semi-structured adherence interview; medical charts (blood glucose tests per day, metabolic control); questionnaires sent home with prepaid envelopes (30 min for parents, 1 hour for adolescents).",
      s: "94 families of adolescents aged 11–18 with type 1 diabetes: 52 participants (completed), 28 non-returners (agreed but didn't return questionnaires), 14 non-consenters (did the interview then refused).",
      r: "Non-returners did significantly fewer blood sugar checks per day and scored lower on the adherence interview than participants. No demographic differences except father's education (higher in participants).",
      c: "Families who complete research are also more adherent (both need organisation), so adherence research may overestimate how adherent the general population is.",
      hook: "94 families · 52 / 28 / 14 · non-returners check blood sugar less" },
    { n: "Chung and Naya (2000)", a: "To test how well an electronic device measures compliance and adherence in asthma patients.",
      m: "12-week trial. Patients got 3 weeks of Zafirlukast at a time, to take one tablet morning and evening ~12 hours apart. Bottles had a TrackCap that recorded every opening. Patients knew compliance was measured but not how. Unused pills were returned and counted at each clinic visit.",
      s: "57 asthma patients.",
      r: "Median compliance (right number) 89%; median adherence (right times) 71%. 66% had good compliance (>80% of doses). Some took only one a day, some took several just before a clinic visit. Pill counts gave a higher median (92%) than the TrackCap, suggesting pill dumping.",
      c: "The TrackCap is an accurate objective measure of both how much and when medicine is taken – more detailed than pill counting.",
      hook: "57 patients · compliance 89% vs adherence 71% · pill count 92%" }
  ],
  ev: {
    s: [["Objective and biological measures don't rely on honesty.", "Blood tests and the TrackCap can't be affected by social desirability, so they are more valid than interviews."],
        ["The clinical interview gives qualitative insight.", "It reveals why a patient isn't adhering (barriers), which helps the doctor fix the problem."]],
    w: [["Self-report overestimates adherence.", "Patients lie from embarrassment; Chung and Naya also showed pill counts (92%) overestimate compared with the TrackCap (89%)."],
        ["Objective measures can't prove the drug was swallowed, and biological tests are expensive.", "So the most valid measure is impractical on a large scale."]]
  },
  ids: [
    { i: "idio", t: "Clinical interviews like the MAM are idiographic: they explore one patient's unique barriers in depth. Pill counts, TrackCaps and blood tests are nomothetic: large amounts of quantitative data used to make general predictions, which can't fully describe any one patient." },
    { i: "app", t: "Doctors can choose a measure to fit the situation – e.g. a TrackCap to spot a patient who takes pills only before clinic visits – and then target help where it is needed." }
  ],
  methods: [["Quantitative vs qualitative", "TrackCap and pill counts give numbers; the MAM interview gives reasons."], ["Validity / reliability", "Riekert and Drotar shows research samples may be biased towards adherent people, lowering validity of adherence studies."]]
},

{ id: "2.3", name: "Improving adherence", key: "yokley",
  terms: [
    ["Improving adherence in children", "Make treatment easier and fun and involve parents – e.g. the Funhaler (Chaney et al., 2004), an inhaler spacer with a whistle and spinning toy that work best with deep breathing."],
    ["Contracts", "A written or verbal agreement between patient and practitioner, after discussing the treatment, that the patient will adhere. Bosch-Capblanch et al. (2007) review: contracts generally increased adherence but little evidence of long-term effects."],
    ["Prompts", "Reminders – texts, phone calls, letters or medication boxes – that cue the patient to take medication or attend. Best when non-adherence is due to forgetting. Strandbygaard et al. (2010): one text message a day significantly increased adherence in asthma patients."],
    ["Customising treatment", "Changing the treatment to fit the patient's life: simplifying dose frequency (Shi, 2007), going from twice-daily to once-daily (Schroeder, 2004) or switching to a drug with fewer side effects."],
    ["Community interventions", "Targeting a whole population: general or specific mailed prompts, lotteries/cash incentives, increased access (extra clinic hours, childcare). Byrne et al. (1970): multiple prompts gave a significant 10% rise in immunisations (lower and upper class). White (1976): a radio lottery for a Bahamas holiday got 92.6% of permission slips returned."]
  ],
  studies: [
    { n: "Chaney et al. (2004)", a: "To compare adherence of young children with asthma using the Funhaler versus a standard spacer.",
      m: "Repeated measures. Parents completed a closed-question questionnaire about attitudes and adherence on the standard spacer, then the child used the Funhaler for 2 weeks and parents completed it again. Parents were also phoned and asked if the child had taken their medicine the day before.",
      s: "32 children aged 1.5–6 years with asthma (and their parents).",
      r: "Medicated the previous day: 81% with the Funhaler vs 59% standard. 4+ breath cycles: 80% vs 50%. Child showed pleasure: 70% vs 10%. Parents 'completely happy': 60% vs 10%. Fewer reports of screaming or crying.",
      c: "Making treatment fun increases adherence in young children and improves parents' and children's experience.",
      hook: "32 kids · Funhaler 81% vs 59% medicated" }
  ],
  ev: {
    s: [["Yokley and Glenwick used the whole target population and objective clinic records.", "Large, representative data that isn't affected by self-report bias – high population validity."],
        ["Chaney used repeated measures.", "The same children used both devices, so differences in the children can't explain the result."]],
    w: [["Chaney: small sample, 2 weeks, parent self-report.", "Parents may exaggerate success (social desirability) and the Funhaler's novelty may wear off, so it may not last."],
        ["Contracts and prompts show weak long-term effects (Bosch-Capblanch).", "Improvements may fade, so they may need repeating."]]
  },
  ids: [
    { i: "kids", t: "Chaney studied 1.5–6-year-olds who cannot consent, so parents consented; children could become distressed using a device. Yokley and Glenwick targeted preschool children but the parents made the decisions. Research with children needs extra care but is needed because children's adherence is low." },
    { i: "app", t: "Health departments can mail specific prompts (cheapest per child, $2.27 at 3 months in Yokley and Glenwick) and doctors can give children fun devices like the Funhaler to raise adherence." },
    { i: "ivs", t: "Yokley and Glenwick shows situational factors matter: changing the situation (extra hours, childcare, cash lottery) raised immunisations, so non-adherence isn't only about the parent's personality." }
  ],
  methods: [["Experiments", "Yokley and Glenwick was a field experiment with control groups: high ecological validity."], ["Questionnaires", "Chaney's closed questions are easy to compare but may be biased by parents."]]
}
]}
];
