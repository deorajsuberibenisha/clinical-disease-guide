/* Clinical Quest cases, set 302 (17 Dec 2026): CONSULTANT band 6, set 302 (session 37d0f154): talaromycosis in advanced HIV, CMV retinitis and congenital CMV, cerebral toxoplasmosis, fulminant Wilson disease, Behçet uveitis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Talaromycosis: not every wasting HIV patient has TB ===================== */
  add({
    id: "talaro-hiv-tb-not-better", chapter: "histoplasmosis-talaromycosis", chapterTitle: "Histoplasmosis and Talaromycosis",
    title: "Three weeks of TB treatment, still burning", teaser: "A 34-year-old with advanced HIV has been on TB treatment for three weeks without a positive TB test. He is still febrile, pancytopenic, and has dimpled papules on his face. He works across the border in north-east India. Missed, this infection kills almost everyone.", specialty: "Infectious Disease", hue: 170, level: 3, diff: 5, band: 6,
    badge: "Think Beyond TB", diagnosis: "Disseminated talaromycosis (Talaromyces marneffei) in advanced HIV",
    patient: "Man, 34 years, 45 kg, CD4 30", setting: "National referral hospital, Thimphu (JDWNRH), referred from Samdrup Jongkhar",
    vitals: { Temp: "39.2 °C", Pulse: "118", BP: "104/66", SpO2: "95%" }, start: 55, target: 138,
    decay: { grace: 133, every: 10, drop: 3, why: "Untreated disseminated talaromycosis kills within weeks." },
    objectives: [
      { t: "Question an unproven TB label and test for fungal infection", stages: [3] },
      { t: "Start amphotericin at the right dose and give it safely", stages: [4, 5] },
      { t: "Time ART, step down and prevent relapse", stages: [6, 7] },
      { t: "Manage histoplasmosis, pregnancy and prevention", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "all-tb", t: "Labelling every febrile wasting HIV patient as TB." },
      { id: "fluconazole", t: "Using fluconazole for histoplasmosis or talaromycosis." },
      { id: "azole-preg", t: "Giving an azole in the first trimester." },
      { id: "stop-early", t: "Stopping itraconazole before CD4 recovery." }
    ],
    intro: "<p>A <b>34-year-old man with advanced HIV</b> (he stopped ART a year ago) has had fever and weight loss for 2 months. TB treatment was started 3 weeks ago <b>without a positive TB test</b>. He is still febrile, and new <b>papules with a central dip</b> have appeared on his face. He works in Assam.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Travel and work", a: "<b>Works in Assam</b>, north-east India, for months at a time.", k: "key", min: 1, why: "North-eastern India is part of the talaromycosis belt.", sec: "overview" },
        { t: "ART and TB treatment", a: "<b>Stopped ART a year ago.</b> TB treatment for 3 weeks; sputum GeneXpert was negative.", k: "key", min: 1, why: "Advanced HIV and a failed empirical TB course point to another infection.", sec: "scenarios" },
        { t: "Skin", a: "<b>Papules on the face and arms for 2 weeks</b>, not itchy.", k: "key", min: 1, why: "Molluscum-like papules with fever suggest talaromycosis.", sec: "presentation" },
        { t: "Cough, headache", a: "Mild cough; no headache.", k: "ok", min: 1, why: "Headache would raise cryptococcal meningitis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin", a: "<b>Umbilicated papules</b> on face and forearms.", k: "key", min: 1, why: "Central umbilication is typical of talaromycosis (and cryptococcosis).", sec: "presentation" },
        { t: "Abdomen and nodes", a: "<b>Liver and spleen enlarged</b>; small nodes.", k: "key", min: 1, why: "Hepatosplenomegaly fits disseminated infection.", sec: "presentation" },
        { t: "Mouth", a: "Oral thrush.", k: "ok", min: 1, why: "A marker of advanced HIV.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Skin biopsy with fungal stains", tier: 3, tat: 120, a: "<b>Intracellular yeasts dividing by fission.</b>", k: "key", why: "Skin biopsy is the quickest route in talaromycosis with skin lesions.", sec: "invest" },
        { t: "Blood cultures (warn the lab: biohazard)", tier: 3, tat: 120, a: "Fungal growth after 5 days.", k: "key", why: "Blood culture confirms; the lab must be warned.", sec: "invest" },
        { t: "Serum cryptococcal antigen", tier: 2, tat: 60, a: "Negative.", k: "key", why: "Cryptococcosis causes similar papules.", sec: "ddx" },
        { t: "FBC, LFT, creatinine, potassium", tier: 2, tat: 60, a: "<b>Hb 78, WBC 2.1, platelets 64</b>; ALT raised; creatinine and K normal.", k: "key", why: "Pancytopenia; baseline kidney and potassium before amphotericin.", sec: "invest" },
        { t: "Urine Histoplasma antigen", tier: 3, tat: 120, a: "Weakly positive.", k: "ok", why: "It cross-reacts with Talaromyces.", sec: "invest" },
        { t: "Repeat sputum GeneXpert and TB culture", tier: 2, tat: 120, a: "GeneXpert negative.", k: "key", why: "TB and fungal infection can coexist; test for both.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "ddx",
        teach: "Disseminated TB is the main mimic and can coexist — test for both. Advanced HIV with fever, wasting, hepatosplenomegaly, cytopenias and umbilicated papules from a talaromycosis area = talaromycosis until proven otherwise.",
        options: [
          { t: "Disseminated talaromycosis", ok: true, why: "Umbilicated papules, yeasts on skin biopsy and the north-east India link fit.", ref: "Zaongo 2023" },
          { t: "TB not responding yet: continue and wait", ok: false, harm: 30, pit: "all-tb", why: "Missed talaromycosis is nearly 100% fatal." },
          { t: "Molluscum contagiosum", ok: false, harm: 25, why: "Molluscum has no fever or systemic illness." },
          { t: "Cryptococcosis", ok: false, harm: 15, why: "CrAg is negative and the biopsy shows fission yeasts." }
        ] },
      { type: "choose", tag: "Induction", q: "He weighs 45 kg. Liposomal amphotericin B (50 mg vials) is on the NEML. What do you start?", sec: "manage",
        teach: "Talaromycosis induction: liposomal amphotericin B 3–5 mg/kg/day (or deoxycholate 0.6–1.0 mg/kg/day) for 2 weeks — amphotericin beats itraconazole (24-week mortality 11.3% vs 21.0%). 45 kg × 3–5 = 135–225 mg/day.",
        options: [
          { t: "Liposomal amphotericin B 135–225 mg/day (3–5 mg/kg) for 2 weeks", ok: true, why: "3–5 mg/kg × 45 kg = 135–225 mg; amphotericin lowers mortality.", ref: "Zaongo 2023" },
          { t: "Fluconazole 400 mg daily", ok: false, harm: 25, pit: "fluconazole", why: "Fluconazole is less effective; amphotericin is first." },
          { t: "Liposomal amphotericin B 1,350–2,250 mg/day", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Itraconazole alone as induction", ok: false, harm: 20, why: "Amphotericin induction gives lower mortality." }
        ] },
      { type: "choose", tag: "Safety", q: "What do you monitor on amphotericin?", sec: "drugs",
        teach: "Amphotericin toxicity: kidney injury and low potassium — check creatinine and potassium; deoxycholate is more nephrotoxic than liposomal.",
        options: [
          { t: "Creatinine and potassium regularly", ok: true, why: "Amphotericin causes kidney injury and hypokalaemia.", ref: "Merck 2025" },
          { t: "Nothing: liposomal is harmless", ok: false, harm: 20, why: "Liposomal is less toxic but still needs monitoring." },
          { t: "Only weekly temperature", ok: false, harm: 15, why: "Kidney function and potassium can change quickly." },
          { t: "Stop at the first rise in creatinine", ok: false, harm: 15, why: "Monitor and manage; stopping too early risks death." }
        ] },
      { type: "choose", tag: "ART", q: "When should ART restart?", sec: "manage",
        teach: "Start ART early in talaromycosis — mortality 2.2% with early ART vs 8.9% with deferred ART.",
        options: [
          { t: "Early, during induction", ok: true, why: "Early ART lowered mortality in talaromycosis.", ref: "Zaongo 2023" },
          { t: "After 6 months of antifungals", ok: false, harm: 20, why: "Deferring ART raised mortality." },
          { t: "Never: he defaulted before", ok: false, harm: 25, why: "ART is essential; adherence is supported." },
          { t: "Only once CD4 is above 200", ok: false, harm: 20, why: "ART is what raises the CD4." }
        ] },
      { type: "choose", tag: "Step-down", q: "After 2 weeks of amphotericin he is afebrile. Itraconazole is not on the NEML.", sec: "manage",
        teach: "Then itraconazole 400 mg/day for 10 weeks, then 200 mg/day until CD4 >100 on ART (arranged through referral). Stopping too early causes relapse.",
        options: [
          { t: "Itraconazole 400 mg/day for 10 weeks, then 200 mg/day until CD4 >100 — arrange supply", ok: true, why: "Step-down and suppression prevent relapse.", ref: "Zaongo 2023" },
          { t: "Stop all antifungals: he is better", ok: false, harm: 25, pit: "stop-early", why: "Relapse is common without secondary prophylaxis." },
          { t: "Fluconazole because itraconazole is not on the NEML", ok: false, harm: 20, pit: "fluconazole", why: "Fluconazole is less effective; arrange itraconazole." },
          { t: "Itraconazole 4,000 mg/day", ok: false, harm: 30, why: "This is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Histoplasmosis", q: "A different patient with HIV has disseminated histoplasmosis (urine antigen strongly positive), 50 kg.", sec: "manage",
        teach: "Severe/disseminated histoplasmosis: liposomal amphotericin B 3 mg/kg/day for 2 weeks (50 kg → 150 mg), then itraconazole 200 mg three times daily for 3 days, then 200 mg twice daily for 12 months; in HIV until CD4 >150 on ART. Fluconazole is less effective.",
        options: [
          { t: "Liposomal amphotericin 150 mg/day (3 mg/kg) for 2 weeks, then itraconazole until CD4 >150", ok: true, why: "3 mg/kg × 50 kg = 150 mg; step-down continues until CD4 recovers.", ref: "Merck 2025" },
          { t: "Fluconazole for 6 weeks", ok: false, harm: 20, pit: "fluconazole", why: "Fluconazole is less effective for histoplasmosis." },
          { t: "Stop itraconazole at 3 months regardless of CD4", ok: false, harm: 20, pit: "stop-early", why: "Continue until CD4 >150 on ART." },
          { t: "No treatment: histoplasmosis is self-limited", ok: false, harm: 25, why: "Only mild acute pulmonary disease in healthy people is self-limited." }
        ] },
      { type: "choose", tag: "Pregnant", q: "A different patient: 10 weeks pregnant with disseminated histoplasmosis.", sec: "populations",
        teach: "Pregnancy: amphotericin is the only recommended antifungal in the first trimester; avoid azoles.",
        options: [
          { t: "Liposomal amphotericin; avoid azoles in the first trimester", ok: true, why: "Azoles carry teratogenic risk in early pregnancy.", ref: "Kavalier 2026" },
          { t: "Itraconazole as usual", ok: false, harm: 25, pit: "azole-preg", why: "Azoles are avoided in the first trimester." },
          { t: "Fluconazole is safer in pregnancy", ok: false, harm: 25, pit: "azole-preg", why: "Fluconazole is an azole and less effective." },
          { t: "Delay treatment until after delivery", ok: false, harm: 30, why: "Disseminated disease is fatal untreated." }
        ] },
      { type: "choose", tag: "Caver", q: "A healthy trekker has fever and cough 10 days after exploring a bat cave.", sec: "scenarios",
        teach: "Acute pulmonary histoplasmosis in a healthy person usually settles in about 2 weeks: no treatment unless no improvement after 1 month or immunocompromised.",
        options: [
          { t: "Usually no treatment; review if not better after 1 month", ok: true, why: "Mild acute histoplasmosis is self-limited in healthy people.", ref: "Merck 2025" },
          { t: "Liposomal amphotericin for 2 weeks", ok: false, harm: 15, why: "This is for severe or disseminated disease." },
          { t: "Start TB treatment", ok: false, harm: 20, pit: "all-tb", why: "Exposure history points to acute histoplasmosis." },
          { t: "Itraconazole for 12 months", ok: false, harm: 10, why: "Long courses are for chronic or disseminated disease." }
        ] },
      { type: "choose", tag: "Prevent", q: "A different HIV patient lives in an endemic area with CD4 80. What prevents talaromycosis?", sec: "manage",
        teach: "Prevention: itraconazole 200 mg/day if CD4 <100 in endemic areas; stop when CD4 ≥100 on ART.",
        options: [
          { t: "ART and itraconazole 200 mg/day until CD4 ≥100", ok: true, why: "Primary prophylaxis prevents talaromycosis in endemic areas.", ref: "Zaongo 2023" },
          { t: "Nothing until symptoms appear", ok: false, harm: 20, why: "Prophylaxis is advised below CD4 100 in endemic areas." },
          { t: "Fluconazole weekly", ok: false, harm: 15, pit: "fluconazole", why: "Itraconazole is the prophylactic drug." },
          { t: "Amphotericin monthly", ok: false, harm: 15, why: "Amphotericin is for treatment, not prophylaxis." }
        ] }
    ],
    debrief: "<ul><li>Not every febrile wasting HIV patient has TB: test for TB and fungi in parallel (skin biopsy, blood culture, CrAg, Histoplasma antigen).</li><li>Talaromycosis: north-east India, umbilicated papules, cytopenias. Liposomal amphotericin 3–5 mg/kg (45 kg = 135–225 mg) × 2 weeks; monitor creatinine and K.</li><li>Early ART saves lives. Itraconazole 400 mg/day × 10 weeks, then 200 mg until CD4 >100 (arrange supply).</li><li>Histoplasmosis: L-AmB 3 mg/kg then itraconazole until CD4 >150; fluconazole is inferior.</li><li>First trimester: amphotericin only. Mild acute histoplasmosis: observe. Prophylaxis when CD4 <100 in endemic areas.</li></ul>"
  });

  /* ===================== 2. CMV retinitis, congenital CMV and the PCR trap ===================== */
  add({
    id: "cmv-retinitis-floaters-cd4-30", chapter: "cytomegalovirus", chapterTitle: "Cytomegalovirus (CMV) Infection",
    title: "Floaters and a CD4 of 30", teaser: "A 32-year-old who stopped ART sees floaters in one eye. The drug that saves his sight is not on the NEML, and it can wipe out his white cells. Later the same virus turns up in a newborn who failed a hearing test, and in a transplant patient who feels fine.", specialty: "Infectious Disease / Ophthalmology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Save the Sight", diagnosis: "CMV retinitis in advanced HIV",
    patient: "Man, 32 years, 50 kg, CD4 30", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "37.4 °C", Pulse: "88", BP: "118/74", Vision: "R 6/18, L 6/6" }, start: 65, target: 135,
    decay: { grace: 130, every: 12, drop: 2, why: "Retinitis spreads and destroys vision every day it is untreated." },
    objectives: [
      { t: "Recognise CMV retinitis and treat it with the right drug and dose", stages: [3, 4, 5] },
      { t: "Use blood-count rules and ART correctly", stages: [6, 7, 8] },
      { t: "Diagnose and follow congenital CMV correctly", stages: [9, 10, 11] },
      { t: "Avoid treating a PCR result alone", stages: [12] }
    ],
    pitfalls: [
      { id: "acyclovir", t: "Using acyclovir or steroids for CMV retinitis." },
      { id: "anc-ignore", t: "Giving or continuing ganciclovir/valganciclovir with ANC below 500." },
      { id: "late-test", t: "Testing a newborn for CMV after 3 weeks or by IgM." },
      { id: "pcr-alone", t: "Treating a CMV PCR result without disease." }
    ],
    intro: "<p>A <b>32-year-old man</b> who <b>stopped ART 18 months ago</b> has <b>floaters and blurred vision in his right eye</b> for a week. His last CD4 was 30.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eye symptoms", a: "<b>Floaters and blurring, right eye, 1 week</b>; no pain, no redness.", k: "key", min: 1, why: "Painless floaters in advanced HIV suggest CMV retinitis.", sec: "presentation" },
        { t: "ART history", a: "<b>Stopped ART 18 months ago.</b>", k: "key", min: 1, why: "Retinitis is now uncommon in people on ART.", sec: "presentation" },
        { t: "Other symptoms", a: "Mild diarrhoea; no swallowing pain, no breathlessness.", k: "ok", min: 1, why: "CMV can also cause colitis, oesophagitis and pneumonitis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Visual acuity", a: "Right 6/18, left 6/6.", k: "key", min: 1, why: "A baseline for response.", sec: "invest" },
        { t: "Dilated fundoscopy (ophthalmology)", a: "<b>Haemorrhagic, necrotic retinitis</b> along the vessels, right eye.", k: "key", min: 1, why: "Dilated fundoscopy shows retinitis in advanced HIV.", sec: "invest" },
        { t: "Mouth", a: "Oral thrush.", k: "ok", min: 1, why: "A marker of advanced HIV.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CD4 count and HIV viral load", tier: 3, tat: 120, a: "<b>CD4 28.</b>", k: "key", why: "Confirms severe immunosuppression.", sec: "invest" },
        { t: "FBC (ANC, platelets, Hb)", tier: 2, tat: 60, a: "<b>ANC 1.3 × 10⁹/L; platelets 140; Hb 10.6 g/dL.</b>", k: "key", why: "Baseline before myelotoxic antivirals.", sec: "drugs" },
        { t: "Creatinine and clearance", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Ganciclovir and valganciclovir need renal adjustment.", sec: "staging" },
        { t: "Blood CMV PCR", tier: 3, tat: 120, a: "Positive, moderate load.", k: "ok", why: "Supports CMV; the diagnosis rests on the eye.", sec: "invest" },
        { t: "Heterophile (monospot) test", tier: 2, tat: 30, a: "Negative.", k: "low", why: "Not relevant to retinitis.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "presentation",
        teach: "CMV reactivation in advanced HIV causes retinitis, colitis, oesophagitis and pneumonitis. Haemorrhagic necrotic retinitis with CD4 under 50 is CMV retinitis.",
        options: [
          { t: "CMV retinitis", ok: true, why: "Typical fundus findings with CD4 28.", ref: "Merck 2026" },
          { t: "Toxoplasma retinochoroiditis", ok: false, harm: 15, why: "Toxoplasma usually lies beside an old scar; this is haemorrhagic retinitis along vessels." },
          { t: "Conjunctivitis", ok: false, harm: 25, why: "The eye is white and the problem is in the retina." },
          { t: "Cataract", ok: false, harm: 20, why: "Fundoscopy shows active retinitis." }
        ] },
      { type: "choose", tag: "Drug", q: "He weighs 50 kg. Which treatment?", sec: "manage",
        teach: "Retinitis (FDA): valganciclovir 900 mg twice daily for 21 days, then 900 mg daily (with food); or ganciclovir 5 mg/kg IV every 12 h for 14–21 days (50 kg → 250 mg) then 5 mg/kg daily. Renal adjustment.",
        options: [
          { t: "Valganciclovir 900 mg twice daily with food for 21 days, then 900 mg daily", ok: true, why: "This is the FDA retinitis regimen.", ref: "FDA label" },
          { t: "Ganciclovir 2,500 mg IV every 12 hours", ok: false, harm: 30, why: "5 mg/kg × 50 kg = 250 mg; 2,500 mg is a tenfold overdose." },
          { t: "Acyclovir 800 mg five times daily", ok: false, harm: 25, pit: "acyclovir", why: "Acyclovir is not CMV treatment." },
          { t: "Steroid eye drops", ok: false, harm: 25, pit: "acyclovir", why: "Steroids do not treat infection and may worsen it." }
        ] },
      { type: "choose", tag: "Supply", q: "Valganciclovir and ganciclovir are not on the NEML.", sec: "glance",
        teach: "Ganciclovir and valganciclovir are not on the NEML: patients with CMV retinitis need referral or special procurement — urgently, because sight is at stake.",
        options: [
          { t: "Urgent special procurement or referral so treatment starts within days", ok: true, why: "Every day of delay costs retina.", ref: "Chapter" },
          { t: "Wait for routine annual procurement", ok: false, harm: 25, why: "Sight will be lost by then." },
          { t: "Use acyclovir instead because it is available", ok: false, harm: 25, pit: "acyclovir", why: "Acyclovir does not treat CMV." },
          { t: "Start ART alone and hope", ok: false, harm: 20, why: "ART is needed but retinitis needs specific antivirals." }
        ] },
      { type: "choose", tag: "Blood count", q: "Before starting, what blood-count rule applies?", sec: "drugs",
        teach: "Boxed warning: avoid ganciclovir/valganciclovir if ANC <500, platelets <25,000 or Hb <8 g/dL. Check counts and kidney function regularly.",
        options: [
          { t: "Avoid if ANC <500, platelets <25,000 or Hb <8; his counts allow treatment with regular checks", ok: true, why: "His ANC, platelets and Hb are above the thresholds.", ref: "FDA label" },
          { t: "No checks needed", ok: false, harm: 20, pit: "anc-ignore", why: "Myelotoxicity is the main harm." },
          { t: "Do not treat: Hb is below 12", ok: false, harm: 20, why: "The threshold is Hb 8 g/dL." },
          { t: "Give G-CSF to everyone first", ok: false, harm: 10, why: "Not routinely; counts are monitored." }
        ] },
      { type: "choose", tag: "ART", q: "What about ART and maintenance?", sec: "manage",
        teach: "HIV: start or optimise ART; stop CMV maintenance after 3 months if CD4 ≥100 for 3 months.",
        options: [
          { t: "Restart ART; stop maintenance once CD4 ≥100 for 3 months", ok: true, why: "Immune recovery prevents recurrence.", ref: "Merck 2026" },
          { t: "Maintenance valganciclovir for life regardless of CD4", ok: false, harm: 10, why: "It can stop after sustained immune recovery." },
          { t: "No ART until retinitis heals", ok: false, harm: 20, why: "ART is part of the treatment." },
          { t: "Stop maintenance after 21 days", ok: false, harm: 20, why: "Maintenance continues until CD4 recovers." }
        ] },
      { type: "choose", tag: "ANC 400", q: "Three weeks later his ANC is 400.", sec: "scenarios",
        teach: "ANC 400 on valganciclovir: hold — below the FDA threshold; specialist advice.",
        options: [
          { t: "Hold valganciclovir and get specialist advice", ok: true, why: "ANC below 500 is a stop rule.", ref: "FDA label" },
          { t: "Continue at full dose", ok: false, harm: 25, pit: "anc-ignore", why: "Severe neutropenia risks sepsis." },
          { t: "Double the dose to finish quicker", ok: false, harm: 30, pit: "anc-ignore", why: "More drug deepens neutropenia." },
          { t: "Stop ART instead", ok: false, harm: 20, why: "The valganciclovir is the myelotoxic drug." }
        ] },
      { type: "choose", tag: "Newborn", q: "A different family: a 10-day-old fails the newborn hearing screen.", sec: "scenarios",
        teach: "Newborn: saliva CMV PCR within 2–3 weeks, confirmed on urine. After 3 weeks congenital cannot be separated from postnatal infection; antibodies cannot diagnose congenital CMV.",
        options: [
          { t: "Saliva CMV PCR now (before 3 weeks), confirm on urine", ok: true, why: "Early PCR is the only way to diagnose congenital CMV.", ref: "CDC 2024" },
          { t: "CMV IgM at 6 weeks", ok: false, harm: 20, pit: "late-test", why: "IgM is not valid and 6 weeks is too late." },
          { t: "Repeat the hearing test at 6 months first", ok: false, harm: 20, pit: "late-test", why: "The testing window closes at 3 weeks." },
          { t: "No test: most babies are fine", ok: false, harm: 15, why: "A failed hearing screen needs the CMV test." }
        ] },
      { type: "choose", tag: "Congenital", q: "The baby has congenital CMV with microcephaly and hearing loss.", sec: "manage",
        teach: "Congenital CMV with signs: valganciclovir for 6 months (specialist; watch neutrophils). Regular hearing and vision tests — hearing loss can appear later.",
        options: [
          { t: "Specialist valganciclovir for 6 months, neutrophil monitoring, regular hearing and vision checks", ok: true, why: "Treatment and follow-up protect hearing and development.", ref: "Merck 2026" },
          { t: "No treatment and no follow-up", ok: false, harm: 25, why: "Symptomatic congenital CMV is treated and followed." },
          { t: "Acyclovir for 2 weeks", ok: false, harm: 20, pit: "acyclovir", why: "Acyclovir is not the CMV drug." },
          { t: "Stop breastfeeding", ok: false, harm: 10, why: "Breastfeeding is not discouraged (except very preterm)." }
        ] },
      { type: "choose", tag: "Prevention", q: "A pregnant nursery teacher asks how to protect her baby.", sec: "populations",
        teach: "Pregnancy: hygiene — wash hands after nappies, feeding and wiping young children's noses; avoid children's saliva and urine; routine screening is not recommended.",
        options: [
          { t: "Hand washing after nappies, feeding and wiping noses; avoid saliva and urine", ok: true, why: "Simple hygiene prevents infection and costs nothing.", ref: "CDC 2024" },
          { t: "Routine CMV screening every trimester", ok: false, harm: 10, why: "Routine screening is not recommended." },
          { t: "Prophylactic valganciclovir", ok: false, harm: 20, why: "Not recommended in pregnancy." },
          { t: "Stop working", ok: false, harm: 5, why: "Hygiene measures are enough." }
        ] },
      { type: "choose", tag: "PCR only", q: "A kidney transplant patient feels well, but a routine CMV PCR is low positive.", sec: "pearls",
        teach: "PCR alone does not prove disease. In transplant, a rising load guides pre-emptive therapy per the transplant centre; reduce immunosuppression where needed.",
        options: [
          { t: "Follow the transplant centre's protocol: repeat the load and treat if it rises or disease appears", ok: true, why: "PCR alone does not confirm disease; rising loads guide treatment.", ref: "Merck 2026" },
          { t: "IV ganciclovir now for a single positive PCR", ok: false, harm: 15, pit: "pcr-alone", why: "Treating a PCR result alone risks needless toxicity." },
          { t: "Stop all immunosuppression", ok: false, harm: 25, why: "That risks graft rejection." },
          { t: "Ignore and never recheck", ok: false, harm: 15, why: "A rising load needs pre-emptive therapy." }
        ] }
    ],
    debrief: "<ul><li>Advanced HIV + floaters → dilated fundoscopy: CMV retinitis.</li><li>Valganciclovir 900 mg BD × 21 days then 900 mg daily, or ganciclovir 5 mg/kg (50 kg = 250 mg) 12-hourly; not on NEML — procure urgently.</li><li>Avoid if ANC <500, platelets <25,000, Hb <8; hold if ANC falls below 500.</li><li>Restart ART; stop maintenance when CD4 ≥100 for 3 months.</li><li>Newborn: saliva PCR before 3 weeks, confirm on urine; never IgM. Symptomatic: valganciclovir 6 months, hearing follow-up.</li><li>Pregnancy: hand hygiene. Transplant: PCR alone is not disease.</li></ul>"
  });

  /* ===================== 3. Cerebral toxoplasmosis: treat on probability, prove by response ===================== */
  add({
    id: "toxo-ring-lesions-cd4-30", chapter: "toxoplasmosis", chapterTitle: "Toxoplasmosis",
    title: "Seizures and ring lesions", teaser: "A 38-year-old with untreated HIV has a first seizure and several ring-enhancing brain lesions. Biopsy is not possible, the first-line drugs are not on the NEML, and the response at two weeks is the diagnostic test. Then a pregnant woman with a positive IgM arrives.", specialty: "Infectious Disease / Neurology", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Response Is the Test", diagnosis: "Cerebral toxoplasmosis in advanced HIV (CD4 30, IgG positive)",
    patient: "Man, 38 years, 55 kg, CD4 30", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { GCS: "14", Temp: "37.8 °C", Pulse: "92", BP: "128/80" }, start: 60, target: 136,
    decay: { grace: 131, every: 10, drop: 3, why: "Brain lesions enlarge while untreated." },
    objectives: [
      { t: "Treat empirically on imaging, CD4 and IgG", stages: [3, 4] },
      { t: "Choose drugs Bhutan can supply and protect the marrow", stages: [5, 6] },
      { t: "Judge response at 2 weeks and plan maintenance and prevention", stages: [7, 8, 9] },
      { t: "Interpret pregnancy serology and eye disease", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "wait-biopsy", t: "Withholding treatment until a brain biopsy." },
      { id: "folic", t: "Giving folic acid instead of folinic acid with pyrimethamine." },
      { id: "no-prophylaxis", t: "Missing cotrimoxazole prophylaxis when CD4 is below 100." },
      { id: "igm-acute", t: "Treating a positive IgM as proof of acute infection." }
    ],
    intro: "<p>A <b>38-year-old man</b> has had <b>headache for 10 days</b> and a <b>first seizure</b> today. He tested HIV-positive 2 years ago and never started ART.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurological symptoms", a: "<b>Headache 10 days</b>, confusion, <b>left arm weakness</b>, first seizure.", k: "key", min: 1, why: "Headache, confusion, seizures and focal weakness fit CNS toxoplasmosis.", sec: "presentation" },
        { t: "HIV care and prophylaxis", a: "<b>Never on ART; no cotrimoxazole.</b>", k: "key", min: 1, why: "Missed prophylaxis allows preventable brain disease.", sec: "pearls" },
        { t: "TB contact, cough", a: "None.", k: "ok", min: 1, why: "Tuberculoma is a differential.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "GCS and focal signs", a: "<b>GCS 14; left arm weakness 4/5.</b>", k: "key", min: 1, why: "Focal deficits and a baseline for response.", sec: "presentation" },
        { t: "Fundi", a: "No papilloedema; no retinochoroiditis.", k: "key", min: 1, why: "Looks for raised pressure and eye disease.", sec: "invest" },
        { t: "Neck stiffness", a: "None.", k: "ok", min: 1, why: "Meningism would raise cryptococcal or TB meningitis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Contrast CT/MRI brain", tier: 3, tat: 120, a: "<b>Several ring-enhancing lesions</b> in the basal ganglia.", k: "key", why: "Multiple ring-enhancing basal ganglia lesions are typical.", sec: "invest" },
        { t: "CD4 count", tier: 3, tat: 120, a: "<b>30 cells/µL.</b>", k: "key", why: "CNS toxoplasmosis is typical with CD4 below 50.", sec: "invest" },
        { t: "Toxoplasma IgG", tier: 3, tat: 120, a: "<b>Positive.</b>", k: "key", why: "A negative IgG makes CNS toxoplasmosis unlikely.", sec: "invest" },
        { t: "FBC, creatinine", tier: 2, tat: 60, a: "Hb 11.2; WBC 3.4; creatinine normal.", k: "key", why: "Baseline before pyrimethamine and sulfadiazine.", sec: "drugs" },
        { t: "Chest X-ray, serum CrAg", tier: 2, tat: 60, a: "Normal; CrAg negative.", k: "ok", why: "TB and cryptococcus are differentials.", sec: "flows" },
        { t: "Brain biopsy before any treatment", tier: 3, tat: 120, a: "Neurosurgery advises empirical treatment first.", k: "low", why: "Biopsy is for lesions that do not respond by 14 days.", sec: "manage" }
      ] },
      { type: "choose", tag: "Decision", q: "Imaging, CD4 30 and IgG positive. What now?", sec: "manage",
        teach: "CNS toxoplasmosis in HIV: start treatment on imaging + IgG; expect improvement in 7–14 days; otherwise biopsy (lymphoma, TB, cryptococcus).",
        options: [
          { t: "Start empirical toxoplasma treatment now; repeat imaging at about 2 weeks", ok: true, why: "Treatment response is the diagnostic test.", ref: "Merck" },
          { t: "Wait for a brain biopsy", ok: false, harm: 25, pit: "wait-biopsy", why: "Biopsy is reserved for non-responders." },
          { t: "Treat as neurocysticercosis with albendazole", ok: false, harm: 20, why: "Basal ganglia ring lesions with CD4 30 and IgG positive fit toxoplasmosis." },
          { t: "Start ART alone first", ok: false, harm: 20, why: "The infection needs specific treatment now." }
        ] },
      { type: "choose", tag: "Seizure", q: "He had a seizure. What else must be in place?", sec: "presentation",
        teach: "Seizures and focal deficits are complications of CNS disease: control seizures and monitor neurology alongside specific treatment.",
        options: [
          { t: "Control seizures and monitor GCS and focal signs alongside toxoplasma treatment", ok: true, why: "Seizures are part of CNS disease and need treatment.", ref: "Merck" },
          { t: "No antiseizure plan: one seizure only", ok: false, harm: 15, why: "Active brain lesions cause further seizures." },
          { t: "Lumbar puncture before anything else", ok: false, harm: 20, why: "LP does not change the decision here; imaging, CD4 and IgG do." },
          { t: "Discharge to OPD follow-up", ok: false, harm: 25, why: "He needs admission and treatment." }
        ] },
      { type: "choose", tag: "Drugs", q: "Pyrimethamine and sulfadiazine are not on the NEML; cotrimoxazole is.", sec: "scenarios",
        teach: "First line: pyrimethamine + sulfadiazine + leucovorin (CDC). TMP-SMX (cotrimoxazole) is an alternative when pyrimethamine is unavailable — start it and refer/procure.",
        options: [
          { t: "Start cotrimoxazole treatment now as the alternative, and request pyrimethamine regimen through referral", ok: true, why: "Treatment must not wait for supply; TMP-SMX is an accepted alternative.", ref: "CDC 2026" },
          { t: "No treatment until pyrimethamine arrives", ok: false, harm: 25, why: "Delay lets the brain lesions grow; cotrimoxazole can start today." },
          { t: "Albendazole", ok: false, harm: 20, why: "Albendazole does not treat toxoplasmosis." },
          { t: "Steroids alone", ok: false, harm: 20, why: "The infection needs antimicrobial treatment." }
        ] },
      { type: "choose", tag: "Marrow", q: "Pyrimethamine arrives (55 kg: 200 mg once, then 50 mg daily, with sulfadiazine 1 g 6-hourly). What goes with it?", sec: "drugs",
        teach: "Pyrimethamine causes marrow suppression: give leucovorin (folinic acid) 10–25 mg daily — not folic acid — and check FBC weekly. Brain disease with HIV: 200 mg once, then 50 mg daily under 60 kg (75 mg from 60 kg), at least 6 weeks. 100 mg then 25–50 mg is the dose for the EYE.",
        options: [
          { t: "Leucovorin (folinic acid) with each dose and weekly FBC", ok: true, why: "Folinic acid protects the marrow; folic acid does not.", ref: "CDC 2026" },
          { t: "Folic acid 5 mg daily", ok: false, harm: 20, pit: "folic", why: "Folic acid is the wrong drug for marrow protection." },
          { t: "No blood tests needed", ok: false, harm: 20, why: "Weekly FBC detects marrow suppression." },
          { t: "Pyrimethamine 2,000 mg on day 1", ok: false, harm: 30, why: "This is ten times the 200 mg loading dose." }
        ] },
      { type: "choose", tag: "Day 14", q: "Day 14: his weakness and headache are no better, and the lesions are unchanged.", sec: "flows",
        teach: "No improvement by 14 days: brain biopsy / refer — consider primary CNS lymphoma, TB, cryptococcus.",
        options: [
          { t: "Refer for brain biopsy: think lymphoma or TB", ok: true, why: "Failure to respond by 14 days questions the diagnosis.", ref: "Merck" },
          { t: "Continue the same treatment for 6 more months", ok: false, harm: 20, why: "Non-response needs a diagnosis." },
          { t: "Double the cotrimoxazole and wait", ok: false, harm: 15, why: "Non-response suggests another diagnosis." },
          { t: "Stop all treatment and discharge", ok: false, harm: 25, why: "He still needs a diagnosis and care." }
        ] },
      { type: "choose", tag: "Responder", q: "In another patient the lesions shrink by day 14. What next?", sec: "manage",
        teach: "Treat ≥6 weeks, then maintenance until immune recovery; start ART.",
        options: [
          { t: "Complete at least 6 weeks, then maintenance until immune recovery; start ART", ok: true, why: "Maintenance prevents relapse until CD4 recovers.", ref: "Merck" },
          { t: "Stop at 2 weeks because the scan improved", ok: false, harm: 20, why: "Treatment runs at least 6 weeks." },
          { t: "Never start ART", ok: false, harm: 25, why: "ART is essential for recovery." },
          { t: "Stop maintenance as soon as ART starts", ok: false, harm: 15, why: "Maintenance continues until immune recovery." }
        ] },
      { type: "choose", tag: "Prevention", q: "What would have prevented this?", sec: "pearls",
        teach: "Prophylaxis with TMP-SMX if toxoplasma IgG positive and CD4 <100 — the same cotrimoxazole given for pneumocystis.",
        options: [
          { t: "ART and cotrimoxazole prophylaxis when CD4 was below 100", ok: true, why: "Cotrimoxazole prevents toxoplasmosis as well as PCP.", ref: "Merck" },
          { t: "Nothing prevents it", ok: false, harm: 15, pit: "no-prophylaxis", why: "Prophylaxis prevents preventable brain disease." },
          { t: "Avoiding all meat for life", ok: false, harm: 5, why: "Reactivation was the mechanism; prophylaxis and ART prevent it." },
          { t: "Annual brain MRI", ok: false, harm: 10, why: "Screening imaging does not prevent disease." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "A different patient: 10 weeks pregnant with a positive toxoplasma IgM.", sec: "invest",
        teach: "IgM can persist for months or years — not proof of recent infection. IgG avidity: high avidity in the first 12–16 weeks excludes infection during pregnancy. Transmission rises with gestation (≈2% at 6 weeks, ≈23% at 18, ≈56% at 30) while severity falls.",
        options: [
          { t: "IgG avidity: high avidity now excludes infection in this pregnancy", ok: true, why: "IgM persists; avidity dates the infection.", ref: "Merck" },
          { t: "Acute infection: offer termination", ok: false, harm: 30, pit: "igm-acute", why: "IgM alone does not prove recent infection." },
          { t: "Start pyrimethamine now", ok: false, harm: 25, pit: "igm-acute", why: "Infection is not confirmed, and pyrimethamine is avoided in the first trimester." },
          { t: "Ignore it", ok: false, harm: 15, why: "Avidity testing is needed to settle the question." }
        ] },
      { type: "choose", tag: "Eye", q: "A young adult has floaters with a new retinal lesion beside an old scar.", sec: "scenarios",
        teach: "Ocular toxoplasmosis: ophthalmology; 4–6 weeks of treatment (CDC).",
        options: [
          { t: "Ophthalmology and 4–6 weeks of toxoplasma treatment", ok: true, why: "A new lesion beside an old scar is typical recurrence.", ref: "CDC 2026" },
          { t: "Steroid drops alone", ok: false, harm: 20, why: "The parasite needs treatment." },
          { t: "Treat for 3 days", ok: false, harm: 15, why: "Ocular disease is treated for 4–6 weeks." },
          { t: "No referral: floaters are harmless", ok: false, harm: 20, why: "Macular lesions threaten vision." }
        ] }
    ],
    debrief: "<ul><li>HIV, CD4 <50, ring lesions, IgG positive → treat empirically now; response at 7–14 days is the test; biopsy non-responders.</li><li>Pyrimethamine + sulfadiazine + leucovorin (folinic, not folic acid); weekly FBC. Not on NEML → start cotrimoxazole and procure.</li><li>≥6 weeks, then maintenance until immune recovery; start ART.</li><li>Cotrimoxazole prophylaxis when IgG+ and CD4 <100 prevents it.</li><li>IgM persists: use IgG avidity. Ocular disease: 4–6 weeks.</li></ul>"
  });

  /* ===================== 4. Fulminant Wilson disease and iron overload ===================== */
  add({
    id: "wilson-teen-haemolysis-tremor", chapter: "wilson-haemochromatosis", chapterTitle: "Wilson Disease and Iron Overload (Haemochromatosis)",
    title: "Jaundiced, haemolysing, trembling", teaser: "A 17-year-old has jaundice, an ALT of 300, Coombs-negative haemolysis and a new hand tremor. The hepatitis tests are negative. Recognising this pattern decides whether he reaches a transplant centre in time — and his younger sister needs testing too.", specialty: "Hepatology", hue: 110, level: 3, diff: 5, band: 6,
    badge: "Think Copper Under 40", diagnosis: "Wilson disease presenting with liver failure and haemolysis",
    patient: "Boy, 17 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "104", BP: "112/70", Temp: "37.0 °C", GCS: "15" }, start: 55, target: 137,
    decay: { grace: 132, every: 10, drop: 3, why: "Fulminant Wilson disease can progress to liver failure within days." },
    objectives: [
      { t: "Recognise Wilson disease and test correctly", stages: [3, 4] },
      { t: "Act on fulminant disease and start lifelong treatment safely", stages: [5, 6, 7] },
      { t: "Screen the family and keep him adherent", stages: [8, 9] },
      { t: "Interpret high ferritin and treat iron overload", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "normal-cp", t: "Excluding Wilson because ceruloplasmin is normal." },
      { id: "zinc-together", t: "Giving zinc at the same time as a chelator." },
      { id: "ferritin-hh", t: "Calling every high ferritin haemochromatosis." },
      { id: "no-screen", t: "Not screening siblings." }
    ],
    intro: "<p>A <b>17-year-old boy</b> has been <b>jaundiced for 10 days</b>. His teachers noticed his <b>handwriting has become shaky</b>. ALT is 300 U/L; hepatitis A, B and E tests are negative.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurological and behaviour change", a: "<b>New hand tremor</b>; speech slightly slurred; irritable.", k: "key", min: 1, why: "Tremor, dysarthria and psychiatric change in a young person suggest Wilson disease.", sec: "presentation" },
        { t: "Family history", a: "An older brother died of 'liver disease' at 19. <b>A sister, 12.</b>", k: "key", min: 1, why: "Wilson is autosomal recessive; siblings need screening.", sec: "invest" },
        { t: "Drugs, alcohol, herbal remedies", a: "None.", k: "key", min: 1, why: "Drug and alcohol liver injury are excluded.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eyes (slit-lamp by ophthalmology)", a: "<b>Kayser–Fleischer rings.</b>", k: "key", min: 1, why: "KF rings are copper in Descemet's membrane.", sec: "invest" },
        { t: "Liver signs and flap", a: "Jaundice; no flap; no ascites.", k: "key", min: 1, why: "Encephalopathy or ascites marks liver failure.", sec: "presentation" },
        { t: "Neurology", a: "Postural tremor; mild dysarthria.", k: "ok", min: 1, why: "Neurological Wilson.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC, reticulocytes, Coombs, bilirubin", tier: 2, tat: 60, a: "<b>Hb 86 g/L, reticulocytes high, Coombs negative</b>; bilirubin high.", k: "key", why: "Coombs-negative haemolysis with hepatitis is a fulminant Wilson clue.", sec: "presentation" },
        { t: "INR, albumin, glucose", tier: 2, tat: 60, a: "<b>INR 2.1</b>; albumin 30; glucose normal.", k: "key", why: "INR shows liver synthetic failure.", sec: "scenarios" },
        { t: "Serum ceruloplasmin", tier: 3, tat: 120, a: "<b>Low.</b>", k: "key", why: "Ceruloplasmin is usually low in Wilson (normal 20–35 mg/dL).", sec: "invest" },
        { t: "24-hour urine copper", tier: 3, tat: 120, a: "<b>Over 100 mcg/day.</b>", k: "key", why: "Urine copper over 100 mcg/day supports Wilson.", sec: "invest" },
        { t: "Ferritin and transferrin saturation", tier: 2, tat: 60, a: "Ferritin high; TSAT normal.", k: "low", why: "Ferritin rises with liver inflammation; TSAT is normal.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "presentation",
        teach: "Under 40 with unexplained hepatitis, Coombs-negative haemolysis and neurological signs = Wilson disease. KF rings, low ceruloplasmin and urine copper over 100 mcg/day confirm it.",
        options: [
          { t: "Wilson disease with liver failure and haemolysis", ok: true, why: "KF rings, low ceruloplasmin, high urine copper and haemolysis.", ref: "Merck 2025" },
          { t: "Hepatitis E", ok: false, harm: 15, why: "Viral tests are negative; KF rings point to Wilson." },
          { t: "Autoimmune haemolysis", ok: false, harm: 15, why: "The Coombs test is negative." },
          { t: "Haemochromatosis", ok: false, harm: 15, pit: "ferritin-hh", why: "TSAT is normal; copper is the problem." }
        ] },
      { type: "choose", tag: "Normal CP?", q: "A junior says: 'If the ceruloplasmin had been normal, we could have excluded Wilson.'", sec: "pearls",
        teach: "Ceruloplasmin can be normal in Wilson — add slit-lamp and urine copper. Low ceruloplasmin also occurs without Wilson (carriers, viral/alcohol/drug liver disease, early infancy).",
        options: [
          { t: "No: ceruloplasmin can be normal in Wilson — use slit-lamp and urine copper too", ok: true, why: "No single test excludes Wilson.", ref: "Merck 2025" },
          { t: "Yes: normal ceruloplasmin excludes Wilson", ok: false, harm: 20, pit: "normal-cp", why: "It can be normal in Wilson disease." },
          { t: "Only genetic testing counts", ok: false, harm: 10, why: "Clinical tests together usually diagnose it." },
          { t: "Liver biopsy is always required", ok: false, harm: 10, why: "Biopsy copper is for unclear cases." }
        ] },
      { type: "choose", tag: "Fulminant", q: "INR 2.1 with haemolysis. What is the priority?", sec: "scenarios",
        teach: "Teenager with acute liver failure + haemolysis: think fulminant Wilson — transplant centre. Fulminant failure or refractory severe liver disease → liver transplantation.",
        options: [
          { t: "Urgent discussion with a liver transplant centre (referral abroad)", ok: true, why: "Fulminant Wilson may need transplant to survive.", ref: "Merck 2025" },
          { t: "Start oral zinc and review in a month", ok: false, harm: 30, why: "Liver failure needs transplant assessment now." },
          { t: "Steroids for 'autoimmune hepatitis'", ok: false, harm: 20, why: "This is Wilson disease, not autoimmune hepatitis; steroids do not remove copper." },
          { t: "Discharge with a low-copper diet", ok: false, harm: 30, why: "He is in liver failure with an INR of 2.1 and needs transplant assessment." }
        ] },
      { type: "choose", tag: "Lifelong", q: "Another patient with Wilson hepatitis (no liver failure) is starting treatment.", sec: "manage",
        teach: "Lifelong treatment even without symptoms: penicillamine (with pyridoxine) or trientine; zinc for maintenance or intolerance — never at the same time of day as a chelator. Low-copper diet; no copper supplements.",
        options: [
          { t: "Penicillamine with pyridoxine (or trientine), lifelong; low-copper diet", ok: true, why: "Chelation removes copper; pyridoxine accompanies penicillamine.", ref: "Merck 2025" },
          { t: "Penicillamine and zinc taken together at breakfast", ok: false, harm: 20, pit: "zinc-together", why: "Taken together, both are inactivated." },
          { t: "Treat for 6 months, then stop", ok: false, harm: 30, why: "Untreated Wilson is fatal; treatment is lifelong." },
          { t: "Copper-containing multivitamins", ok: false, harm: 20, why: "Copper supplements are avoided." }
        ] },
      { type: "choose", tag: "Toxicity", q: "Six weeks into penicillamine she has fever, rash and proteinuria.", sec: "manage",
        teach: "Penicillamine toxicity: fever, rash, neutropenia, thrombocytopenia, proteinuria; it can worsen neurological symptoms and cross-reacts with penicillin allergy. Monitor FBC and urine protein; switch to trientine or zinc.",
        options: [
          { t: "Penicillamine toxicity: check FBC, switch to trientine or zinc with the specialist", ok: true, why: "These are recognised penicillamine reactions.", ref: "Merck 2025" },
          { t: "Continue unchanged", ok: false, harm: 20, why: "Toxicity needs a change of drug." },
          { t: "Stop all copper treatment", ok: false, harm: 25, why: "Treatment must continue with another agent." },
          { t: "Add a copper supplement", ok: false, harm: 25, why: "Copper must not be added." }
        ] },
      { type: "choose", tag: "Sister", q: "His 12-year-old sister is well.", sec: "invest",
        teach: "Screen siblings, parents and cousins of Wilson patients (not before age 1; retest under-6s in 5–10 years).",
        options: [
          { t: "Screen her now (examination, ceruloplasmin, urine copper, slit-lamp, genetics if available)", ok: true, why: "Siblings have a 1 in 4 risk; treatment before damage is curative.", ref: "Merck 2025" },
          { t: "Only if she develops symptoms", ok: false, harm: 25, pit: "no-screen", why: "Presymptomatic treatment prevents damage." },
          { t: "Wait until she is 18", ok: false, harm: 20, pit: "no-screen", why: "Screening starts from age 1." },
          { t: "No: it is not inherited", ok: false, harm: 25, pit: "no-screen", why: "Wilson is autosomal recessive." }
        ] },
      { type: "choose", tag: "Adherence", q: "A year later, at 18, he stops his tablets because he feels well.", sec: "scenarios",
        teach: "Wilson patient stops medicines: untreated Wilson is fatal; counsel — adherence is often poor.",
        options: [
          { t: "Counsel firmly: stopping can be fatal; restart and support adherence", ok: true, why: "Untreated Wilson is usually fatal by 30.", ref: "Merck 2025" },
          { t: "Agree: he is cured", ok: false, harm: 30, why: "Wilson treatment is lifelong; stopping lets copper build up again." },
          { t: "Switch to diet alone", ok: false, harm: 25, why: "Diet alone does not control copper." },
          { t: "Review in 5 years", ok: false, harm: 20, why: "He needs regular specialist follow-up." }
        ] },
      { type: "choose", tag: "Ferritin", q: "A different patient: ferritin 900, TSAT 30%, fatty liver, obese.", sec: "ddx",
        teach: "High ferritin with normal TSAT is usually inflammation, fatty liver, alcohol, cancer or obesity — not haemochromatosis. HFE haemochromatosis is rare in Asians; in Bhutan iron overload is more often transfusional.",
        options: [
          { t: "Not a haemochromatosis pattern: treat the fatty liver and causes", ok: true, why: "TSAT under 45% with high ferritin points elsewhere.", ref: "Merck 2025" },
          { t: "Haemochromatosis: weekly venesection", ok: false, harm: 20, pit: "ferritin-hh", why: "Normal TSAT argues against iron overload." },
          { t: "Iron chelation", ok: false, harm: 20, pit: "ferritin-hh", why: "There is no iron overload to chelate." },
          { t: "Liver transplant referral", ok: false, harm: 15, why: "There is no liver failure." }
        ] },
      { type: "choose", tag: "Iron overload", q: "A different patient: thalassaemia with many transfusions and very high ferritin.", sec: "manage",
        teach: "Transfusional iron overload (thalassaemia): chelation with desferrioxamine or deferasirox. Hereditary haemochromatosis: venesection to ferritin 50–100.",
        options: [
          { t: "Chelation with desferrioxamine (or deferasirox)", ok: true, why: "Transfusional overload is treated with chelation, not venesection.", ref: "Merck 2025" },
          { t: "Weekly venesection", ok: false, harm: 25, why: "She is anaemic and transfusion-dependent." },
          { t: "Stop all transfusions", ok: false, harm: 25, why: "Thalassaemia needs transfusions; chelation removes the iron." },
          { t: "Zinc", ok: false, harm: 15, why: "Zinc is for Wilson disease." }
        ] }
    ],
    debrief: "<ul><li>Under 40 + unexplained hepatitis, Coombs-negative haemolysis or tremor/dystonia/psychiatric change → think Wilson.</li><li>Slit-lamp (KF rings), ceruloplasmin (can be normal), 24-h urine copper (>100 mcg/day).</li><li>Fulminant Wilson (liver failure + haemolysis) → transplant centre now.</li><li>Lifelong penicillamine + pyridoxine or trientine; zinc never at the same time; watch penicillamine toxicity.</li><li>Screen siblings from age 1; adherence is life-saving.</li><li>High ferritin + normal TSAT ≠ haemochromatosis. Transfusional overload → chelation; HFE → venesection to ferritin 50–100.</li></ul>"
  });

  /* ===================== 5. Behçet disease: ulcers, a blurred eye and the anticoagulation trap ===================== */
  add({
    id: "behcet-ulcers-blurred-eye", chapter: "behcet-disease", chapterTitle: "Behçet Disease",
    title: "Mouth ulcers and a blurred eye", teaser: "A 24-year-old man has had painful mouth ulcers for two years, a scrotal ulcer and now blurred vision. Azathioprine and colchicine are not on the NEML. Later a known patient coughs blood — and a well-meant anticoagulant could kill him.", specialty: "Rheumatology / Ophthalmology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Save Eyes, Spare Heparin", diagnosis: "Behçet disease with posterior uveitis (sight-threatening)",
    patient: "Man, 24 years, 60 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "84", BP: "122/76", Temp: "37.4 °C", Vision: "R 6/24, L 6/9" }, start: 65, target: 136,
    decay: { grace: 131, every: 12, drop: 2, why: "Uncontrolled panuveitis destroys vision with each attack." },
    objectives: [
      { t: "Make the diagnosis on clinical criteria after excluding herpes", stages: [3, 4] },
      { t: "Save sight with steroid plus an immunosuppressant Bhutan can supply", stages: [5, 6] },
      { t: "Treat mucocutaneous disease safely", stages: [7] },
      { t: "Handle haemoptysis, DVT and neuro-Behçet correctly", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "conjunctivitis", t: "Treating a red or blurred eye as conjunctivitis." },
      { id: "herpes-missed", t: "Labelling genital ulcers as Behçet without excluding herpes." },
      { id: "anticoag-aneurysm", t: "Anticoagulating haemoptysis before excluding a pulmonary artery aneurysm." },
      { id: "steroid-alone", t: "Relying on steroids alone." },
      { id: "dapsone-g6pd", t: "Dapsone without a G6PD test." }
    ],
    intro: "<p>A <b>24-year-old man</b> has had <b>painful mouth ulcers every few weeks for 2 years</b>. Last month he had a <b>painful scrotal ulcer</b>. For 4 days his <b>right eye has been blurred</b> and sore.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth ulcers", a: "<b>Painful, 2–10 mm, yellow base, more than 3 times this year</b>; heal in 1–2 weeks.", k: "key", min: 1, why: "Recurrent oral ulcers at least 3 times a year is the core criterion.", sec: "presentation" },
        { t: "Genital ulcers and sexual history", a: "<b>Painful scrotal ulcer</b> last month; one partner.", k: "key", min: 1, why: "Genital ulcers are a criterion, but herpes and STIs must be excluded.", sec: "ddx" },
        { t: "Eye symptoms", a: "<b>Blurred, sore right eye, light sensitivity, 4 days.</b>", k: "key", min: 1, why: "Eye involvement threatens sight.", sec: "presentation" },
        { t: "Skin, joints, veins", a: "Acne-like spots on the back; knee pain; no leg swelling.", k: "ok", min: 1, why: "Skin and joint features support the diagnosis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Slit-lamp and fundus (ophthalmology)", a: "<b>Panuveitis with retinal vasculitis</b>, right eye.", k: "key", min: 1, why: "Posterior uveitis and retinal vasculitis can cause blindness.", sec: "presentation" },
        { t: "Mouth and genitals", a: "Two aphthous ulcers; healing scrotal scar.", k: "key", min: 1, why: "Confirms mucosal disease.", sec: "presentation" },
        { t: "Pathergy test", a: "<b>Pustule at 48 hours.</b>", k: "key", min: 1, why: "A sterile pustule 24–48 h after a needle prick is a positive pathergy test.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Herpes swab/PCR of any genital ulcer; syphilis and HIV tests", tier: 3, tat: 120, a: "Negative.", k: "key", why: "Herpes and other STIs are excluded before labelling Behçet.", sec: "invest" },
        { t: "FBC, ESR/CRP, LFT, creatinine", tier: 2, tat: 60, a: "ESR and CRP raised; others normal.", k: "key", why: "Nonspecific inflammation and baseline for drugs.", sec: "invest" },
        { t: "G6PD", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Needed before dapsone.", sec: "invest" },
        { t: "HLA-B51 to make the diagnosis", tier: 3, tat: 120, a: "Positive.", k: "low", why: "HLA-B51 is a risk factor; the diagnosis is clinical.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Normal.", k: "ok", why: "Baseline; looks for pulmonary involvement.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Does he meet the criteria?", sec: "invest",
        teach: "Behçet: oral ulcers ≥3 times in a year plus 2 of recurrent genital ulcers, eye lesions, skin lesions or a positive pathergy test. Diagnosis is clinical; exclude herpes first.",
        options: [
          { t: "Yes: Behçet disease with sight-threatening uveitis", ok: true, why: "Oral ulcers plus genital ulcers, eye lesions, skin lesions and pathergy.", ref: "Merck 2024" },
          { t: "Recurrent aphthous ulcers only", ok: false, harm: 25, why: "Aphthous ulcers alone do not involve the eye or genitals." },
          { t: "Genital herpes", ok: false, harm: 20, pit: "herpes-missed", why: "Herpes tests are negative and the eye is involved." },
          { t: "Viral conjunctivitis", ok: false, harm: 25, pit: "conjunctivitis", why: "The slit-lamp shows panuveitis, not conjunctivitis." }
        ] },
      { type: "choose", tag: "Herpes first", q: "Why did you swab the genital ulcer before labelling Behçet?", sec: "ddx",
        teach: "Before calling recurrent genital ulcers Behçet, exclude herpes and other STIs — grouped vesicles and positive swabs point to herpes.",
        options: [
          { t: "Herpes and STIs mimic it and need different treatment", ok: true, why: "Missing herpes leads to the wrong diagnosis.", ref: "Merck 2024" },
          { t: "It was not needed", ok: false, harm: 15, pit: "herpes-missed", why: "Herpes is the main mimic." },
          { t: "To grow Behçet bacteria", ok: false, harm: 10, why: "There is no Behçet organism." },
          { t: "To confirm HLA-B51", ok: false, harm: 10, why: "HLA typing is a blood test and not diagnostic." }
        ] },
      { type: "choose", tag: "Save sight", q: "He weighs 60 kg. Azathioprine is not on the NEML; methotrexate and ciclosporin are.", sec: "manage",
        teach: "Sight-threatening posterior uveitis: high-dose prednisolone (60–80 mg daily) plus an immunosuppressant — azathioprine 2.5 mg/kg (60 kg = 150 mg) preserves vision; methotrexate 15–25 mg weekly; ciclosporin for severe; anti-TNF. Steroids alone do not prevent relapses.",
        options: [
          { t: "Prednisolone 60–80 mg daily plus an immunosuppressant — azathioprine 150 mg (2.5 mg/kg) through procurement, or NEML methotrexate weekly meanwhile", ok: true, why: "Steroid plus immunosuppressant preserves vision; supply is solved, not ignored.", ref: "Merck 2024" },
          { t: "Prednisolone alone until it settles", ok: false, harm: 20, pit: "steroid-alone", why: "Steroids alone do not prevent relapse." },
          { t: "Antibiotic eye drops", ok: false, harm: 25, pit: "conjunctivitis", why: "This is inflammatory panuveitis." },
          { t: "Azathioprine 1,500 mg daily", ok: false, harm: 30, why: "2.5 mg/kg × 60 kg = 150 mg; 1,500 mg is tenfold." }
        ] },
      { type: "choose", tag: "Methotrexate", q: "Until azathioprine arrives you use methotrexate. Which dose?", sec: "manage",
        teach: "Methotrexate for Behçet eye inflammation: 15–25 mg once weekly (never daily).",
        options: [
          { t: "Methotrexate 15–25 mg once WEEKLY", ok: true, why: "Weekly dosing is correct; daily dosing is lethal.", ref: "Merck 2024" },
          { t: "Methotrexate 15 mg daily", ok: false, harm: 30, why: "Daily methotrexate causes fatal toxicity." },
          { t: "Methotrexate 150–250 mg weekly", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Methotrexate 2.5 mg weekly", ok: false, harm: 10, why: "Too low to control uveitis." }
        ] },
      { type: "choose", tag: "Ulcers", q: "His oral and genital ulcers keep recurring. Colchicine is not on the NEML; dapsone is.", sec: "manage",
        teach: "Mucocutaneous disease: topical steroids, local anaesthetics, sucralfate; colchicine 0.6 mg twice daily; apremilast; dapsone 50–100 mg daily after a G6PD test; azathioprine; anti-TNF if colchicine fails.",
        options: [
          { t: "Topical steroid, and dapsone 50–100 mg daily (G6PD normal) — or colchicine if obtainable", ok: true, why: "Dapsone is on the NEML and safe once G6PD is normal.", ref: "Merck 2024" },
          { t: "Dapsone without checking G6PD", ok: false, harm: 20, pit: "dapsone-g6pd", why: "Dapsone causes haemolysis in G6PD deficiency." },
          { t: "Long-term high-dose prednisolone for ulcers", ok: false, harm: 20, pit: "steroid-alone", why: "Steroids relieve but do not reduce relapses; toxicity accumulates." },
          { t: "Acyclovir long term", ok: false, harm: 10, why: "Herpes was excluded, so acyclovir has no role." }
        ] },
      { type: "choose", tag: "Haemoptysis", q: "A different patient with known Behçet coughs up blood. A colleague suspects PE and wants to start heparin.", sec: "populations",
        teach: "Haemoptysis in a known Behçet patient: pulmonary artery aneurysm until proven otherwise — CT angiography; no anticoagulation; cyclophosphamide or anti-TNF.",
        options: [
          { t: "CT angiography for pulmonary artery aneurysm; no anticoagulation", ok: true, why: "Anticoagulating an aneurysm bleed can be fatal.", ref: "Merck 2024" },
          { t: "Start therapeutic heparin for PE", ok: false, harm: 30, pit: "anticoag-aneurysm", why: "Anticoagulation is contraindicated with a pulmonary aneurysm." },
          { t: "Thrombolysis", ok: false, harm: 30, pit: "anticoag-aneurysm", why: "Lysis could cause catastrophic haemorrhage." },
          { t: "Treat as TB and observe", ok: false, harm: 20, why: "The aneurysm must be excluded urgently." }
        ] },
      { type: "choose", tag: "DVT", q: "Another Behçet patient has a DVT.", sec: "scenarios",
        teach: "DVT in Behçet: immunosuppression prevents recurrence; anticoagulation of uncertain value — exclude pulmonary artery aneurysm first.",
        options: [
          { t: "Immunosuppression; consider anticoagulation only after excluding pulmonary aneurysm", ok: true, why: "Thrombosis is inflammatory; immunosuppression prevents recurrence.", ref: "Merck 2024" },
          { t: "Warfarin alone for life", ok: false, harm: 20, why: "Immunosuppression is the mainstay." },
          { t: "IVC filter", ok: false, harm: 15, why: "Not the recommended approach." },
          { t: "No treatment", ok: false, harm: 20, why: "Recurrence is prevented by immunosuppression." }
        ] },
      { type: "choose", tag: "Neuro", q: "Another patient has headache, fever and neck stiffness; CSF is sterile.", sec: "scenarios",
        teach: "Neuro-Behçet (aseptic meningitis) or dural sinus thrombosis — MRI/MRV; severe neuro-Behçet: IV cyclophosphamide or TNF inhibitors.",
        options: [
          { t: "MRI/MR venography for neuro-Behçet or sinus thrombosis; IV cyclophosphamide or anti-TNF if neuro-Behçet", ok: true, why: "CNS disease needs imaging and intensive immunosuppression.", ref: "Merck 2024" },
          { t: "Antibiotics for 14 days only", ok: false, harm: 20, why: "CSF is sterile; this is likely inflammatory." },
          { t: "Topical steroid", ok: false, harm: 20, why: "CNS disease needs systemic treatment." },
          { t: "Reassure: viral meningitis", ok: false, harm: 20, why: "Neuro-Behçet is a serious complication." }
        ] }
    ],
    debrief: "<ul><li>Oral ulcers ≥3/year + 2 of genital ulcers, eye, skin, pathergy = Behçet; exclude herpes/STI first; diagnosis is clinical.</li><li>Any red or blurred eye with mouth ulcers → same-week ophthalmology.</li><li>Posterior uveitis: prednisolone 60–80 mg + immunosuppressant (azathioprine 2.5 mg/kg = 150 mg at 60 kg — procure; methotrexate 15–25 mg WEEKLY on NEML).</li><li>Ulcers: topical steroid, colchicine or dapsone (G6PD first).</li><li>Haemoptysis = pulmonary aneurysm until proven otherwise: no anticoagulation.</li><li>DVT: immunosuppress. Neuro-Behçet: MRI/MRV; cyclophosphamide or anti-TNF.</li></ul>"
  });
})();
