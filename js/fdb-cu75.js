/* Clinical Disease Guide — Drug monograph database, batch CU-75 (12 Dec 2026): pentetate calcium trisodium, pentetate zinc trisodium, dinutuximab, ethiodized oil, perflutren.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-75 scope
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
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const DTPA_BOX_CA = "Nebulized Ca-DTPA may be associated with asthma exacerbation. Ca-DTPA is associated with depletion of trace metals such as zinc. The magnitude of depletion increases with split daily dosing, with increasing dose and with increased treatment duration. Only a single dose of Ca-DTPA is recommended. Use Zn-DTPA if additional chelation therapy is indicated. Monitor serum zinc levels, serum creatinine, BUN, electrolytes, urinalysis and blood cell counts during Ca-DTPA or Zn-DTPA therapy. [FDA]";
FDB_M("pentetate-calcium-trisodium", {
  inn: "Pentetate calcium trisodium (Ca-DTPA)", atc: "V03AB", cls: "Radiomitigation chelator (transuranic elements)", risk: "Standard",
  linked: ["pentetate-zinc-trisodium", "prussian-blue", "potassium-iodide"],
  forms: ["Injection 1,000 mg/5 mL ampoule (IV, or nebulised after 1:1 dilution) [FDA]."],
  moa: "Chelates plutonium, americium and curium for urinary elimination [UNVERIFIED-KNOWLEDGE].",
  pk: ["Extracellular distribution; cleared by glomerular filtration; plasma half-lives 1.4, 14.5 and 94.4 min [FDA]."],
  ind: { adult: ["Known or suspected internal contamination with plutonium, americium or curium, to increase elimination [FDA]."], paed: ["Children < 12 y: weight-based IV dose [FDA]."] },
  adult: [["Initial (first 24 h)", "Single 1.0 g IV (slow push over 3–4 min or infusion in 100–250 mL D5W, Ringer's lactate or saline) [FDA]."], ["Inhalation-only contamination (< 24 h)", "May nebulise, diluted 1:1 with sterile water or saline [FDA]."], ["Maintenance", "Next day switch to Zn-DTPA; if unavailable, Ca-DTPA 1.0 g once daily with zinc supplements; no more than one dose per 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: single 14 mg/kg IV, not more than 1.0 g [FDA].", "Nebulised route not established in children [FDA]."], transition: "Adolescents: adult dose.", calcNote: "Children 14 mg/kg (max 1 g); adults 1 g." },
  adj: { preg: "Animal data suggest fetal harm — start and continue with Zn-DTPA in pregnancy [FDA].", other: "Caution in severe haemochromatosis; protect carers from contaminated body fluids; no breastfeeding when contaminated [FDA]." },
  tox: { human: "Deaths in haemochromatosis patients given up to 4 g/day IM for iron removal [FDA].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, headache, injection-site reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["Asthma exacerbation with nebulisation [FDA]", "Depletion of zinc, magnesium, manganese [FDA]"] },
  monitor: ["Serum zinc, creatinine, BUN, electrolytes, urinalysis, blood counts [FDA].", "Bioassays of radioactivity in urine/faeces [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Held by national radiation emergency programmes [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pentetate-calcium-trisodium", indication_id: "adult", label: "Internal contamination, adults/adolescents — 1.0 g IV once", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 200, unit: "mg/mL" }], rounding: "Whole ampoule (5 mL)", flags: ["Within 24 h; then Zn-DTPA", "One dose per 24 h only"], sources: ["FDA"] },
    { drug: "pentetate-calcium-trisodium", indication_id: "child", label: "Internal contamination, children < 12 y — 14 mg/kg IV once (max 1 g)", route: "IV", population: pop(null, 143, null, null),
      basis: "mg_per_kg", dose: { value: 14, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 200, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Within 24 h; then Zn-DTPA"], sources: ["FDA"] }
  ],
  sources: [FDA("Pentetate calcium trisodium injection (Ca-DTPA) — hameln", "bc563e90-10e5-475d-aa84-b0e3d582ae95", "2026-11-11"), NEML_SRC],
  dose: { tagline: "Plutonium/americium/curium chelator — single 1 g IV (children 14 mg/kg, max 1 g) in the first 24 h, then Zn-DTPA.",
    boxedTitle: "Asthma exacerbation with nebulisation; trace-metal depletion", boxed: DTPA_BOX_CA,
    adult: [{ ind: "Internal transuranic contamination", text: "1.0 g IV once within 24 h.", calc: ["adult"] }],
    child: [{ ind: "< 12 years", text: "14 mg/kg IV once, max 1 g.", calc: ["child"] }] }
});

FDB_M("pentetate-zinc-trisodium", {
  inn: "Pentetate zinc trisodium (Zn-DTPA)", atc: "V03AB", cls: "Radiomitigation chelator (maintenance)", risk: "Standard",
  linked: ["pentetate-calcium-trisodium", "prussian-blue"],
  forms: ["Injection 1,000 mg/5 mL ampoule [FDA]."],
  moa: "Chelates plutonium, americium, curium; less trace-metal depletion than Ca-DTPA [UNVERIFIED-KNOWLEDGE].",
  pk: ["Cleared by glomerular filtration [FDA]."],
  ind: { adult: ["Known or suspected internal contamination with plutonium, americium or curium [FDA]."], paed: ["Children < 12 y: 14 mg/kg [FDA]."] },
  adult: [["Maintenance (after 24 h)", "1.0 g IV once daily [FDA]."], ["Initial if Ca-DTPA unavailable", "Single 1.0 g IV in the first 24 h [FDA]."], ["Limit", "No more than one dose per 24 h [FDA]."]],
  paed: { tiers: ["< 12 years: 14 mg/kg IV once daily, not more than 1.0 g daily [FDA]."], transition: "Adolescents: adult dose.", calcNote: "Children 14 mg/kg/day (max 1 g)." },
  adj: { preg: "Preferred chelator in pregnancy [FDA].", other: "No breastfeeding when contaminated [FDA]." },
  tox: { human: "No overdose reported [FDA].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Asthma exacerbation with nebulisation [FDA]", "Trace-metal depletion over months [FDA]"] },
  monitor: ["Serum zinc, creatinine, BUN, electrolytes, urinalysis, blood counts [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pentetate-zinc-trisodium", indication_id: "adult", label: "Maintenance chelation, adults/adolescents — 1.0 g IV once daily", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 1000, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 200, unit: "mg/mL" }], rounding: "Whole ampoule (5 mL)", flags: ["One dose per 24 h"], sources: ["FDA"] },
    { drug: "pentetate-zinc-trisodium", indication_id: "child", label: "Maintenance chelation, children < 12 y — 14 mg/kg IV once daily (max 1 g)", route: "IV", population: pop(null, 143, null, null),
      basis: "mg_per_kg", dose: { value: 14, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 1000, max_daily: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 200, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["One dose per 24 h"], sources: ["FDA"] }
  ],
  sources: [FDA("Pentetate zinc trisodium injection (Zn-DTPA) — hameln", "366e7ca9-4fd3-4688-bd83-1f369885e0fc", "2026-11-11"), NEML_SRC],
  dose: { tagline: "Maintenance transuranic chelator — 1 g IV daily (children 14 mg/kg, max 1 g); start with Ca-DTPA in the first 24 h.",
    boxedTitle: "Asthma exacerbation with nebulisation; trace-metal depletion",
    boxed: "Nebulized Zn-DTPA may be associated with asthma exacerbation. Zn-DTPA is associated with depletion of trace metals. The risk for depletion increases when Zn-DTPA is administered over several months. Monitor serum zinc levels, serum creatinine, BUN, electrolytes, urinalysis and blood cell counts during Ca-DTPA or Zn-DTPA therapy. [FDA]",
    adult: [{ ind: "Maintenance chelation", text: "1.0 g IV once daily.", calc: ["adult"] }],
    child: [{ ind: "< 12 years", text: "14 mg/kg IV daily, max 1 g.", calc: ["child"] }] }
});

FDB_M("dinutuximab", {
  inn: "Dinutuximab", atc: "L01FX06", cls: "Anti-GD2 monoclonal antibody (chimeric)", risk: "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]",
  linked: ["sargramostim", "aldesleukin", "isotretinoin"],
  forms: ["Injection 17.5 mg/5 mL (3.5 mg/mL) vial [FDA]."],
  moa: "Binds GD2 on neuroblastoma cells, inducing antibody- and complement-mediated cytotoxicity [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV infusion over 10–20 h [FDA]."],
  ind: { adult: ["Not indicated in adults [FDA]."], paed: ["High-risk neuroblastoma with at least partial response to first-line multimodal therapy, with GM-CSF, IL-2 and 13-cis-retinoic acid [FDA]."] },
  adult: [["—", "Paediatric indication [FDA]."]],
  paed: { tiers: ["17.5 mg/m²/day IV over 10–20 h for 4 consecutive days, up to 5 cycles (cycles 1, 3, 5: days 4–7 of 24; cycles 2, 4: days 8–11 of 32) [FDA].", "Start 0.875 mg/m²/h for 30 min; increase as tolerated to max 1.75 mg/m²/h [FDA].", "Before each infusion: saline 10 mL/kg over 1 h, antihistamine, analgesics; IV opioid before, during and 2 h after [FDA]."], transition: "Paediatric only.", calcNote: "BSA-based oncology protocol — no calculator." },
  adj: { preg: "May cause fetal harm [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["History of anaphylaxis to dinutuximab [FDA]."],
  ae: { common: ["Severe neuropathic pain (majority), infusion reactions, capillary leak, hypotension, fever [FDA] [UNVERIFIED-KNOWLEDGE]."], serious: ["Life-threatening infusion reactions (26%) [FDA]", "Peripheral sensory/motor neuropathy; transverse myelitis; RPLS; eye disorders [FDA]", "Capillary leak syndrome [FDA]"] },
  monitor: ["Observe ≥ 4 h after each infusion [FDA].", "Electrolytes, blood counts, pain, neurology, vision [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("UNITUXIN (dinutuximab) injection — United Therapeutics", "d66bdf0d-9d65-45de-ae5b-a58617c27492", "2026-07-06"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Anti-GD2 antibody for high-risk neuroblastoma — 17.5 mg/m²/day × 4 days per cycle (5 cycles) with IV opioid cover.",
    boxedTitle: "Serious infusion reactions and neurotoxicity",
    boxed: "Infusion Reactions: Serious and potentially life-threatening infusion reactions occurred in 26% of patients treated with Unituxin. Administer required prehydration and premedication including antihistamines prior to each Unituxin infusion. Monitor patients closely for signs and symptoms of an infusion reaction during and for at least four hours following completion of each Unituxin infusion. Immediately interrupt Unituxin for severe infusion reactions and permanently discontinue Unituxin for anaphylaxis. Neurotoxicity: Unituxin causes serious neurologic adverse reactions including severe neuropathic pain and peripheral neuropathy. Severe neuropathic pain occurs in the majority of patients. Administer intravenous opioid prior to, during, and for 2 hours following completion of the Unituxin infusion. In clinical studies of patients with high-risk neuroblastoma, Grade 3 peripheral sensory neuropathy occurred in 2% to 9% of patients. In clinical studies of Unituxin and related GD2-binding antibodies, severe motor neuropathy has occurred. Resolution of motor neuropathy did not occur in all cases. Discontinue Unituxin for severe unresponsive pain, severe sensory neuropathy, and moderate to severe peripheral motor neuropathy. [FDA]",
    adult: [{ ind: "—", text: "Paediatric indication." }],
    child: [{ ind: "High-risk neuroblastoma", text: "17.5 mg/m²/day IV over 10–20 h × 4 days, up to 5 cycles." }] }
});

FDB_M("ethiodized-oil", {
  inn: "Ethiodized oil (iodised poppy-seed oil)", atc: "V08AD01", cls: "Oil-based iodinated contrast agent", risk: "Standard",
  linked: ["iohexol"],
  forms: ["Oily injection 480 mg iodine/mL [FDA]."],
  moa: "Radio-opaque oil; retained in HCC tissue for weeks [FDA].",
  pk: ["Hepatic parenchyma clears it in 2–4 weeks via Kupffer cells; tumour retention ≥ 4 weeks [FDA]."],
  ind: { adult: ["Hysterosalpingography; lymphography; selective hepatic intra-arterial imaging of known hepatocellular carcinoma [FDA]."], paed: ["Lymphography [FDA]."] },
  adult: [["Hysterosalpingography", "2 mL increments into the endometrial cavity until tubal patency is shown; usually ≤ 15 mL; stop if marked discomfort [FDA]."], ["Lymphography", "Upper limb 2–4 mL; lower limb 6–8 mL; penile 2–3 mL; cervical 1–2 mL per side [FDA]."], ["Hepatic intra-arterial", "1.5–15 mL slowly under continuous imaging; total ≤ 20 mL [FDA]."]],
  paed: { tiers: ["Lymphography: 1–6 mL by area; do not exceed 0.25 mL/kg [FDA]."], transition: "Adult volumes in adults.", calcNote: "Procedure volumes — no calculator." },
  adj: { preg: "HSG contraindicated in pregnancy; consider thyroid tests in exposed infants [FDA]." },
  tox: { human: "Respiratory, cardiac or cerebral complications; microemboli [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Hypersensitivity; hyperthyroidism; traumatic injury; recent haemorrhage [FDA].", "HSG: pregnancy, acute PID, cervicitis, uterine bleeding, peri-menstrual phase, within 30 days of curettage/conisation, genital tract cancer [FDA]."],
  ae: { common: ["Abdominal pain, fever, nausea, vomiting [FDA]."], serious: ["Pulmonary and cerebral embolism [FDA]", "Hypersensitivity; liver disease exacerbation; thyroid dysfunction [FDA]"] },
  monitor: ["Radiologic monitoring during injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("LIPIODOL (ethiodized oil) injection — Guerbet", "511d1f64-5cb9-4baa-a123-96205467e59a", "2026-11-20"), NEML_SRC],
  dose: { tagline: "Oil contrast for HSG, lymphography and HCC imaging — small slow volumes under imaging; embolism risk.",
    boxedTitle: "For intralymphatic, intrauterine and selective hepatic intra-arterial use only",
    boxed: "Pulmonary and cerebral embolism can result from inadvertent intravascular injection or intravasation of Lipiodol. Inject Lipiodol slowly with radiologic monitoring; do not exceed recommended dose. [FDA]",
    adult: [{ ind: "HSG / lymphography / HCC imaging", text: "HSG ≤ 15 mL; lymphography 1–8 mL by site; hepatic 1.5–15 mL (max 20 mL)." }],
    child: [{ ind: "Lymphography", text: "1–6 mL, ≤ 0.25 mL/kg." }] }
});

FDB_M("perflutren", {
  inn: "Perflutren (protein-type A microspheres)", atc: "V08DA", cls: "Ultrasound contrast agent (gas microspheres)", risk: "Standard",
  linked: [],
  forms: ["Injectable suspension (albumin microspheres with perflutren gas), 3 mL vial [FDA]."],
  moa: "Microspheres reflect ultrasound, opacifying the left ventricle [UNVERIFIED-KNOWLEDGE].",
  pk: ["Perflutren gas eliminated via the lungs [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Suboptimal echocardiograms: opacify the left ventricle and delineate endocardial borders [FDA]."], paed: ["Same indication in children [FDA]."] },
  adult: [["Echocardiography", "0.5 mL IV at ≤ 1 mL/s; repeat 0.5 mL doses as needed, max 5 mL in 10 min and 8.7 mL per study [FDA]."]],
  paed: { tiers: ["≤ 28 kg: 0.2 mL + 0.2 mL saline; 29–40 kg: 0.3 mL + 0.3 mL; ≥ 41 kg: 0.4 mL + 0.4 mL — IV at ≤ 0.05 mL/s [FDA].", "Up to 4 additional doses of the same diluted volume [FDA]."], transition: "Adult dose in adults.", calcNote: "Weight bands for children; 0.5 mL adults." },
  adj: { other: "Higher risk with unstable cardiopulmonary conditions [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Known or suspected hypersensitivity to perflutren or albumin [FDA]."],
  ae: { common: ["Headache, nausea/vomiting, flushing, dizziness, dysgeusia (≥ 0.5%) [FDA]."], serious: ["Serious cardiopulmonary reactions incl. death, mostly within 30 min [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Resuscitation equipment and staff present; observe 30 min [FDA]."],
  local: notBT(),
  calc: [
    { drug: "perflutren", indication_id: "adult", label: "Echocardiography, adults — 0.5 mL IV (repeat as needed)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 0.5, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.5, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "0.1 mL", flags: ["≤ 1 mL/s", "Max 5 mL per 10 min; 8.7 mL per study"], sources: ["FDA"] },
    { drug: "perflutren", indication_id: "ped_le28", label: "Children ≤ 28 kg — 0.2 mL (+ 0.2 mL saline)", route: "IV", population: pop(null, 215, null, 28),
      basis: "fixed", dose: { value: 0.2, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.2, unit: "mL" }, weight_basis: "actual",
      formulations: [], rounding: "0.1 mL", flags: ["≤ 0.05 mL/s", "Up to 4 repeat doses"], sources: ["FDA"] },
    { drug: "perflutren", indication_id: "ped_29_40", label: "Children 29–40 kg — 0.3 mL (+ 0.3 mL saline)", route: "IV", population: pop(null, 215, 28.001, 40),
      basis: "fixed", dose: { value: 0.3, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.3, unit: "mL" }, weight_basis: "actual",
      formulations: [], rounding: "0.1 mL", flags: ["≤ 0.05 mL/s", "Up to 4 repeat doses"], sources: ["FDA"] },
    { drug: "perflutren", indication_id: "ped_ge41", label: "Children ≥ 41 kg — 0.4 mL (+ 0.4 mL saline)", route: "IV", population: pop(null, 215, 40.001, null),
      basis: "fixed", dose: { value: 0.4, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 0.4, unit: "mL" }, weight_basis: "actual",
      formulations: [], rounding: "0.1 mL", flags: ["≤ 0.05 mL/s", "Up to 4 repeat doses"], sources: ["FDA"] }
  ],
  sources: [FDA("OPTISON (perflutren protein-type A microspheres) — GE Healthcare", "46bcf276-d423-408a-a410-f11383406a94", "2025-12-17"), NEML_SRC],
  dose: { tagline: "Echo contrast — adults 0.5 mL IV (max 8.7 mL/study); children 0.2–0.4 mL by weight; cardiopulmonary reaction warning.",
    boxedTitle: "Serious cardiopulmonary reactions",
    boxed: "Serious cardiopulmonary reactions, including fatalities, have occurred uncommonly during or following perflutren-containing microsphere administration. Most serious reactions occur within 30 minutes of administration. Assess all patients for the presence of any condition that precludes OPTISON administration. Always have resuscitation equipment and trained personnel readily available. [FDA]",
    adult: [{ ind: "Suboptimal echocardiogram", text: "0.5 mL IV, repeat as needed.", calc: ["adult"] }],
    child: [{ ind: "≤ 28 kg", text: "0.2 mL diluted.", calc: ["ped_le28"] }, { ind: "29–40 kg", text: "0.3 mL diluted.", calc: ["ped_29_40"] }, { ind: "≥ 41 kg", text: "0.4 mL diluted.", calc: ["ped_ge41"] }] }
});

/*NEXT*/
})();
