/* Clinical Quest cases, set 239 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — cancers that hide behind common labels.
   Anal cancer behind "piles", biliary tract cancer with cholangitis, laryngeal cancer behind "chronic laryngitis",
   Merkel cell carcinoma, penile cancer and the groin lump. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js) and its references; points not in the chapter are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Anal cancer ===================== */
  add({
    id: "anal-hiv-hard-pile-chemoradiation", chapter: "anal-cancer", chapterTitle: "Anal Cancer",
    title: "The 'pile' that never healed", teaser: "A 46-year-old man living with HIV has been treated for 'piles' three times in a year. He still bleeds with stools and now feels a hard lump. Nobody has done a rectal examination. The fourth tube of haemorrhoid cream is not the answer.", specialty: "Oncology", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Feel the Pile", diagnosis: "Squamous cell carcinoma of the anal canal with inguinal node",
    patient: "Man, 46", setting: "Surgical OPD, JDWNRH",
    vitals: { BP: "124/80", HR: "82", "CD4": "410", BSA: "1.7 m²" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Each month of 'pile' treatment lets the cancer spread to nodes." },
    objectives: [
      { t: "Find it", stages: [3, 4] },
      { t: "Treat it", stages: [5, 6] },
      { t: "Judge response", stages: [7] }
    ],
    pitfalls: [
      { id: "piles", t: "Treating a hard non-healing anal lesion as haemorrhoids." },
      { id: "early-apr", t: "Rushing to surgery before chemoradiation has had time." }
    ],
    intro: "<p>A 46-year-old with <b>HIV</b>, <b>repeated 'piles'</b>, persistent <b>bleeding</b> and a <b>hard anal lump</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, pain, tenesmus, risks", a: "<b>Bleeding with defecation for a year, now pain and incomplete emptying. HIV on ART; smoker; previous anal warts.</b>", k: "key", min: 1, why: "Bleeding is the commonest first symptom; HIV, smoking and condyloma are risks.", sec: "presentation" },
        { t: "Weight, groin lumps", a: "Lost 3 kg; noticed a lump in the right groin.", k: "ok", min: 1, why: "Groin nodes must be examined and biopsied.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "DRE, anoscopy, both groins", a: "<b>Hard ulcerated 3 cm mass in the anal canal; small soft haemorrhoids also present. Firm 2 cm right inguinal node.</b>", k: "key", min: 1, why: "DRE and groin examination find what cream never would.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy of mass and node, staging imaging", tier: 3, tat: 120, a: "<b>Biopsy: squamous cell carcinoma. Node FNA: metastatic SCC. Staging: no distant spread.</b>", k: "key", why: "Biopsy confirms; nodes are inguinal, mesorectal and iliac.", sec: "invest" }
      ] },
      { type: "choose", tag: "Lesson", q: "What was the trap?", sec: "ddx",
        teach: "'Piles' — rule out cancer even with obvious haemorrhoids. A fissure or pile that is hard, ulcerated, not healing, or in someone with HIV needs rectal examination, proctoscopy and biopsy.",
        options: [
          { t: "Haemorrhoids were present, so nobody looked further — rule out cancer even with obvious piles", ok: true, why: "Haemorrhoids can coexist with cancer.", ref: "Anal cancer chapter (Merck; Bhutan note)" },
          { t: "Piles treatment should have been stronger", ok: false, harm: 20, pit: "piles", why: "A hard, non-healing lesion needs biopsy, not stronger cream." },
          { t: "HIV makes cancer unlikely", ok: false, harm: 20, why: "HIV raises anal HSIL and cancer risk." },
          { t: "Only colonoscopy could find it", ok: false, harm: 10, why: "DRE and anoscopy found it." }
        ] },
      { type: "choose", tag: "Treat", q: "Stage III squamous anal cancer. Primary treatment?", sec: "manage",
        teach: "Stage I–III: definitive chemoradiation with fluorouracil + mitomycin. ACT I: 45 Gy in 20–25 fractions; 5-FU 750 mg/m²/day × 5 days (or 1,000 mg/m²/day × 4 days) weeks 1 and last; mitomycin 12 mg/m² day 1. Radiotherapy is not in Bhutan — refer.",
        options: [
          { t: "Definitive chemoradiation: 5-FU + mitomycin with radiotherapy (refer for RT)", ok: true, why: "Chemoradiation is primary treatment for stage I–III.", ref: "Anal cancer chapter (NCI)" },
          { t: "Abdominoperineal resection first", ok: false, harm: 25, pit: "early-apr", why: "APR is for residual or recurrent disease after chemoradiation." },
          { t: "Haemorrhoidectomy", ok: false, harm: 25, pit: "piles", why: "Removing the piles leaves the cancer." },
          { t: "Local excision", ok: false, harm: 20, why: "Local excision is for small perianal tumours sparing the sphincter." }
        ] },
      { type: "choose", tag: "Dose", multi: true, q: "BSA 1.7 m². Which dose calculations are right? Select all.", sec: "drugs",
        teach: "Mitomycin 12 mg/m² day 1: 12 × 1.7 = 20.4 mg. 5-FU 750 mg/m²/day: 750 × 1.7 = 1,275 mg/day for 5 days, weeks 1 and last. Oncology prescription.",
        options: [
          { t: "Mitomycin 12 × 1.7 = 20.4 mg on day 1", ok: true, why: "12 mg/m² × 1.7 m² = 20.4 mg.", ref: "Anal cancer chapter (NCI — ACT I)" },
          { t: "5-FU 750 × 1.7 = 1,275 mg/day for 5 days, weeks 1 and last", ok: true, why: "750 mg/m²/day × 1.7 m² = 1,275 mg/day.", ref: "Anal cancer chapter (NCI — ACT I)" },
          { t: "Mitomycin 204 mg on day 1", ok: false, harm: 30, why: "Tenfold overdose — fatal marrow suppression." },
          { t: "5-FU 1,275 mg as a single dose for the whole course", ok: false, harm: 20, why: "It is a daily dose for 5 days, given twice." }
        ] },
      { type: "choose", tag: "Response", scene: "<p>At <b>12 weeks</b> after chemoradiation a small residual thickening is felt.</p>", q: "Next?", sec: "manage",
        teach: "Judge response at 26 weeks — tumours keep shrinking. Residual or recurrent disease after 26 weeks: abdominoperineal resection. Follow-up DRE every 3 months for 2 years.",
        options: [
          { t: "Keep observing — judge response at 26 weeks; APR only if residual then", ok: true, why: "Tumours keep shrinking up to 26 weeks.", ref: "Anal cancer chapter (NCI)" },
          { t: "Book APR now", ok: false, harm: 25, pit: "early-apr", why: "Too early; many residuals still regress." },
          { t: "Discharge — treatment finished", ok: false, harm: 20, why: "Follow-up DRE every 3 months for 2 years." },
          { t: "Repeat full chemoradiation at once", ok: false, harm: 20, why: "Wait for the 26-week assessment." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention for others?", sec: "populations",
        teach: "About 95% HPV-related; HPV 16 and 18 cause over 80%. Precursor anal HSIL more common in HIV. HPV vaccine is in Bhutan's routine schedule.",
        options: [
          { t: "HPV vaccination and stopping smoking; low threshold to examine people with HIV", ok: true, why: "HPV causes about 95%; HSIL is more common in HIV.", ref: "Anal cancer chapter (NCI; Merck)" },
          { t: "Routine haemorrhoid banding for everyone with HIV", ok: false, harm: 10, why: "Banding doesn't prevent anal cancer." },
          { t: "Antibiotics prevent anal cancer", ok: false, harm: 10, why: "Anal cancer is HPV-driven, not bacterial." },
          { t: "Nothing can be done", ok: false, harm: 10, why: "HPV vaccination prevents most cases." }
        ] }
    ],
    debrief: `<ul><li><b>Rule out cancer even with obvious piles</b>: DRE, anoscopy, biopsy, feel the groins.</li>
      <li><b>Stage I–III:</b> chemoradiation, 5-FU + mitomycin 12 mg/m² (1.7 m² → 20.4 mg).</li>
      <li><b>Judge response at 26 weeks</b>; APR for residual after that.</li>
      <li>HPV 16/18; HIV raises risk.</li></ul>`
  });

  /* ===================== 2. Biliary tract cancer ===================== */
  add({
    id: "btc-gallstones-woman-mass-jaundice", chapter: "biliary-tract-cancer", chapterTitle: "Gallbladder Cancer and Cholangiocarcinoma",
    title: "Gallstones, a hard mass and yellow eyes", teaser: "A 64-year-old woman with gallstones for 10 years has 2 months of right upper ache, weight loss, and now yellow eyes and itching. A hard RUQ mass is felt. Tonight she spikes 39.4 °C with rigors.", specialty: "Hepatobiliary surgery", hue: 55, level: 3, diff: 5, band: 6,
    badge: "Drain, Then Decide", diagnosis: "Gallbladder carcinoma with biliary obstruction and cholangitis",
    patient: "Woman, 64", setting: "Surgical ward, JDWNRH",
    vitals: { Temp: "39.4", HR: "118", BP: "98/60", Bilirubin: "186 µmol/L" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Cholangitis behind an obstructing tumour can kill within hours." },
    objectives: [
      { t: "Treat the emergency", stages: [3, 4] },
      { t: "Stage and decide", stages: [5, 6] },
      { t: "Prevent next time", stages: [7] }
    ],
    pitfalls: [
      { id: "nodrain", t: "Antibiotics without drainage of obstructed bile." },
      { id: "clot", t: "Ignoring clotting before procedures." }
    ],
    intro: "<p>A 64-year-old with <b>gallstones</b>, a <b>hard RUQ mass</b>, <b>jaundice</b> and now <b>rigors</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, jaundice course, stools, itch, weight", a: "<b>Constant progressive RUQ ache, 6 kg weight loss, pale stools, dark urine, intense itch; jaundice deepening steadily.</b>", k: "key", min: 1, why: "Painless or constant pain with progressive jaundice and weight loss suggests malignancy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Jaundice, mass, perfusion", a: "<b>Deep jaundice, scratch marks, hard irregular RUQ mass; warm peripheries, HR 118, BP 98/60.</b>", k: "key", min: 1, why: "Sepsis from cholangitis plus a hard mass.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Cultures, LFT, FBC, INR, ultrasound", tier: 2, tat: 60, a: "<b>Cholestatic LFT; WBC 19; INR 1.9. Ultrasound: irregular gallbladder mass invading liver, dilated intrahepatic ducts.</b>", k: "key", why: "Clotting is abnormal from vitamin K malabsorption; ultrasound first.", sec: "invest" },
        { t: "CT and MRCP", tier: 3, tat: 120, a: "Staging later — after resuscitation and drainage.", k: "ok", why: "Contrast CT stages and MRCP maps ducts.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cholangitis", multi: true, q: "Tonight — select all.", sec: "manage",
        teach: "Cholangitis: antibiotics and urgent drainage. Ceftriaxone + metronidazole (local policy). Clotting (vitamin K malabsorption) before procedures.",
        options: [
          { t: "IV fluids and ceftriaxone + metronidazole", ok: true, why: "Listed cholangitis antibiotics (local policy).", ref: "Biliary tract cancer chapter" },
          { t: "Urgent biliary drainage (ERCP or percutaneous)", ok: true, why: "Obstructed infected bile must be drained.", ref: "Biliary tract cancer chapter [1]" },
          { t: "Correct clotting before the procedure", ok: true, why: "Vitamin K malabsorption raises the INR.", ref: "Biliary tract cancer chapter (STANDARD)" },
          { t: "Antibiotics alone and wait a week", ok: false, harm: 25, pit: "nodrain", why: "Undrained cholangitis progresses to septic shock." }
        ] },
      { type: "choose", tag: "Vitamin K", q: "INR 1.9 before drainage. Which order is the dangerous error?", sec: "drugs",
        teach: "Clotting (vitamin K malabsorption) — STANDARD: correct with IV vitamin K before procedures. STANDARD (not in chapter): adult IV vitamin K for coagulopathy is commonly 10 mg.",
        options: [
          { t: "Proceed to sphincterotomy without addressing the INR", ok: true, why: "Bleeding risk with uncorrected coagulopathy. Correction is STANDARD (not in chapter)." },
          { t: "Give IV vitamin K and recheck INR", ok: false, harm: 10, why: "Correcting the INR first is the right step." },
          { t: "Check the INR at all", ok: false, harm: 10, why: "Checking the INR is listed in the chapter." },
          { t: "Discuss with the endoscopist", ok: false, harm: 10, why: "Discussion is right, not an error." }
        ] },
      { type: "choose", tag: "Stage", q: "Drained and stable. CT: tumour invading liver with nodes and peritoneal deposits.", sec: "manage",
        teach: "Resection is the only cure; extended cholecystectomy when localised. Unresectable: stent or bypass for jaundice, itch, fatigue; chemotherapy (gemcitabine-based, oncology); palliative care for itch, pain, nutrition. Median survival ~6 months, 5-year 5%.",
        options: [
          { t: "Unresectable — stent for jaundice and itch, oncology for chemotherapy, palliative care", ok: true, why: "Peritoneal spread excludes cure; palliate well.", ref: "Biliary tract cancer chapter [1]" },
          { t: "Extended cholecystectomy anyway", ok: false, harm: 25, why: "Surgery cannot cure peritoneal disease." },
          { t: "Simple cholecystectomy", ok: false, harm: 25, why: "Advanced cancer isn't cured by simple cholecystectomy." },
          { t: "Discharge without palliative plan", ok: false, harm: 20, why: "Itch, pain and nutrition need active care." }
        ] },
      { type: "choose", tag: "Itch", q: "Itch persists despite stent. Option?", sec: "drugs",
        teach: "Cholestyramine for itch from cholestasis; morphine for cancer pain.",
        options: [
          { t: "Cholestyramine", ok: true, why: "Listed for cholestatic itch.", ref: "Biliary tract cancer chapter" },
          { t: "Topical steroid all over", ok: false, harm: 10, why: "Cholestatic itch is not a dermatitis." },
          { t: "Stop the stent", ok: false, harm: 25, why: "The stent relieves jaundice." },
          { t: "Antihistamine at tenfold dose", ok: false, harm: 25, why: "Overdose sedation; not the listed itch treatment." }
        ] },
      { type: "choose", tag: "Prevent", scene: "<p>A <b>45-year-old</b> has a <b>12 mm gallbladder polyp</b> on ultrasound.</p>", q: "Advice?", sec: "manage",
        teach: "Cholecystectomy for polyps > 10 mm; send every gallbladder for histology.",
        options: [
          { t: "Cholecystectomy, and send the gallbladder for histology", ok: true, why: "Polyps > 10 mm are removed; histology always.", ref: "Biliary tract cancer chapter [1]" },
          { t: "Ignore — polyps are benign", ok: false, harm: 20, why: "Over 10 mm carries malignant risk." },
          { t: "Repeat in 10 years", ok: false, harm: 20, why: "Over 10 mm needs cholecystectomy." },
          { t: "Discard the specimen after surgery", ok: false, harm: 20, why: "Every gallbladder goes for histology." }
        ] }
    ],
    debrief: `<ul><li><b>Gallstones + hard RUQ mass + jaundice</b> in an older woman → gallbladder cancer.</li>
      <li><b>Cholangitis:</b> antibiotics + urgent drainage; correct INR first.</li>
      <li><b>Unresectable:</b> stent, chemo, palliative care; cholestyramine for itch.</li>
      <li><b>Polyp &gt; 10 mm</b> → cholecystectomy; histology on every gallbladder.</li></ul>`
  });

  /* ===================== 3. Laryngeal cancer ===================== */
  add({
    id: "larynx-hoarse-smoker-laryngitis-6months", chapter: "laryngeal-cancer", chapterTitle: "Laryngeal Cancer",
    title: "Six months of 'laryngitis'", teaser: "A 63-year-old smoker (40 pack-years) has been hoarse for 6 months and has had three courses of antibiotics and two of 'reflux medicine'. Now he has ear pain and a lump in his neck. Hoarseness over 3 weeks in a smoker means the cords must be seen.", specialty: "ENT", hue: 190, level: 3, diff: 5, band: 6,
    badge: "See the Cords", diagnosis: "Laryngeal squamous cell carcinoma, T3 with fixed cord",
    patient: "Man, 63", setting: "ENT clinic, JDWNRH",
    vitals: { SpO2: "97%", Stridor: "none", Weight: "−5 kg", "Pack-years": "40" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Delay converts a larynx-preserving cancer into one needing laryngectomy." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Plan treatment", stages: [5, 6] },
      { t: "Early and airway", stages: [7] }
    ],
    pitfalls: [
      { id: "antibiotics", t: "More antibiotics for chronic hoarseness." },
      { id: "airway", t: "Missing an airway emergency." }
    ],
    intro: "<p>A 63-year-old heavy smoker, <b>hoarse 6 months</b>, now <b>ear pain</b> and a <b>neck lump</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Voice, swallow, ear, breathing, smoking and alcohol", a: "<b>Progressive hoarseness 6 months; now painful swallowing and right ear pain; no noisy breathing. 40 pack-years; drinks ara daily.</b>", k: "key", min: 1, why: "Hoarseness > 2–3 weeks in a smoker/drinker; ear pain is referred.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neck nodes, oral cavity, pharynx", a: "<b>2 cm firm right level III node; oral cavity normal.</b>", k: "key", min: 1, why: "Examine neck nodes and oral cavity/pharynx.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Flexible laryngoscopy", tier: 3, tat: 60, a: "<b>Exophytic right glottic tumour extending above the cord; right cord fixed.</b>", k: "key", why: "Flexible laryngoscopy is the first diagnostic step.", sec: "invest" },
        { t: "Operative endoscopy with biopsy and panendoscopy; CT neck and chest", tier: 3, tat: 120, a: "Squamous cell carcinoma; no cartilage destruction; one neck node; chest clear; no second primary.", k: "ok", why: "Biopsy, cartilage and node staging, and search for synchronous second primary (up to 10%).", sec: "invest" }
      ] },
      { type: "choose", tag: "Lesson", q: "What should have happened at 3 weeks?", sec: "glance",
        teach: "Hoarseness > 2–3 weeks, especially smoker/drinker → flexible laryngoscopy. Do not keep treating chronic hoarseness with antibiotics or reflux drugs without seeing the cords.",
        options: [
          { t: "Laryngoscopy — hoarseness over 2–3 weeks in a smoker", ok: true, why: "The vocal cords must be seen directly.", ref: "Laryngeal cancer chapter [1] (Bhutan note)" },
          { t: "A fourth antibiotic course", ok: false, harm: 20, pit: "antibiotics", why: "Antibiotics don't treat cancer and delay diagnosis." },
          { t: "Voice rest for 6 months", ok: false, harm: 15, why: "Voice rest only delays the diagnosis." },
          { t: "Chest X-ray only", ok: false, harm: 10, why: "CXR cannot see the larynx." }
        ] },
      { type: "choose", tag: "Treat", q: "T3 (fixed cord), no cartilage destruction. Treatment?", sec: "manage",
        teach: "T3 (fixed cord): chemoradiation (larynx preservation). T4/cartilage destruction/extralaryngeal: total laryngectomy + neck dissection, then RT ± chemo. MDT decision. RT not available in Bhutan — refer to India.",
        options: [
          { t: "MDT; chemoradiation with cisplatin for larynx preservation (referral for RT)", ok: true, why: "T3 is treated with chemoradiation.", ref: "Laryngeal cancer chapter [1] [2]" },
          { t: "Total laryngectomy first", ok: false, harm: 15, why: "Laryngectomy is for T4 or salvage." },
          { t: "Transoral laser alone", ok: false, harm: 15, why: "Laser is for T1–T2 glottic disease." },
          { t: "Antibiotics and review", ok: false, harm: 25, pit: "antibiotics", why: "This is a biopsy-proven cancer, not infection." }
        ] },
      { type: "choose", tag: "Around it", multi: true, q: "Alongside treatment — select all.", sec: "manage",
        teach: "Stop smoking from diagnosis. Post-RT hypothyroidism → thyroxine. Recurrence after RT: salvage (often total) laryngectomy. Synchronous second primary up to 10%.",
        options: [
          { t: "Stop smoking from diagnosis", ok: true, why: "The chapter advises stopping at diagnosis.", ref: "Laryngeal cancer chapter [2]" },
          { t: "Check thyroid function after radiotherapy", ok: true, why: "Post-RT hypothyroidism needs thyroxine.", ref: "Laryngeal cancer chapter [2]" },
          { t: "Recurrence after RT → salvage laryngectomy", ok: true, why: "Salvage surgery is the route after RT failure.", ref: "Laryngeal cancer chapter [1]" },
          { t: "Smoking no longer matters", ok: false, harm: 15, why: "Smoking worsens outcomes and second primaries." }
        ] },
      { type: "choose", tag: "Early", scene: "<p>A <b>55-year-old teacher</b> who smokes has a <b>T1 glottic tumour</b> confined to one mobile cord.</p>", q: "Treatment?", sec: "manage",
        teach: "Glottic T1–T2: transoral laser excision or RT; voice usually preserved. Early glottic 5-year survival 85–95%. The glottis has few lymphatics, so glottic cancers stay local.",
        options: [
          { t: "Transoral laser excision or radiotherapy — voice usually preserved", ok: true, why: "Both are the chapter's options for T1–T2 glottic cancer.", ref: "Laryngeal cancer chapter [1]" },
          { t: "Total laryngectomy", ok: false, harm: 25, why: "Laryngectomy is for T4 or salvage, not T1." },
          { t: "Chemoradiation with cisplatin", ok: false, harm: 15, why: "Chemoradiation is for T3 (fixed cord)." },
          { t: "Watch for a year", ok: false, harm: 20, why: "Early glottic cancer is highly curable now." }
        ] },
      { type: "choose", tag: "Airway", scene: "<p>While waiting for referral he develops <b>inspiratory stridor at rest</b>, SpO₂ 91%.</p>", q: "Action?", sec: "manage",
        teach: "Airway: stridor may need tracheostomy. Subglottic tumours cause stridor/airway obstruction.",
        options: [
          { t: "Urgent airway assessment — tracheostomy may be needed", ok: true, why: "Stridor from tumour may need tracheostomy.", ref: "Laryngeal cancer chapter" },
          { t: "Sedate him to calm the breathing", ok: false, harm: 30, pit: "airway", why: "Sedation can precipitate complete obstruction." },
          { t: "Send by bus to India as planned", ok: false, harm: 30, pit: "airway", why: "Stridor at rest is an emergency." },
          { t: "Nebulised salbutamol only", ok: false, harm: 20, why: "This is mechanical obstruction, not bronchospasm." }
        ] }
    ],
    debrief: `<ul><li><b>Hoarse &gt; 2–3 weeks in a smoker</b> → laryngoscopy, not antibiotics.</li>
      <li>T1–T2: laser or RT; <b>T3: chemoradiation</b>; T4: laryngectomy + adjuvant.</li>
      <li>Stop smoking; thyroid check after RT; salvage laryngectomy for recurrence.</li>
      <li><b>Stridor</b> → urgent airway, possibly tracheostomy.</li></ul>`
  });

  /* ===================== 4. Merkel cell carcinoma ===================== */
  add({
    id: "merkel-cll-man-fast-red-nodule", chapter: "merkel-cell-carcinoma", chapterTitle: "Merkel Cell Carcinoma",
    title: "A fast red nodule in a man with CLL", teaser: "A 74-year-old retired road engineer with chronic lymphocytic leukaemia has a shiny, painless, red-purple nodule on his cheek that has doubled in 6 weeks. His GP called it a cyst and planned to watch it. Remember AEIOU.", specialty: "Dermatology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "AEIOU", diagnosis: "Merkel cell carcinoma with regional node involvement",
    patient: "Man, 74", setting: "Dermatology clinic, JDWNRH",
    vitals: { BP: "136/82", HR: "76", Lymphocytes: "28 ×10⁹/L", Lesion: "2.2 cm" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Merkel cell carcinoma grows fast and spreads early to nodes." },
    objectives: [
      { t: "Suspect", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Advanced", stages: [7] }
    ],
    pitfalls: [
      { id: "watch", t: "Watching a fast-growing nodule in an immunosuppressed patient." },
      { id: "shave", t: "Inadequate surgery without node assessment." }
    ],
    intro: "<p>A 74-year-old with <b>CLL</b> and a <b>rapidly growing painless red-purple facial nodule</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, pain, sun exposure, immune state", a: "<b>Doubled in 6 weeks; painless; decades of outdoor work in sun; CLL on watch-and-wait.</b>", k: "key", min: 1, why: "AEIOU: asymptomatic, expanding fast, immunosuppressed, older than 50, UV-exposed.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesion, nodes", a: "<b>2.2 cm firm, shiny, red-purple dome nodule on left cheek; firm 1.5 cm left pre-auricular node.</b>", k: "key", min: 1, why: "Firm shiny nodule; lymphatic spread is common.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy with immunostaining; node sampling", tier: 3, tat: 120, a: "<b>Small round blue cell neuroendocrine tumour, CK20 positive (dot-like). Node: metastatic Merkel cell carcinoma.</b>", k: "key", why: "Biopsy and CK20 confirm Merkel cell carcinoma.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Why biopsy now rather than watch?", sec: "glance",
        teach: "A firm, shiny, painless, red-purple or skin-coloured nodule growing fast on sun-exposed skin of an older or immunosuppressed person = think Merkel and biopsy early. Risks: UV, polyomavirus (~80%), immunosuppression, CLL, myeloma, melanoma.",
        options: [
          { t: "Fast-growing painless nodule, sun-exposed, older, CLL — biopsy early", ok: true, why: "Fits AEIOU; CLL raises risk.", ref: "Merkel chapter (Merck; DermNet)" },
          { t: "It is a cyst — watch", ok: false, harm: 25, pit: "watch", why: "Rapid growth in an immunosuppressed person needs biopsy." },
          { t: "Antibiotics for an infected cyst", ok: false, harm: 15, why: "It is painless and not inflamed." },
          { t: "Cryotherapy without histology", ok: false, harm: 20, why: "Destroying it unsampled misses an aggressive cancer." }
        ] },
      { type: "choose", tag: "Treat", q: "Node-positive, no distant spread. Treatment?", sec: "manage",
        teach: "Treatment depends on stage. Wide local excision, often followed by radiotherapy, lymph node dissection or both. Staging and immunotherapy need specialist oncology.",
        options: [
          { t: "Wide local excision with node dissection and/or radiotherapy — specialist MDT", ok: true, why: "The chapter's treatment for localised/regional disease.", ref: "Merkel chapter (Merck)" },
          { t: "Shave excision only", ok: false, harm: 25, pit: "shave", why: "Inadequate margins and untreated nodes." },
          { t: "Topical imiquimod", ok: false, harm: 20, why: "Not a treatment for invasive Merkel cell carcinoma." },
          { t: "Observe the node", ok: false, harm: 20, pit: "shave", why: "Positive nodes need dissection or radiotherapy." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Advice and follow-up — select all.", sec: "populations",
        teach: "Sun protection: avoidance, clothing, sunscreen. Immunosuppressed people and those with CLL or myeloma are at higher risk — biopsy unusual fast-growing skin lesions. Immunosuppressed people affected at younger ages.",
        options: [
          { t: "Sun protection — avoidance, clothing, sunscreen", ok: true, why: "UV exposure is a key risk factor.", ref: "Merkel chapter (Merck)" },
          { t: "Low threshold to biopsy new fast-growing lesions in CLL", ok: true, why: "CLL raises the risk of Merkel cell carcinoma.", ref: "Merkel chapter (Bhutan note)" },
          { t: "Regular skin and node checks", ok: true, why: "STANDARD (not in chapter): Merkel recurs often; surveillance is routine." },
          { t: "Sunbathing to boost vitamin D", ok: false, harm: 15, why: "UV exposure is one of the causes." }
        ] },
      { type: "choose", tag: "Biopsy type", q: "Which first biopsy is best for a suspicious nodule?", sec: "invest",
        teach: "Biopsy early; CK20+. Differentials BCC, SCC, amelanotic melanoma — biopsy distinguishes.",
        options: [
          { t: "Full-thickness (excisional or punch) biopsy for histology and staining", ok: true, why: "Deep tissue allows CK20 staining. Biopsy type is STANDARD (not in chapter)." },
          { t: "Superficial scrape", ok: false, harm: 15, why: "Too shallow to diagnose a dermal tumour." },
          { t: "No biopsy; treat as BCC", ok: false, harm: 20, why: "BCC, SCC and melanoma are distinguished only by biopsy." },
          { t: "Blood tumour markers instead", ok: false, harm: 15, why: "There is no blood test that replaces biopsy." }
        ] },
      { type: "choose", tag: "Metastatic", scene: "<p>Eight months later he has <b>liver metastases</b>.</p>", q: "Treatment?", sec: "drugs",
        teach: "Metastatic or recurrent: PD-1/PD-L1 immunotherapy (avelumab, pembrolizumab, retifanlimab) or chemotherapy — specialist.",
        options: [
          { t: "PD-1/PD-L1 immunotherapy (avelumab, pembrolizumab, retifanlimab) or chemotherapy via oncology", ok: true, why: "The chapter's options for metastatic disease.", ref: "Merkel chapter (Merck)" },
          { t: "More surgery to the cheek", ok: false, harm: 15, why: "Local surgery does not treat liver spread." },
          { t: "Antiviral drugs for the polyomavirus", ok: false, harm: 15, why: "Antivirals are not a listed treatment." },
          { t: "Nothing — no options exist", ok: false, harm: 15, why: "Immunotherapy and chemotherapy are options." }
        ] }
    ],
    debrief: `<ul><li><b>AEIOU:</b> asymptomatic, expanding fast, immunosuppressed, older, UV-exposed → biopsy.</li>
      <li>CK20+ neuroendocrine tumour; polyomavirus in ~80%; CLL/myeloma raise risk.</li>
      <li><b>Wide excision</b> + nodes/radiotherapy; metastatic → PD-1/PD-L1 or chemo.</li>
      <li>Sun protection.</li></ul>`
  });

  /* ===================== 5. Penile cancer ===================== */
  add({
    id: "penile-groin-lump-foreskin-ulcer", chapter: "penile-cancer", chapterTitle: "Penile Cancer",
    title: "Groin lump — look at the penis", teaser: "A 62-year-old uncircumcised farmer comes for a right groin lump that has been treated with two antibiotic courses. He did not mention the foul discharge from under his tight foreskin. Examine the penis in any man with a groin lump.", specialty: "Urology", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Retract and Look", diagnosis: "Penile squamous cell carcinoma with persistent inguinal node",
    patient: "Man, 62", setting: "Urology OPD, JDWNRH",
    vitals: { BP: "132/84", HR: "80", Temp: "36.9", Weight: "stable" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Nodal spread is the strongest predictor of survival." },
    objectives: [
      { t: "Find the primary", stages: [3, 4] },
      { t: "Stage the nodes", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "noexam", t: "Treating a groin lump without examining the penis." },
      { id: "dose", t: "Chemotherapy dose error." }
    ],
    intro: "<p>A 62-year-old with a <b>right groin lump</b>, two antibiotic courses, and an <b>unmentioned discharge under a tight foreskin</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Penis — discharge, sore, smell, foreskin", a: "<b>Foul-smelling discharge and some bleeding under a non-retractile foreskin for 5 months; embarrassed to mention it.</b>", k: "key", min: 1, why: "Many men don't report the lesion; ask directly.", sec: "presentation" },
        { t: "Risks", a: "Uncircumcised; recurrent balanitis; smoker.", k: "ok", min: 1, why: "No circumcision, balanitis, poor hygiene and smoking are risks.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Penis (retract or dorsal slit if needed), both groins", a: "<b>Phimosis; through a partial view an ulcer with rolled edge and induration on the glans. Right inguinal node 2.5 cm, firm; left impalpable.</b>", k: "key", min: 1, why: "Examine the penis and both groins.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy of the lesion", tier: 3, tat: 120, a: "<b>Invasive squamous cell carcinoma, moderately differentiated, limited to the glans.</b>", k: "key", why: "Biopsy every suspicious lesion.", sec: "invest" }
      ] },
      { type: "choose", tag: "Lesson", q: "The key failure?", sec: "glance",
        teach: "Ask about and examine the penis in any man with a groin lump. Many men don't notice or report the lesion promptly.",
        options: [
          { t: "Nobody examined the penis for a groin lump", ok: true, why: "The primary was hidden under the foreskin.", ref: "Penile cancer chapter (Bhutan note; Merck)" },
          { t: "Antibiotics were too short", ok: false, harm: 15, pit: "noexam", why: "The problem was a missed cancer." },
          { t: "Groin lumps are always hernias", ok: false, harm: 15, why: "Nodes have causes that need a primary search." },
          { t: "He should have had a CT first", ok: false, harm: 10, why: "Examination would have found it." }
        ] },
      { type: "choose", tag: "Primary", q: "Glans tumour, stage I–II. Primary treatment?", sec: "manage",
        teach: "Stage I: wide local excision with circumcision for foreskin lesions; glans tumours — partial penectomy, radiotherapy or microscopically controlled surgery. Stage II: partial or total penectomy; partial if margins allow urination and sexual function.",
        options: [
          { t: "Partial penectomy (or organ-sparing surgery) with circumcision, if margins allow", ok: true, why: "Glans tumours: partial penectomy where margins allow function.", ref: "Penile cancer chapter (NCI; Merck)" },
          { t: "Topical fluorouracil cream", ok: false, harm: 20, why: "Topicals are for carcinoma in situ, not invasive cancer." },
          { t: "Circumcision alone", ok: false, harm: 20, why: "Circumcision alone doesn't remove a glans tumour." },
          { t: "More antibiotics", ok: false, harm: 25, pit: "noexam", why: "This is cancer, not infection." }
        ] },
      { type: "choose", tag: "Nodes", q: "Right node persists after infection treated. Next?", sec: "manage",
        teach: "Palpable nodes persisting ≥ 3 weeks after treating infection → bilateral inguinal dissection. Enlarged nodes may be infection. Nodes are the strongest predictor of survival.",
        options: [
          { t: "Node persisting ≥ 3 weeks after treating infection → bilateral inguinal dissection", ok: true, why: "Persistent nodes need bilateral dissection.", ref: "Penile cancer chapter (NCI)" },
          { t: "Dissect only the right side", ok: false, harm: 15, why: "The chapter specifies bilateral dissection." },
          { t: "Ignore the node", ok: false, harm: 25, why: "Nodes are the strongest predictor of survival." },
          { t: "Treat as TB lymphadenitis", ok: false, harm: 20, why: "There is no evidence of TB." }
        ] },
      { type: "choose", tag: "Bulky", multi: true, scene: "<p>A different patient has <b>bulky fixed inguinal nodes</b>; oncology plans neoadjuvant cisplatin + 5-FU. BSA 1.6 m².</p>", q: "Cisplatin 100 mg/m². Select all correct statements.", sec: "drugs",
        teach: "Neoadjuvant chemotherapy for bulky nodes: cisplatin 100 mg/m² + infusional 5-FU (NCI). 100 × 1.6 = 160 mg. Oncology.",
        options: [
          { t: "Cisplatin 100 × 1.6 = 160 mg", ok: true, why: "100 mg/m² × 1.6 m² = 160 mg.", ref: "Penile cancer chapter (NCI)" },
          { t: "Neoadjuvant chemotherapy is used for bulky nodes", ok: true, why: "The chapter lists it for bulky nodal disease.", ref: "Penile cancer chapter (Merck; NCI)" },
          { t: "Cisplatin 1,600 mg", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — lethal." },
          { t: "Cisplatin 16 mg", ok: false, harm: 20, pit: "dose", why: "That is a tenfold under-dose." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention for the community?", sec: "populations",
        teach: "HPV vaccine, hygiene, circumcision. HPV vaccine is in Bhutan's routine schedule. Circumcised men have lower penile HPV prevalence.",
        options: [
          { t: "HPV vaccination, genital hygiene, circumcision where appropriate, stop smoking", ok: true, why: "The chapter's prevention measures.", ref: "Penile cancer chapter (Merck; NCI)" },
          { t: "Annual antibiotics", ok: false, harm: 10, why: "Antibiotics don't prevent penile cancer." },
          { t: "Nothing prevents it", ok: false, harm: 10, why: "HPV vaccine and hygiene reduce risk." },
          { t: "Avoid examining men to spare embarrassment", ok: false, harm: 20, pit: "noexam", why: "Examination finds the cancer early." }
        ] }
    ],
    debrief: `<ul><li><b>Groin lump in a man</b> → examine the penis, retract the foreskin.</li>
      <li>Glans stage I–II: partial penectomy if margins allow function.</li>
      <li><b>Node persisting ≥ 3 weeks after infection treated</b> → bilateral inguinal dissection.</li>
      <li>Cisplatin 100 mg/m² (1.6 m² → 160 mg). HPV vaccine, hygiene, circumcision.</li></ul>`
  });
})();
