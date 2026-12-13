/* Clinical Disease Guide — Drug monograph database, batch CU-92 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-92 scope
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

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

FDB_M("amlodipine-benazepril", {
  inn: "Amlodipine + benazepril", atc: "C09BB05", cls: "Dihydropyridine calcium-channel blocker + ACE inhibitor (fixed-dose combination)", risk: "Standard",
  linked: ["amlodipine", "benazepril"],
  forms: ["Capsules (amlodipine/benazepril) 2.5/10, 5/10, 5/20, 5/40, 10/20, 10/40 mg [FDA]."],
  moa: "Calcium-channel blockade (arteriolar dilatation) plus ACE inhibition (less angiotensin II) [FDA].",
  pk: ["Once daily; effect largely attained within 2 weeks [FDA].", COMBO],
  ind: { adult: ["Hypertension not adequately controlled on monotherapy with either agent [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Start amlodipine 2.5 mg / benazepril 10 mg once daily after failure of either monotherapy (or oedema on amlodipine); titrate up to 10/40 mg once daily [FDA]."], ["Severe renal impairment", "Benazepril 5 mg is advised there — not an available strength of the combination [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Severe renal impairment: combination not suitable for starting (needs benazepril 5 mg) [FDA].", hepatic: "Amlodipine exposure rises; start low [FDA].", preg: "Stop as soon as pregnancy is detected (RAS fetal toxicity) [FDA]." },
  tox: { human: "Hypotension, bradycardia/tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; fluids and vasopressors for hypotension [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of angioedema (with or without prior ACE inhibitor) [FDA].", "Aliskiren in patients with diabetes [FDA].", "Within 36 h of sacubitril/valsartan [FDA]."],
  ae: { common: ["Cough, oedema (most common reasons for stopping) [FDA]."], serious: ["Angioedema [FDA]", "Hypotension, hyperkalaemia, renal impairment [FDA]", "Fetal toxicity [FDA]"] },
  monitor: ["BP, potassium, creatinine [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Amlodipine and benazepril hydrochloride capsules (generic of LOTREL)", "02e233c4-48d1-456d-8fc8-f99a06ef854a", "2026-11-02"), NEML_SRC],
  dose: { tagline: "CCB + ACE inhibitor capsule for hypertension — start 2.5/10 mg once daily, up to 10/40 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue amlodipine and benazepril hydrochloride as soon as possible. Drugs that act directly on the renin-angiotensin system (RAS) can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension (not controlled on one agent)", text: "2.5/10 mg once daily → max 10/40 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("amlodipine-valsartan-hydrochlorothiazide", {
  inn: "Amlodipine + valsartan + hydrochlorothiazide", atc: "C09DX01", cls: "CCB + angiotensin receptor blocker + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["amlodipine", "valsartan", "hydrochlorothiazide", "amlodipine-valsartan"],
  forms: ["Tablets (amlodipine/valsartan/HCTZ) 5/160/12.5, 10/160/12.5, 5/160/25, 10/160/25, 10/320/25 mg [FDA]."],
  moa: "Three complementary antihypertensive mechanisms: calcium-channel blockade, AT1 blockade and thiazide natriuresis [FDA].",
  pk: ["Once daily; full effect 2 weeks after reaching the maximal dose [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy; for patients not controlled on any 2 of CCB, ARB and diuretic, or as replacement for the separately titrated components [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Add-on / switch", "One tablet once daily; may increase after 2 weeks; maximum 10/320/25 mg [FDA]."], ["Replacement", "Substitute for the individually titrated components [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Severe (CrCl < 30): safety not established; no change for mild–moderate [FDA].", hepatic: "Amlodipine and valsartan exposure rises — use caution [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, electrolyte loss [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Hypersensitivity to sulfonamide-derived drugs or any component [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Dizziness, peripheral oedema, headache, dyspepsia, fatigue, muscle spasm, back pain, nausea, nasopharyngitis (≥ 2%) [FDA]."], serious: ["Hypotension in volume depletion [FDA]", "Electrolyte disturbance, acute angle-closure glaucoma (HCTZ) [FDA]", "Fetal toxicity [FDA]"] },
  monitor: ["BP, potassium, sodium, creatinine, uric acid [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("EXFORGE HCT (amlodipine, valsartan, hydrochlorothiazide) tablets — Novartis", "18d7820d-471f-4ee2-9ec6-25d8d27c77de", "2026-10-28"), NEML_SRC],
  dose: { tagline: "Triple antihypertensive tablet (CCB + ARB + thiazide) — once daily, max 10/320/25 mg; not for initial therapy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue Exforge HCT as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension uncontrolled on two classes", text: "One tablet once daily; max 10/320/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("amlodipine-atorvastatin", {
  inn: "Amlodipine + atorvastatin", atc: "C10BX03", cls: "Calcium-channel blocker + statin (fixed-dose combination)", risk: "Standard",
  linked: ["amlodipine", "atorvastatin"],
  forms: ["Tablets (amlodipine/atorvastatin) 2.5/10, 2.5/20, 2.5/40, 5/10, 5/20, 5/40, 5/80, 10/10, 10/20, 10/40, 10/80 mg [FDA]."],
  moa: "Amlodipine lowers BP and relieves angina; atorvastatin inhibits HMG-CoA reductase to lower LDL-C [FDA].",
  pk: ["Once daily, any time of day [FDA].", COMBO],
  ind: { adult: ["Patients for whom treatment with both amlodipine (hypertension, angina, CAD) and atorvastatin (hyperlipidaemia, CV risk reduction) is appropriate [FDA]."], paed: ["Combination not established; components are used in children separately [FDA]."] },
  adult: [["Dosing", "Choose each component dose separately: amlodipine usual start 5 mg (2.5 mg in small, frail, elderly or hepatic impairment), max 10 mg; atorvastatin start 10–20 mg (40 mg if > 45% LDL-C lowering needed), max 80 mg — once daily [FDA]."], ["Substitution", "May replace the separately titrated components [FDA]."]],
  paed: { tiers: ["Not established for the combination [FDA]."], transition: "Adults.", calcNote: "Component-based dosing; no calculator." },
  adj: { renal: "Renal impairment raises myopathy risk — monitor; no dose change [FDA].", hepatic: "Contraindicated in acute liver failure or decompensated cirrhosis [FDA].", preg: "Statin component: stop when pregnancy is recognised; not during breastfeeding [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hypotension (amlodipine) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Acute liver failure or decompensated cirrhosis [FDA].", "Hypersensitivity to amlodipine, atorvastatin or excipients [FDA]."],
  ae: { common: ["Oedema (amlodipine, dose-related); nasopharyngitis, arthralgia, diarrhoea, limb pain, UTI (atorvastatin ≥ 5%) [FDA]."], serious: ["Myopathy and rhabdomyolysis; immune-mediated necrotising myopathy [FDA]", "Hepatic dysfunction [FDA]"] },
  monitor: ["Lipids, liver tests at baseline, muscle symptoms, BP [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CADUET (amlodipine and atorvastatin) tablets — Viatris", "164394b3-d7ba-4bbf-b64b-e2dd15735ea8", "2026-09-30"), NEML_SRC],
  dose: { tagline: "CCB + statin in one tablet — each component dosed independently (amlodipine 2.5–10 mg, atorvastatin 10–80 mg) once daily.",
    adult: [{ ind: "Hypertension/angina + dyslipidaemia", text: "Once daily; amlodipine 2.5–10 mg / atorvastatin 10–80 mg." }],
    child: [{ ind: "—", text: "Not established for the combination." }] }
});

FDB_M("amlodipine-olmesartan", {
  inn: "Amlodipine + olmesartan medoxomil", atc: "C09DB02", cls: "CCB + angiotensin receptor blocker (fixed-dose combination)", risk: "Standard",
  linked: ["amlodipine", "olmesartan-medoxomil", "olmesartan-hydrochlorothiazide"],
  forms: ["Tablets (amlodipine/olmesartan) 5/20, 5/40, 10/20, 10/40 mg [FDA]."],
  moa: "Calcium-channel blockade plus AT1-receptor blockade [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension, alone or with other antihypertensives, including initial therapy in patients likely to need several drugs [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Start 5/20 mg once daily; increase after 1–2 weeks as needed; max 10/40 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "Not studied as the combination; amlodipine unaffected by renal failure [FDA].", hepatic: "Amlodipine exposure rises — start low (2.5 mg not available in this tablet) [UNVERIFIED-KNOWLEDGE].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, tachycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Oedema (≥ 3%) [FDA]."], serious: ["Hypotension, renal function changes, hyperkalaemia [FDA]", "Sprue-like enteropathy (olmesartan) [FDA]", "Fetal toxicity [FDA]"] },
  monitor: ["BP, potassium, creatinine; chronic diarrhoea and weight loss (sprue-like enteropathy) [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("AZOR (amlodipine and olmesartan medoxomil) tablets — Cosette", "c5535406-b63b-49aa-88b9-169aaf0ed08e", "2023-07-12"), NEML_SRC],
  dose: { tagline: "CCB + ARB tablet — start 5/20 mg once daily, titrate every 1–2 weeks to max 10/40 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue Azor as soon as possible. Drugs that act directly on the renin-angiotensin system (RAS) can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension", text: "5/20 mg once daily → max 10/40 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("olmesartan-hydrochlorothiazide", {
  inn: "Olmesartan medoxomil + hydrochlorothiazide", atc: "C09DA08", cls: "Angiotensin receptor blocker + thiazide (fixed-dose combination)", risk: "Standard",
  linked: ["olmesartan-medoxomil", "hydrochlorothiazide", "amlodipine-olmesartan"],
  forms: ["Tablets (olmesartan/HCTZ) 20/12.5, 40/12.5, 40/25 mg [FDA]."],
  moa: "AT1-receptor blockade plus thiazide diuresis [FDA].",
  pk: ["Once daily [FDA].", COMBO],
  ind: { adult: ["Hypertension — not for initial therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not controlled on olmesartan", "Start 40/12.5 mg once daily; titrate to 40/25 mg [FDA]."], ["Not controlled on HCTZ (or HCTZ side effects)", "Start 20/12.5 mg once daily; titrate to 40/25 mg [FDA]."], ["Titration", "Adjust after 2–4 weeks; max 40/25 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { renal: "CrCl ≤ 30: safety not established; no change for mild–moderate [FDA].", preg: "Stop as soon as pregnancy is detected [FDA]." },
  tox: { human: "Hypotension, electrolyte depletion [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Anuria [FDA].", "Aliskiren in patients with diabetes [FDA]."],
  ae: { common: ["Nausea, hyperuricaemia, dizziness, URTI (≥ 2%) [FDA]."], serious: ["Hypotension, electrolyte imbalance [FDA]", "Sprue-like enteropathy [FDA]", "Acute myopia / angle-closure glaucoma (HCTZ) [FDA]"] },
  monitor: ["BP, electrolytes, creatinine, uric acid, glucose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BENICAR HCT (olmesartan medoxomil-hydrochlorothiazide) tablets — Cosette", "a90915ca-f9d3-4fff-8370-d5dc4cdfc521", "2026-03-10"), NEML_SRC],
  dose: { tagline: "ARB + thiazide tablet for hypertension (not first-line) — 20/12.5 or 40/12.5 mg once daily, max 40/25 mg.",
    boxedTitle: "Fetal toxicity", boxed: "When pregnancy is detected, discontinue BENICAR HCT as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. [FDA]",
    adult: [{ ind: "Hypertension not controlled on one agent", text: "20/12.5 or 40/12.5 mg once daily → max 40/25 mg." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
