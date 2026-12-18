/* Clinical Quest cases, set 314 (18 Dec 2026): Consultant set 314: H. pylori/peptic ulcer, lichen sclerosus, hoarseness, Tourette, oral mucositis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Dyspepsia in Bhutan: cure H. pylori, find the cancer ===================== */
  add({
    id: "hpylori-failed-triple-thimphu", chapter: "apd-adult", chapterTitle: "Peptic Ulcer, Dyspepsia & H. pylori — Adults",
    title: "Two years of omeprazole, no test", teaser: "A 48-year-old Thimphu shopkeeper has taken omeprazole on and off for two years for epigastric pain. Nobody tested for H. pylori. Now he has lost 4 kg. The consultant knows that in Bhutan stomach cancer is the commonest cancer in men, that metronidazole resistance is 81%, and that a stool test on a PPI lies.", specialty: "Gastroenterology", hue: 35, level: 3, diff: 5, band: 6,
    badge: "Test, Treat, Confirm", diagnosis: "H. pylori gastric ulcer (benign on biopsy) after years of untested PPI use",
    patient: "Man, 48 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Weight: "−4 kg in 3 months", Hb: "11.4 g/dL", BP: "128/80", Pulse: "82" }, start: 70, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Each month of delay could let a gastric cancer progress." },
    objectives: [
      { t: "Recognise alarm features and scope promptly", stages: [3, 4] },
      { t: "Choose eradication fitted to Bhutan's resistance", stages: [5, 6] },
      { t: "Confirm cure and heal the ulcer safely", stages: [7, 8] },
      { t: "Handle failure and NSAID protection", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "ppi-years", t: "Repeated PPI courses for years without testing for H. pylori." },
      { id: "metro-triple", t: "Metronidazole-based triple therapy in Bhutan." },
      { id: "test-on-ppi", t: "Testing for cure while still on PPI." },
      { id: "repeat-clari", t: "Repeating clarithromycin after failure." }
    ],
    intro: "<p>A <b>48-year-old shopkeeper</b> from Thimphu has had <b>epigastric pain for 2 years</b>, treated with <b>repeated omeprazole courses</b>. He was <b>never tested for H. pylori</b>. In the last 3 months he has <b>lost 4 kg</b> and feels full early. He took azithromycin twice last year for chest infections.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Alarm features", a: "<b>Weight loss, early satiety; no vomiting, dysphagia or melaena.</b>", k: "key", min: 1, why: "Weight loss and age over 40–45 mandate endoscopy in Bhutan.", sec: "presentation" },
        { t: "NSAIDs and aspirin", a: "Occasional ibuprofen for back pain.", k: "key", min: 1, why: "NSAIDs cause ulcers and bleeding.", sec: "overview" },
        { t: "Previous antibiotics", a: "<b>Azithromycin twice last year.</b>", k: "key", min: 1, why: "Previous macrolides predict clarithromycin resistance.", sec: "manage" },
        { t: "Family history and diet", a: "Father died of stomach cancer; eats smoked and salted meat.", k: "ok", min: 1, why: "Gastric cancer risk factors.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen and nodes", a: "Mild epigastric tenderness; no mass; no Virchow node.", k: "key", min: 1, why: "A mass or node would raise cancer concern.", sec: "presentation" },
        { t: "Pallor", a: "Mild pallor.", k: "ok", min: 1, why: "Anaemia is an alarm feature.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Urgent upper endoscopy with biopsies", tier: 3, tat: 120, a: "<b>2 cm gastric antral ulcer; biopsies benign; rapid urease test positive.</b>", k: "key", why: "Alarm features need endoscopy; all gastric ulcers are biopsied.", sec: "invest" },
        { t: "FBC, ferritin", tier: 2, tat: 60, a: "Hb 11.4; low ferritin.", k: "key", why: "Iron deficiency from chronic blood loss.", sec: "invest" },
        { t: "Another month of omeprazole without endoscopy", tier: 1, tat: 5, a: "—", k: "harm", why: "Repeated PPI can heal over a cancer temporarily and delay diagnosis.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Alarm", q: "He is 48 with weight loss. What is the next step?", sec: "conflicts",
        teach: "Bhutan: endoscopy for new dyspepsia from about age 40–45, or any alarm feature at any age — stomach cancer is the commonest cancer in Bhutanese men. Repeated PPI courses for years without H. pylori testing miss cure and cancer.",
        options: [
          { t: "Urgent endoscopy with biopsy", ok: true, why: "Weight loss and his age are alarm features in a high-incidence country.", ref: "Chapter" },
          { t: "Another omeprazole course", ok: false, harm: 25, pit: "ppi-years", why: "PPIs can mask a gastric cancer." },
          { t: "Stool antigen test and treat only", ok: false, harm: 20, why: "Alarm features need endoscopy first." },
          { t: "Reassure: functional dyspepsia", ok: false, harm: 25, why: "Functional dyspepsia is a diagnosis after normal endoscopy." }
        ] },
      { type: "choose", tag: "Biopsy", q: "Endoscopy shows a gastric ulcer. What must always happen?", sec: "pearls",
        teach: "Biopsy every gastric ulcer and re-scope at 8–12 weeks: some cancers heal over temporarily with PPIs.",
        options: [
          { t: "Biopsy now and repeat endoscopy with biopsy at 8–12 weeks", ok: true, why: "Gastric cancers can look benign and heal temporarily.", ref: "Chapter" },
          { t: "No biopsy: it looks benign", ok: false, harm: 20, why: "Appearance cannot exclude cancer." },
          { t: "Biopsy only duodenal ulcers", ok: false, harm: 15, why: "Gastric ulcers carry the cancer risk." },
          { t: "Surgery immediately", ok: false, harm: 15, why: "Benign ulcers heal with treatment." }
        ] },
      { type: "choose", tag: "Regimen", q: "Which 14-day eradication regimen? (He took azithromycin twice last year.)", sec: "manage",
        teach: "Bhutan STG first line: omeprazole 20–40 mg BD + amoxicillin 1 g BD + clarithromycin 500 mg BD × 14 days (clarithromycin resistance 2%, ~10% in Thimphu). Avoid after previous macrolide use. High-dose dual (omeprazole 40 mg BD + amoxicillin 1 g TDS) uses NEML drugs; amoxicillin resistance 0%. Avoid metronidazole-based triple (~81% resistance).",
        options: [
          { t: "High-dose dual: omeprazole 40 mg twice daily + amoxicillin 1 g three times daily for 14 days", ok: true, why: "Recent macrolides and Thimphu residence raise clarithromycin resistance; no amoxicillin resistance in Bhutan.", ref: "Chapter" },
          { t: "PPI + amoxicillin + metronidazole for 14 days", ok: false, harm: 20, pit: "metro-triple", why: "About 81% of Bhutanese isolates resist metronidazole." },
          { t: "Clarithromycin triple for 7 days", ok: false, harm: 20, why: "Seven-day courses cure less; his macrolide history also counts against it." },
          { t: "Bismuth quadruple from the NEML", ok: false, harm: 10, why: "Bismuth and oral tetracycline are not on the NEML." }
        ] },
      { type: "choose", tag: "Counsel", multi: true, q: "What does he need to know? Select all that apply.", sec: "followup",
        teach: "Take PPI 30–60 min before breakfast and dinner; finish all 14 days despite metallic taste or loose stools; avoid NSAIDs (paracetamol safe); come back at once for black stools, vomiting blood, sudden severe pain.",
        options: [
          { t: "Take all tablets for the full 14 days", ok: true, why: "Completing the course is what cures.", ref: "Chapter" },
          { t: "Take omeprazole 30–60 minutes before breakfast and dinner", ok: true, why: "PPIs work best before meals." },
          { t: "Use paracetamol, not ibuprofen", ok: true, why: "NSAIDs cause ulcers and bleeding." },
          { t: "Stop when the pain settles", ok: false, harm: 15, why: "Stopping early causes treatment failure." }
        ] },
      { type: "choose", tag: "Confirm cure", q: "When should cure be tested, and how?", sec: "invest",
        teach: "Confirm cure in everyone: stool antigen (or breath test) at least 4 weeks after antibiotics and 2 weeks off PPI. A PPI makes the stool antigen falsely negative.",
        options: [
          { t: "Stool antigen at least 4 weeks after antibiotics and 2 weeks off PPI", ok: true, why: "PPIs and recent antibiotics cause false negatives.", ref: "Chapter" },
          { t: "Stool antigen while still on omeprazole", ok: false, harm: 20, pit: "test-on-ppi", why: "PPIs cause false-negative results." },
          { t: "Serology", ok: false, harm: 15, why: "Serology cannot confirm cure." },
          { t: "No test needed if pain is gone", ok: false, harm: 15, why: "Symptoms do not prove eradication." }
        ] },
      { type: "choose", tag: "Healing", q: "How is the gastric ulcer healed and checked?", sec: "manage",
        teach: "Gastric ulcer: PPI for 8 weeks, then repeat endoscopy with biopsies at 8–12 weeks to confirm healing and exclude cancer. Duodenal: further PPI usually unnecessary after eradication unless large or complicated.",
        options: [
          { t: "Omeprazole 8 weeks, then repeat endoscopy with biopsy at 8–12 weeks", ok: true, why: "Confirms healing and excludes cancer.", ref: "Chapter" },
          { t: "Omeprazole for life", ok: false, harm: 10, why: "Long-term PPIs carry risks." },
          { t: "No repeat endoscopy", ok: false, harm: 20, why: "Cancer must be excluded by repeat endoscopy and biopsy." },
          { t: "Ranitidine", ok: false, harm: 10, why: "Ranitidine was withdrawn; famotidine replaced it." }
        ] },
      { type: "choose", tag: "Failure", q: "The stool antigen is still positive after treatment.", sec: "manage",
        teach: "Treatment failure: check adherence; do not repeat clarithromycin; use a different regimen. Levofloxacin triple only after excluding TB and with specialist agreement (NEML: MDR-TB only). After two failures: endoscopy with culture and sensitivity.",
        options: [
          { t: "Check adherence; use a different regimen; after two failures, culture at endoscopy", ok: true, why: "Changing class and then culture-guided therapy improves cure.", ref: "Chapter" },
          { t: "Repeat the same course", ok: false, harm: 15, why: "Repeating a failed regimen rarely cures." },
          { t: "Clarithromycin triple now", ok: false, harm: 15, pit: "repeat-clari", why: "Prior macrolide exposure predicts failure." },
          { t: "Levofloxacin without checking for TB", ok: false, harm: 20, why: "Levofloxacin is reserved for MDR-TB; exclude TB first." }
        ] },
      { type: "choose", tag: "NSAID", q: "Months later, aged 66, he needs aspirin and clopidogrel after a stent.", sec: "scenarios",
        teach: "PPI co-therapy if age ≥65, previous ulcer or bleeding, high-dose NSAID, or combination with aspirin, clopidogrel, anticoagulant or steroids. With clopidogrel, prefer pantoprazole (omeprazole reduces clopidogrel activation).",
        options: [
          { t: "PPI co-therapy, preferring pantoprazole with clopidogrel", ok: true, why: "Previous ulcer and dual antiplatelets need protection.", ref: "Chapter" },
          { t: "No protection: ulcer is cured", ok: false, harm: 20, why: "Previous ulcer plus antiplatelets is high risk." },
          { t: "Stop the clopidogrel", ok: false, harm: 25, why: "Stopping antiplatelets after a stent risks thrombosis." },
          { t: "Omeprazole with clopidogrel", ok: false, harm: 10, why: "Omeprazole reduces clopidogrel activation." }
        ] }
    ],
    debrief: "<ul><li>In Bhutan, endoscopy for new dyspepsia from ~40–45 or any alarm feature — stomach cancer is the commonest cancer in men. Never give years of PPI without testing.</li><li>Biopsy every gastric ulcer; re-scope at 8–12 weeks.</li><li>14 days always. STG clarithromycin triple works (2% resistance) unless prior macrolides/Thimphu concerns → high-dose dual (omeprazole 40 mg BD + amoxicillin 1 g TDS). Never metronidazole triple (~81% resistance).</li><li>Confirm cure 4 weeks after antibiotics and 2 weeks off PPI. Failure: change regimen, no repeat clarithromycin, culture after two failures.</li><li>PPI protection with antiplatelets/NSAIDs in high risk; pantoprazole with clopidogrel.</li></ul>"
  });

  /* ===================== 2. Lichen sclerosus: ten years of 'thrush' ===================== */
  add({
    id: "ls-ten-years-thrush-62", chapter: "lichen-sclerosus", chapterTitle: "Lichen Sclerosus",
    title: "Ten years of 'thrush'", teaser: "A 62-year-old woman has had vulval itch for ten years, treated again and again with antifungal pessaries. Nobody looked. Now sex is impossible and there is a small sore that won't heal. The consultant examines, uses the right steroid the right way, biopsies what must be biopsied — and later sees a girl whose bruising worried her school.", specialty: "Gynaecology / Dermatology", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Look at the Vulva", diagnosis: "Vulval lichen sclerosus with a non-healing area (biopsy: no carcinoma)",
    patient: "Woman, 62 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "132/80", Pulse: "74", Temp: "36.7 °C", Itch: "severe at night" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Untreated disease scars further and carries cancer risk." },
    objectives: [
      { t: "Examine and recognise lichen sclerosus", stages: [3, 4] },
      { t: "Biopsy what needs biopsy", stages: [5] },
      { t: "Treat with the correct steroid regimen", stages: [6, 7] },
      { t: "Follow up for life and recognise special groups", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "antifungal-repeat", t: "Repeated antifungals without examining." },
      { id: "weak-steroid", t: "Using only weak steroid." },
      { id: "no-biopsy-ulcer", t: "Not biopsying a new lump or ulcer." },
      { id: "abuse-assumed", t: "Assuming abuse in a girl without considering LS." }
    ],
    intro: "<p>A <b>62-year-old woman</b> has had <b>vulval itch for 10 years</b>, treated with <b>antifungal pessaries many times</b>. Nobody examined her. Now <b>intercourse is impossible</b>, she has <b>pain passing stool</b>, and there is a <b>small sore that has not healed for 6 weeks</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch and treatment history", a: "<b>Severe itch, worse at night; many antifungal courses with no lasting benefit.</b>", k: "key", min: 1, why: "Failure of antifungals suggests another diagnosis.", sec: "pearls" },
        { t: "Sex and bowels", a: "<b>Painful splits with intercourse; pain passing stool.</b>", k: "key", min: 1, why: "Fragile skin and scarring cause these.", sec: "presentation" },
        { t: "Non-healing area", a: "<b>A sore on the left labium for 6 weeks.</b>", k: "key", min: 1, why: "A non-healing area is a cancer warning sign.", sec: "presentation" },
        { t: "Discharge, mouth sores", a: "No discharge; mouth normal.", k: "ok", min: 1, why: "Discharge suggests candida; mouth lesions suggest lichen planus.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vulva and perianal skin", a: "<b>Porcelain-white, thin, crinkled skin in a figure-of-eight; purpura; loss of labia minora; narrowed introitus.</b>", k: "key", min: 1, why: "Classic lichen sclerosus with scarring.", sec: "presentation" },
        { t: "The sore", a: "<b>6 mm eroded, slightly raised area on the left labium.</b>", k: "key", min: 1, why: "Needs biopsy to exclude squamous cell carcinoma.", sec: "invest" },
        { t: "Vagina and mouth", a: "Vagina and mouth spared.", k: "ok", min: 1, why: "LS spares mucosa, unlike lichen planus.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Punch biopsy of the non-healing area", tier: 3, tat: 120, a: "<b>Lichen sclerosus with erosion; no dysplasia or carcinoma.</b>", k: "key", why: "Excludes cancer in a non-healing area.", sec: "invest" },
        { t: "Another antifungal course without examination", tier: 1, tat: 5, a: "—", k: "harm", why: "Years of antifungals delayed diagnosis and allowed scarring.", sec: "pearls" },
        { t: "Swab", tier: 2, tat: 60, a: "No candida.", k: "ok", why: "Swab only if infection is suspected.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "Lichen sclerosus: chronic, probably autoimmune anogenital skin disease; white, thin, crinkly skin, bruising, splits, scarring (fused labia, narrowed introitus); severe itch. Not infectious, not sexually transmitted. Spares vagina and mouth.",
        options: [
          { t: "Vulval lichen sclerosus", ok: true, why: "White crinkled skin with scarring, sparing the vagina.", ref: "Merck 2025" },
          { t: "Recurrent thrush", ok: false, harm: 20, pit: "antifungal-repeat", why: "Antifungals failed and there is no discharge." },
          { t: "Lichen planus", ok: false, harm: 10, why: "Lichen planus involves the vagina and mouth." },
          { t: "A sexually transmitted infection", ok: false, harm: 15, why: "LS is not sexually transmitted." }
        ] },
      { type: "choose", tag: "Delay", q: "Why did this take 10 years?", sec: "pearls",
        teach: "Repeated antifungals without examining cause years of delay and scarring. Many women are treated for 'thrush' for years — examine the vulva in anyone with chronic vulval itch.",
        options: [
          { t: "Repeated antifungals without anyone examining the vulva", ok: true, why: "Examination would have shown LS years earlier.", ref: "Chapter" },
          { t: "LS cannot be diagnosed clinically", ok: false, harm: 10, why: "It is usually a clinical diagnosis." },
          { t: "It is rare after menopause", ok: false, harm: 10, why: "Postmenopausal women are the commonest group." },
          { t: "Stronger antifungals were needed", ok: false, harm: 20, pit: "antifungal-repeat", why: "It was never fungal, so stronger antifungals cannot help." }
        ] },
      { type: "choose", tag: "Biopsy", q: "Should the 6-week sore be biopsied?", sec: "invest",
        teach: "Biopsy any thickened, ulcerated or non-healing area, or if the diagnosis is uncertain or not improving. Lifetime genital squamous cell carcinoma risk about 4–5%. Not biopsying a new lump or ulcer misses carcinoma.",
        options: [
          { t: "Yes: a non-healing area needs biopsy to exclude squamous cell carcinoma", ok: true, why: "Cancer risk is real in long-standing LS.", ref: "Merck 2025" },
          { t: "No: treat with steroid and see", ok: false, harm: 20, pit: "no-biopsy-ulcer", why: "A cancer could be missed." },
          { t: "Biopsy every patient with LS routinely", ok: false, harm: 5, why: "Biopsy is for uncertain, thickened or ulcerated areas." },
          { t: "Excise the whole vulva", ok: false, harm: 25, why: "Grossly excessive without a diagnosis." }
        ] },
      { type: "choose", tag: "Steroid", q: "Biopsy shows LS, no cancer. Which treatment?", sec: "manage",
        teach: "Clobetasol propionate 0.05% (ointment preferred; NEML cream at RRH): a fingertip unit (~0.5 g) once daily for month 1, alternate days month 2, twice weekly month 3; ~30 g lasts 3 months. Then maintenance (often twice weekly). Using only weak steroid does not control disease.",
        options: [
          { t: "Clobetasol 0.05%: daily 1 month, alternate days 1 month, twice weekly 1 month, then maintenance", ok: true, why: "Super-potent steroid is first line; the taper is standard.", ref: "Kirtschig 2016" },
          { t: "Hydrocortisone 1% cream", ok: false, harm: 20, pit: "weak-steroid", why: "Weak steroid does not control LS." },
          { t: "Antifungal plus hydrocortisone", ok: false, harm: 20, pit: "antifungal-repeat", why: "Not fungal; steroid too weak." },
          { t: "Oestrogen cream alone", ok: false, harm: 15, why: "Oestrogen treats atrophy, not lichen sclerosus." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "What else helps? Select all that apply.", sec: "manage",
        teach: "Show exactly where to apply (mirror, diagram); explain correctly used super-potent steroid is safe on this skin. Soap substitute and emollient; avoid irritants; lubricant for sex. Support sexual function and wellbeing.",
        options: [
          { t: "Show exactly where to apply using a mirror", ok: true, why: "Correct application improves results.", ref: "Kirtschig 2016" },
          { t: "Soap substitute and emollient; avoid irritants", ok: true, why: "Emollients and soap substitutes protect fragile skin." },
          { t: "Explain that correctly used clobetasol is safe on this skin", ok: true, why: "Fear of steroids reduces adherence." },
          { t: "Stop completely after the first course", ok: false, harm: 15, why: "Relapse and scarring follow; maintenance is needed." }
        ] },
      { type: "choose", tag: "Follow-up", q: "After the 3-month course she is much better. What next?", sec: "followup",
        teach: "Review at the end of the 3-month course to set maintenance; then long-term follow-up for life, which keeps patients using treatment and lets new lumps or ulcers be biopsied early. Teach self-examination with a mirror.",
        options: [
          { t: "Maintenance at the lowest effective frequency, lifelong follow-up and self-examination", ok: true, why: "Consistent treatment lowers scarring and cancer risk.", ref: "De Luca 2023" },
          { t: "Discharge: cured", ok: false, harm: 20, why: "LS is chronic; cancer surveillance is lifelong." },
          { t: "Daily clobetasol forever", ok: false, harm: 10, why: "Use the lowest frequency that controls it." },
          { t: "Annual biopsies", ok: false, harm: 5, why: "Biopsy new lumps or ulcers, not routinely." }
        ] },
      { type: "choose", tag: "Girl", q: "A different case: 6-year-old girl with vulval bruising and itch; the school raises abuse concern.", sec: "scenarios",
        teach: "Girls: itch, constipation, bruising and bleeding of vulval skin — may be mistaken for sexual abuse. Examine with an experienced clinician; consider LS; safeguarding assessment as indicated. LS can coexist with abuse.",
        options: [
          { t: "Experienced examination considering LS, with safeguarding assessment as indicated", ok: true, why: "LS mimics abuse but both can coexist.", ref: "Merck 2025" },
          { t: "Abuse: report without examination", ok: false, harm: 20, pit: "abuse-assumed", why: "LS must be considered by an experienced examiner." },
          { t: "Dismiss the school's concern", ok: false, harm: 20, why: "Safeguarding must still be assessed." },
          { t: "Treat thrush", ok: false, harm: 15, pit: "antifungal-repeat", why: "Examine first; this may be lichen sclerosus, not thrush." }
        ] }
    ],
    debrief: "<ul><li>Chronic vulval itch: examine — don't keep prescribing antifungals. White crinkled skin with scarring, sparing vagina/mouth = lichen sclerosus.</li><li>Biopsy any thickened, ulcerated or non-healing area (lifetime SCC risk ~4–5%).</li><li>Clobetasol 0.05% (ointment if possible): daily 1 month → alternate days → twice weekly, then maintenance; weak steroids fail.</li><li>Show where to apply; emollients; lifelong follow-up and self-examination.</li><li>Girls: LS can look like abuse — experienced examination plus safeguarding as indicated.</li></ul>"
  });

  /* ===================== 3. Hoarseness in a bidi smoker: look at the cords ===================== */
  add({
    id: "hoarse-bidi-farmer-six-weeks", chapter: "hoarseness-laryngeal", chapterTitle: "Hoarseness and Laryngeal Cancer Warning Signs",
    title: "A rough voice for six weeks", teaser: "A 62-year-old farmer who has smoked bidis for 40 years has had a rough voice for six weeks with no cold. He has had two antibiotic courses for 'laryngitis'. The consultant knows that glottic cancer announces itself early through the voice — if someone looks — and that a breathy voice can come from the chest.", specialty: "ENT / Head and Neck", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Look at the Cords", diagnosis: "Early glottic squamous cell carcinoma (T1)",
    patient: "Man, 62 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { SpO2: "97%", Pulse: "78", BP: "136/84", Voice: "hoarse, no stridor" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Early laryngeal cancer is curable with voice preserved; delay loses that chance." },
    objectives: [
      { t: "Recognise red flags and examine the larynx", stages: [3] },
      { t: "Biopsy and stage properly", stages: [4, 5] },
      { t: "Choose voice-preserving treatment", stages: [6, 7] },
      { t: "Recognise palsy and airway emergencies", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "antibiotics-months", t: "Repeated antibiotics for months of hoarseness." },
      { id: "blame-age", t: "Blaming age for a voice change." },
      { id: "larynx-only", t: "Only looking at the larynx in cord palsy." },
      { id: "no-second-primary", t: "Missing a second primary." }
    ],
    intro: "<p>A <b>62-year-old farmer</b> has <b>smoked bidis for 40 years</b> and chews tobacco. His voice has been <b>rough for 6 weeks</b> without a cold. He has had <b>two antibiotic courses for 'laryngitis'</b>. No pain, no breathing difficulty.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration and onset", a: "<b>6 weeks, steadily worse, no preceding cold.</b>", k: "key", min: 1, why: "Hoarseness over 2–3 weeks needs laryngoscopy.", sec: "glance" },
        { t: "Tobacco and alcohol", a: "<b>Bidis 40 years; chewing tobacco; ara daily.</b>", k: "key", min: 1, why: "Smoking and alcohol are the main laryngeal cancer risks.", sec: "presentation" },
        { t: "Red flags: neck lump, dysphagia, ear pain, haemoptysis, weight loss", a: "None.", k: "key", min: 1, why: "These suggest more advanced disease.", sec: "presentation" },
        { t: "Neck or chest surgery, voice use", a: "None; not a heavy voice user.", k: "ok", min: 1, why: "Surgery suggests nerve injury; voice use suggests nodules.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Flexible laryngoscopy", a: "<b>Irregular white lesion on the right vocal fold; both folds move normally.</b>", k: "key", min: 1, why: "A lesion with normal mobility suggests early glottic cancer.", sec: "invest" },
        { t: "Neck nodes, chest", a: "No nodes; chest clear.", k: "key", min: 1, why: "Nodes would change staging.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Operative endoscopy with biopsy and panendoscopy", tier: 3, tat: 120, a: "<b>Squamous cell carcinoma, right vocal fold; no second primary.</b>", k: "key", why: "Biopsy confirms; up to 10% have a second primary.", sec: "invest" },
        { t: "Contrast CT neck and chest imaging", tier: 3, tat: 120, a: "<b>Confined to the right fold; no nodes; chest clear.</b>", k: "key", why: "Stages the cancer.", sec: "invest" },
        { t: "Third course of antibiotics", tier: 1, tat: 5, a: "—", k: "harm", why: "More antibiotics delay the cancer diagnosis.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Red flags", q: "Why must his larynx be examined now?", sec: "glance",
        teach: "Voice change ≥2 weeks needs the cords and their movement examined; red flags: smoker, hoarseness >2–3 weeks, neck lump, stridor, dysphagia, ear pain. NICE: age ≥45 with persistent unexplained hoarseness → urgent cancer referral.",
        options: [
          { t: "Persistent hoarseness over 2–3 weeks in a smoker aged ≥45: urgent laryngoscopy", ok: true, why: "Glottic cancer often shows itself early through the voice.", ref: "NICE NG12" },
          { t: "A third antibiotic course", ok: false, harm: 25, pit: "antibiotics-months", why: "Viral laryngitis is self-limited; antibiotics delay diagnosis." },
          { t: "It is ageing of the voice", ok: false, harm: 25, pit: "blame-age", why: "A marked voice change should not be blamed on age." },
          { t: "Voice rest for 3 more months", ok: false, harm: 20, why: "Three more months of delay risks cancer progression." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Laryngoscopy shows a white irregular lesion; the fold moves normally. Next?", sec: "invest",
        teach: "Suspicious lesion: operative endoscopy + biopsy, and look for a second primary in the upper aerodigestive tract (up to 10%). Confirmed cancer: contrast CT neck, chest imaging, often PET.",
        options: [
          { t: "Operative biopsy with panendoscopy for a second primary, then CT staging", ok: true, why: "Confirms the cancer and finds synchronous tumours.", ref: "Merck 2024" },
          { t: "Treat as nodules with voice therapy", ok: false, harm: 20, why: "An irregular white lesion in a smoker needs biopsy." },
          { t: "Biopsy the larynx only", ok: false, harm: 25, pit: "no-second-primary", why: "Second primaries occur in up to 10%." },
          { t: "Start radiotherapy without biopsy", ok: false, harm: 20, why: "Tissue diagnosis comes first." }
        ] },
      { type: "choose", tag: "Stage", q: "Cancer confined to one vocal fold, normal mobility, no nodes. What stage group?", sec: "manage",
        teach: "Early laryngeal cancer (T1–T2): laser/endoscopic surgery or radiotherapy — both usually preserve voice. T3: radiotherapy ± chemotherapy. T4: laryngectomy + radiotherapy ± chemotherapy, or chemoradiation.",
        options: [
          { t: "Early (T1) glottic cancer", ok: true, why: "Confined to one fold with normal mobility and no nodes.", ref: "Merck 2024" },
          { t: "T4: needs laryngectomy", ok: false, harm: 25, why: "This is early disease that does not need laryngectomy." },
          { t: "Metastatic", ok: false, harm: 20, why: "Staging shows no spread to nodes or chest." },
          { t: "Benign polyp", ok: false, harm: 20, why: "The biopsy shows carcinoma, not a polyp." }
        ] },
      { type: "choose", tag: "Treatment", q: "What treatment does he need?", sec: "manage",
        teach: "T1–T2: laser/endoscopic surgery or radiotherapy — both usually preserve voice. Radiotherapy may need referral abroad. Stop smoking and alcohol.",
        options: [
          { t: "Endoscopic/laser surgery or radiotherapy — both usually preserve the voice", ok: true, why: "Early disease is curable with voice preserved.", ref: "Merck 2024" },
          { t: "Total laryngectomy", ok: false, harm: 25, why: "Excessive for T1 disease." },
          { t: "Chemotherapy alone", ok: false, harm: 20, why: "Not the treatment for early glottic cancer." },
          { t: "Watch and wait", ok: false, harm: 25, why: "Untreated cancer progresses." }
        ] },
      { type: "choose", tag: "After", multi: true, q: "What else does he need? Select all that apply.", sec: "manage",
        teach: "Stop smoking and alcohol; regular head-and-neck review; after total laryngectomy (if ever needed), voice rehabilitation. Tobacco use including chewing tobacco must be addressed.",
        options: [
          { t: "Stop smoking, chewing tobacco and alcohol", ok: true, why: "Continued use drives recurrence and second primaries.", ref: "Merck 2024" },
          { t: "Regular head-and-neck follow-up", ok: true, why: "Detects recurrence early." },
          { t: "Prompt review for any new voice change or neck lump", ok: true, why: "Recurrence often shows the same way." },
          { t: "No follow-up after successful treatment", ok: false, harm: 20, why: "Recurrence and second primaries are common." }
        ] },
      { type: "choose", tag: "Breathy voice", q: "A different smoker has a breathy, weak voice, coughs on drinks and has haemoptysis; laryngoscopy shows a still left vocal fold.", sec: "scenarios",
        teach: "Breathy voice and haemoptysis in a smoker: left cord palsy from lung/mediastinal tumour or TB — image the whole nerve path (skull base to chest). The left recurrent laryngeal nerve loops under the aortic arch. Only looking at the larynx misses the cause.",
        options: [
          { t: "Image the whole nerve path, skull base to chest — lung or mediastinal tumour or TB likely", ok: true, why: "The left nerve's long course runs through the chest.", ref: "Merck 2026" },
          { t: "Treat as laryngitis", ok: false, harm: 20, why: "A paralysed fold is not laryngitis." },
          { t: "Image only the larynx", ok: false, harm: 30, pit: "larynx-only", why: "The cause is often in the chest." },
          { t: "Voice therapy only", ok: false, harm: 15, why: "The cause of the palsy must be found first." }
        ] },
      { type: "choose", tag: "Stridor", q: "Another patient with hoarseness now has stridor.", sec: "scenarios",
        teach: "Hoarseness + stridor: airway emergency — oxygen, sit up, urgent ENT/anaesthesia.",
        options: [
          { t: "Airway emergency: oxygen, sit upright, urgent ENT and anaesthesia", ok: true, why: "Stridor means critical airway narrowing.", ref: "Merck 2025" },
          { t: "Outpatient laryngoscopy next month", ok: false, harm: 30, why: "The airway may close before next month." },
          { t: "Antibiotics and home", ok: false, harm: 25, why: "This misses an airway emergency." },
          { t: "Lie him flat for examination", ok: false, harm: 20, why: "Lying flat can worsen obstruction." }
        ] }
    ],
    debrief: "<ul><li>Hoarseness ≥2–3 weeks, or any red flag (smoker, neck lump, dysphagia, ear pain, stridor) → look at the cords. NICE: ≥45 with persistent unexplained hoarseness → urgent cancer pathway.</li><li>Don't give antibiotics for months or blame age.</li><li>Suspicious lesion → operative biopsy + panendoscopy (second primary up to 10%) → CT staging.</li><li>T1–T2: laser/endoscopic surgery or radiotherapy — both usually preserve voice. Stop tobacco and alcohol; regular follow-up.</li><li>Breathy voice + still left fold → image skull base to chest. Hoarseness + stridor = airway emergency.</li></ul>"
  });

  /* ===================== 4. Tics: the boy punished at school ===================== */
  add({
    id: "tic-boy-punished-adhd", chapter: "tic-disorders", chapterTitle: "Tic Disorders and Tourette Syndrome",
    title: "Punished for blinking and grunting", teaser: "A 10-year-old boy has blinked, shrugged and grunted for 18 months. His teacher punishes him; a relative says spirits are involved; another clinic wants to start haloperidol. He also cannot sit still or finish work. The consultant names Tourette syndrome, treats what matters most, and keeps medicine for when it is truly needed.", specialty: "Child Psychiatry / Paediatric Neurology", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Explain Before You Prescribe", diagnosis: "Tourette syndrome with ADHD",
    patient: "Boy, 10 years, 30 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "88", BP: "102/66", Temp: "36.7 °C", School: "falling grades" }, start: 75, target: 44,
    decay: { grace: 39, every: 15, drop: 2, why: "Punishment and untreated ADHD worsen tics, mood and schooling." },
    objectives: [
      { t: "Recognise Tourette syndrome", stages: [3] },
      { t: "Educate family and school", stages: [4, 5] },
      { t: "Treat comorbidity and use behavioural therapy first", stages: [6, 7] },
      { t: "Use medicine only when needed and wisely", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "punish", t: "Punishing tics." },
      { id: "medicate-mild", t: "Medicating mild tics." },
      { id: "ignore-adhd", t: "Ignoring ADHD or OCD." },
      { id: "judge-2wk", t: "Judging treatment after 2 weeks." }
    ],
    intro: "<p>A <b>10-year-old boy</b> has <b>blinked, shrugged his shoulders and grunted</b> for <b>18 months</b>. His <b>teacher punishes him</b> for 'making noises'. A relative believes spirits are involved. He <b>cannot sit still</b> and his grades are falling. Another clinic suggested <b>haloperidol</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tic features", a: "<b>An itch-like urge before tics; can hold them back briefly; worse when tired or watching TV.</b>", k: "key", min: 1, why: "Premonitory urge and brief suppression are typical of tics.", sec: "presentation" },
        { t: "Duration and types", a: "<b>Motor (blinking, shrugging) and vocal (grunting) tics for 18 months.</b>", k: "key", min: 1, why: "Both types for more than a year = Tourette syndrome.", sec: "overview" },
        { t: "Attention and behaviour", a: "<b>Inattentive, fidgety, impulsive at home and school.</b>", k: "key", min: 1, why: "ADHD is the commonest comorbidity.", sec: "glance" },
        { t: "Sore throat, new drugs, family tics", a: "No recent sore throat; no medicines; father blinked as a boy.", k: "ok", min: 1, why: "Excludes chorea and drug causes; tics run in families.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurological examination", a: "Normal between tics; no chorea.", k: "key", min: 1, why: "Chorea would suggest Sydenham after rheumatic fever.", sec: "ddx" },
        { t: "Mood and bullying", a: "Sad, teased by classmates.", k: "ok", min: 1, why: "Bullying and low self-esteem are complications.", sec: "complications" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "A short phone video of the tics from his parents", tier: 1, tat: 5, a: "Typical simple motor and vocal tics.", k: "key", why: "Video helps confirm the diagnosis.", sec: "invest" },
        { t: "ADHD rating scales from home and school", tier: 1, tat: 30, a: "Consistent with ADHD.", k: "key", why: "Confirms the comorbidity.", sec: "glance" },
        { t: "Routine EEG and brain MRI", tier: 3, tat: 120, a: "—", k: "low", why: "Tests are not routine; diagnosis is clinical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Tourette syndrome: both motor and vocal tics for more than 1 year, onset before 18, not due to a substance or another disease. Provisional: <1 year. Persistent: motor or vocal (not both) >1 year.",
        options: [
          { t: "Tourette syndrome with ADHD", ok: true, why: "Motor and vocal tics for over a year, plus ADHD features.", ref: "Merck 2025" },
          { t: "Provisional tic disorder", ok: false, harm: 10, why: "Over a year with both types is Tourette." },
          { t: "Deliberate misbehaviour", ok: false, harm: 20, pit: "punish", why: "Tics are involuntary, not deliberate misbehaviour." },
          { t: "Seizures", ok: false, harm: 10, why: "Urge, suppression and awareness point to tics." }
        ] },
      { type: "choose", tag: "Beliefs", q: "The relative believes spirits cause the tics.", sec: "glance",
        teach: "Tics are not caused by spirits or bad behaviour. Psychoeducation: tics are involuntary, common, and usually improve in adolescence; start 4–6, worst 10–12. Explain respectfully.",
        options: [
          { t: "Explain respectfully that tics come from brain circuits, are involuntary and usually improve in adolescence", ok: true, why: "Understanding reduces blame and stress.", ref: "Merck 2025" },
          { t: "Dismiss the family's beliefs rudely", ok: false, harm: 15, why: "Respectful explanation builds trust." },
          { t: "Agree and refer for ritual only", ok: false, harm: 15, why: "Families need accurate information." },
          { t: "Say tics are permanent and worsening", ok: false, harm: 15, why: "Most fade in adolescence." }
        ] },
      { type: "choose", tag: "School", multi: true, q: "What should the school do? Select all that apply.", sec: "manage",
        teach: "Tell teachers; help classmates understand; allow breaks and extra exam time if needed; avoid drawing attention to or punishing tics. Stress worsens tics.",
        options: [
          { t: "Stop punishing tics — they are involuntary", ok: true, why: "Punishment adds stress and worsens tics.", ref: "Merck 2025" },
          { t: "Help classmates understand", ok: true, why: "Classmates' understanding reduces bullying." },
          { t: "Allow breaks and extra exam time if needed", ok: true, why: "Breaks and extra time support his learning." },
          { t: "Tell him to stop the tics in class", ok: false, harm: 15, pit: "punish", why: "Drawing attention worsens tics." }
        ] },
      { type: "choose", tag: "Priority", q: "What often matters more than the tics?", sec: "manage",
        teach: "Look for and treat ADHD, OCD, anxiety, learning disorders — often more important than the tics. ADHD: low-dose stimulants can be used, or atomoxetine (specialist).",
        options: [
          { t: "His ADHD — treat it (specialist), as it drives his school problems", ok: true, why: "Comorbid ADHD often causes more impairment than tics.", ref: "Merck 2025" },
          { t: "Only the tics matter", ok: false, harm: 15, pit: "ignore-adhd", why: "ADHD is often the main problem." },
          { t: "ADHD cannot be treated in Tourette", ok: false, harm: 15, why: "Low-dose stimulants or atomoxetine can be used." },
          { t: "Ignore his low mood", ok: false, harm: 15, why: "Mood and bullying need attention." }
        ] },
      { type: "choose", tag: "Behavioural", q: "The tics interfere with his self-image. What first?", sec: "conflicts",
        teach: "CBIT (comprehensive behavioural intervention for tics) including habit reversal: awareness of the urge plus a competing movement, with relaxation — first-line before medicine.",
        options: [
          { t: "CBIT / habit reversal therapy", ok: true, why: "Behavioural therapy is first line for interfering tics.", ref: "ESSTS 2022" },
          { t: "Haloperidol now", ok: false, harm: 20, why: "Haloperidol is only for selected severe resistant cases." },
          { t: "Long-term antibiotics for PANDAS", ok: false, harm: 15, why: "Not recommended for tics." },
          { t: "Nothing can help", ok: false, harm: 10, why: "Behavioural therapy works." }
        ] },
      { type: "choose", tag: "Medicine", q: "Despite therapy, painful neck tics are injuring him. Which medicine?", sec: "drugs",
        teach: "Medicine (specialist) only if behavioural therapy is not enough: aripiprazole (NEML) — ESSTS first choice; risperidone (NEML) alternative; clonidine/guanfacine preferred with ADHD but not on NEML. Lowest dose that makes tics tolerable; taper as tics wane. Haloperidol for severe resistant cases only.",
        options: [
          { t: "Aripiprazole (NEML), specialist-led, at the lowest effective dose", ok: true, why: "First-choice drug; available locally.", ref: "ESSTS 2022" },
          { t: "Haloperidol as first choice", ok: false, harm: 15, why: "Reserved for severe resistant tics; more side effects." },
          { t: "Medicate all tics from the start", ok: false, harm: 15, pit: "medicate-mild", why: "Medicine only when tics interfere and therapy is not enough." },
          { t: "High doses to stop every tic", ok: false, harm: 15, why: "Aim for tolerable tics at the lowest dose." }
        ] },
      { type: "choose", tag: "Review", q: "Two weeks after starting, tics are worse. The family wants to switch drugs.", sec: "followup",
        teach: "Tics wax and wane, so judge treatment over months — natural improvement can look like a response. Judging after 2 weeks misleads. Taper medicine as tics settle.",
        options: [
          { t: "Tics wax and wane: review over months before judging", ok: true, why: "Short-term changes are often natural fluctuation.", ref: "Merck 2025" },
          { t: "Switch drugs now", ok: false, harm: 15, pit: "judge-2wk", why: "Two weeks is too short to judge." },
          { t: "Double the dose", ok: false, harm: 15, pit: "judge-2wk", why: "Fluctuation is expected; doubling the dose is premature." },
          { t: "Stop all treatment permanently", ok: false, harm: 10, why: "Review over months first before stopping." }
        ] }
    ],
    debrief: "<ul><li>Motor and vocal tics >1 year with premonitory urge and brief suppression = Tourette syndrome — involuntary, not misbehaviour or spirits.</li><li>Educate family and school; stop punishment; classmates' understanding; exam accommodations.</li><li>Treat ADHD (often the bigger problem), OCD, anxiety, mood.</li><li>CBIT/habit reversal first; medicine only if tics still interfere: aripiprazole (NEML) at lowest dose; haloperidol only for severe resistant cases.</li><li>Tics wax and wane — judge treatment over months.</li></ul>"
  });

  /* ===================== 5. Oral mucositis: the mouth that stops a cancer treatment ===================== */
  add({
    id: "mucositis-5fu-neutropenic-fever", chapter: "oral-mucositis", chapterTitle: "Oral Mucositis from Chemotherapy and Radiotherapy",
    title: "Day 9 after 5-FU: cannot swallow", teaser: "A 52-year-old with colon cancer, nine days after bolus 5-FU, cannot swallow even water, has painful mouth ulcers and a fever of 38.6 °C. The consultant grades the mucositis, recognises the neutropenic sepsis hiding behind it, looks for infection that mimics it — and prevents it next cycle with something that costs almost nothing.", specialty: "Oncology", hue: 5, level: 3, diff: 5, band: 6,
    badge: "Ice Chips Next Time", diagnosis: "WHO grade 4 oral mucositis with febrile neutropenia after bolus 5-FU",
    patient: "Man, 52 years, 60 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "38.6 °C", Pulse: "112", BP: "96/60", ANC: "0.3 × 10⁹/L" }, start: 60, target: 135,
    decay: { grace: 130, every: 12, drop: 3, why: "Neutropenic sepsis and dehydration progress quickly." },
    objectives: [
      { t: "Grade the mucositis and spot sepsis", stages: [3, 4] },
      { t: "Admit and treat pain, fluids and nutrition", stages: [5, 6] },
      { t: "Recognise infections that mimic mucositis", stages: [7, 8] },
      { t: "Prevent mucositis next time", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "miss-neutropenia", t: "Missing febrile neutropenia behind mucositis." },
      { id: "undertreated-pain", t: "Undertreated pain." },
      { id: "miss-hsv", t: "Missing HSV or Candida." },
      { id: "chlorhexidine", t: "Chlorhexidine to prevent radiotherapy mucositis." }
    ],
    intro: "<p>A <b>52-year-old man</b> with colon cancer received <b>bolus 5-fluorouracil</b> 9 days ago. He has <b>painful mouth ulcers</b>, <b>cannot swallow even water</b>, and has a <b>fever of 38.6 °C</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing after chemotherapy", a: "<b>Started day 6; worse daily.</b>", k: "key", min: 1, why: "Chemotherapy mucositis starts about a week after a cycle.", sec: "glance" },
        { t: "Intake", a: "<b>Nothing by mouth for 24 hours; drooling.</b>", k: "key", min: 1, why: "Unable to take anything by mouth = WHO grade 4.", sec: "invest" },
        { t: "Fever and rigors", a: "<b>Shivering since this morning.</b>", k: "key", min: 1, why: "Fever after chemotherapy may be neutropenic sepsis.", sec: "manage" },
        { t: "Mouth care before treatment", a: "No dental check; no oral care advice.", k: "ok", min: 1, why: "Pre-treatment dental and oral care prevent problems.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth", a: "<b>Confluent ulcers with pseudomembrane on cheeks, floor of mouth and lateral tongue; a cluster of small vesicles on the hard palate.</b>", k: "key", min: 1, why: "Non-keratinised sites suggest mucositis; hard palate vesicles suggest HSV.", sec: "presentation" },
        { t: "Circulation", a: "<b>Pulse 112, BP 96/60, dry.</b>", k: "key", min: 1, why: "Signs of sepsis and dehydration.", sec: "manage" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC and blood cultures", tier: 2, tat: 60, a: "<b>ANC 0.3 × 10⁹/L.</b>", k: "key", why: "Confirms febrile neutropenia.", sec: "invest" },
        { t: "Swab of palatal vesicles for HSV", tier: 2, tat: 120, a: "HSV positive.", k: "key", why: "Atypical sites suggest HSV.", sec: "ddx" },
        { t: "Creatinine and electrolytes", tier: 2, tat: 60, a: "Pre-renal AKI.", k: "ok", why: "Dehydration from no intake.", sec: "complications" }
      ] },
      { type: "choose", tag: "Grade", q: "He cannot take anything by mouth. WHO grade?", sec: "invest",
        teach: "WHO grades: 0 none; 1 erythema and soreness; 2 ulcers, can eat solids; 3 ulcers, liquid diet only; 4 ulcers, alimentation not possible.",
        options: [
          { t: "Grade 4", ok: true, why: "Ulcers with no oral intake possible.", ref: "Kusiak 2020" },
          { t: "Grade 2", ok: false, harm: 15, why: "Grade 2 patients can still eat solids." },
          { t: "Grade 3", ok: false, harm: 10, why: "Grade 3 can take liquids; he cannot." },
          { t: "Grade 1", ok: false, harm: 20, why: "He has extensive ulcers, far beyond grade 1." }
        ] },
      { type: "choose", tag: "Fever", q: "Fever 38.6 °C, ANC 0.3. What is the priority?", sec: "manage",
        teach: "Mucositis + fever + ANC 0.3: febrile neutropenia — cultures, empiric IV antibiotics per protocol. Mucositis breaks the mucosal barrier and allows bacteraemia.",
        options: [
          { t: "Febrile neutropenia: blood cultures and empiric IV antibiotics now", ok: true, why: "Neutropenic sepsis can kill within hours.", ref: "MASCC 2020" },
          { t: "Mouthwash and review tomorrow", ok: false, harm: 30, pit: "miss-neutropenia", why: "Sepsis would go untreated." },
          { t: "Paracetamol for the fever only", ok: false, harm: 25, pit: "miss-neutropenia", why: "The infection needs antibiotics." },
          { t: "Wait for culture results", ok: false, harm: 25, why: "Empiric antibiotics must not wait." }
        ] },
      { type: "choose", tag: "Admit", multi: true, q: "What does grade 4 mucositis need? Select all that apply.", sec: "manage",
        teach: "Grade 3–4 needs admission: IV fluids, analgesia (paracetamol → opioids; morphine), nutrition (tube feeding for grade 3–4), bland rinses and oral hygiene continue.",
        options: [
          { t: "Admission with IV fluids", ok: true, why: "He cannot drink and is dehydrated.", ref: "Kusiak 2020" },
          { t: "Opioid analgesia (morphine)", ok: true, why: "Severe pain stops eating and treatment." },
          { t: "Nutrition support, including tube feeding if needed", ok: true, why: "Grade 4 prevents oral intake." },
          { t: "Paracetamol only and discharge", ok: false, harm: 20, pit: "undertreated-pain", why: "Undertreated pain and dehydration." }
        ] },
      { type: "choose", tag: "Morphine dose", q: "Morphine is chosen for pain in this 60 kg man. Which statement is safe?", sec: "drugs",
        teach: "Pain: paracetamol → opioids; morphine for severe pain (systemic); morphine 0.2% mouthwash in head and neck RT-CT. Topical anaesthetic before meals. Undertreated pain stops eating and causes treatment breaks.",
        options: [
          { t: "Titrate systemic morphine to effect with monitoring; topical anaesthetic before meals", ok: true, why: "Adequate pain control allows intake.", ref: "MASCC 2020" },
          { t: "Withhold opioids to avoid dependence", ok: false, harm: 20, pit: "undertreated-pain", why: "Severe mucositis pain needs opioids." },
          { t: "Give a single large bolus without monitoring", ok: false, harm: 20, why: "Opioids need titration and monitoring." },
          { t: "Ibuprofen in a neutropenic, dehydrated patient", ok: false, harm: 15, why: "NSAIDs risk kidney injury and bleeding." }
        ] },
      { type: "choose", tag: "Vesicles", q: "What about the vesicles on his hard palate?", sec: "ddx",
        teach: "Ulcers on dorsal tongue, gums or hard palate (keratinised sites) → think of another cause: clustered vesicles = HSV reactivation → aciclovir. White removable plaques = Candida → nystatin/fluconazole.",
        options: [
          { t: "HSV reactivation (swab positive): start aciclovir", ok: true, why: "HSV on keratinised sites delays healing.", ref: "Kusiak 2020" },
          { t: "Just more mucositis", ok: false, harm: 15, pit: "miss-hsv", why: "Hard palate vesicles suggest HSV." },
          { t: "Treat with nystatin only", ok: false, harm: 10, why: "Nystatin treats Candida, not HSV." },
          { t: "Steroid mouthwash", ok: false, harm: 15, why: "Steroids may worsen viral infection." }
        ] },
      { type: "choose", tag: "White plaques", q: "Later, white plaques appear that wipe off.", sec: "ddx",
        teach: "White removable plaques: candidiasis — treat with nystatin or fluconazole. Missing HSV/Candida delays healing.",
        options: [
          { t: "Candida: nystatin or fluconazole", ok: true, why: "Removable white plaques are candidiasis.", ref: "Chapter" },
          { t: "Ignore: part of mucositis", ok: false, harm: 15, pit: "miss-hsv", why: "Candida infection delays mucositis healing." },
          { t: "Aciclovir", ok: false, harm: 10, why: "Aciclovir treats HSV, not Candida." },
          { t: "Stop all mouth care", ok: false, harm: 15, why: "Gentle oral care continues throughout." }
        ] },
      { type: "choose", tag: "Prevention", q: "How do you reduce mucositis with his next bolus 5-FU cycle?", sec: "manage",
        teach: "Bolus 5-FU: oral cryotherapy (ice chips) for 30 minutes during infusion — cheap and effective. Dental review before treatment; soft brush, bland rinses (saline/sodium bicarbonate). Avoid chlorhexidine for prevention in head and neck RT.",
        options: [
          { t: "Ice chips for 30 minutes during the bolus infusion, plus basic oral care", ok: true, why: "Oral cryotherapy reduces 5-FU mucositis cheaply.", ref: "MASCC 2020" },
          { t: "Chlorhexidine mouthwash to prevent it", ok: false, harm: 10, pit: "chlorhexidine", why: "Chlorhexidine is not recommended for prevention." },
          { t: "Nothing can prevent it", ok: false, harm: 10, why: "Ice chips during bolus 5-FU are effective prevention." },
          { t: "IV glutamine", ok: false, harm: 10, why: "Not recommended; IV glutamine raised mortality in HSCT." }
        ] },
      { type: "choose", tag: "Before treatment", q: "A different patient is about to start head and neck chemoradiation in India. What should be done in Bhutan first?", sec: "manage",
        teach: "Before treatment: dental review (treat infection, smooth sharp teeth, remove appliances); education and multi-agent oral care (soft brush, floss, bland rinses). H&N RT: benzydamine mouthwash, photobiomodulation, honey where available; avoid chlorhexidine for prevention.",
        options: [
          { t: "Dental review and oral care teaching before treatment starts", ok: true, why: "Prevents infection and reduces mucositis severity.", ref: "MASCC 2020" },
          { t: "Start chlorhexidine rinses to prevent mucositis", ok: false, harm: 10, pit: "chlorhexidine", why: "Not recommended for prevention in H&N RT." },
          { t: "No preparation needed", ok: false, harm: 15, why: "Dental preparation prevents complications." },
          { t: "Extract all teeth routinely", ok: false, harm: 15, why: "Only infected or unsalvageable teeth are treated." }
        ] }
    ],
    debrief: "<ul><li>Mouth ulcers ~1 week after chemotherapy: grade them (WHO 4 = cannot eat or drink).</li><li>Fever + mucositis + neutropenia = febrile neutropenia: cultures and empiric IV antibiotics now.</li><li>Grade 3–4: admit — IV fluids, titrated opioids, nutrition (tube feeding), oral care.</li><li>Hard palate vesicles = HSV (aciclovir); wipe-off plaques = Candida (nystatin/fluconazole).</li><li>Prevent: ice chips 30 min with bolus 5-FU; dental review and oral care before treatment; no chlorhexidine for prevention in H&N RT.</li></ul>"
  });
})();
