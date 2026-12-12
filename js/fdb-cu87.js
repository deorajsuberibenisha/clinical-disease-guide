/* Clinical Disease Guide — Drug monograph database, batch CU-87 (12 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-87 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("bepirovirsen", {
  inn: "Bepirovirsen", atc: "J05AX", cls: "Antisense oligonucleotide against HBV RNA", risk: "Standard",
  linked: ["tenofovir-disoproxil", "entecavir", "tenofovir-alafenamide"],
  forms: ["Prefilled syringe 150 mg/mL [FDA]."],
  moa: "Targets HBV RNAs, lowering HBsAg [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~29 days [FDA]."],
  ind: { adult: ["Chronic HBV without cirrhosis, with NrtI therapy: on NrtI ≥ 6 months with suppressed HBV DNA and HBsAg ≤ 3,000 IU/mL [FDA]."], paed: ["Not established < 18 years [FDA]."] },
  adult: [["Weeks 1–2", "300 mg SC (2 × 150 mg) twice weekly, 3–4 days apart [FDA]."], ["Weeks 3–24", "300 mg SC once weekly; maximum treatment 24 weeks; always with NrtI [FDA]."], ["Dose modification", "For liver test rises, platelet falls or eGFR decline per label tables [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 300 mg; schedule in text." },
  adj: { renal: "Moderate–severe renal impairment (eGFR ≤ 59) requires label-directed dosing; monitor eGFR and uACR [FDA].", hepatic: "Contraindicated in acute hepatic impairment or cirrhosis [FDA]." },
  tox: { human: "600 mg single doses caused tolerability issues in healthy adults [FDA].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Acute hepatic impairment, or cirrhosis of any Child-Pugh class [FDA].", "Platelet count < 100 × 10⁹/L before starting [FDA]."],
  ae: { common: ["Injection-site reactions, fever, fatigue, headache (≥ 10%) [FDA]."], serious: ["Hepatic flares (ALT > 20–40 × ULN) [FDA]", "Sudden thrombocytopenia [FDA]", "Worsening renal function; vasculitis/immune events [FDA]"] },
  monitor: ["ALT, bilirubin before and frequently; platelets weekly (more often if < 75 × 10⁹/L); eGFR and uACR [FDA]."],
  local: notBT(),
  calc: [
    { drug: "bepirovirsen", indication_id: "hbv", label: "Chronic HBV — 300 mg SC (twice weekly weeks 1–2, then weekly to week 24)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "2 × 150 mg syringes", flags: ["Twice weekly × 2 weeks, then weekly", "Max 24 weeks; with NrtI"], sources: ["FDA"] }
  ],
  sources: [FDA("HIBSAGO (bepirovirsen) injection — GlaxoSmithKline", "2cca7226-d8f9-4917-8d10-83e216acf393", "2026-10-20"), NEML_SRC],
  dose: { tagline: "HBV antisense (24 weeks with NrtI) — 300 mg SC twice weekly × 2 weeks then weekly; hepatic flare and platelet monitoring.",
    boxedTitle: "On-treatment hepatic flares and thrombocytopenia",
    boxed: "On-Treatment Hepatic Flares: HIBSAGO may cause on-treatment hepatic flares with increases in ALT of >20-40x ULN associated with decline in HBsAg. Some cases were associated with hyperbilirubinemia. Most occurred in the first 12 weeks of treatment and resolved when treatment was interrupted or permanently discontinued. ALT and total bilirubin must be measured prior to initiation of HIBSAGO and frequently monitored during treatment. Do not initiate HIBSAGO in patients with evidence of acute hepatic impairment or cirrhosis. Interruption of treatment, followed by reducing the dose or discontinuation of HIBSAGO, may be necessary based on the results of liver laboratory tests. Thrombocytopenia: HIBSAGO may cause reductions in platelet counts that may result in sudden and unpredictable thrombocytopenia, which can be life-threatening. Prior to starting HIBSAGO, obtain a platelet count to ensure the patient is eligible for treatment. HIBSAGO is contraindicated in patients with a platelet count below 100 x 10⁹/L prior to initiation of treatment. During treatment, monitor platelet counts weekly if values are 75 x 10⁹/L or greater, and more frequently if values are less than 75 x 10⁹/L. If a patient develops signs or symptoms of thrombocytopenia, obtain a platelet count as soon as possible. The patient should not receive additional doses of HIBSAGO unless platelet counts return to 100 x 10⁹/L or greater. If platelet count falls below 50 x 10⁹/L, treatment with HIBSAGO should be permanently discontinued. [FDA]",
    adult: [{ ind: "Chronic hepatitis B (on NrtI)", text: "300 mg SC twice weekly × 2 weeks, then weekly to 24 weeks.", calc: ["hbv"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("brepocitinib", {
  inn: "Brepocitinib", atc: "L04AF", cls: "JAK1/TYK2 inhibitor", risk: "Standard",
  linked: ["tofacitinib", "baricitinib", "upadacitinib"],
  forms: ["Tablets 30 mg [FDA]."],
  moa: "Inhibits JAK1 and TYK2 signalling [FDA].",
  pk: ["Oral, once daily [FDA]."],
  ind: { adult: ["Dermatomyositis in adults; not with other JAK/TYK2 inhibitors or biologic DMARDs [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dermatomyositis", "30 mg orally once daily with or without food [FDA]."], ["Before starting", "TB and hepatitis screening; CBC (avoid if lymphocytes < 500, ANC < 1,000, Hb < 8 g/dL); liver/renal tests; pregnancy status; vaccinations [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 30 mg." },
  adj: { renal: "Not recommended in severe renal impairment [FDA].", hepatic: "Not recommended in severe hepatic impairment [FDA].", preg: "No breastfeeding during and 3 days after [FDA]." },
  tox: { human: "No antidote [FDA].", animal: LD, manage: "Poison centre / toxicologist [FDA]." },
  contra: ["Hypersensitivity to brepocitinib [FDA]."],
  ae: { common: ["URTI, headache, fatigue, UTI, nausea, bronchitis, arthralgia, diarrhoea (≥ 5%) [FDA]."], serious: ["Serious infections incl. TB [FDA]", "MACE, thrombosis, malignancy, mortality (JAK class) [FDA]", "GI perforation; hypersensitivity [FDA]"] },
  monitor: ["TB, infections, blood counts, liver tests [FDA]."],
  local: notBT(),
  calc: [
    { drug: "brepocitinib", indication_id: "dm", label: "Dermatomyositis — 30 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 30, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg", whole: true }], rounding: "1 tablet", renal_note: "Not recommended in severe renal impairment [FDA].", flags: ["Screen TB/hepatitis first"], sources: ["FDA"] }
  ],
  sources: [FDA("LISRAYA (brepocitinib) tablets — Priovant", "5023a17b-e96a-67d4-e063-6394a90a14a7", "2026-11-05"), NEML_SRC],
  dose: { tagline: "JAK1/TYK2 inhibitor for dermatomyositis — 30 mg once daily; JAK class boxed warnings.",
    boxedTitle: "Serious infections, mortality, malignancy, MACE and thrombosis",
    boxed: "SERIOUS INFECTIONS: Patients treated with LISRAYA are at increased risk of developing serious bacterial, fungal, viral, and opportunistic infections that may lead to hospitalization or death. Reported infections with use of Janus kinase (JAK) inhibitors, including LISRAYA: Active tuberculosis (TB), which may present with pulmonary or extrapulmonary disease. Evaluate and test patients for latent and active TB infection prior to and during LISRAYA treatment. If positive, treat for TB. Monitor all patients for active TB during treatment including patients who tested negative of a latent TB infection prior to LISRAYA treatment. Invasive fungal infections. Patients with invasive fungal infections may present with disseminated, rather than localized, disease. Bacterial, viral, including herpes zoster, and other infections due to opportunistic pathogens. Avoid use of LISRAYA in patients with an active, serious infection, including localized infections. Consider the risks and benefits of LISRAYA in patients with chronic or recurrent infection prior to initiating treatment. Closely monitor patients for signs and symptoms of infection during and after treatment with LISRAYA. If a serious infection occurs, interrupt LISRAYA treatment until the infection resolves or is adequately treated. MORTALITY: A higher rate of all-cause mortality, including sudden cardiovascular death was observed with another Janus kinase (JAK) inhibitor when compared to tumor necrosis factor (TNF) blockers in patients with rheumatoid arthritis (RA). LISRAYA is not approved for use in patients with RA. MALIGNANCY: Malignancies have occurred in patients treated with LISRAYA. A higher rate of malignancies (excluding non-melanoma skin cancer), lymphomas, and lung cancers was observed with another JAK inhibitor when compared to TNF blockers in patients with RA. LISRAYA is not approved for use in patients with RA. Patients who are current or past smokers are at additional increased risk. MAJOR ADVERSE CARDIOVASCULAR EVENTS: Major adverse cardiovascular events (MACE) (defined as cardiovascular death, myocardial infarction, and stroke) have occurred in patients treated with LISRAYA. A higher rate of MACE was observed with another JAK inhibitor when compared to TNF blockers in patients with RA. LISRAYA is not approved for use in patients with RA. Patients who are current or past smokers are at additional increased risk. Discontinue LISRAYA in patients who have experienced a myocardial infarction or stroke. THROMBOSIS: Thromboses, including deep venous thrombosis, pulmonary embolism, and arterial thrombosis, have occurred in patients treated for inflammatory conditions with JAK inhibitors, including LISRAYA. Many of these adverse reactions were serious and some resulted in death. A higher rate of thromboses was observed with another JAK inhibitor when compared to TNF blockers in patients with RA. LISRAYA is not approved for use in patients with RA. Avoid LISRAYA in patients who may be at risk of thrombosis. If symptoms of thrombosis occur, discontinue LISRAYA, promptly evaluate, and appropriately treat. [FDA]",
    adult: [{ ind: "Dermatomyositis", text: "30 mg once daily.", calc: ["dm"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("coccidioides-skin-test-antigen", {
  inn: "Coccidioides immitis spherule-derived skin test antigen", atc: "V04CL", cls: "Delayed-type hypersensitivity skin test antigen", risk: "Standard",
  linked: [],
  forms: ["Intradermal solution: 1.27 mcg antigen per 0.1 mL, 1 mL multi-dose vial [FDA]."],
  moa: "Elicits delayed-type hypersensitivity in people with prior coccidioidal infection [FDA].",
  pk: ["Read at 48 h [FDA]."],
  ind: { adult: ["Detect delayed-type hypersensitivity to C. immitis in people aged 18–64 with a history of pulmonary coccidioidomycosis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Skin test", "Single 0.1 mL intradermal injection; read induration at 48 h [FDA]."], ["Never IV", "Intradermal only [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults 18–64.", calcNote: "Fixed 0.1 mL." },
  adj: { other: "Immunosuppression or infection can blunt the reaction; beta-blockers may blunt epinephrine response [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Severe allergic reaction to Spherusol or other coccidioidin products [FDA]."],
  ae: { common: ["Itching and swelling (> 75%), pain (> 15%) at the site [FDA]."], serious: ["Systemic reactions, potentially life-threatening [FDA]"] },
  monitor: ["Observe ≥ 20 min after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("SPHERUSOL (Coccidioides immitis spherule-derived skin test antigen) — Nielsen BioSciences", "77108624-4771-4886-a3e2-b2625c444d1b", "2026-10-01"), NEML_SRC],
  dose: { tagline: "Coccidioidin skin test — 0.1 mL intradermal, read at 48 h; adults 18–64 with past pulmonary coccidioidomycosis.",
    boxedTitle: "Local and systemic reactions",
    boxed: "The expected response to Spherusol is a local area of inflammation at the site of the skin test. The reaction is usually dime to quarter size reaching maximum diameter between 24 and 48 hours. Larger accelerated reactions can occur, which may require treatment with local cold compresses and anti-inflammatory medication. Systemic reactions can occur with skin test antigens and in certain individuals these reactions may be life-threatening or cause death. Emergency measures and personnel trained in their use should be immediately available. Patients should be observed for at least 20 minutes following the administration of a skin test. Spherusol should never be given intravenously. [FDA]",
    adult: [{ ind: "Coccidioides DTH testing", text: "0.1 mL intradermal; read at 48 h." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("giredestrant", {
  inn: "Giredestrant", atc: "L02BA", cls: "Oral selective oestrogen receptor degrader (SERD)", risk: ONC,
  linked: ["fulvestrant", "elacestrant", "everolimus", "tamoxifen"],
  forms: ["Capsules 30 mg [FDA]."],
  moa: "Antagonises and degrades the oestrogen receptor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~43 h [FDA]."],
  ind: { adult: ["Adjuvant single agent: ER+/HER2− stage I–III breast cancer at intermediate–high recurrence risk [FDA].", "With everolimus: ER+/HER2− ESR1-mutated advanced breast cancer [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Early breast cancer", "30 mg orally once daily for 5 years [FDA]."], ["Advanced breast cancer", "30 mg once daily with everolimus [FDA]."], ["Ovarian suppression", "Pre/peri-menopausal women and men: add a GnRH agonist [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 30 mg." },
  adj: { preg: "Can cause fetal harm; effective contraception [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Musculoskeletal pain, lymphopenia, raised transaminases, hot flush, raised triglycerides, fatigue (≥ 10%) [FDA]."], serious: ["Bradycardia [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["Heart rate (more often with bradycardia or rate-slowing drugs); liver tests, lipids [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "giredestrant", indication_id: "bc", label: "ER+/HER2− breast cancer — 30 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 30, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 30, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Adjuvant: 5 years", "GnRH agonist if pre-menopausal or male"], sources: ["FDA"] }
  ],
  sources: [FDA("WILSERDLY (giredestrant) capsules — Genentech", "2ff7bdd3-dd8b-43e5-b249-15b5483e4658", "2026-11-25"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral SERD — 30 mg daily: adjuvant ER+ early breast cancer for 5 years, or with everolimus for ESR1-mutant advanced disease.",
    adult: [{ ind: "ER+/HER2− breast cancer", text: "30 mg once daily.", calc: ["bc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oveporexton", {
  inn: "Oveporexton", atc: "N06BX", cls: "Orexin receptor 2 (OX2R) agonist", risk: "Standard",
  linked: ["modafinil", "pitolisant", "sodium-oxybate"],
  forms: ["Tablets 0.5 mg, 1 mg, 2 mg [FDA]."],
  moa: "Activates orexin-2 receptors, replacing lost orexin signalling [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~23 h (as reported) [FDA]."],
  ind: { adult: ["Narcolepsy type 1 (with cataplexy) in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Narcolepsy type 1", "1 mg after waking and 1 mg 3–5 h later, OR 2 mg after waking and 2 mg 3–5 h later; max 4 mg/day [FDA]."], ["Moderate CYP3A inhibitors", "0.5 mg after waking and 0.5 mg 3–5 h later (max 1 mg/day) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Two doses daily, max 4 mg." },
  adj: { renal: "Avoid on dialysis (eGFR < 15) — not studied [FDA].", hepatic: "Avoid in Child-Pugh C [FDA]." },
  tox: { human: "No antidote [FDA].", animal: LD, manage: "Symptomatic [FDA]." },
  contra: ["Concomitant strong CYP3A inhibitors [FDA]."],
  ae: { common: ["Insomnia, urinary frequency, urgency, salivary hypersecretion (≥ 5%) [FDA]."], serious: [] },
  monitor: ["Insomnia > 7 days; lower urinary tract symptoms [FDA]."],
  local: notBT(),
  calc: [
    { drug: "oveporexton", indication_id: "nt1", label: "Narcolepsy type 1 — 1–2 mg on waking + same dose 3–5 h later", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 2, max_daily: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Tablet strengths 0.5/1/2 mg", flags: ["Two doses daily: on waking and 3–5 h later", "Max 4 mg/day", "Moderate CYP3A inhibitors: 0.5 mg × 2"], sources: ["FDA"] }
  ],
  sources: [FDA("ORZEYFUL (oveporexton) tablets — Takeda", "136fdf62-c925-4b1f-b625-efb71b4bff16", "2026-11-10"), NEML_SRC],
  dose: { tagline: "First orexin-2 agonist for narcolepsy with cataplexy — 1 or 2 mg on waking and again 3–5 h later (max 4 mg/day).",
    adult: [{ ind: "Narcolepsy type 1", text: "1 mg + 1 mg, or 2 mg + 2 mg (3–5 h apart).", calc: ["nt1"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
