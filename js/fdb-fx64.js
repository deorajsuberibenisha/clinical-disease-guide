/* Clinical Disease Guide — Drug monograph database, batch FX-64 (11 Dec 2026): linzagolix, raltitrexed, danaparoid, ciprofibrate, phenindione.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-64 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";
const ANTICOAG = "High-alert medication (anticoagulant) [ISMP]";

FDB_M("linzagolix", {
  inn: "Linzagolix", atc: "H01CC04", cls: "Oral GnRH-receptor antagonist",
  linked: ["relugolix", "elagolix", "ulipristal"],
  forms: ["Film-coated tablets 100 mg and 200 mg (Yselty) [UK-SmPC]."],
  moa: "Blocks pituitary GnRH receptors, dose-dependently lowering LH, FSH and oestradiol [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily, continuous; start in the first week of the cycle [UK-SmPC]."],
  ind: { adult: ["Moderate–severe symptoms of uterine fibroids in adult women of reproductive age [UK-SmPC].", "Endometriosis-associated pain after previous medical or surgical treatment [UK-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Fibroids", "100 mg or (if needed) 200 mg once daily with add-back (estradiol 1 mg + norethisterone acetate 0.5 mg); 100 mg daily without add-back; 200 mg without add-back only < 6 months [UK-SmPC]."], ["Endometriosis", "200 mg once daily with add-back therapy [UK-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "Fixed-dose calculator." },
  adj: { other: "Exclude pregnancy first; DXA scan if osteoporosis risk factors and during prolonged use [UK-SmPC]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Pregnancy or breastfeeding [UK-SmPC].", "Known osteoporosis [UK-SmPC].", "Genital bleeding of unknown cause [UK-SmPC].", "Contraindications of add-back therapy when used [UK-SmPC]."],
  ae: { common: ["Hot flushes, headache, anaemia [UNVERIFIED-KNOWLEDGE]."], serious: ["Bone mineral density loss [UK-SmPC]", "Fibroids may regrow after stopping [UK-SmPC]"] },
  monitor: ["DXA per SmPC; blood pressure; liver tests [UK-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "linzagolix", indication_id: "100", label: "Fibroids — 100 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["With or without add-back therapy"], sources: ["UK-SmPC"] },
    { drug: "linzagolix", indication_id: "200", label: "200 mg once daily (endometriosis with add-back; fibroids if needed)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Without add-back: < 6 months only (bone loss)"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Yselty (linzagolix) 100 mg film-coated tablets", 100020, "May 2025"), NEML_SRC],
  dose: { tagline: "Oral GnRH antagonist for fibroids and endometriosis — 100–200 mg once daily, usually with add-back HRT.",
    adult: [{ ind: "Fibroids", text: "100 (or 200) mg daily.", calc: ["100", "200"] }, { ind: "Endometriosis", text: "200 mg daily + add-back.", calc: ["200"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("raltitrexed", {
  inn: "Raltitrexed", atc: "L01BA03", cls: "Thymidylate synthase inhibitor (antifolate)", risk: ONC,
  linked: ["fluorouracil", "capecitabine", "oxaliplatin"],
  forms: ["Powder for infusion 2 mg vial (Tomudex) [UK-SmPC]."],
  moa: "Direct, specific thymidylate synthase inhibitor; polyglutamated inside cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renally excreted — reduce or extend interval with low CrCl [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Palliative advanced colorectal cancer when 5-FU/folinic acid regimens are not tolerated or inappropriate [UK-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Colorectal cancer", "3 mg/m² IV over 15 min in 50–250 mL saline or glucose 5%, every 3 weeks if no toxicity; do not escalate above 3 mg/m² (fatal toxicity) [UK-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "BSA dosing by oncology — no calculator." },
  adj: { other: "Before each dose: FBC (WCC > 4,000/mm³ required), transaminases, bilirubin, creatinine [UK-SmPC]." },
  tox: { human: "Myelosuppression, GI toxicity — can be fatal at higher doses [UK-SmPC].", animal: LD, manage: "Folinic acid rescue as early as possible [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Pregnancy [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, fatigue, mucositis, neutropenia, raised transaminases [UNVERIFIED-KNOWLEDGE]."], serious: ["Life-threatening myelosuppression and GI toxicity [UK-SmPC]"] },
  monitor: ["FBC, liver tests, bilirubin, creatinine before every dose [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Tomudex (raltitrexed) 2 mg powder for solution for infusion", 5500, "Mar 2024"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Antifolate for colorectal cancer when 5-FU is unsuitable — 3 mg/m² IV every 3 weeks (never escalate).",
    adult: [{ ind: "Advanced colorectal cancer", text: "3 mg/m² IV q3w." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("danaparoid", {
  inn: "Danaparoid sodium", atc: "B01AB09", cls: "Heparinoid anticoagulant (anti-Xa)", risk: ANTICOAG,
  linked: ["heparin", "argatroban", "fondaparinux"],
  forms: ["Solution for injection 750 anti-Xa units/0.6 mL ampoule; contains sulfite [UK-SmPC]."],
  moa: "Glycosaminoglycan mixture inhibiting factor Xa (and some IIa); low cross-reactivity with HIT antibodies [UNVERIFIED-KNOWLEDGE].",
  pk: ["Anti-Xa activity proportional to dose; monitor anti-Xa in renal insufficiency or > 90 kg [UK-SmPC]."],
  ind: { adult: ["DVT prophylaxis in general or orthopaedic surgery [UK-SmPC].", "Thromboembolism needing urgent parenteral anticoagulation with current or past HIT [UK-SmPC]."], paed: ["Insufficient experience [UK-SmPC]."] },
  adult: [["DVT prophylaxis (≤ 90 kg)", "750 units SC twice daily, max 14 days unless no alternative; start pre-op, last pre-op dose 1–4 h before surgery [UK-SmPC]."], ["DVT prophylaxis (> 90 kg)", "750 units SC three times daily or 1,250 units twice daily [UK-SmPC]."], ["HIT treatment", "IV bolus 2,500 units (< 55 kg 1,250; > 90 kg 3,750), then 400 units/h for 2 h, 300 units/h for 2 h, then 200 units/h for 5 days [UK-SmPC]."]],
  paed: { tiers: ["No regimen — insufficient experience [UK-SmPC]."], transition: "Adults.", calcNote: "HIT bolus by weight band; prophylaxis fixed." },
  adj: { renal: "Severe renal insufficiency: contraindicated unless HIT with no alternative; moderate — caution [UK-SmPC].", hepatic: "As renal [UK-SmPC]." },
  tox: { human: "Bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "No antidote; protamine only partly effective; stop and support [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity, including to sulfite [UK-SmPC].", "Spinal/epidural or regional anaesthesia within 24 h of treatment doses [UK-SmPC].", "Severe bleeding disorder, haemorrhagic stroke < 3 months, uncontrollable bleeding (unless HIT with no alternative for diathesis) [UK-SmPC].", "Severe renal/hepatic insufficiency (unless HIT, no alternative); severe uncontrolled hypertension; active GI ulcer; diabetic retinopathy; acute bacterial endocarditis [UK-SmPC]."],
  ae: { common: ["Bleeding, bruising, injection-site pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Spinal/epidural haematoma with neuraxial anaesthesia [UK-SmPC]", "Bronchospasm/anaphylaxis in sulfite-sensitive asthma [UK-SmPC]"] },
  monitor: ["Anti-Xa (chromogenic, danaparoid standard) in renal insufficiency or > 90 kg — 0.5–0.8 units/mL during HIT maintenance [UK-SmPC].", "Platelets [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Heparin is on the NEML; for HIT, refer."),
  calc: [
    { drug: "danaparoid", indication_id: "hitbolus", label: "HIT — IV bolus by weight", route: "IV", population: ADULT,
      basis: "band", dose: { value: null, unit: "units", per: "dose" }, interval_h: null, divided_doses: 1,
      bands: [
        { min_weight_kg: 0, max_weight_kg: 55, text: "1,250 anti-Xa units IV bolus", daily: 1250 },
        { min_weight_kg: 55, max_weight_kg: 90.0001, text: "2,500 anti-Xa units IV bolus", daily: 2500 },
        { min_weight_kg: 90.0001, max_weight_kg: null, text: "3,750 anti-Xa units IV bolus", daily: 3750 }],
      caps: {}, weight_basis: "actual", formulations: [], rounding: "750-unit ampoules", flags: ["Then 400 units/h × 2 h, 300 units/h × 2 h, 200 units/h × 5 days", "Anti-Xa monitoring if > 90 kg or renal insufficiency"], sources: ["UK-SmPC"] },
    { drug: "danaparoid", indication_id: "prophy", label: "DVT prophylaxis (≤ 90 kg) — 750 units SC twice daily", route: "SC", population: pop(216, null, null, 90.0001),
      basis: "fixed", dose: { value: 750, unit: "units", per: "dose" }, interval_h: 12, caps: { max_daily: 1500, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 750, unit: "units", whole: true }], rounding: "Whole ampoules", renal_note: "Severe renal insufficiency: contraindicated unless HIT with no alternative", flags: ["Max 14 days", "> 90 kg: 750 units TDS or 1,250 units BD"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Danaparoid sodium 750 anti-Xa units/0.6 mL solution for injection", 13201, "Oct 2025"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Heparinoid for heparin-induced thrombocytopenia and DVT prophylaxis — HIT bolus 1,250–3,750 units by weight then infusion.",
    cautionTitle: "Spinal/epidural haematoma", caution: "Spinal/epidural anaesthesia or lumbar puncture must not be performed within 24 hours of administration of danaparoid sodium. As with heparins, in patients undergoing peridural or spinal anaesthesia or spinal puncture, the prophylactic use of danaparoid sodium may theoretically be associated with epidural or spinal haematoma resulting in prolonged or permanent paralysis [UK-SmPC].",
    adult: [{ ind: "HIT", text: "Bolus by weight, then infusion.", calc: ["hitbolus"] }, { ind: "DVT prophylaxis", text: "750 units SC BD.", calc: ["prophy"] }],
    child: [{ ind: "—", text: "Insufficient experience." }] }
});

FDB_M("ciprofibrate", {
  inn: "Ciprofibrate", atc: "C10AB08", cls: "Fibrate (PPAR-α agonist)",
  linked: ["fenofibrate", "gemfibrozil", "bezafibrate"],
  forms: ["Tablets 100 mg [UK-SmPC]."],
  moa: "Activates PPAR-α, raising lipoprotein lipase activity and lowering triglycerides [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life; renal excretion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["With diet: severe hypertriglyceridaemia ± low HDL; mixed hyperlipidaemia when a statin is contraindicated or not tolerated [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Hyperlipidaemia", "100 mg once daily — do not exceed [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed 100 mg." },
  adj: { renal: "Moderate impairment: 100 mg every other day, monitor; severe: do not use [UK-SmPC].", hepatic: "Severe hepatic impairment: contraindicated [UK-SmPC]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Severe hepatic or renal impairment [UK-SmPC].", "Pregnancy, lactation [UK-SmPC].", "Another fibrate [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Headache, dizziness, GI upset, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Myopathy/rhabdomyolysis, especially with statins or renal impairment [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Lipids, CK if muscle symptoms, liver tests, renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Atorvastatin is on the NEML."),
  calc: [
    { drug: "ciprofibrate", indication_id: "std", label: "100 mg once daily (max)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets", renal_note: "Moderate renal impairment: 100 mg every other day; severe: do not use",
      flags: ["Do not exceed 100 mg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Ciprofibrate 100 mg tablets", 6650, "29 Mar 2021"), NEML_SRC],
  dose: { tagline: "Fibrate for severe high triglycerides — 100 mg once daily, never more; alternate days in moderate kidney disease.",
    adult: [{ ind: "Hypertriglyceridaemia", text: "100 mg OD.", calc: ["std"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("phenindione", {
  inn: "Phenindione", atc: "B01AA02", cls: "Indanedione oral anticoagulant (vitamin K antagonist)", risk: ANTICOAG,
  linked: ["warfarin", "acenocoumarol", "heparin"],
  forms: ["Tablets 10 mg (also 25, 50 mg elsewhere) (Dindevan) [UK-SmPC]."],
  moa: "Inhibits formation of clotting factors II, VII, IX and X; effect in 36–48 h, wanes over 48–72 h after stopping [UK-SmPC].",
  pk: ["Can be started with heparin [UK-SmPC]."],
  ind: { adult: ["Prophylaxis of systemic embolism in rheumatic heart disease with AF; after prosthetic valve insertion; prophylaxis and treatment of DVT/PE [UK-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Start", "200 mg on day 1, 100 mg on day 2, then adjust daily by INR [UK-SmPC]."], ["Maintenance", "50–150 mg/day in most; resistant patients ≥ 200 mg, sensitive < 50 mg [UK-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "INR-guided — no calculator." },
  adj: { other: "Stop heparin ≥ 6 h before the first INR [UK-SmPC]." },
  tox: { human: "Bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Vitamin K (phytomenadione), prothrombin complex/FFP for serious bleeding [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Haemorrhagic stroke; clinically significant bleeding [UK-SmPC].", "Within 72 h of major surgery with severe bleeding risk; within 48 h postpartum [UK-SmPC].", "Pregnancy; breastfeeding [UK-SmPC].", "Drugs with interactions that greatly raise bleeding risk [UK-SmPC]."],
  ae: { common: ["Bleeding; orange urine [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity reactions (rash, fever, hepatitis, nephropathy, agranulocytosis) — more than with coumarins [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["INR regularly [UK-SmPC]."],
  local: notBT("Warfarin is the usual vitamin K antagonist."),
  calc: [],
  sources: [UK("Dindevan (phenindione) 10 mg tablets", 15269, "19 Feb 2024"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Older oral anticoagulant (warfarin alternative) — 200 mg day 1, 100 mg day 2, then 50–150 mg/day by INR.",
    adult: [{ ind: "Anticoagulation", text: "200 mg, 100 mg, then INR-guided." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"ciprofibrate":{"IN":[],"BD":[["Cifibet","Eskayef Pharmaceuticals Ltd","100 mg"],["Minibet","Square Pharmaceuticals PLC","100 mg"],["Cibrate","Beximco Pharmaceuticals PLC","100 mg"]],"src":["https://medex.com.bd/brands/31040/cifibet-100-mg-tablet","https://medex.com.bd/brands/31185/minibet-100-mg-tablet","https://medex.com.bd/brands/34559/cibrate-100-mg-tablet"]},"phenindione":{"IN":[["Dindevan","Biological E Limited","Dindevan 50Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/dindevan-50mg-tablet-43798"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
