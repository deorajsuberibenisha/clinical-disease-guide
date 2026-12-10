/* Clinical Disease Guide — Drug monograph database, batch FX-25 (10 Dec 2026): nesiritide, desirudin, telbivudine, daclatasvir, tegaserod.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-25 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ANTICOAG = "High-alert medication (anticoagulant) [ISMP]";

FDB_M("nesiritide", {
  inn: "Nesiritide", atc: "C01DX19", cls: "Recombinant B-type natriuretic peptide",
  linked: ["dobutamine", "milrinone", "glyceryl-trinitrate"],
  forms: ["Powder for infusion 1.5 mg vial (made up to 6 mcg/mL in 250 mL) [FDA].", DISC],
  moa: "Binds natriuretic peptide receptors, raising cGMP — venous and arterial dilation, lower wedge pressure [UNVERIFIED-KNOWLEDGE].",
  pk: ["PK half-life ~18 min; haemodynamic effect outlasts it [FDA]."],
  ind: { adult: ["Acutely decompensated heart failure with dyspnoea at rest or minimal activity [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ADHF", "2 mcg/kg IV bolus over ~60 s, then 0.01 mcg/kg/min infusion; do not start above this dose [FDA]."], ["Bolus volume", "At 6 mcg/mL: bolus mL = weight (kg) ÷ 3 [FDA]."], ["Low BP", "Bolus may be unsuitable if SBP < 110 mmHg or recent afterload reducers [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Bolus plus mcg/kg/min infusion — no calculator." },
  adj: {},
  tox: { human: "Hypotension [FDA].", animal: LD, manage: "Stop or reduce infusion; fluids, support BP [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Persistent SBP < 100 mmHg before therapy [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Hypotension, headache, nausea, back pain [FDA]."], serious: ["Symptomatic hypotension (7.1% vs 4.0% placebo, ASCEND-HF) — worse with ACE inhibitors/ARBs [FDA]", "Worsening kidney function [UNVERIFIED-KNOWLEDGE]", "Hypersensitivity [FDA]"] },
  monitor: ["BP closely; creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "NATRECOR (nesiritide) for injection — NDA020920, label revised 2019 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/020920s036lbl.pdf"], NEML_SRC],
  dose: { tagline: "IV natriuretic peptide for acute decompensated heart failure — 2 mcg/kg bolus then 0.01 mcg/kg/min; watch BP.",
    adult: [{ ind: "ADHF", text: "2 mcg/kg bolus, then 0.01 mcg/kg/min." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("desirudin", {
  inn: "Desirudin", atc: "B01AE01", cls: "Direct thrombin inhibitor (recombinant hirudin)", risk: ANTICOAG,
  linked: ["fondaparinux", "bivalirudin", "argatroban", "dabigatran-etexilate"],
  forms: ["Powder for SC injection 15 mg vial with diluent [FDA].", DISC],
  moa: "Binds thrombin directly and selectively [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 2–3 h; renal elimination [FDA]."],
  ind: { adult: ["DVT prophylaxis after elective hip replacement [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Hip replacement", "15 mg SC every 12 h; first dose 5–15 min before surgery (after regional block if used); up to 12 days [FDA]."], ["CrCl 31–60", "5 mg every 12 h; aPTT and creatinine daily; if aPTT > 2× control, stop until < 2×, then resume at lower dose [FDA]."], ["CrCl < 31", "1.7 mg every 12 h with the same monitoring [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; renal steps." },
  adj: { renal: "31–60: 5 mg; < 31: 1.7 mg every 12 h [FDA]." },
  tox: { human: "Bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive; no specific antidote [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to natural or recombinant hirudins [FDA].", "Active bleeding or irreversible coagulation disorders [FDA]."],
  ae: { common: ["Haemorrhage (33%); injection-site mass, wound secretion, anaemia, deep thrombophlebitis, nausea [FDA]."], serious: ["Spinal/epidural haematoma (boxed) [FDA]", "Major bleeding, more with kidney impairment [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["aPTT and creatinine daily if kidney impairment or bleeding risk [FDA]."],
  local: notBT(),
  calc: [
    { drug: "desirudin", indication_id: "thr", label: "Hip replacement — 15 mg SC every 12 h", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 15, unit: "mg/vial" }], rounding: "Vial",
      renal: [{ crcl_min: 31, crcl_max: 60, action: "reduce_dose", set_value: 5, note: "CrCl 31–60: 5 mg every 12 h; daily aPTT" }, { crcl_min: 0, crcl_max: 30.999, action: "reduce_dose", set_value: 1.7, note: "CrCl < 31: 1.7 mg every 12 h; daily aPTT" }],
      flags: ["First dose 5–15 min pre-op", "Neuraxial anaesthesia — haematoma risk"], sources: ["FDA"] }
  ],
  sources: [["FDA", "IPRIVASK (desirudin) for injection — NDA021271, label revised 2014 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/021271s006lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "SC direct thrombin inhibitor for DVT prophylaxis after hip replacement — 15 mg every 12 h; reduce in kidney impairment.",
    boxedTitle: "WARNING: SPINAL/EPIDURAL HEMATOMAS",
    boxed: "When neuraxial anesthesia (epidural/spinal anesthesia) or spinal puncture is employed, patients anticoagulated or scheduled to be anticoagulated with selective inhibitors of thrombin such as Iprivask may be at risk of developing an epidural or spinal hematoma which can result in long-term or permanent paralysis. The risk of these events may be increased by the use of indwelling spinal catheters for administration of analgesia or by the concomitant use of drugs affecting hemostasis such as non-steroidal anti-inflammatory drugs (NSAIDs), platelet inhibitors, or other anticoagulants. Likewise with such agents, the risk appears to be increased by traumatic or repeated epidural or spinal puncture. Patients should be frequently monitored for signs and symptoms of neurological impairment. If neurological compromise is noted, urgent treatment is necessary. The physician should consider the potential benefit versus risk before neuraxial intervention, in patients anticoagulated or to be anticoagulated for thromboprophylaxis.",
    adult: [{ ind: "Hip replacement", text: "15 mg SC q12h.", calc: ["thr"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("telbivudine", {
  inn: "Telbivudine", atc: "J05AF11", cls: "Nucleoside analogue (HBV)",
  linked: ["entecavir", "tenofovir-alafenamide", "lamivudine", "adefovir-dipivoxil"],
  forms: ["Tablets 600 mg [FDA].", "Oral solution 100 mg/5 mL [FDA].", DISC],
  moa: "Thymidine analogue; its triphosphate inhibits HBV DNA polymerase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion — lengthen interval if CrCl < 50 [FDA]."],
  ind: { adult: ["Chronic hepatitis B with viral replication and raised ALT or active histology [FDA]."], paed: ["Adolescents ≥ 16 y as adults; under 16 not established [FDA]."] },
  adult: [["Chronic HBV (≥ 16 y)", "600 mg once daily with or without food; start only if HBeAg+ with HBV DNA < 9 log10 copies/mL and ALT ≥ 2× ULN, or HBeAg− with HBV DNA < 7 log10 copies/mL [FDA]."], ["Kidney (tablet)", "CrCl 30–49: 600 mg every 48 h; < 30: every 72 h; ESRD: every 96 h, after dialysis [FDA]."]],
  paed: { tiers: ["≥ 16 y: adult dose [FDA].", "< 16 y: not established [FDA]."], transition: "Adult dose from 16 y.", calcNote: "Fixed; interval stretched in kidney impairment." },
  adj: { renal: "Interval 48 / 72 / 96 h (Table 1) [FDA].", hepatic: "No adjustment [FDA]." },
  tox: { human: "—", animal: LD, manage: "Haemodialysis removes it [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With pegylated interferon alfa-2a (peripheral neuropathy) [FDA]."],
  ae: { common: ["Fatigue, raised CK, headache, cough, diarrhoea, abdominal pain, nausea, pharyngolaryngeal pain, arthralgia, pyrexia, rash, back pain, dizziness [FDA]."], serious: ["Severe hepatitis flare on stopping (boxed) [FDA]", "Myopathy and rhabdomyolysis [FDA]", "Peripheral neuropathy [FDA]", "Lactic acidosis with steatosis [UNVERIFIED-KNOWLEDGE]", "High resistance rates with incomplete suppression [FDA]"] },
  monitor: ["HBV DNA at 24 weeks; CK and muscle symptoms; LFTs for months after stopping [FDA]."],
  local: notBT(),
  calc: [
    { drug: "telbivudine", indication_id: "hbv", label: "Chronic HBV — 600 mg once daily", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 600, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 600, interval_h: 48, note: "CrCl 30–49: 600 mg every 48 h" }, { crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 600, interval_h: 72, note: "CrCl < 30: every 72 h (ESRD on dialysis: every 96 h, after HD)" }],
      flags: ["Do not stop abruptly — hepatitis flare"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TYZEKA (telbivudine) tablets and oral solution — NDA022011, label revised 2018 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/022011s022,022154s019lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older oral hepatitis B antiviral — 600 mg once daily; stretch the interval if CrCl < 50; watch CK and nerves.",
    boxedTitle: "WARNING: SEVERE ACUTE EXACERBATIONS OF HEPATITIS B",
    boxed: "Severe acute exacerbations of hepatitis B have been reported in patients who have discontinued anti-hepatitis B therapy, including TYZEKA. Hepatic function should be monitored closely with both clinical and laboratory follow-up for at least several months in patients who discontinue anti-hepatitis B therapy. If appropriate, resumption of anti-hepatitis B therapy may be warranted.",
    adult: [{ ind: "Chronic HBV", text: "600 mg daily.", calc: ["hbv"] }],
    child: [{ ind: "≥ 16 y", text: "Adult dose.", calc: ["hbv"] }] }
});

FDB_M("daclatasvir", {
  inn: "Daclatasvir", atc: "J05AP07", cls: "HCV NS5A inhibitor",
  linked: ["sofosbuvir", "ribavirin"],
  forms: ["Tablets 30, 60, 90 mg [FDA].", DISC],
  moa: "Inhibits HCV NS5A, blocking replication and assembly [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A substrate — dose depends on interacting drugs [FDA]."],
  ind: { adult: ["Chronic HCV genotype 1 or 3, with sofosbuvir ± ribavirin [FDA]."], paed: ["Not established under 18 y [FDA]."] },
  adult: [["HCV GT 1 or 3", "60 mg once daily with sofosbuvir for 12 weeks (no cirrhosis); add ribavirin in cirrhosis (GT3 any; GT1 Child-Pugh B/C) or post-transplant [FDA]."], ["Interactions", "Strong CYP3A inhibitors / some HIV drugs: 30 mg; moderate inducers / nevirapine: 90 mg; strong inducers: contraindicated [FDA]."], ["Before starting", "Test HBsAg and anti-HBc [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 60 mg; interaction-based 30/90 mg." },
  adj: { renal: "No adjustment [UNVERIFIED-KNOWLEDGE].", hepatic: "No adjustment [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Strong CYP3A inducers (e.g. phenytoin, carbamazepine, rifampicin, St John's wort) [FDA].", "Contraindications of partner drugs (ribavirin) [FDA]."],
  ae: { common: ["Headache, fatigue (with sofosbuvir); plus anaemia, nausea with ribavirin [FDA]."], serious: ["HBV reactivation (boxed) [FDA]", "Severe bradycardia with sofosbuvir plus amiodarone [FDA]", "Ribavirin toxicities [FDA]"] },
  monitor: ["HBV markers; HCV RNA; heart rate if amiodarone [FDA]."],
  local: notBT(),
  calc: [
    { drug: "daclatasvir", indication_id: "hcv", label: "HCV — 60 mg once daily (with sofosbuvir)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 60, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Strong CYP3A inhibitor: 30 mg", "Moderate inducer: 90 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DAKLINZA (daclatasvir) tablets — NDA206843, label revised 2019 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/206843s008lbl.pdf"], NEML_SRC],
  dose: { tagline: "NS5A inhibitor for hepatitis C (with sofosbuvir) — 60 mg once daily for 12 weeks; adjust for CYP3A interactions.",
    boxedTitle: "WARNING: RISK OF HEPATITIS B VIRUS REACTIVATION IN PATIENTS COINFECTED WITH HCV AND HBV",
    boxed: "Test all patients for evidence of current or prior hepatitis B virus (HBV) infection before initiating treatment with DAKLINZA. HBV reactivation has been reported in HCV/HBV coinfected patients who were undergoing or had completed treatment with HCV direct-acting antivirals and were not receiving HBV antiviral therapy. Some cases have resulted in fulminant hepatitis, hepatic failure, and death. Monitor HCV/HBV coinfected patients for hepatitis flare or HBV reactivation during HCV treatment and post-treatment follow-up. Initiate appropriate management for HBV infection as clinically indicated.",
    adult: [{ ind: "HCV GT 1/3", text: "60 mg daily × 12 weeks.", calc: ["hcv"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tegaserod", {
  inn: "Tegaserod", atc: "A06AX06", cls: "5-HT4 receptor agonist",
  linked: ["prucalopride", "linaclotide", "lubiprostone"],
  forms: ["Tablets 6 mg [FDA].", DISC],
  moa: "5-HT4 agonist — increases GI motility and secretion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take ≥ 30 min before meals [FDA]."],
  ind: { adult: ["IBS with constipation in women < 65 y [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["IBS-C (women < 65 y)", "6 mg twice daily ≥ 30 min before meals; stop if no adequate control after 4–6 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Contraindicated if eGFR < 15 or ESRD [FDA].", hepatic: "Contraindicated in Child-Pugh B or C [FDA]." },
  tox: { human: "Diarrhoea, headache [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of MI, stroke, TIA or angina [FDA].", "History of ischaemic colitis or intestinal ischaemia [FDA].", "eGFR < 15 or ESRD [FDA].", "Child-Pugh B or C [FDA].", "Bowel obstruction, symptomatic gallbladder disease, suspected sphincter of Oddi dysfunction, abdominal adhesions [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Headache, abdominal pain, nausea, diarrhoea, flatulence, dyspepsia, dizziness [FDA]."], serious: ["MACE — stroke, MI, CV death [FDA]", "Ischaemic colitis [FDA]", "Volume depletion from diarrhoea [FDA]", "Suicidal ideation and behaviour [FDA]"] },
  monitor: ["CV symptoms, rectal bleeding, mood [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tegaserod", indication_id: "ibsc", label: "IBS-C (women < 65 y) — 6 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 6, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "Contraindicated: eGFR < 15 or end-stage renal disease" }],
      flags: ["≥ 30 min before meals", "Stop if no benefit at 4–6 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZELNORM (tegaserod) tablets — NDA021200, label revised 2019 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/021200Orig1s015lbl.pdf"], NEML_SRC],
  dose: { tagline: "5-HT4 agonist for IBS with constipation in women under 65 — 6 mg twice daily before meals; avoid with CV history.",
    adult: [{ ind: "IBS-C", text: "6 mg BD before meals.", calc: ["ibsc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"telbivudine":{"IN":[["Sebivo Fct","Novartis India Ltd","Sebivo Fct Strip Of 14 Tablets"]],"BD":[["Sebivo","Nevian Lifescience PLC","600 mg"]],"src":["https://pharmeasy.in/online-medicine-order/sebivo-fct-tablet-14-203042","https://medex.com.bd/brands/9755/sebivo-600-mg-tablet"]},"daclatasvir":{"IN":[],"BD":[["Daclavir","Beacon Pharmaceuticals PLC","60 mg"],["Virodacla","Incepta Pharmaceuticals Ltd","60 mg"],["Dakla","Healthcare Pharmaceuticals Ltd","60 mg"]],"src":["https://medex.com.bd/brands/16383/daclavir-60-mg-tablet","https://medex.com.bd/brands/16384/virodacla-60-mg-tablet","https://medex.com.bd/brands/19656/dakla-60-mg-tablet"]},"tegaserod":{"IN":[],"BD":[["Tegazel","Healthcare Pharmaceuticals Ltd","6 mg"]],"src":["https://medex.com.bd/brands/34636/tegazel-6-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
