/* Clinical Disease Guide — Drug monograph database, batch FX-139 (14 Dec 2026): acetylcarnitine, acetyldigitoxin, acetyldigoxin,
   aclarubicin. WHO ATC master-list medicines with no current US/UK label. Sources: PubChem compound records (HSDB, DrugBank, MeSH,
   WHO ATC — copies in _work/research/pubchem/); aclarubicin dose from an open-access 2026 phase II trial (Europe PMC).
   Doses only where a source states them; otherwise "Not established" [NEP]. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-139 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];
const LD = "Animal LD50: Not established in sources read. [NEP]";
const NOLABEL = "No current US or UK product label found (DailyMed, BDPM, CIMA searched 13–14 Dec 2026) [NEP].";
const NODOSE = "Not established — no dose stated in the sources read [NEP].";
const PAEDNONE = { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator — no sourced dose." };
const GLYTOX = { human: "Cardiac glycoside toxicity: nausea, vomiting, visual disturbance, bradycardia, AV block and ventricular arrhythmias, hyperkalaemia in acute overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop the drug; correct potassium and magnesium; digoxin-specific antibody fragments cross-react with digitalis glycosides [UNVERIFIED-KNOWLEDGE]." };

FDB_M("acetylcarnitine", {
  inn: "Acetylcarnitine (acetyl-L-carnitine)", atc: "N06BX12", cls: "Carnitine ester — nootropic / nutritional",
  linked: ["levocarnitine"],
  forms: ["Not approved in the United States or Canada; approved in Italy and Portugal (oral and parenteral products) [PubChem]."],
  moa: "Donates acetyl groups in fatty-acid metabolism and helps carry fatty acids into mitochondria; proposed neuroprotective effects (metabolic, membrane and neurotrophic hypotheses) are not fully established [PubChem].",
  pk: ["Absorbed and eliminated like L-carnitine: renal excretion with tubular secretion [PubChem].", "Made endogenously in brain, liver and kidney by acetyl-L-carnitine transferase [PubChem]."],
  ind: { adult: ["Italy: cerebrovascular disorders, mental function disorders, peripheral nerve disorders, diabetic neuropathy, nutritional supplementation [PubChem].", "Investigational: mild cognitive impairment and mild Alzheimer's disease (meta-analysis of 21 RCTs showed benefit vs placebo) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Any indication", NODOSE + " Follow the national product label where marketed."]],
  paed: PAEDNONE,
  adj: { renal: "Renally eliminated — caution in kidney failure [UNVERIFIED-KNOWLEDGE].", other: "Sold as a dietary supplement in many countries [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Clinical response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Diabetic neuropathy: amitriptyline or pregabalin per local practice [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acetylcarnitine", 7045767, "DrugBank, HSDB, MeSH, WHO ATC"), NEML_SRC],
  dose: { tagline: "Carnitine ester sold in Italy for neuropathy and cognitive disorders — evidence modest; supplement elsewhere.",
    adult: [{ ind: "Neuropathy / cognition", text: "Per national label (dose not in sources read)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("acetyldigitoxin", {
  inn: "Acetyldigitoxin", atc: "C01AA01", cls: "Cardiac glycoside (digitalis)",
  linked: ["digoxin", "digitoxin"],
  forms: [NOLABEL],
  moa: "Binds the extracellular α-subunit of myocardial Na⁺/K⁺-ATPase, raising intracellular sodium and then calcium (positive inotropy); slows AV-node conduction [PubChem].",
  pk: ["Oral bioavailability 60–80% [PubChem]."],
  ind: { adult: ["Historical: rapid digitalisation in congestive heart failure [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Heart failure / AF rate control", NODOSE + " Use digoxin."]],
  paed: PAEDNONE,
  adj: { other: "Narrow therapeutic index; hypokalaemia increases toxicity (class) [UNVERIFIED-KNOWLEDGE]." },
  tox: GLYTOX,
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Glycoside arrhythmias (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not applicable — not marketed [NEP]."],
  local: notBT("Digoxin is the listed cardiac glycoside [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acetyldigitoxin", 5284512, "DrugBank, MeSH, WHO ATC"), NEML_SRC],
  dose: { tagline: "Obsolete digitalis glycoside once used for rapid digitalisation — use digoxin.",
    adult: [{ ind: "Heart failure", text: "Not marketed — use digoxin." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("acetyldigoxin", {
  inn: "Acetyldigoxin (β-acetyldigoxin)", atc: "C01AA02", cls: "Cardiac glycoside (digitalis)",
  linked: ["digoxin", "metildigoxin"],
  forms: [NOLABEL],
  moa: "Cardiac glycoside — inotropic and antiarrhythmic (AV-node slowing) via Na⁺/K⁺-ATPase inhibition [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Cardiac glycoside for heart failure and arrhythmia (MeSH/ATC classification) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Heart failure / AF rate control", NODOSE + " Use digoxin."]],
  paed: PAEDNONE,
  adj: { other: "Narrow therapeutic index (class) [UNVERIFIED-KNOWLEDGE]." },
  tox: GLYTOX,
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Glycoside arrhythmias (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Potassium, renal function, ECG (class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Digoxin is the listed cardiac glycoside [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Acetyldigoxin", 11765960, "MeSH, WHO ATC"), NEML_SRC],
  dose: { tagline: "Digoxin ester used in parts of Europe — no current US/UK label; use digoxin.",
    adult: [{ ind: "Heart failure / AF", text: "Use digoxin." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("aclarubicin", {
  inn: "Aclarubicin (aclacinomycin A)", atc: "L01DB04", cls: "Anthracycline (cytotoxic antibiotic; topoisomerase II inhibitor)",
  linked: ["daunorubicin", "idarubicin", "cytarabine", "azacitidine", "venetoclax"],
  forms: ["Injection — used mainly in China and Japan; no US/UK label [NEP]."],
  moa: "Cytotoxic antibiotic that inhibits DNA topoisomerase II [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Acute myeloid leukaemia as part of the CAG regimen (low-dose cytarabine, aclarubicin, G-CSF), including with venetoclax + azacitidine (VA-CAG) in a 2026 phase II trial [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["AML — VA-CAG (trial)", "Aclarubicin 12 mg/m² on days 1, 3, 5 and 7 with cytarabine 10 mg/m² every 12 h days 1–7, azacitidine 75 mg/m² days 1–7, G-CSF 5 µg/kg days 0–8 and venetoclax ramp-up to 400 mg days 4–21 [Lit]."]],
  paed: PAEDNONE,
  adj: { renal: "Trial required creatinine clearance ≥ 30 mL/min [Lit].", hepatic: "Trial required bilirubin < 2 × ULN and AST/ALT < 3 × ULN [Lit].", other: "Trial required LVEF ≥ 45% (anthracycline cardiotoxicity) [Lit]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "Supportive; myelosuppression care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Myelosuppression (regimen) [UNVERIFIED-KNOWLEDGE]."], serious: ["Cardiotoxicity (anthracycline class) [UNVERIFIED-KNOWLEDGE]", "Tumour lysis — trial pre-treated WBC > 20 × 10⁹/L with cytarabine 100 mg/m²/day and hydration [Lit]"] },
  monitor: ["Echocardiography (LVEF) before treatment; blood counts; renal and liver function [Lit]."],
  local: notBT("Specialist haematology only [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Lit", "Li X, Zhang Q, Li X, et al. Venetoclax plus azacitidine, low-dose cytarabine, aclarubicin and G-CSF (VA-CAG) for newly diagnosed young AML: prospective multicentre phase II trial. HemaSphere 2026 (PMC13460025)", "https://europepmc.org/article/PMC/PMC13460025"], PC("Aclarubicin", 451415, "MeSH, WHO ATC"), NEML_SRC],
  dose: { tagline: "Anthracycline used in China/Japan in the low-intensity CAG regimen for AML — 12 mg/m² on alternate days.",
    adult: [{ ind: "AML (CAG/VA-CAG)", text: "12 mg/m² days 1, 3, 5, 7 within the regimen." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
