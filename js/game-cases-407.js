/* Clinical Quest cases, set 407 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — cancer and palliative
   services (batch 2, set 7). A palliative service that withholds morphine and forgets laxatives, a breast clinic
   that excises lumps before imaging, OPDs that give months of antacids to people losing weight, a colorectal pathway
   that gives iron without a cause, and district hospitals waiting for a blood count before treating chemotherapy
   fever. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Palliative care ===================== */
  add({
    id: "hod-palliative-morphine-titration-laxative-last-days", chapter: "palliative-care", chapterTitle: "Palliative and end-of-life care",
    title: "Afraid of morphine", teaser: "Your palliative review: doctors withhold morphine from dying cancer patients 'so it doesn't hasten death', fentanyl patches are started for uncontrolled pain, nobody prescribes laxatives, a dying man with noisy breathing was given IV fluids that made it worse, and bad news is given in corridors. Families want to take patients home for rituals but no plan is made.", specialty: "Palliative care / Leadership", hue: 280, level: 3, diff: 5, band: 7,
    badge: "Morphine Needs a Laxative", diagnosis: "Palliative care service gaps",
    patient: "A hospital's palliative care", setting: "Regional referral hospital",
    vitals: { "Morphine withheld": "common", "Laxatives with opioids": "rarely", "Fentanyl for uncontrolled pain": "yes", "Bad news in corridors": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every day of untreated suffering is a day the patient doesn't get back." },
    objectives: [
      { t: "Pain control", stages: [3, 4] },
      { t: "Last days", stages: [5] },
      { t: "Communication and home", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "opioid", t: "Withholding, mis-titrating or unsupported opioids." },
      { id: "talk", t: "Poor communication or end-of-life harms." }
    ],
    intro: "<p><b>A palliative service</b> afraid of morphine, without laxatives, breaking bad news in corridors.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why is morphine withheld?", a: "<b>'It might hasten death'; 'he'll become addicted'.</b>", k: "key", min: 1, why: "Titrated doses are safe; withholding causes needless suffering.", sec: "pearls" },
        { t: "The noisy breathing", a: "<b>Dying man with death rattle given IV fluids; secretions worsened; family distressed.</b>", k: "key", min: 1, why: "IV fluids in the last hours worsen secretions.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug charts", a: "<b>Fentanyl patch started in a man with uncontrolled pain; morphine patients with no laxative, constipated.</b>", k: "key", min: 1, why: "Titrate oral morphine first; always prescribe a laxative.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Place of death and family wishes", tier: 1, tat: 60, a: "<b>Most wanted to die at home with rituals; most died in hospital without a plan.</b>", k: "key", why: "Plan early for home death.", sec: "glance" }
      ] },
      { type: "choose", tag: "Start", q: "Starting morphine for cancer pain?", sec: "glance",
        teach: "Start 20–30 mg oral morphine a day (e.g. 5 mg every 4 hours) with 5 mg rescue doses; titrate. Always a regular laxative. Fentanyl patch cannot be titrated quickly — oral morphine first. Total pain: physical, psychological, social, spiritual.",
        options: [
          { t: "Oral morphine 5 mg every 4 hours with 5 mg rescue doses, a regular laxative, and assessment of total pain", ok: true, why: "Titrated morphine is safe and effective; laxatives prevent near-universal constipation.", ref: "WHO; palliative-care chapter" },
          { t: "Fentanyl patch for uncontrolled pain", ok: false, harm: 15, pit: "opioid", why: "Patches cannot be titrated quickly." },
          { t: "Morphine 50 mg every 4 hours to start", ok: false, harm: 25, pit: "opioid", why: "Tenfold the 5 mg starting dose." },
          { t: "Withhold morphine in case it hastens death", ok: false, harm: 20, pit: "opioid", why: "Titrated doses are safe; withholding causes suffering." }
        ] },
      { type: "choose", tag: "Titrate", q: "On morphine 5 mg 4-hourly; four 5 mg rescues yesterday. New dose?", sec: "scenarios",
        teach: "Total 24 h = 30 + 20 = 50 mg → about 8 mg every 4 hours (7.5 mg, or 10 mg if still poorly controlled) or ER 25 mg twice daily; rescue = one 4-hourly dose (1/6 rule).",
        options: [
          { t: "Total 50 mg a day → 7.5–10 mg every 4 hours (or ER 25 mg twice daily) with rescue equal to one 4-hourly dose", ok: true, why: "Adding rescues into the regular dose controls pain steadily.", ref: "palliative-care chapter (1/6 rule)" },
          { t: "Keep 5 mg 4-hourly and more rescues", ok: false, harm: 15, pit: "opioid", why: "Without titration, pain stays uncontrolled." },
          { t: "80 mg every 4 hours", ok: false, harm: 25, pit: "opioid", why: "That is tenfold the 8 mg 4-hourly dose." },
          { t: "Switch to a fentanyl patch now", ok: false, harm: 15, pit: "opioid", why: "Titrate with oral morphine before any patch." }
        ] },
      { type: "choose", tag: "Last days", multi: true, q: "Last days — select all.", sec: "glance",
        teach: "Death rattle: explain it is not choking; reposition; glycopyrrolate 0.2 mg SC or hyoscine; stop parenteral hydration. Restlessness: midazolam SC; delirium: haloperidol. Confused and twitching on morphine: opioid toxicity — check kidneys, reduce dose.",
        options: [
          { t: "Death rattle: explain, reposition, glycopyrrolate 0.2 mg SC, and stop IV fluids", ok: true, why: "IV fluids worsen secretions in the last hours.", ref: "STG; palliative-care chapter" },
          { t: "Restlessness: midazolam SC; delirium: haloperidol", ok: true, why: "These relieve distress in the dying.", ref: "palliative-care chapter" },
          { t: "Confusion and twitching on morphine: check kidney function and reduce the dose", ok: true, why: "These are opioid toxicity signs.", ref: "palliative-care chapter" },
          { t: "IV fluids for every dying patient", ok: false, harm: 15, pit: "talk", why: "IV fluids worsen secretions in the dying." }
        ] },
      { type: "choose", tag: "Bad news", q: "How should bad news be given?", sec: "glance",
        teach: "In person, private, sitting down, with family, in small chunks — SPIKES. Corridor or phone: distress and mistrust.",
        options: [
          { t: "In person, privately, seated, with family, in small chunks (SPIKES)", ok: true, why: "Reduces distress and builds trust.", ref: "palliative-care chapter" },
          { t: "In the corridor on the ward round", ok: false, harm: 15, pit: "talk", why: "Causes distress and mistrust." },
          { t: "By phone to save time", ok: false, harm: 15, pit: "talk", why: "Bad news should be given in person." },
          { t: "Tell the family but hide it from the patient by default", ok: false, harm: 10, pit: "talk", why: "Explore what the patient wants to know." }
        ] },
      { type: "choose", tag: "Home", q: "A family wants their dying father home for rituals.", sec: "glance",
        teach: "Many wish to die at home with rituals — plan early. Family caregivers need to understand the illness, manage symptoms, give personal care and know what to expect. NEML: morphine tablets, ER tablets, injection, fentanyl patches. Normal grief: listen, normalise, support.",
        options: [
          { t: "Plan early: teach the family symptom care and what to expect, send oral or SC medicines with instructions, link to the local health team", ok: true, why: "A planned home death honours wishes and controls symptoms.", ref: "palliative-care chapter" },
          { t: "Keep him in hospital", ok: false, harm: 10, pit: "talk", why: "Ignores his and the family's wishes." },
          { t: "Discharge without medicines", ok: false, harm: 20, pit: "opioid", why: "Symptoms will be uncontrolled at home." },
          { t: "Refer the family for counselling at once after death", ok: false, harm: 5, why: "Normal grief needs listening and support; counselling only if needed." }
        ] }
    ],
    debrief: `<ul><li>Oral morphine <b>5 mg 4-hourly + 5 mg rescues</b>, titrate; <b>always a laxative</b>; no fentanyl patch for uncontrolled pain.</li>
      <li>1/6 rule: 50 mg/day → 7.5–10 mg 4-hourly or ER 25 mg BD; rescue = one 4-hourly dose.</li>
      <li>Last days: glycopyrrolate, midazolam, haloperidol; <b>stop IV fluids</b> with death rattle.</li>
      <li>SPIKES in person; plan early for home death with rituals.</li></ul>`
  });

  /* ===================== 2. Breast clinic ===================== */
  add({
    id: "hod-breast-clinic-triple-assessment-no-excision-tamoxifen", chapter: "breast-cancer-adult", chapterTitle: "Breast Cancer — Adults",
    title: "Excise it and see", teaser: "Your breast clinic audit: lumps excised in OPD 'to see what it is', with no receptor results; biopsies taken before imaging; a 28-year-old reassured without an ultrasound who returned a year later with stage 3 cancer; full staging CT for every early cancer; and hormone-positive women stopping tamoxifen after a year when supply ran out.", specialty: "Surgery / Oncology / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "Triple Assessment, Not Excision", diagnosis: "Breast diagnostic pathway failures",
    patient: "A breast clinic", setting: "JDWNRH and referral clinics",
    vitals: { "Excision for diagnosis": "common", "Biopsy before imaging": "yes", "Young woman reassured": "1 late", "Tamoxifen stopped": "after 1 year" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every misstep delays curable cancers or spoils staging." },
    objectives: [
      { t: "Triple assessment", stages: [3, 4] },
      { t: "Staging and treatment", stages: [5, 6] },
      { t: "Hormone therapy supply", stages: [7] }
    ],
    pitfalls: [
      { id: "excise", t: "Excision or biopsy before imaging, or reassurance by age." },
      { id: "tam", t: "Stopping hormones early or over-staging." }
    ],
    intro: "<p><b>A breast clinic</b> excising lumps, biopsying before imaging and losing tamoxifen supply.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The young woman reassured", a: "<b>28 years, 2 cm lump, 'too young for cancer'; no ultrasound; returned with stage 3.</b>", k: "key", min: 1, why: "Reassuring a young woman with a lump delays diagnosis.", sec: "pearls" },
        { t: "Excisions in OPD", a: "<b>Lumps excised without imaging or core biopsy; no ER/PR/HER2.</b>", k: "key", min: 1, why: "Excision spoils staging, receptor testing and conservation.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Process", a: "<b>Core biopsies taken before the ultrasound; haematomas obscuring scans.</b>", k: "key", min: 1, why: "Image first; a haematoma obscures the scan.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Hormone therapy continuity", tier: 1, tat: 60, a: "<b>Many stopped tamoxifen at 1–2 years during stock-outs.</b>", k: "key", why: "At least 5 years is needed.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Triple", q: "What is the assessment for a breast lump?", sec: "glance",
        teach: "Triple assessment: clinical exam + imaging (ultrasound under 30; mammography ± ultrasound at 30+) + core needle biopsy with ER, PR, HER2. Do not excise for diagnosis or biopsy before imaging.",
        options: [
          { t: "Examination, then imaging (ultrasound under 30; mammography ± ultrasound at 30+), then core biopsy with ER, PR and HER2", ok: true, why: "Triple assessment diagnoses accurately and preserves treatment options.", ref: "ICMR; breast-cancer-adult chapter" },
          { t: "Excise to see what it is", ok: false, harm: 20, pit: "excise", why: "Spoils staging, receptors and conservation." },
          { t: "Biopsy first, then image", ok: false, harm: 15, pit: "excise", why: "Haematoma obscures the scan." },
          { t: "Reassure women under 30", ok: false, harm: 20, pit: "excise", why: "Young women still need ultrasound ± biopsy." }
        ] },
      { type: "choose", tag: "Already excised", q: "A lump was excised elsewhere with no receptor results.", sec: "scenarios",
        teach: "Get the report and blocks; re-image; revision excision or mastectomy and axillary surgery as needed.",
        options: [
          { t: "Obtain the report and blocks for receptors, re-image, and plan revision or mastectomy with axillary surgery as needed", ok: true, why: "Recovers the missing information for treatment planning.", ref: "breast-cancer-adult chapter" },
          { t: "Start chemotherapy without receptors", ok: false, harm: 15, pit: "excise", why: "Receptors guide treatment." },
          { t: "Assume cure since it was removed", ok: false, harm: 20, pit: "excise", why: "Margins and axilla are unknown." },
          { t: "Tamoxifen for everyone", ok: false, harm: 15, why: "Only for hormone-positive disease." }
        ] },
      { type: "choose", tag: "Stage", q: "Staging scans?", sec: "pearls",
        teach: "Full staging scans for every early cancer: cost, delay, false positives — only from stage 2B. Early: surgery then chemo/radio/hormones by stage and receptors. Refuses mastectomy: conservation needs radiotherapy and follow-up; consider neoadjuvant chemotherapy.",
        options: [
          { t: "Full staging scans only from stage 2B", ok: true, why: "Avoids cost, delay and false positives in early cancer.", ref: "ICMR; breast-cancer-adult chapter" },
          { t: "CT for every early cancer", ok: false, harm: 10, pit: "tam", why: "Cost, delay and false positives." },
          { t: "No staging ever", ok: false, harm: 15, why: "Stage 2B and above need staging." },
          { t: "PET for all", ok: false, harm: 10, pit: "tam", why: "Unneeded and unavailable." }
        ] },
      { type: "choose", tag: "Refusal", q: "A woman refuses mastectomy.", sec: "scenarios",
        teach: "Explain breast conservation needs radiotherapy and follow-up; consider neoadjuvant chemotherapy. Involve family if beliefs (e.g. 'nerve problem') delay assessment.",
        options: [
          { t: "Explain conservation needs radiotherapy and follow-up, and consider neoadjuvant chemotherapy", ok: true, why: "Respects her choice while keeping treatment curative.", ref: "breast-cancer-adult chapter" },
          { t: "Discharge her", ok: false, harm: 20, why: "Leaves a curable cancer untreated." },
          { t: "Insist on mastectomy or nothing", ok: false, harm: 15, why: "Breast conservation is a real alternative." },
          { t: "Offer lumpectomy without radiotherapy", ok: false, harm: 15, why: "Conservation needs radiotherapy." }
        ] },
      { type: "choose", tag: "Hormones", q: "Tamoxifen supply runs out. What does the department do?", sec: "glance",
        teach: "Hormone-positive: tamoxifen or an aromatase inhibitor for at least 5 years. NEML 2025 lists no tamoxifen or aromatase inhibitor — check supply for every hormone-positive patient; arrange supply through the oncology unit; don't leave untreated.",
        options: [
          { t: "Arrange supply through the oncology unit for at least 5 years, and flag the NEML gap", ok: true, why: "Stopping at 1–2 years causes recurrence.", ref: "breast-cancer-adult chapter" },
          { t: "Stop tamoxifen until stock returns", ok: false, harm: 20, pit: "tam", why: "Stopping tamoxifen early leads to recurrence." },
          { t: "Two years is enough", ok: false, harm: 20, pit: "tam", why: "Hormone therapy needs at least 5 years." },
          { t: "Swap to chemotherapy", ok: false, harm: 10, pit: "tam", why: "Hormone therapy is the indicated treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Triple assessment</b>: exam + imaging (US <30, mammo ± US ≥30) + core biopsy with ER/PR/HER2.</li>
      <li>Never excise for diagnosis; <b>image before biopsy</b>; don't reassure by age.</li>
      <li>Staging scans from stage 2B; conservation needs radiotherapy.</li>
      <li>Tamoxifen/AI <b>≥5 years</b> — NEML lists neither; arrange supply.</li></ul>`
  });

  /* ===================== 3. Cancer warning signs ===================== */
  add({
    id: "hod-cancer-warning-endoscopy-haematuria-pmb-safetynet", chapter: "cancer-warning-adult", chapterTitle: "Cancer Warning Signs & Early Referral — Adults",
    title: "Months of antacids", teaser: "Your cancer registry review found most stomach and oesophageal cancers arrived after months of antacids despite weight loss and swallowing trouble; a 52-year-old had visible haematuria treated as UTI three times; post-menopausal bleeding was dismissed; and a doma chewer's 5-week mouth ulcer got mouthwash. Stomach cancer rates in Bhutan are among the highest of registries compared.", specialty: "General medicine / Oncology / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "Weight Loss Is Not Gastritis", diagnosis: "Late cancer diagnosis from missed warning signs",
    patient: "OPDs across a dzongkhag", setting: "District hospital and BHUs",
    vitals: { "Months of antacids": "typical", "Haematuria as UTI": "3 times", "PMB dismissed": "yes", "Mouth ulcer 5 weeks": "mouthwash" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each month of delay moves cancers from curable to incurable." },
    objectives: [
      { t: "Upper GI alarms", stages: [3] },
      { t: "Bleeding and lumps", stages: [4, 5] },
      { t: "Referral systems", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "symptom", t: "Treating alarm symptoms symptomatically." },
      { id: "nonet", t: "No safety-net or follow-up." }
    ],
    intro: "<p><b>Late cancers</b> after months of antacids, repeated 'UTI' treatment and ignored bleeding.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Typical stomach cancer story", a: "<b>58-year-old, dyspepsia and 8 kg weight loss; antacids for 6 months; inoperable at endoscopy.</b>", k: "key", min: 1, why: "Weight loss with dyspepsia at 55+ needs endoscopy.", sec: "glance" },
        { t: "The haematuria", a: "<b>52-year-old man, visible haematuria; three courses of antibiotics; bladder cancer found late.</b>", k: "key", min: 1, why: "Visible haematuria at 45+ needs referral.", sec: "pearls" }
      ] },
      { type: "exam", q: "Look at referral notes.", hint: "Each step takes about 1 minute.", items: [
        { t: "Referral letters", a: "<b>Routine referrals with no 'suspected cancer' label; results not followed up.</b>", k: "key", min: 1, why: "Same-day referral notes should name suspected cancer.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Stage at diagnosis", tier: 1, tat: 60, a: "<b>Most stomach and oesophageal cancers stage 3–4.</b>", k: "key", why: "Late diagnosis drives mortality.", sec: "glance" }
      ] },
      { type: "choose", tag: "Upper GI", q: "Who needs endoscopy?", sec: "glance",
        teach: "Dysphagia at any age, or ≥55 with weight loss + dyspepsia/reflux/upper abdominal pain → endoscopy. NICE triggers are a minimum; with high stomach/oesophageal cancer rates, many clinicians in Bhutan endoscope earlier.",
        options: [
          { t: "Dysphagia at any age, or 55+ with weight loss and dyspepsia — with a lower threshold in Bhutan given high rates", ok: true, why: "Alarm features need endoscopy, not antacids.", ref: "NICE NG12; cancer-warning-adult chapter" },
          { t: "Antacids for 6 months first", ok: false, harm: 20, pit: "symptom", why: "Misses stomach and oesophageal cancer." },
          { t: "Endoscopy only if vomiting blood", ok: false, harm: 20, pit: "symptom", why: "Haematemesis is far too late a trigger." },
          { t: "Dysphagia only in over-60s", ok: false, harm: 15, pit: "symptom", why: "Dysphagia at any age needs endoscopy." }
        ] },
      { type: "choose", tag: "Bleeding", multi: true, q: "Bleeding triggers — select all.", sec: "glance",
        teach: "Haemoptysis ≥40; visible haematuria ≥45; post-menopausal bleeding ≥55; rectal bleeding with other symptoms. Haemoptysis at 45 AFB-negative: CXR ± CT for lung cancer as well as TB.",
        options: [
          { t: "Visible haematuria at 45+ — refer, don't treat as UTI repeatedly", ok: true, why: "Bladder and kidney cancer present this way.", ref: "NICE NG12" },
          { t: "Post-menopausal bleeding at 55+ — refer", ok: true, why: "Endometrial cancer is missed otherwise.", ref: "NICE NG12" },
          { t: "Haemoptysis at 40+ with negative AFB — chest imaging for lung cancer too", ok: true, why: "Lung cancer and TB both cause haemoptysis.", ref: "cancer-warning-adult chapter" },
          { t: "Treat every haematuria as UTI", ok: false, harm: 20, pit: "symptom", why: "This missed the bladder cancer." }
        ] },
      { type: "choose", tag: "Lumps", q: "A doma chewer with a 5-week mouth ulcer?", sec: "scenarios",
        teach: "Mouth ulcer >3 weeks; breast lump ≥30; neck/thyroid lump; testicular change; changing mole. Doma chewer with 4-week ulcer: oral cancer referral. ≥60 with >5% weight loss in 6 months; new DVT → look for cancer.",
        options: [
          { t: "Suspected oral cancer referral — any ulcer over 3 weeks", ok: true, why: "Areca nut use raises oral cancer risk.", ref: "NICE NG12; cancer-warning-adult chapter" },
          { t: "Mouthwash and review in 3 months", ok: false, harm: 20, pit: "symptom", why: "Delays a possible cancer diagnosis." },
          { t: "Antibiotics", ok: false, harm: 15, pit: "symptom", why: "A persistent ulcer needs biopsy, not antibiotics." },
          { t: "Reassure if painless", ok: false, harm: 20, pit: "symptom", why: "Cancers are often painless." }
        ] },
      { type: "choose", tag: "Refer", q: "How should suspected cancers be referred?", sec: "glance",
        teach: "Same-day referral notes naming 'suspected cancer'. Endoscopy, CT and biopsy at JDWNRH and regional referral hospitals. Patient can't travel: arrange via health assistant/referral system; follow up the result.",
        options: [
          { t: "Same-day referral labelled 'suspected cancer', with travel support and a named person following the result", ok: true, why: "Labelled referrals and tracking prevent loss.", ref: "cancer-warning-adult chapter" },
          { t: "Routine referral letter", ok: false, harm: 15, pit: "nonet", why: "Gets lost in routine queues." },
          { t: "Leave travel to the patient", ok: false, harm: 15, pit: "nonet", why: "Many can't travel without help." },
          { t: "Don't track results", ok: false, harm: 15, pit: "nonet", why: "Patients are lost to follow-up." }
        ] },
      { type: "choose", tag: "Safety-net", q: "A patient doesn't meet a trigger but you're uneasy.", sec: "pearls",
        teach: "No safety-net: lost to follow-up — clear return advice. Unexplained appetite loss, weight loss ≥60 (>5% in 6 months), new DVT: look for the cancer.",
        options: [
          { t: "Clear return advice with a review date, and investigate unexplained weight loss or new DVT", ok: true, why: "Safety-netting catches cancers that don't fit triggers.", ref: "cancer-warning-adult chapter" },
          { t: "Discharge without advice", ok: false, harm: 15, pit: "nonet", why: "Without advice, patients are lost to follow-up." },
          { t: "Tell them it's nothing", ok: false, harm: 15, pit: "nonet", why: "False reassurance delays return." },
          { t: "Ignore new DVT without cause", ok: false, harm: 15, why: "Unprovoked DVT can signal cancer." }
        ] }
    ],
    debrief: `<ul><li><b>Endoscopy</b>: dysphagia at any age; ≥55 with weight loss + dyspepsia (lower threshold in Bhutan).</li>
      <li>Refer: haemoptysis ≥40, <b>visible haematuria ≥45</b>, <b>PMB ≥55</b>, rectal bleeding with symptoms.</li>
      <li>Mouth ulcer >3 weeks (doma), breast lump ≥30, neck lump, changing mole; weight loss ≥60, new DVT.</li>
      <li>Same-day "suspected cancer" referral; track results; safety-net.</li></ul>`
  });

  /* ===================== 4. Colorectal ===================== */
  add({
    id: "hod-colorectal-ida-colonoscopy-fit-piles-12-nodes", chapter: "colorectal-cancer-adult", chapterTitle: "Colorectal Cancer — Adults",
    title: "Iron and piles cream", teaser: "Your colorectal audit: men with iron-deficiency anaemia given iron for a year without investigation, rectal bleeding labelled piles without examination, a normal rectal exam used to reassure, specimens with 5 lymph nodes, and no surveillance colonoscopy after surgery. Many patients first present with obstruction at district hospitals.", specialty: "Surgery / Gastroenterology / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Iron Needs a Reason", diagnosis: "Colorectal cancer pathway failures",
    patient: "A colorectal pathway", setting: "JDWNRH and regional referral hospitals",
    vitals: { "IDA given iron only": "common", "Piles without exam": "common", "Nodes per specimen": "median 5", Surveillance: "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed early cancers become obstructing or metastatic." },
    objectives: [
      { t: "Investigate the right people", stages: [3, 4] },
      { t: "Stage and operate well", stages: [5, 6] },
      { t: "Follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Iron or piles diagnosis without investigation." },
      { id: "quality", t: "Under-staging or no surveillance." }
    ],
    intro: "<p><b>A colorectal pathway</b> that treats anaemia with iron and bleeding as piles.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The anaemic men", a: "<b>Iron-deficiency anaemia, no bleeding history; iron for a year; caecal cancer found at obstruction.</b>", k: "key", min: 1, why: "Investigate iron deficiency in men and post-menopausal women.", sec: "pearls" },
        { t: "Rectal bleeding", a: "<b>Labelled piles without examination; normal DRE used to reassure.</b>", k: "key", min: 1, why: "A normal rectal exam misses over 60% of cancers.", sec: "pearls" }
      ] },
      { type: "exam", q: "Look at specimens.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pathology reports", a: "<b>Median 5 lymph nodes per specimen.</b>", k: "key", min: 1, why: "At least 12 nodes are needed for accurate staging.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Presentation mode", tier: 1, tat: 60, a: "<b>40% present with obstruction.</b>", k: "key", why: "Shows late diagnosis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Investigate", q: "Iron-deficiency anaemia in a man with no bleeding history?", sec: "scenarios",
        teach: "Colonoscopy (and upper endoscopy) — do not just give iron. Investigate men and post-menopausal women.",
        options: [
          { t: "Colonoscopy and upper endoscopy, not just iron", ok: true, why: "Iron deficiency in men signals GI blood loss until proven otherwise.", ref: "NICE; colorectal-cancer-adult chapter" },
          { t: "Iron for a year and recheck", ok: false, harm: 20, pit: "miss", why: "This missed the caecal cancers." },
          { t: "Deworm and give iron only", ok: false, harm: 15, pit: "miss", why: "Deworming alone lets a cancer be missed." },
          { t: "Transfuse and discharge", ok: false, harm: 20, pit: "miss", why: "Transfusion leaves the cause untreated." }
        ] },
      { type: "choose", tag: "Suspect", multi: true, q: "Suspicion and testing — select all.", sec: "glance",
        teach: "Suspect: rectal bleeding, bowel habit change, IDA, weight loss with abdominal pain, mass. FIT — refer if ≥10 µg Hb/g (NICE); rectal mass → direct referral. FIT negative with continuing symptoms: refer if concern remains. Examine; colonoscopy if age or red flags.",
        options: [
          { t: "Examine every patient with rectal bleeding and colonoscope if age or red flags", ok: true, why: "Labelling piles without examination delays diagnosis.", ref: "colorectal-cancer-adult chapter" },
          { t: "FIT where available: refer at 10 µg Hb/g or more", ok: true, why: "FIT triages symptomatic patients.", ref: "NICE DG56" },
          { t: "Refer if symptoms persist despite a negative FIT", ok: true, why: "Clinical concern overrides a negative test.", ref: "colorectal-cancer-adult chapter" },
          { t: "A normal rectal exam excludes cancer", ok: false, harm: 20, pit: "miss", why: "Misses over 60% of cancers." }
        ] },
      { type: "choose", tag: "Stage", q: "Staging standard?", sec: "glance",
        teach: "CBC, LFT, CEA; CECT chest–abdomen–pelvis; MRI pelvis for rectal cancer. Liver metastases at presentation: MDT — some resectable.",
        options: [
          { t: "CBC, LFT, CEA, CT chest–abdomen–pelvis, and pelvic MRI for rectal cancer; MDT review", ok: true, why: "Accurate staging guides surgery and chemotherapy.", ref: "colorectal-cancer-adult chapter" },
          { t: "Ultrasound abdomen only", ok: false, harm: 10, pit: "quality", why: "Ultrasound alone is inadequate staging." },
          { t: "Liver metastases always mean palliation", ok: false, harm: 15, why: "Some are resectable — MDT." },
          { t: "Skip MRI in rectal cancer", ok: false, harm: 10, pit: "quality", why: "MRI guides preoperative therapy." }
        ] },
      { type: "choose", tag: "Surgery", q: "Surgical quality standard?", sec: "glance",
        teach: "Surgery with ≥12 nodes; adjuvant chemotherapy for stage III and high-risk stage II; rectal — preoperative (chemo)radiotherapy (radiotherapy intermittent in Bhutan; often referred to India). Obstruction at a district hospital: resuscitate, NG, CT if available, decompression (stoma), refer. Stoma often temporary.",
        options: [
          { t: "At least 12 nodes; adjuvant chemotherapy for stage III and high-risk II; preoperative radiotherapy for rectal cancer, referring abroad if needed", ok: true, why: "Adequate lymphadenectomy prevents under-staging.", ref: "colorectal-cancer-adult chapter" },
          { t: "5 nodes is enough", ok: false, harm: 15, pit: "quality", why: "Under-staging misses node-positive disease." },
          { t: "No chemotherapy for stage III", ok: false, harm: 20, pit: "quality", why: "Adjuvant chemotherapy improves survival." },
          { t: "Primary anastomosis in an obstructed unprepared bowel at a district hospital as routine", ok: false, harm: 15, why: "Decompression (stoma) and referral are safer." }
        ] },
      { type: "choose", tag: "Surveillance", q: "After curative surgery?", sec: "pearls",
        teach: "Colonoscopy surveillance at 1 year, then every 3 years.",
        options: [
          { t: "Colonoscopy at 1 year, then every 3 years", ok: true, why: "Finds recurrence and new polyps.", ref: "colorectal-cancer-adult chapter" },
          { t: "No surveillance", ok: false, harm: 15, pit: "quality", why: "Misses recurrence and new polyps." },
          { t: "Colonoscopy every 10 years", ok: false, harm: 10, pit: "quality", why: "Too infrequent after cancer." },
          { t: "CEA only, never colonoscopy", ok: false, harm: 10, pit: "quality", why: "CEA alone misses new polyps." }
        ] }
    ],
    debrief: `<ul><li><b>IDA in men/post-menopausal women → colonoscopy + OGD</b>, not just iron.</li>
      <li>Examine every rectal bleed; normal DRE misses >60%; FIT ≥10 µg/g refer; persisting symptoms → refer.</li>
      <li>Stage: CEA, CT CAP, MRI pelvis (rectal); <b>≥12 nodes</b>; adjuvant chemo stage III.</li>
      <li>Surveillance colonoscopy at 1 year, then every 3 years.</li></ul>`
  });

  /* ===================== 5. Febrile neutropenia ===================== */
  add({
    id: "hod-febrile-neutropenia-1h-no-wait-fbc-district-card", chapter: "febrile-neutropenia", chapterTitle: "Febrile neutropenia (neutropenic sepsis)",
    title: "Waiting for the count", teaser: "Two patients died of neutropenic sepsis this year after being seen at district hospitals 10 days after chemotherapy at JDWNRH. Both waited for a blood count before antibiotics; one had a rectal temperature taken; another received daily antibiotic changes for persistent fever with no fungal work-up. Piperacillin-tazobactam isn't on the NEML.", specialty: "Oncology / Emergency / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Chemo Fever, First Dose Now", diagnosis: "Neutropenic sepsis care failures",
    patient: "The national chemotherapy-fever pathway", setting: "JDWNRH and district hospitals",
    vitals: { Deaths: "2", "Waited for FBC": "both", "Rectal temperature": "1", "Daily antibiotic switches": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Mortality rises with every hour antibiotics are delayed." },
    objectives: [
      { t: "Treat on history", stages: [3, 4] },
      { t: "Drugs where pip-taz is missing", stages: [5] },
      { t: "Persistent fever and safety", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting for a blood count." },
      { id: "harm", t: "Rectal examination or daily antibiotic switching." }
    ],
    intro: "<p><b>Two neutropenic sepsis deaths</b> after district hospitals waited for a blood count.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The two deaths", a: "<b>Day 10 after chemotherapy, fever 38.6; FBC sent; antibiotics started 4–6 hours later after the count returned.</b>", k: "key", min: 1, why: "Treat on history; give antibiotics within 1 hour.", sec: "pearls" },
        { t: "How did staff know about chemotherapy?", a: "<b>They didn't at first — no card, no letter.</b>", k: "key", min: 1, why: "Every chemotherapy patient should carry a neutropenic-risk card.", sec: "glance" }
      ] },
      { type: "exam", q: "District ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Available antibiotics", a: "<b>Ceftriaxone and gentamicin stocked; no piperacillin-tazobactam.</b>", k: "key", min: 1, why: "Pip-taz and meropenem are not on the NEML.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Door-to-antibiotic times", tier: 1, tat: 60, a: "<b>Median 4 hours at district hospitals.</b>", k: "key", why: "Target is under 60 minutes.", sec: "glance" }
      ] },
      { type: "choose", tag: "On history", q: "Fever 38.4 °C 10 days after chemotherapy; FBC takes 3 hours.", sec: "glance",
        teach: "Chemotherapy in last 6 weeks + fever over 38 °C or looks septic = neutropenic sepsis until proved otherwise. Antibiotics within 1 hour — do not wait for the count. ≥2 blood culture sets, including from any line. Afebrile sepsis (steroids) counts.",
        options: [
          { t: "Two blood cultures and the first antibiotic dose within the hour, without waiting for the count", ok: true, why: "Mortality rises with each hour of delay.", ref: "NICE CG151" },
          { t: "Wait for the FBC", ok: false, harm: 25, pit: "wait", why: "Waiting for the count caused both deaths." },
          { t: "Paracetamol and observe", ok: false, harm: 25, pit: "wait", why: "Masks sepsis and delays treatment." },
          { t: "Treat only if temperature is over 39", ok: false, harm: 20, pit: "wait", why: "Over 38 °C or any sepsis sign counts." }
        ] },
      { type: "choose", tag: "Temperature", multi: true, q: "Assessment safety — select all.", sec: "pearls",
        teach: "No rectal examination or thermometer (bacteraemia, perianal abscess) — oral/axillary. Treat sepsis signs as fever (steroid-masked). MASCC within 24 h; ≥21 low risk → oral/outpatient option.",
        options: [
          { t: "Oral or axillary temperature only — no rectal thermometer or examination", ok: true, why: "Rectal instrumentation causes bacteraemia and abscess.", ref: "febrile-neutropenia chapter" },
          { t: "Treat sepsis signs as fever even if afebrile (steroids)", ok: true, why: "Steroids can mask fever in sepsis.", ref: "febrile-neutropenia chapter" },
          { t: "MASCC score within 24 hours; 21 or more may step down to oral", ok: true, why: "Low-risk patients can go home safely.", ref: "NICE; MASCC" },
          { t: "Rectal temperature for accuracy", ok: false, harm: 20, pit: "harm", why: "Rectal thermometers risk bacteraemia." }
        ] },
      { type: "choose", tag: "Drug", q: "Pip-taz isn't stocked. First antibiotic?", sec: "glance",
        teach: "NICE: piperacillin-tazobactam alone. Pip-taz and meropenem not on NEML 2025 — give ceftriaxone + gentamicin (Pseudomonas cover) as the first dose before referral (expert opinion), take cultures, phone oncology.",
        options: [
          { t: "Ceftriaxone plus gentamicin as the first dose, cultures, phone oncology, refer — and flag the NEML gap", ok: true, why: "Gives broad cover including Pseudomonas with what is stocked.", ref: "febrile-neutropenia chapter (expert opinion)" },
          { t: "Wait for pip-taz to arrive from Thimphu", ok: false, harm: 25, pit: "wait", why: "Hours of delay kill neutropenic patients." },
          { t: "Oral amoxicillin", ok: false, harm: 20, why: "Inadequate cover for neutropenic sepsis." },
          { t: "Vancomycin alone", ok: false, harm: 15, why: "Vancomycin alone gives no Gram-negative cover." }
        ] },
      { type: "choose", tag: "Persistent", q: "Fever persists on day 5; patient stable.", sec: "scenarios",
        teach: "Don't just switch antibiotics daily (broad resistance); stable → continue; day 4–7 think fungus — CT chest, fungal work-up. Vancomycin only for specific indications. RIF pain + diarrhoea: neutropenic enterocolitis — CT, anaerobic cover, surgical review.",
        options: [
          { t: "Continue if stable, CT chest and fungal work-up", ok: true, why: "Persistent fever at day 4–7 suggests fungus.", ref: "Merck; febrile-neutropenia chapter" },
          { t: "Change antibiotics every day", ok: false, harm: 15, pit: "harm", why: "Daily switching breeds broad resistance." },
          { t: "Add vancomycin for every persistent fever", ok: false, harm: 15, pit: "harm", why: "Toxicity and resistance without indication." },
          { t: "Stop all antibiotics", ok: false, harm: 20, why: "She is still neutropenic and febrile." }
        ] },
      { type: "choose", tag: "System", q: "National fix?", sec: "glance",
        teach: "Every chemotherapy patient should carry a card saying 'neutropenic risk — antibiotics within 1 hour'. Patients go home to districts where the first fever is seen. Refuses admission: explain risk of death within hours; first dose and clear return plan.",
        options: [
          { t: "A 'neutropenic risk — antibiotics within 1 hour' card for every patient, stocked district first-dose kits, and a direct oncology phone line", ok: true, why: "The first fever is seen far from JDWNRH.", ref: "febrile-neutropenia chapter" },
          { t: "Tell patients to come to Thimphu for every fever", ok: false, harm: 20, pit: "wait", why: "Travel delays treatment by hours." },
          { t: "Leave it to district staff to recognise", ok: false, harm: 15, pit: "wait", why: "Without information, they waited for counts." },
          { t: "No first dose before referral", ok: false, harm: 20, pit: "wait", why: "The first dose must not wait for transfer." }
        ] }
    ],
    debrief: `<ul><li>Chemo in 6 weeks + fever >38 °C or septic = <b>neutropenic sepsis</b>; <b>antibiotics within 1 hour, don't wait for the count</b>.</li>
      <li>No rectal temperature/exam; treat afebrile sepsis; MASCC ≥21 → oral option.</li>
      <li>Pip-taz not on NEML → <b>ceftriaxone + gentamicin</b> first dose, cultures, call oncology.</li>
      <li>Day 4–7 fever: fungal work-up, don't switch daily. Every patient carries a card.</li></ul>`
  });
})();
