/* Clinical Disease Guide — Drug monograph database, batch CU-52 (10 Dec 2026): travoprost, bepotastine, ecothiopate, papaverine, celiprolol.
   US FDA labels (DailyMed) and UK SmPC.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-52 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };

FDB_M("travoprost", {
  inn: "Travoprost", atc: "S01EE04", cls: "Prostaglandin analogue eye drop (glaucoma)", risk: "Standard",
  linked: ["latanoprost", "bimatoprost", "timolol-eye"],
  forms: ["Eye drops 0.004% (0.04 mg/mL) [FDA]."],
  moa: "Prostaglandin F2-alpha analogue that increases uveoscleral outflow of aqueous [UNVERIFIED-KNOWLEDGE].",
  pk: ["IOP falls from about 2 h; peak effect at 12 h [FDA]."],
  ind: { adult: ["Raised intraocular pressure in open-angle glaucoma or ocular hypertension [FDA]."], paed: ["Not stated in this label [NEP]."] },
  adult: [["Glaucoma / OHT", "1 drop in the affected eye(s) once daily in the evening — not more often (more frequent use lessens the effect) [FDA].", ], ["With other drops", "Separate by at least 5 minutes [FDA]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Eye drop — no calculator." },
  adj: { other: "None needed [NEP]." },
  tox: { human: "Not expected from eye use [NEP].", animal: LD, manage: "Rinse eye [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Eye redness, itching, eyelash growth [UNVERIFIED-KNOWLEDGE]."], serious: ["Permanent brown iris pigmentation, periorbital skin darkening [UNVERIFIED-KNOWLEDGE]", "Macular oedema, iritis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["IOP [FDA]."],
  local: notBT("Timolol eye drops per NEML."),
  calc: [],
  sources: [["FDA", "Travoprost ophthalmic solution 0.004% (ionic buffered) — US prescribing information, label 2026-11-30", CU_DM("39c8f172-9dc6-4adf-8e7f-4d1cb6940926")], NEML_SRC],
  dose: { tagline: "Prostaglandin glaucoma drop — 1 drop once nightly; more often works less well.",
    adult: [{ ind: "Glaucoma / OHT", text: "1 drop nightly." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("bepotastine", {
  inn: "Bepotastine", atc: "", cls: "Antihistamine eye drop (H1 antagonist, mast-cell stabiliser)", risk: "Standard",
  linked: ["olopatadine", "ketotifen"],
  forms: ["Eye drops 1.5% (15 mg/mL) [FDA].", "Oral tablets in Japan and Korea [UNVERIFIED-KNOWLEDGE]."],
  moa: "Blocks H1 receptors [FDA].",
  pk: ["Remove contact lenses before use [FDA]."],
  ind: { adult: ["Itching of allergic conjunctivitis [FDA]."], paed: ["From 2 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Allergic conjunctivitis", "1 drop in the affected eye(s) twice daily [FDA]."]],
  paed: { tiers: ["≥ 2 years: as adults [UNVERIFIED-KNOWLEDGE]."], transition: "Same dose.", calcNote: "Eye drop — no calculator." },
  adj: { other: "None needed [NEP]." },
  tox: { human: "Not expected from eye use [NEP].", animal: LD, manage: "Rinse eye [NEP]." },
  contra: ["Hypersensitivity to bepotastine or any ingredient [FDA]."],
  ae: { common: ["Mild taste disturbance, eye irritation, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [FDA]"] },
  monitor: ["Symptom relief [NEP]."],
  local: notBT(""),
  calc: [],
  sources: [["FDA", "Bepotastine besilate ophthalmic solution 1.5% — US prescribing information, label 2024-10-10", CU_DM("cd6a061d-8ad7-4ad1-b039-1e3aa3435d32")], NEML_SRC],
  dose: { tagline: "Antihistamine eye drop for allergic itch — 1 drop twice daily.",
    adult: [{ ind: "Allergic conjunctivitis", text: "1 drop BD." }],
    child: [{ ind: "≥ 2 y", text: "1 drop BD." }] }
});

FDB_M("ecothiopate", {
  inn: "Ecothiopate (echothiophate iodide)", atc: "S01EB03", cls: "Long-acting irreversible cholinesterase-inhibitor miotic eye drop", risk: "Standard",
  linked: ["pilocarpine", "timolol-eye"],
  forms: ["Powder 6.25 mg + diluent, making 5 mL of 0.125% eye drops (Phospholine Iodide) [FDA]."],
  moa: "Irreversibly inhibits cholinesterase, so acetylcholine causes miosis, increased outflow and reduced accommodative effort [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic absorption — anticholinesterase effects can last weeks [UNVERIFIED-KNOWLEDGE].", "Reconstituted drops: room temperature, discard after 4 weeks [FDA]."],
  ind: { adult: ["Raised intraocular pressure [FDA]."], paed: ["Accommodative esotropia [FDA]."] },
  adult: [["Raised IOP", "1 drop twice daily, in the morning and at bedtime (once daily or alternate days also used); the single or one of the doses at bedtime [FDA]."], ["Technique", "Press on the inner canthus for 1–2 minutes after; wash hands [FDA]."]],
  paed: { tiers: ["Accommodative esotropia — diagnosis: 1 drop in both eyes at bedtime for 2–3 weeks [FDA].", "Treatment: lowest frequency that works, e.g. 1 drop every other day; usual maximum 1 drop daily [FDA].", "Iris cysts are more common in children [FDA]."], transition: "Same drop.", calcNote: "Eye drop — no calculator." },
  adj: { other: "Stop temporarily if salivation, incontinence, diarrhoea, sweating, muscle weakness or breathing difficulty [FDA]." },
  tox: { human: "Systemic cholinergic effects: salivation, sweating, diarrhoea, bradycardia, weakness, breathing difficulty [FDA].", animal: LD, manage: "Atropine; pralidoxime for cholinesterase inhibition [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active uveal inflammation [FDA].", "Most angle-closure glaucoma without iridectomy [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Stinging, burning, tearing, lid twitching, brow ache, induced myopia and blurred vision [FDA]."], serious: ["Retinal detachment [FDA]", "Iris cysts [FDA]", "Activated iritis [FDA]", "Prolonged apnoea with suxamethonium [FDA]"] },
  monitor: ["Regular eye examinations; tell anaesthetists — suxamethonium risk [FDA]."],
  local: notBT("Pilocarpine per NEML."),
  calc: [],
  sources: [["FDA", "PHOSPHOLINE IODIDE (echothiophate iodide for ophthalmic solution) — US prescribing information, label 2025-07-07", CU_DM("8afc8951-db76-4f27-8752-7c0d6aa47244")], NEML_SRC],
  dose: { tagline: "Strong long-acting miotic drop — glaucoma 1 drop twice daily; esotropia 1 drop nightly or every other day; danger with suxamethonium.",
    cautionTitle: "Suxamethonium and anaesthesia",
    caution: "Give suxamethonium only with great caution, if at all, before or during general anaesthesia — possible respiratory or cardiovascular collapse. Caution with systemic anticholinesterases [FDA].",
    adult: [{ ind: "Raised IOP", text: "1 drop BD." }],
    child: [{ ind: "Accommodative esotropia", text: "1 drop nightly, then every other day." }] }
});

FDB_M("papaverine", {
  inn: "Papaverine", atc: "A03AD01", cls: "Non-specific smooth-muscle relaxant (vasodilator)", risk: "Standard",
  linked: ["glyceryl-trinitrate", "verapamil", "alprostadil"],
  forms: ["Injection 30 mg/mL (2 mL and 10 mL vials) [FDA]."],
  moa: "Phosphodiesterase inhibition relaxes smooth muscle; weak calcium antagonist [FDA].",
  pk: ["IV must be given slowly over 1–2 minutes [FDA]."],
  ind: { adult: ["Smooth-muscle spasm: vascular spasm (MI, angina, peripheral or pulmonary embolism, vasospastic peripheral disease, cerebral angiospasm) and visceral colic [FDA]."], paed: ["Not stated [NEP]."] },
  adult: [["Spasm", "30–120 mg (1–4 mL) IV or IM, repeated every 3 h as needed; IV slowly over 1–2 min [FDA]."], ["Extrasystoles", "2 doses may be given 10 minutes apart [FDA]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Not for intracorporeal injection (priapism) [FDA]." },
  tox: { human: "Nausea, vomiting, weakness, CNS depression, nystagmus, diplopia, sweating, flushing, tachycardia; large doses: metabolic acidosis, hyperglycaemia, hypokalaemia [FDA].", animal: "Rat oral LD50 360 mg/kg; IV: seizures, VF [FDA].", manage: "Supportive; poison centre [FDA]." },
  contra: ["IV use in complete AV block [FDA].", "Intracorporeal injection for impotence (priapism) [FDA]."],
  ae: { common: ["Flushing, sweating, dizziness, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Ventricular ectopy with depressed conduction [FDA]", "Hepatic hypersensitivity (jaundice, eosinophilia) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG and BP when given IV [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(""),
  calc: [
    { drug: "papaverine", indication_id: "adult", label: "Smooth-muscle spasm — 30–120 mg IV/IM every 3 h as needed", route: "IV/IM", population: ADULT,
      basis: "fixed", dose: { value: 30, value_max: 120, unit: "mg", per: "dose" }, interval_h: 3, caps: { max_single: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 30, unit: "mg/mL" }], rounding: "Nearest 0.1 mL",
      flags: ["IV slowly over 1–2 min", "Not with complete heart block", "As needed — not every dose"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Papaverine hydrochloride injection USP 30 mg/mL — US prescribing information, label 2026-07-27", CU_DM("9e5e2ce4-7a57-4c61-a826-64c8d11d038e")], NEML_SRC],
  dose: { tagline: "Old smooth-muscle relaxant — 30–120 mg IV slowly or IM, repeated every 3 h if needed; not in complete heart block.",
    adult: [{ ind: "Spasm", text: "30–120 mg q3h PRN.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("celiprolol", {
  inn: "Celiprolol", atc: "C07AB08", cls: "Cardioselective beta-blocker with partial beta-2 agonist activity", risk: "Standard",
  linked: ["atenolol", "bisoprolol", "nebivolol"],
  forms: ["Tablets 200 mg (Celectol) [UK-SmPC]."],
  moa: "Beta-1 blockade with beta-2 partial agonism (mild vasodilatation) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Food reduces absorption — take in the morning 30 min before or 2 h after food [UK-SmPC]."],
  ind: { adult: ["Mild to moderate hypertension [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Hypertension", "200 mg once daily in the morning; increase to 400 mg once daily if needed [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "CrCl 15–40: monitor heart rate; reconsider if resting HR < 50–55. CrCl < 15: contraindicated [UK-SmPC].", other: "Elderly: monitor kidney and liver function [UK-SmPC]." },
  tox: { human: "Bradycardia, hypotension, bronchospasm, acute heart failure [UK-SmPC].", animal: LD, manage: "Atropine 1–2 mg IV; glucagon 2–10 mg IV then 1–5 mg/h; isoprenaline, inotropes, pacing; consider dialysis [UK-SmPC]." },
  contra: ["Cardiogenic shock, uncontrolled heart failure, sick sinus, 2nd/3rd-degree block, HR < 50 [UK-SmPC].", "CrCl < 15 mL/min [UK-SmPC].", "Acute asthma [UK-SmPC].", "Untreated phaeochromocytoma; metabolic acidosis; SBP < 100 [UK-SmPC].", "Late peripheral arterial disease, Raynaud's [UK-SmPC].", "Theophylline [UK-SmPC]."],
  ae: { common: ["Headache, dizziness, tiredness, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Bronchospasm [UK-SmPC]", "Heart block, bradycardia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP and heart rate [UK-SmPC]."],
  local: notBT("Atenolol per NEML."),
  calc: [
    { drug: "celiprolol", indication_id: "adult", label: "Hypertension — 200 mg once daily (up to 400 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, value_max: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15: contraindicated" }],
      flags: ["Start 200 mg; 400 mg if needed", "Morning, 30 min before food", "CrCl 15–40: watch heart rate", "Not with theophylline"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Celectol 200 mg tablets — SmPC, eMC product 11841, revised 4 Dec 2023", EMC(11841)], NEML_SRC],
  dose: { tagline: "Cardioselective beta-blocker — 200 mg once each morning before food, up to 400 mg; not with CrCl < 15.",
    adult: [{ ind: "Hypertension", text: "200–400 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"travoprost":{"IN":[["Travatan","J B Chemicals And Pharmaceuticals","Travatan Bottle Of 2.5Ml Ophthalmic Solution"],["Travo Z","Micro Labs","Travo Z Bottle Of 3Ml Eye Drops"],["Lupitros","Lupin","Lupitros Z Bottle Of 3Ml Eye Drops"]],"BD":[["Travagen Z","General Pharmaceuticals Ltd","0.004%"],["Uniprost","UNIDO Pharmaceuticals Ltd","0.004%"],["Uniprost SV","UNIDO Pharmaceuticals Ltd","0.004%"]],"src":["https://pharmeasy.in/online-medicine-order/travatan-bottle-of-2-5ml-eye-drops-2004","https://pharmeasy.in/online-medicine-order/travo-z-eye-drops-19811","https://pharmeasy.in/online-medicine-order/lupitros-z-eye-drops-3ml-224078","https://medex.com.bd/brands/25089/travagen-z-0004-eye-drop","https://medex.com.bd/brands/40231/uniprost-plus-0004-05-eye-drop","https://medex.com.bd/brands/37318/uniprost-sv-0004-eye-drop"]},"bepotastine":{"IN":[["Betoact","Ajanta Pharma Limited","Betoact Bottle Of 5Ml Eye Drops"],["Beipos","Lupin","Beipos Bottle Of 5Ml Eye Drops"],["Bepodrops","Intas Pharmaceuticals Ltd","Bepodrops 1.5% Bottle Of 5Ml Eye Drops"]],"BD":[["Bepotas","Aristopharma Ltd","1.5%"],["Betasil","The IBN SINA Pharmaceutical PLC","1.5%"],["Betastin","Incepta Pharmaceuticals Ltd","1.5%"]],"src":["https://pharmeasy.in/online-medicine-order/betoact-eye-drops-5ml-1592","https://pharmeasy.in/online-medicine-order/beipos-1-5-w-v-eye-drops-5ml-173845","https://pharmeasy.in/online-medicine-order/bepodrops-1-5-eye-drop-5ml-190961","https://medex.com.bd/brands/15923/bepotas-15-eye-drop","https://medex.com.bd/brands/15924/betasil-15-eye-drop","https://medex.com.bd/brands/15925/betastin-15-eye-drop"]},"celiprolol":{"IN":[],"BD":[["Celipress","Eskayef Pharmaceuticals Ltd","200 mg"]],"src":["https://medex.com.bd/brands/30047/celipress-200-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
