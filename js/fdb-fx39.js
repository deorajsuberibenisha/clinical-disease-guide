/* Clinical Disease Guide — Drug monograph database, batch FX-39 (10 Dec 2026): pergolide, pemoline, sparfloxacin, cefoperazone, rimexolone.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-39 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("pergolide", {
  inn: "Pergolide", atc: "N04BC02", cls: "Ergot-derived dopamine agonist",
  linked: ["bromocriptine", "cabergoline", "pramipexole", "ropinirole"],
  forms: ["Tablets 0.05, 0.25, 1 mg (scored) [FDA].", "Withdrawn from US human use in 2007 (cardiac valve disease) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Stimulates D1 and D2 dopamine receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Adjunct to levodopa/carbidopa in Parkinson's disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Titration", "0.05 mg/day for 2 days; then +0.1–0.15 mg/day every 3rd day for 12 days; then +0.25 mg/day every 3rd day to effect [FDA]."], ["Maintenance", "Divided three times daily; mean 3 mg/day; > 5 mg/day not studied; lower levodopa cautiously [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Slow titration — no calculator." },
  adj: {},
  tox: { human: "Nausea, hypotension, hallucinations [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to pergolide or other ergot derivatives [FDA]."],
  ae: { common: ["Dyskinesia, hallucinations, somnolence, insomnia, nausea, constipation, rhinitis [FDA]."], serious: ["Falling asleep during daily activities incl. driving [FDA]", "Cardiac valvulopathy, pleural/pericardial/retroperitoneal fibrosis [FDA]", "Symptomatic hypotension; arrhythmias [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Echocardiogram; sleepiness; BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "PERMAX (pergolide mesylate) tablets — NDA019385, label 2003 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/19385slr030,031,035_permax_lbl.pdf"], NEML_SRC],
  dose: { tagline: "Ergot dopamine agonist for Parkinson's (withdrawn 2007 for valve disease) — titrate from 0.05 mg to ~3 mg/day in 3 doses.",
    adult: [{ ind: "Parkinson's", text: "0.05 mg → ~3 mg/day TDS." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pemoline", {
  inn: "Pemoline", atc: "N06BA05", cls: "CNS stimulant (oxazolidine)",
  linked: ["methylphenidate", "atomoxetine"],
  forms: ["Tablets 18.75, 37.5, 75 mg; chewable 37.5 mg [FDA].", "Withdrawn in 2005 (liver failure) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "CNS stimulant, mechanism unclear [UNVERIFIED-KNOWLEDGE].",
  pk: ["Benefit builds over 3–4 weeks [FDA]."],
  ind: { adult: ["—"], paed: ["ADHD, not first line; from 6 y [FDA]."] },
  adult: [["—", "Paediatric indication [FDA]."]],
  paed: { tiers: ["Start 37.5 mg each morning; +18.75 mg weekly; usual 56.25–75 mg; max 112.5 mg/day [FDA].", "Stop if no benefit within 3 weeks of titration [FDA]."], transition: "—", calcNote: "Start 37.5 mg." },
  adj: { hepatic: "Contraindicated in liver impairment [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity or idiosyncrasy [FDA].", "Impaired hepatic function [FDA]."],
  ae: { common: ["Insomnia (most frequent), anorexia, weight loss [FDA]."], serious: ["Acute liver failure, death or transplant (boxed) [FDA]", "Growth suppression [FDA]", "Aplastic anaemia [FDA]"] },
  monitor: ["ALT at baseline and every 2 weeks; written consent [FDA]."],
  local: notBT(),
  calc: [
    { drug: "pemoline", indication_id: "adhd", label: "ADHD ≥ 6 y — start 37.5 mg each morning (max 112.5 mg)", route: "PO", population: pop(72, 216, null, null),
      basis: "fixed", dose: { value: 37.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 112.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 37.5, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["+18.75 mg weekly", "ALT every 2 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CYLERT (pemoline) tablets — NDA016832/017703, label 2002 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/016832s022_017703s018lbl.pdf"], NEML_SRC],
  dose: { tagline: "ADHD stimulant withdrawn in 2005 for liver failure — 37.5 mg each morning, up to 112.5 mg; ALT every 2 weeks.",
    boxedTitle: "WARNING",
    boxed: "Because of its association with life threatening hepatic failure, CYLERT should not ordinarily be considered as first line drug therapy for ADHD. Because CYLERT provides an observable symptomatic benefit, patients who fail to show substantial clinical benefit within 3 weeks of completing dose titration, should be withdrawn from CYLERT therapy. Since CYLERT's marketing in 1975, 15 cases of acute hepatic failure have been reported to the FDA. While the absolute number of reported cases is not large, the rate of reporting ranges from 4 to 17 times the rate expected in the general population. This estimate may be conservative because of under reporting and because the long latency between initiation of CYLERT treatment and the occurrence of hepatic failure may limit recognition of the association. If only a portion of actual cases were recognized and reported, the risk could be substantially higher. Of the 15 cases reported as of December 1998, 12 resulted in death or liver transplantation, usually within four weeks of the onset of signs and symptoms of liver failure. The earliest onset of hepatic abnormalities occurred six months after initiation of CYLERT. Although some reports described dark urine and nonspecific prodromal symptoms (e.g., anorexia, malaise, and gastrointestinal symptoms), in other reports it was not clear if any prodromal symptoms preceded the onset of jaundice. Treatment with CYLERT should be initiated only in individuals without liver disease and with normal baseline liver function tests. It is not clear if baseline and periodic liver function testing are predictive of these instances of acute liver failure; however it is generally believed that early detection of drug-induced hepatic injury along with immediate withdrawal of the suspect drug enhances the likelihood for recovery. Accordingly, the following liver monitoring program is recommended: Serum ALT (SGPT) levels should be determined at baseline, and every two weeks thereafter. If CYLERT therapy is discontinued and then restarted, liver function test monitoring should be done at baseline and reinitiated at the frequency above. CYLERT should be discontinued if serum ALT (SGPT) is increased to a clinically significant level, or any increase 2 times the upper limit of normal, or if clinical signs and symptoms suggest liver failure. The physician who elects to use CYLERT should obtain written informed consent from the patient prior to initiation of CYLERT therapy.",
    adult: [{ ind: "—", text: "Paediatric use." }],
    child: [{ ind: "ADHD ≥ 6 y", text: "37.5 mg mane, titrate.", calc: ["adhd"] }] }
});

FDB_M("sparfloxacin", {
  inn: "Sparfloxacin", atc: "J01MA09", cls: "Fluoroquinolone antibacterial",
  linked: ["levofloxacin", "moxifloxacin", "lomefloxacin", "ofloxacin"],
  forms: ["Tablets 200 mg [FDA].", DISC],
  moa: "Inhibits DNA gyrase and topoisomerase IV [UNVERIFIED-KNOWLEDGE].",
  pk: ["With or without food; antacids/sucralfate 4 h after [FDA]."],
  ind: { adult: ["Community-acquired pneumonia; acute bacterial exacerbation of chronic bronchitis (≥ 18 y) [FDA]."], paed: ["Not established under 18 y [FDA]."] },
  adult: [["Standard", "400 mg on day 1, then 200 mg every 24 h — 10 days (11 tablets) [FDA]."], ["CrCl < 50", "400 mg day 1, then 200 mg every 48 h — 9 days (6 tablets) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Load then maintenance." },
  adj: { renal: "CrCl < 50: 200 mg every 48 h after the load [FDA]." },
  tox: { human: "QT prolongation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity or photosensitivity reactions [FDA].", "With QT-prolonging antiarrhythmics (class Ia, III), bepridil [FDA].", "Known QTc prolongation [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Photosensitivity (7.9%), diarrhoea, nausea, headache, dyspepsia [FDA]."], serious: ["Moderate–severe phototoxicity, even through glass or cloud [FDA]", "QT prolongation, torsades [FDA]", "Tendon rupture; seizures; C. difficile [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Avoid sun/UV during and 5 days after [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "sparfloxacin", indication_id: "load", label: "Day 1 loading — 400 mg once", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Avoid sunlight"], sources: ["FDA"] },
    { drug: "sparfloxacin", indication_id: "maint", label: "From day 2 — 200 mg every 24 h", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 49.999, action: "extend_interval", factor: 48 }],
      flags: ["Total 10 days (9 if CrCl < 50)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZAGAM (sparfloxacin) tablets — NDA020677, label 2003 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/020677s006lbl.pdf"], NEML_SRC],
  dose: { tagline: "Fluoroquinolone for CAP/bronchitis (discontinued; phototoxic, QT) — 400 mg day 1, then 200 mg daily for 10 days.",
    boxedTitle: "WARNINGS",
    boxed: "MODERATE TO SEVERE PHOTOTOXIC REACTIONS HAVE OCCURRED IN PATIENTS EXPOSED TO DIRECT OR INDIRECT SUNLIGHT OR TO ARTIFICIAL ULTRAVIOLET LIGHT (e.g., SUNLAMPS) DURING OR FOLLOWING TREATMENT. THESE REACTIONS HAVE ALSO OCCURRED IN PATIENTS EXPOSED TO SHADED OR DIFFUSE LIGHT, INCLUDING EXPOSURE THROUGH GLASS OR DURING CLOUDY WEATHER. PATIENTS SHOULD BE ADVISED TO DISCONTINUE SPARFLOXACIN THERAPY AT THE FIRST SIGNS OR SYMPTOMS OF A PHOTOTOXICITY REACTION SUCH AS A SENSATION OF SKIN BURNING, REDNESS, SWELLING, BLISTERS, RASH, ITCHING, OR DERMATITIS.",
    adult: [{ ind: "CAP / AECB", text: "400 mg, then 200 mg daily.", calc: ["load", "maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cefoperazone", {
  inn: "Cefoperazone", atc: "J01DD12", cls: "Third-generation cephalosporin (biliary excretion)",
  linked: ["ceftriaxone", "cefotaxime", "ceftazidime"],
  forms: ["Powder for injection 1 g, 2 g vials; 10 g pharmacy bulk [FDA].", DISC],
  moa: "Inhibits cell-wall synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mainly biliary; no renal adjustment at usual doses [FDA]."],
  ind: { adult: ["Respiratory, peritoneal/intra-abdominal, skin, gynaecological, urinary and bloodstream infections by susceptible organisms [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [FDA]."] },
  adult: [["Usual", "2–4 g/day IV/IM in divided doses every 12 h [FDA]."], ["Severe", "6–12 g/day in 2–4 doses of 1.5–4 g [FDA]."], ["Liver disease / biliary obstruction", "Usually ≤ 4 g/day; monitor levels if higher [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "1–2 g every 12 h." },
  adj: { renal: "No adjustment at usual doses [FDA].", hepatic: "Max ~4 g/day [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the product or cephalosporins; severe beta-lactam hypersensitivity [FDA]."],
  ae: { common: ["Diarrhoea, rash, eosinophilia, raised LFTs [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [FDA]", "Hypoprothrombinaemia/bleeding (give vitamin K) [UNVERIFIED-KNOWLEDGE]", "Disulfiram-like reaction with alcohol [UNVERIFIED-KNOWLEDGE]", "C. difficile [FDA]"] },
  monitor: ["PT/INR in malnourished; levels at high dose [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "cefoperazone", indication_id: "usual", label: "Usual — 1–2 g IV every 12 h (2–4 g/day)", route: "IV/IM", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "g", per: "dose" }, interval_h: 12, caps: { max_daily: 12, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 1, unit: "g" }], rounding: "Whole vials", flags: ["Severe: up to 12 g/day", "Liver disease: ≤ 4 g/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CEFOBID (cefoperazone sodium) — NDA050551, label revised 2025-03 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/050551s048lbl.pdf"], NEML_SRC],
  dose: { tagline: "Biliary-excreted third-generation cephalosporin — 1–2 g every 12 h (up to 12 g/day); no renal adjustment.",
    adult: [{ ind: "Infections", text: "1–2 g q12h.", calc: ["usual"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rimexolone", {
  inn: "Rimexolone", atc: "S01BA13", cls: "Ophthalmic corticosteroid (1% suspension)",
  linked: ["prednisolone", "loteprednol", "fluorometholone", "dexamethasone"],
  forms: ["Eye drops 1% suspension, 5 and 10 mL [FDA].", DISC],
  moa: "Anti-inflammatory glucocorticoid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well [FDA]."],
  ind: { adult: ["Post-operative inflammation after eye surgery; anterior uveitis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Post-op", "1–2 drops four times daily from 24 h after surgery for 2 weeks [FDA]."], ["Anterior uveitis", "1–2 drops hourly while awake for week 1, 2-hourly in week 2, then taper [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Herpes simplex (dendritic) keratitis, vaccinia, varicella, other viral corneal/conjunctival disease [FDA].", "Mycobacterial or fungal eye infection; untreated purulent infection [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Blurred vision, discharge, discomfort, raised IOP [UNVERIFIED-KNOWLEDGE]."], serious: ["Glaucoma and optic nerve damage with prolonged use [FDA]", "Posterior subcapsular cataract [FDA]", "Secondary infection; corneal/scleral perforation [FDA]"] },
  monitor: ["IOP if used > 10 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "VEXOL (rimexolone) ophthalmic suspension 1% — NDA020474, label 2012 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/020474s021lbl.pdf"], NEML_SRC],
  dose: { tagline: "Steroid eye drop for post-op inflammation and anterior uveitis — 1–2 drops QDS (hourly for uveitis, then taper).",
    adult: [{ ind: "Post-op", text: "1–2 drops QDS × 2 wk." }, { ind: "Uveitis", text: "Hourly, then taper." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"sparfloxacin":{"IN":[],"BD":[["Spardon","Apollo Pharmaceutical Ltd","200 mg"],["Asaf","Asiatic Laboratories Ltd","200 mg"],["Quinoflox","Healthcare Pharmaceuticals Ltd","200 mg"]],"src":["https://medex.com.bd/brands/9676/spardon-200-mg-tablet","https://medex.com.bd/brands/38034/asaf-200-mg-tablet","https://medex.com.bd/brands/32729/quinoflox-200-mg-tablet"]},"cefoperazone":{"IN":[],"BD":[["Cefopen","Square Pharmaceuticals PLC","1 gm/vial"],["Cefaking","Drug International Ltd","1 gm/vial"],["Cefoject","Eskayef Pharmaceuticals Ltd","1 gm/vial"]],"src":["https://medex.com.bd/brands/26068/cefopen-1-gm-imiv-injection","https://medex.com.bd/brands/28358/cefaking-1-gm-imiv-injection","https://medex.com.bd/brands/29003/cefoject-1-gm-imiv-injection"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
