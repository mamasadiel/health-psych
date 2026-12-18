/* Health Psychology review — content, Topics 3–5 */
window.TOPICS.push(
{ n: 3, name: "Pain", short: "Pain", subs: [

{ id: "3.1", name: "Types and theories of pain",
  terms: [
    ["Functions of pain", "Pain is a warning signal that the body is damaged; it makes us rest and protect the injured part so it can heal; and it teaches us to avoid harmful things in future."],
    ["Acute pain", "Short-term pain with an identifiable cause (an injury) in a specific place. It responds to medication and works as a warning signal."],
    ["Chronic pain", "Long-lasting pain (at least 1 month; often defined as over 3 months) that resists standard treatment. More common in females and the elderly, often musculoskeletal, and lowers quality of life and mental health."],
    ["Phantom limb pain (PLP)", "Pain felt in a limb that has been amputated. It shows pain is created by the central nervous system and brain, not just by damage to tissue."],
    ["Mirror treatment", "Developed by Ramachandran. The patient watches a mirror reflection of their intact limb where the missing limb should be and moves it, tricking the brain into 'seeing' two healthy limbs. This visual feedback lets them 'move' the phantom and reduces the pain."],
    ["Specificity theory (Von Frey, 1895)", "There is a separate sensory system just for pain, like vision or hearing. Specific pain receptors send a direct signal to the brain, which triggers a motor reaction. Pain should match the amount of damage. It can't explain phantom limb pain or why emotions change pain."],
    ["Gate control theory (Melzack and Wall, 1965)", "A 'gate' in the dorsal horn of the spinal cord controls which pain signals reach the brain. Small fibres (pain) open the gate; large fibres (touch, pressure – e.g. rubbing an injury) close it. The brain also sends signals down: emotions, attention and expectations can open or close the gate."]
  ],
  studies: [
    { n: "MacLachlan et al. (2004)", a: "To report the first use of mirror treatment for lower-limb (leg) phantom limb pain.",
      m: "Case study. Mirror treatment: 10 repetitions of 10 exercises (bending/straightening the leg, pointing the foot, clenching toes, circling the foot). At first twice a day with a physiotherapist, later alone and without the mirror, up to 4 times a day, for 3 weeks. Alan rated phantom and stump pain (1–10) and control over the phantom (0–100%).",
      s: "Alan, a 32-year-old man whose leg was amputated at the hip. Medication and TENS had not helped.",
      r: "It took 4 sessions to feel any control. Phantom pain fell from 5–9 to 0; stump pain from 0–2 to 1; control rose from 0–3% to 25–30%. The 'crossed toes' feeling was gone by the end of week 3.",
      c: "Mirror treatment can work for lower-limb phantom pain, as it does for arms.",
      hook: "Alan, 32 · 3 weeks · phantom pain 5–9 → 0 · control 0–3% → 25–30%" }
  ],
  ev: {
    s: [["Gate control theory explains psychological effects on pain.", "It explains why rubbing, distraction, emotion and phantom limb pain change pain, which specificity theory cannot."],
        ["MacLachlan's case study gives rich detail over 3 weeks.", "Daily ratings show how pain changed, and the standard 10-exercise routine could be repeated with other patients."]],
    w: [["MacLachlan studied only one man.", "Results may not generalise; and his ratings were self-report, so could be biased."],
        ["The 'gate' has not been precisely located.", "So gate control theory is hard to test directly."]]
  },
  ids: [
    { i: "red", t: "Specificity theory is reductionist: pain is just a signal from receptors to the brain. Gate control theory is more holistic: emotions, attention and expectations open or close the gate, so treatment should target the mind as well as the body." },
    { i: "nn", t: "The pain system and receptors are innate (nature). But gate control theory says learned expectations and past experience change how much pain we feel (nurture) – e.g. mirror treatment retrains the brain." },
    { i: "det", t: "Specificity theory is deterministic: pain is fixed by the amount of damage. Gate control theory allows some free will: by changing attention or thoughts a person can close the gate and reduce their own pain." },
    { i: "ivs", t: "The same injury can hurt different amounts depending on the person's emotions and expectations (individual) and on the setting, e.g. a distracting environment (situational)." }
  ],
  methods: [["Case study", "MacLachlan: in-depth, qualitative + quantitative ratings, but one person."]]
},

{ id: "3.2", name: "Measuring pain", key: "brudvik",
  terms: [
    ["Clinical interview", "After taking a medical history and examination, the doctor asks open questions to understand the patient's own experience of pain and the psychological and behavioural factors affecting it. Guide: ACT-UP – Activities (how pain affects eating, sleeping, activity), Coping (what makes it better/worse), Think (will it get better?), Upset (signs of anxiety/depression), People (how others respond)."],
    ["McGill Pain Questionnaire (MPQ)", "A psychometric measure of the quality and intensity of pain. The patient chooses from 78 words, each valued by severity, giving a score from 0 to 78. Categories: sensory, affective, evaluative, miscellaneous. Also asks what increases or decreases pain (heat, cold, movement, rest…) and present pain intensity (mild, discomforting, distressing, horrible, excruciating)."],
    ["Visual analogue scale (VAS)", "A 100 mm line from 'no pain' to 'worst pain'; the patient marks their pain. Cut-offs: no pain 0–4 mm, mild 5–44, moderate 45–74, severe 75–100. Quick, quantitative and sensitive to change, but lacks detail."],
    ["UAB Pain Behaviour Scale", "A 10-item observational measure: a clinician rates behaviours such as verbal complaints, downtime, facial grimaces, mobility and medication use as 0, ½ or 1 (total out of 10; higher = more pain behaviour). Weakness: relies on the observer's interpretation, and scores don't correlate well with the MPQ – behaviour may not reflect pain felt."],
    ["Pain scales for children", "Faces Pain Scale – Revised (FPS-R): 6 faces from no pain to most pain, for young children. Coloured Analogue Scale (CAS): line from green (no pain) to red (worst)."],
    ["Psychometric measure", "A standardised test or questionnaire that turns a psychological experience (like pain) into a score, e.g. the MPQ."]
  ],
  studies: [],
  ev: {
    s: [["VAS and MPQ give quick, standardised quantitative scores.", "Scores can be compared across patients and over time to see if treatment works."],
        ["The clinical interview gives rich qualitative detail.", "It shows how pain affects this patient's life, helping the doctor tailor treatment."]],
    w: [["Self-report measures are subjective.", "Patients may exaggerate or hide pain; the MPQ needs good vocabulary, so it's hard for children or non-native speakers."],
        ["The UAB relies on an observer.", "The observer may miss or misread behaviours, and some patients hide pain or have been conditioned to show it, so validity is lowered."]]
  },
  ids: [
    { i: "idio", t: "The clinical interview is idiographic: it collects detailed qualitative data on one patient's unique pain. The MPQ, VAS and UAB are nomothetic: standard quantitative measures used on many people, which work for most but miss individual detail." },
    { i: "kids", t: "Brudvik et al. studied 243 children aged 3–15 in pain in an emergency department. Age-appropriate scales (faces for 3–8, VAS/CAS for 9–15) were needed, and parents consented. It showed children's own ratings must be used because adults underestimate them." },
    { i: "app", t: "Emergency departments can make doctors ask children to rate their own pain instead of guessing, so children get proper pain relief (Brudvik: doctors rated 2.3 points lower than children)." }
  ],
  methods: [["Psychometrics / observations", "MPQ is psychometric; UAB is observational. Low correlation between them questions validity."], ["Quantitative vs qualitative", "VAS = quick numbers; interview = detail."]]
},

{ id: "3.3", name: "Managing and controlling pain",
  terms: [
    ["Biochemical – NSAIDs", "Non-steroidal anti-inflammatory drugs (analgesics). They reduce production of prostaglandins, the hormones that cause pain, so less pain is felt. For mild/moderate pain. Risks: indigestion, headaches."],
    ["Biochemical – opioids", "Strong analgesics that bind to opioid receptors in the brain and spinal cord, blocking the pain signal and boosting mood. For acute/severe pain. Risks: addiction, drowsiness, slowed heart rate."],
    ["Attention diversion", "Shifting attention away from the pain onto something else (puzzles, counting, music, a stress ball). The task competes with pain for attention. Needs practice and trial and error; best for mild or moderate pain."],
    ["Non-pain imagery", "Imagining a calm, relaxing scene with all the senses (often guided by an audio recording) instead of focusing on pain. Slows breathing and heart rate and lowers blood pressure. Best for mild or moderate pain."],
    ["Cognitive redefinition", "Replacing threatening, negative thoughts about pain with rational or positive ones. Coping statements stress you can tolerate it ('It hurts but you are in control'); reinterpretative statements remove negative meaning ('It's not the worst thing that could happen'). The cognitive strategy most likely to work for severe pain."],
    ["Acupuncture", "Ancient Asian technique, now used widely in the West: 4–10 fine needles at specific points for 10–30 minutes, over several sessions. Thought to release endorphins and raise serotonin. Mixed evidence – may be placebo – but side effects are extremely rare."],
    ["TENS", "Transcutaneous electrical nerve stimulation: electrodes give a mild tingling current to the painful area. Reduces pain signals to the brain (closing the gate) and may release endorphins. Used for arthritis, sports injuries, childbirth. Safe but limited evidence, and relief only lasts while it's on."]
  ],
  studies: [],
  ev: {
    s: [["Cognitive strategies are cheap, have no side effects and patients can do them alone.", "This avoids addictive opioids and gives patients control."],
        ["Acupuncture and TENS are very safe.", "Even if part of the effect is placebo, there's little harm in trying them."]],
    w: [["Attention diversion and imagery need practice and work less well for severe pain.", "So they may fail when the patient needs them most."],
        ["Evidence for acupuncture and TENS is mixed.", "It's hard to separate a real effect from placebo, and TENS relief is only temporary."]]
  },
  ids: [
    { i: "red", t: "Drugs are reductionist: they treat pain as purely chemical (prostaglandins, opioid receptors). Cognitive strategies are more holistic: they include thoughts, attention and emotion, matching gate control theory." },
    { i: "cult", t: "Acupuncture comes from Asian traditional medicine and is now used in Western cultures; how people express and cope with pain also differs between cultures, so the best treatment may differ." },
    { i: "det", t: "Cognitive strategies support free will: patients choose to redirect attention or change their thoughts to control pain, rather than pain being fixed by biology." },
    { i: "app", t: "Patients can learn non-pain imagery or coping statements to use at home, e.g. after surgery, reducing reliance on addictive painkillers." },
    { i: "idio", t: "Attention diversion needs trial and error to find what works for each person – an idiographic approach – while drug doses are nomothetic, set for the average patient." }
  ],
  methods: [["Objective vs subjective data", "Pain relief is usually measured by subjective self-report ratings, which can be biased."]]
}
]},

{ n: 4, name: "Stress", short: "Stress", subs: [

{ id: "4.1", name: "Sources of stress",
  terms: [
    ["Stress (Selye, 1976)", "'The nonspecific response of the body to any demand.' Can be seen as a physiological response or an emotional reaction to internal and external experiences. Sources: environment, work, life events, personality."],
    ["General Adaptation Syndrome (GAS, Selye 1936)", "Three stages: (1) Alarm – fight or flight; adrenaline and cortisol released, heart rate and breathing rise. (2) Resistance – body tries to repair and return to normal; if stress continues, cortisol and blood pressure stay high (irritability, poor concentration). (3) Exhaustion – after chronic stress the body's resources are drained: fatigue, depression, anxiety and illness."],
    ["Effects of stress on health", "Minor: headaches, insomnia, appetite changes, nausea, heartburn, aches. Chronic: type 2 diabetes, alcohol/substance abuse, high blood pressure (risk of stroke and heart attack), weakened immune system."],
    ["Life events (Holmes and Rahe)", "Big life changes cause stress. From over 5,000 medical records they listed 43 life events that came before illness (the SRRS). Each has life change units (LCUs): death of a spouse 100, holiday 13. A higher total predicts a greater chance of stress-related illness."],
    ["Work stress", "Job strain = high demands + low control. Iso-strain = job strain plus social isolation/lack of support at work. Linked to coronary heart disease (Chandola et al., 2008)."],
    ["Type A personality (Friedman and Rosenman)", "Competitive, time-urgent (impatient, multitasking) and hostile; can't relax without guilt. Linked to stress and heart disease. Type B people are relaxed and easy-going."]
  ],
  studies: [
    { n: "Chandola et al. (2008)", a: "To investigate whether work stress is linked to coronary heart disease (CHD), and how.",
      m: "Longitudinal cohort study (1985–2004) with 7 phases of postal questionnaires and clinical examinations. Job strain questionnaire (demands and control) and iso-strain; cumulative stress scores from phases 1 and 2; health behaviours and biological measures recorded.",
      s: "Over 10,000 male and female civil servants in London, UK.",
      r: "Ages 37–49: significant link between high work stress and CHD; over 50: little or no link. Stressed younger workers ate less fruit and veg, drank more and exercised less; these behaviours explained about 32% of the effect of work stress on CHD.",
      c: "Work stress is a risk factor for CHD in people under 50, working indirectly (unhealthy behaviour) and directly (biological: raised cortisol and blood pressure).",
      hook: ">10,000 civil servants · under 50 at risk · behaviours explain 32%" }
  ],
  ev: {
    s: [["Chandola was a huge longitudinal study.", "Following 10,000+ people for nearly 20 years shows work stress comes before CHD, and CHD events are objective."],
        ["GAS is supported by measurable biology.", "Cortisol, heart rate and blood pressure changes can be measured, so it's scientific."]],
    w: [["Chandola only studied London civil servants.", "Office workers in one city may not represent other jobs or cultures; and job strain was self-reported."],
        ["The SRRS gives everyone the same score for an event.", "It ignores that people react differently (a divorce may be a relief for one person but devastating for another), lowering validity."]]
  },
  ids: [
    { i: "ivs", t: "Type A personality is an individual explanation of stress; work strain (Chandola) and life events (Holmes and Rahe) are situational. Both matter – a Type A person in a high-strain job may be most at risk." },
    { i: "red", t: "GAS reduces stress to a biological response. Chandola is more holistic: it shows stress affects health through behaviour (diet, alcohol, exercise) and biology together." },
    { i: "det", t: "The SRRS is deterministic: a high LCU score predicts illness. But people can choose how to cope (free will), and Chandola shows health behaviours – which people choose – explain about 32% of the effect." },
    { i: "idio", t: "The SRRS and Chandola are nomothetic: general rules from large samples. They can't capture an individual's own appraisal of an event – the same event is a relief for one person and devastating for another." }
  ],
  methods: [["Generalisations", "Chandola's sample is huge but all London civil servants."]]
},

{ id: "4.2", name: "Measures of stress",
  terms: [
    ["Heart rate – pulse oximeter", "A small clip on the finger passes light through blood vessels and shows oxygen saturation and heart rate. Non-invasive and painless. Problem: heart rate also rises with exercise, emotion or health issues, so it isn't stress-specific."],
    ["fMRI", "Functional magnetic resonance imaging tracks changes in oxygenated blood flow (cerebral blood flow, CBF) in the brain: active areas need more oxygen. Scans during stressful tasks are compared with rest. Stress areas: amygdala (threat), hippocampus (memory context), hypothalamus (starts hormone response)."],
    ["Salivary cortisol", "A saliva sample is tested for cortisol, the stress hormone. Cortisol follows a daily (diurnal) cycle and rises about 10 minutes after stress, so samples must be timed carefully; food and caffeine also affect it."],
    ["Self-report – Type A test", "Friedman and Rosenman's questionnaire classifies people as Type A or B, e.g. 'Do you feel guilty if you use spare time to relax?', 'Do you often try to do more than one thing at a time?'"],
    ["Self-report – life events scale (SRRS)", "Holmes and Rahe's 43 life events with LCUs. The person ticks events from the last year; the total LCU score predicts stress-related health breakdown."],
    ["Objective data", "Data not affected by the opinion or feelings of the participant or researcher; usually measured by equipment and quantitative, e.g. cortisol level, heart rate, CBF from fMRI."],
    ["Subjective data", "Data based on a person's own interpretation, e.g. a self-reported stress rating of 1–9."]
  ],
  studies: [
    { n: "Wang et al. (2005)", a: "To measure changes in brain blood flow (CBF) using fMRI during mild-to-moderate psychological stress from maths tasks.",
      m: "Four 8-minute fMRI scans: 1 and 4 rest (baseline); 2 low stress (count backwards from 1,000 aloud); 3 high stress (subtract 13 from 4-digit numbers aloud, pushed to go faster, restart after errors). Salivary cortisol and self-report (1–9 for stress, anxiety, effort, frustration) at entry and after each scan; heart rate by pulse oximeter. All scans 3–5 pm to control the cortisol cycle. Control group scanned without tasks.",
      s: "30 American adults: stress group 23 (mean age 24; 11 female, 12 male), control 7 (mean age 23).",
      r: "The high-stress task raised self-reported stress, anxiety, heart rate and cortisol (cortisol lagged ~10 minutes). Blood flow in the ventral right prefrontal cortex (RPFC) correlated with subjective stress (r = 0.65), cortisol and anxiety, and stayed high after the task. Difficulty and effort were not linked to the RPFC.",
      c: "Psychological stress specifically activates the RPFC (negative emotion, vigilance), and this arousal lasts after the stressor.",
      hook: "30 adults · subtract 13s · RPFC r = 0.65" },
    { n: "Evans and Wener (2007)", a: "To see how crowding on trains affects commuters' stress, using salivary cortisol.",
      m: "Saliva collected at the end of the morning commute and at the same time at home on the weekend (baseline). Distal crowding (density of the whole carriage) vs proximal crowding (density in the person's seat row). Motivation measured by persistence on a proofreading task; mood on two 5-point scales.",
      s: "139 adult commuters travelling by train from New Jersey to Manhattan.",
      r: "Distal crowding had no significant effect. Proximal crowding significantly raised cortisol, lowered proofreading persistence and worsened mood.",
      c: "Stress comes from crowding in the space right around you, not how full the carriage is.",
      hook: "139 commuters · seat-row crowding matters, carriage doesn't" }
  ],
  ev: {
    s: [["Biological measures (cortisol, heart rate, fMRI) are objective and non-invasive.", "They can't be faked or biased by social desirability, and they're safe and ethical to use."],
        ["Self-report is the best way to find out a person's thoughts and feelings.", "Questionnaires reveal causes of stress that biology can't (e.g. life events)."]],
    w: [["Biological measures change for other reasons.", "Cortisol varies across the day and with food or caffeine; heart rate rises with exercise. A high reading may not mean stress, lowering validity."],
        ["Self-report is subjective.", "Type A people may not admit hostility; SRRS relies on remembering past events accurately – both lower validity."]]
  },
  ids: [
    { i: "app", t: "Accurate measures help doctors and employers spot chronic stress and choose treatment – e.g. cortisol tests to check whether a stress programme works, or the SRRS to identify at-risk patients." },
    { i: "idio", t: "Questionnaires like the SRRS are nomothetic: everyone gets the same LCU for an event. A clinical conversation would be more idiographic, capturing how stressful an event is for that person." },
    { i: "cult", t: "SRRS events and their LCUs were based on American medical records; events like a mortgage or Christmas may have different stress values in other cultures." }
  ],
  methods: [["Questionnaires / psychometrics", "Standardised, quick, quantitative, but social desirability."], ["Validity / reliability", "Wang controlled time of day (3–5 pm) for cortisol, improving validity."]]
},

{ id: "4.3", name: "Managing stress", key: "bridge",
  terms: [
    ["Biofeedback", "Sensors on the body monitor a function (muscle tension, heart rate) and give real-time feedback (a tone or screen display). The person learns to consciously control it, e.g. relaxing muscles or slowing breathing. Trained by a specialist first, then practised alone. Benefits: lower pain, blood pressure and anxiety."],
    ["Relaxation", "Focusing on muscle groups – tensing, holding, then slowly releasing – plus slow, deep breathing. This leads to a calmer state and less tension (McLean, 1986)."],
    ["Imagery", "Imagining a peaceful, safe place (real or imagined) in as much detail as possible, using all the senses, with eyes closed. Combined with relaxation it reduces stress (Lyles et al., 1982)."],
    ["Stress inoculation training (SIT)", "A cognitive-behavioural therapy by Meichenbaum: people practise coping skills against increasing levels of stress over 8–40 weekly sessions, like a vaccine for stress."],
    ["SIT phase 1 – Conceptualisation", "Client and therapist identify the sources of stress and current coping; the therapist helps reframe stressors as problems that can be solved and work out which parts can and can't be changed."],
    ["SIT phase 2 – Skills acquisition and rehearsal", "Learning coping skills tailored to the person – problem-solving, relaxation, mindfulness, diversion – practised first in therapy."],
    ["SIT phase 3 – Application and follow-through", "Using the skills in gradually more stressful real situations, helped by visualisation and role-play, building confidence for future stressors."]
  ],
  studies: [
    { n: "Budzynski et al. (1969)", a: "To test whether biofeedback helps people relax the forehead muscle, which is very hard to relax deeply.",
      m: "Lab experiment. Participants lay with eyes closed trying to relax their forehead over 20 one-minute trials per session (sessions 1–3 days apart, same time of day). Randomly assigned to: feedback (tone pitch fell as tension fell), irrelevant feedback (constant low tone, told it would help) or no feedback (silence). Muscle tension measured by an analogue monitor.",
      s: "A small group of adult volunteers randomly allocated to 3 conditions.",
      r: "Mean tension: feedback group −50%, no feedback −24%, irrelevant feedback +28%. One irrelevant-feedback participant later given real feedback cut tension by 60% within 3 sessions.",
      c: "Biofeedback significantly reduces muscle tension, from the first session, more than relaxing alone.",
      hook: "−50% / −24% / +28% · crossover −60% in 3 sessions" }
  ],
  ev: {
    s: [["Relaxation and imagery are cheap and can be done at home with a tape; once trained, biofeedback can be practised alone without equipment or an expert.", "So they are practical for many patients (Budzynski: 50% drop in tension with feedback)."],
        ["SIT is tailored to the person and teaches several skills.", "Skills last a lifetime and can be used on future stressors."]],
    w: [["SIT and biofeedback need time, specialists and equipment at first.", "This makes them costly and harder to access."],
        ["SIT relies on the person being willing and able to change their thinking.", "So it doesn't work for everyone."]]
  },
  ids: [
    { i: "app", t: "Hospitals can give cancer patients relaxation and imagery tapes during treatment (Bridge et al.), and employers can offer SIT for workplace stress such as deadlines." },
    { i: "ivs", t: "Bridge et al. found women aged 55+ benefited more and women with high initial anger benefited less, so individual differences affect how well stress management works, not just the technique." },
    { i: "det", t: "These techniques show free will: people can learn to control their own stress response (biofeedback, imagery), rather than stress being determined by biology or the situation." }
  ],
  methods: [["Ethics", "Bridge's control group's mood worsened – risk of harm by withholding a helpful treatment."], ["Generalisations", "Bridge: women under 70 at one London hospital only."]]
}
]},

{ n: 5, name: "Health promotion", short: "Health promotion", subs: [

{ id: "5.1", name: "Strategies for promoting health",
  terms: [
    ["Fear arousal", "Scaring people about the consequences of unhealthy behaviour so they change it. Too much fear can backfire: people feel threatened and become defensive (deny or ignore the message)."],
    ["Providing information", "Giving clear knowledge and skills so people can improve their own health, e.g. leaflets, a self-help manual or an app. Example: Lewin et al.'s Heart Manual for heart-attack patients."]
  ],
  studies: [
    { n: "Janis and Feshbach (1953)", a: "To investigate the effects of fear appeals in a group communication, and possible negative effects from defensive reactions.",
      m: "Lab experiment. Three groups heard a recorded illustrated lecture on dental hygiene, the same length, speaker and advice; only the fear level differed. Strong: painful consequences, personal threat ('this could happen to you'), 11 very graphic photos. Moderate: milder, factual, 9 photos. Minimal: hardly any consequences, X-rays and diagrams, no realistic photos. Control: similar lecture on a different topic. Questionnaires 1 week before, immediately after and 1 week later, including a 'counter-propaganda' paragraph saying toothbrush type doesn't matter.",
      s: "200 high school students (USA); groups matched on age, sex, education and IQ.",
      r: "Strong fear caused the most immediate concern (7.8/10 vs moderate 6.6 vs minimal 5.9) but the least change in teeth-cleaning; the minimal group improved significantly more (net change about 36% vs 22% moderate vs 8% strong) and resisted the counter-propaganda most.",
      c: "Minimal fear is most effective for lasting change; strong fear arouses defensive reactions that make people ignore the advice.",
      hook: "200 students · strong fear = most worry, least change · minimal wins" },
    { n: "Lewin et al. (1992)", a: "To see whether giving information (a self-help manual) improves recovery after a heart attack.",
      m: "Field experiment. 3 days after a heart attack patients were assigned blind, stratified by age, social class and distress. Experimental: Heart Manual (6 weekly sections: education, exercise, stress management, self-help for psychological problems) introduced by a facilitator. Control: same facilitator time plus standard leaflets. Phone/visit contacts at 1, 3 and 6 weeks. Anxiety, depression and psychological health measured by questionnaire at 6 weeks, 6 months and 1 year; GP contacts and readmissions recorded.",
      s: "190 patients admitted to hospital with a confirmed heart attack (myocardial infarction).",
      r: "Anxiety fell significantly more in the manual group at 6 weeks and 1 year; depression differed only at 6 weeks. Fewer manual patients were 'cases' of poor psychological health at 6 weeks, 6 months and 1 year. Control patients visited the GP and were readmitted more in the first 6 months.",
      c: "Providing information plus self-help improves psychological recovery and reduces use of health services.",
      hook: "190 heart-attack patients · manual beats leaflets · fewer GP visits" }
  ],
  ev: {
    s: [["Lewin was longitudinal (to 1 year) with blind, stratified allocation and objective GP records.", "We know effects lasted, groups were comparable, and some data weren't self-report."],
        ["Janis and Feshbach standardised the lecture (same speaker, length, advice).", "So fear level was the only difference, making it a valid comparison."]],
    w: [["Janis and Feshbach measured behaviour by self-report, after only 1 week.", "Students may have claimed better brushing to please researchers, and long-term effects are unknown."],
        ["Ethics: the strong fear group saw graphic images; Lewin's control group got less help.", "Participants may have been distressed or disadvantaged."]]
  },
  ids: [
    { i: "ivs", t: "The fear message is situational, but how people react is individual: some become defensive while others are motivated. So a fear campaign won't work the same for everyone." },
    { i: "cult", t: "Janis and Feshbach studied American students in 1953. Attitudes to fear and to graphic images (now common on cigarette packets) may differ across cultures and eras." },
    { i: "app", t: "Health campaigns should use minimal, factual messages and practical information (like the Heart Manual) rather than shock tactics." }
  ],
  methods: [["Longitudinal studies", "Lewin followed patients for a year; Janis and Feshbach only a week."], ["Objective vs subjective", "Lewin's GP visits are objective; most measures were self-report."]]
},

{ id: "5.2", name: "Schools and worksites",
  terms: [
    ["Schools and healthy eating", "Start young: Krebs-Smith et al. (1995) found eating fruit and vegetables as a child is one of the strongest predictors of eating them as an adult. Schools reach all children through lessons, school dinners and lunchbox guidance. Simply informing children has limited success (Contento et al., 1992)."],
    ["Taste exposure", "The more often a child tastes a food, the more likely they are to like it."],
    ["Modelling", "Children imitate models they like or admire, of the same age or slightly older, who are rewarded; several models work better than one (Birch, 1980). E.g. the Food Dudes."],
    ["Rewards", "Work best when desirable, achievable, clearly linked to the behaviour and high status. Risk: rewards can reduce intrinsic motivation, and 'eat your vegetables to get pudding' teaches that pudding is better."],
    ["Worksites and health and safety", "Even in dangerous jobs staff don't always put safety first. Ways to promote safety: a token economy (Fox et al.), safety training and information, signs plus feedback on injury rates, or a minimal factual fear appeal."],
    ["Token economy", "Behaviour therapy: tokens (secondary reinforcers) are given for the target behaviour and swapped for goods people want (primary reinforcers)."]
  ],
  studies: [
    { n: "Tapper et al. (2003)", a: "To review the Bangor Food Research Unit's Food Dudes programme (taste exposure, peer modelling, rewards) for raising children's fruit and vegetable intake.",
      m: "Series of studies. Home: 5–6-year-old fussy eaters tried 4 procedures (presentation only, rewarded taste exposure, peer modelling, rewards + modelling), for fruit then vegetables; Food Dudes video – older children who gain superpowers from fruit and veg and fight the Junk Punks – and stickers/pens as rewards. Nursery (2–4 years) with cartoon characters. Schools (4–11 years, 3 schools): 16-day main phase (videos, rewards, home packs, staff info) then maintenance phase (no videos, occasional rewards), with fruit and veg offered alongside crisps and chocolate.",
      s: "Fussy eaters aged 5–6 at home; nursery children aged 2–4; children aged 4–11 in three schools.",
      r: "Home: with modelling + rewards fruit rose from 4% to 100% and vegetables from 1% to 83%, maintained 6 months later. Presentation alone had no effect. Nursery: vegetables 34% → 87% at 15-month follow-up. Schools: fruit 28% → 59%, vegetables 8% → 32%, in all schools, ages and both sexes; parents reported increases at home.",
      c: "Peer modelling plus rewards is very effective and lasting because repeated tasting creates liking, school culture reinforces eating fruit and veg, and children see themselves as 'fruit and veg eaters'. Rolled out across UK schools.",
      hook: "Food Dudes · fruit 4% → 100% · veg 1% → 83%" },
    { n: "Fox et al. (1987)", a: "To see whether a token economy reduces injuries at two dangerous open-pit mines.",
      m: "Field study over more than 10 years. Workers earned trading stamps (tokens) each month without a lost-time injury; bonus stamps if their whole supervisor group was injury-free; extra stamps for safety suggestions. An injury cost stamps for 1–6 months (also for equipment damage). Stamps were exchanged for household goods. Workers were grouped by hazard (office staff → electricians and fuel workers). Measured injury frequency, days lost and costs vs benefits.",
      s: "Employees (management, clerical, operators) at two US open-pit mines with above-average injury rates in the previous 5 years.",
      r: "Both mines had large reductions in lost-time injuries and days lost. Days lost fell to a quarter of the national average at one mine and a twelfth at the other. Savings far outweighed the cost of tokens.",
      c: "Token economies improve workplace safety and can be kept up for many years.",
      hook: "2 mines · 10+ years · days lost → ¼ and 1/12 of national average" }
  ],
  ev: {
    s: [["Both are longitudinal and in real settings.", "Fox ran over 10 years and Tapper followed children up, so effects lasted and have high ecological validity."],
        ["Objective outcomes: injury records and measured food eaten.", "Not reliant on self-report, so more valid."]],
    w: [["Fox: workers might hide injuries to keep their stamps; only 2 mines, mostly male.", "Lowers validity and generalisability."],
        ["Tapper: rewards may reduce intrinsic motivation, and children can't fully consent.", "Eating may drop when rewards stop; ethical concerns with children."]]
  },
  ids: [
    { i: "kids", t: "Tapper studied children as young as 2; they can't give informed consent, so parents and schools consented. Using rewards to change children's behaviour raises ethical questions but healthy habits start in childhood." },
    { i: "app", t: "Schools can use Food Dudes-style videos and rewards (rolled out across the UK), and hazardous workplaces can use token economies to cut injuries." },
    { i: "ivs", t: "Both studies change the situation (rewards, school culture, tokens) rather than individuals' personalities, showing behaviour can be shaped by situational reinforcement." },
    { i: "det", t: "Token economies and rewards are based on behaviourism, which sees behaviour as determined by reinforcement – workers stay safe because they're rewarded, not by free choice." }
  ],
  methods: [["Experiments", "Tapper's home study compared conditions (presentation only had no effect)."], ["Longitudinal", "Fox 10+ years; Tapper 6–15 month follow-ups."]]
},

{ id: "5.3", name: "Individual factors in changing health beliefs", key: "shoshani",
  terms: [
    ["Unrealistic optimism", "An error in judgement: believing bad things are less likely to happen to you than to others (and good things more likely). It makes people ignore health advice ('it won't happen to me')."],
    ["Positive psychology", "The scientific study of what makes life worth living – happiness, strengths and well-being – instead of only fixing problems and disorders. Seligman (2004) calls it the study of three happy lives."],
    ["The Pleasant Life", "Positive emotions about the past (contentment, satisfaction), present (joy, pleasure) and future (optimism, hope). Techniques: gratitude, savouring, mindfulness, disputing catastrophic thoughts."],
    ["The Good Life", "Using your positive traits – strengths and virtues – to get gratification and 'flow', not just fleeting pleasure. Strengths found with the VIA questionnaire."],
    ["The Meaningful Life", "Using your strengths to serve something larger than yourself – positive institutions such as family, community or democracy – giving belonging and purpose."],
    ["Positive psychology in schools", "Teaching well-being alongside academics, e.g. gratitude lists, discussing strengths, stories and activities (Shoshani and Steinmetz, 2014)."]
  ],
  studies: [
    { n: "Weinstein (1980)", a: "To test whether people believe negative events are less likely and positive events more likely to happen to them than to others, and what factors affect this (desirability, probability, experience, controllability, stereotype).",
      m: "Study 1: students rated their chances of 18 positive and 24 negative events (e.g. owning a home, living past 80; heart attack before 40, being fired) compared with other students of the same sex, from '100% less' to '5 times average'. A different group rated each event's controllability, desirability, probability, experience and stereotype. Study 2: participants listed factors affecting their own chances; the experimental group then read 5 other people's lists before judging, control 1 listed their own but saw no others, control 2 judged first and listed afterwards.",
      s: "College students at Cook College, USA; Study 2 used 120 females.",
      r: "Study 1: positive events rated 15.4% above average, negative events 20.4% below – unrealistic optimism. More optimism for controllable negative events and stereotyped ones; less for events they had experienced. Study 2: reading others' lists significantly reduced optimism for negative events, but did not remove it.",
      c: "Unrealistic optimism is common and partly comes from an inaccurate view of other people's risk; showing people others' risk factors reduces it.",
      hook: "+15.4% positive · −20.4% negative · others' lists reduce it" },
    { n: "Seligman (2004)", a: "To find whether the science of positive psychology can lead to happiness.",
      m: "Report based on an annual positive psychology seminar at the University of Pennsylvania: students introduced themselves and classmates listened for each other's strengths and virtues; topics covered the three lives and research findings.",
      s: "Students on Seligman's course at the University of Pennsylvania, USA.",
      r: "Findings discussed: depressive realism (happy people may be less accurate); the richest people are no happier than average; a 'set range' for positive emotion – about 50% inherited, so lottery winners and paraplegics return to their usual happiness within a year; Vaillant's Harvard study found education and income made little difference to life satisfaction.",
      c: "Happiness can be increased by using the three lives; education is valuable if it teaches positive psychology.",
      hook: "3 lives: Pleasant · Good · Meaningful · ~50% inherited" }
  ],
  ev: {
    s: [["Weinstein used standard rating scales and control groups (Study 2).", "Quantitative, comparable data and a clear cause: reading others' lists reduced optimism."],
        ["Shoshani and Steinmetz used a matched control school over 2 years.", "Comparison with similar students over time increases validity."]],
    w: [["Weinstein used only American college students.", "Young students may be more optimistic than older people, so results may not generalise."],
        ["Positive psychology relies on self-report and Western ideas of happiness.", "Social desirability and cultural bias may lower validity."]]
  },
  ids: [
    { i: "idio", t: "Weinstein is nomothetic: average comparative judgements of many students give a general law of unrealistic optimism. Seligman's strengths work is more idiographic: each person discovers their own unique signature strengths (VIA)." },
    { i: "cult", t: "Shoshani and Steinmetz studied mostly Jewish students in Israel; Weinstein and Seligman studied American students. Ideas of happiness and optimism are individualist and Western, so results may differ in collectivist cultures." },
    { i: "det", t: "Positive psychology supports free will: people can choose to practise gratitude or use strengths. But Seligman says about 50% of happiness is inherited (a set range), which is deterministic." },
    { i: "ivs", t: "Unrealistic optimism is an individual factor; but Shoshani found situational factors too – low-income and single-parent students started with worse mental health." }
  ],
  methods: [["Psychometrics", "Shoshani used BSI, Rosenberg self-esteem, LOT-R etc. – standardised but self-report."], ["Generalisations", "Two Israeli schools; American students."]]
}
]}
);
