/* Clinical Disease Guide — Drug monograph database, batch FX-147 (14 Dec 2026): ethyl loflazepate, potassium canrenoate,
   ornithine oxoglurate, mecillinam, paraldehyde. Sources: current French RCPs (BDPM, ANSM, updated 30/11/2026) translated from French
   (tag EU-SmPC; _work/research/intl2/); PubChem/LactMed; Europe PMC abstracts (_work/research/epmc/). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-147 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("ethyl-loflazepate", {
  inn: "Ethyl loflazepate (VICTAN)", atc: "N05BA18", cls: "Long-acting benzodiazepine anxiolytic (prodrug)",
  linked: ["diazepam", "ketazolam", "flumazenil"],
  forms: ["Scored film-coated tablets 2 mg (VICTAN) [EU-SmPC]."],
  moa: "Benzodiazepine prodrug of descarboxyloflazepate, the active metabolite (stronger than the parent) [PubChem].",
  pk: ["Active metabolites stay at a plateau from 4 to 24 h after a dose [Lit]."],
  ind: { adult: ["Symptomatic treatment of severe and/or disabling anxiety [EU-SmPC].", "Prevention and treatment of delirium tremens and other alcohol-withdrawal symptoms [EU-SmPC]."], paed: ["Adults only (label) [EU-SmPC]. Japanese study in refractory childhood epilepsy used 0.015 mg/kg/day in 2 doses (off-label) [Lit]."] },
  adult: [["Anxiety", "Start at the lowest effective dose; usual ½–1½ tablets (1–3 mg) per day, most often 1 tablet, in one or more doses; may be raised in severe cases in psychiatric settings [EU-SmPC]."], ["Alcohol withdrawal / delirium tremens", "Short course of about 8–10 days [EU-SmPC]."], ["Elderly, renal or hepatic impairment", "Reduce dose, e.g. by half [EU-SmPC]."], ["Duration", "As short as possible; total ≤ 8–12 weeks including taper [EU-SmPC]."]],
  paed: { tiers: ["Not licensed in children [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Halve dose [EU-SmPC].", hepatic: "Halve dose; contraindicated in severe hepatic failure (encephalopathy risk) [EU-SmPC].", preg: "Cohort data show no malformations; some case-control studies show oral clefts < 2/1000 vs 1/1000 baseline [EU-SmPC]. Breastfeeding: infant dose from milk may be high — prefer another drug; watch the infant for sedation [NLM].", other: "Tolerance, dependence, rebound on stopping; contains castor oil and azo dye E110 [EU-SmPC]." },
  tox: { human: "Can be life-threatening with other CNS depressants including alcohol: drowsiness to coma; mild cases confusion and lethargy [EU-SmPC]. 6 mg reduced ventilatory response to CO2 at 5 h in volunteers [Lit].", animal: LD, manage: "Supportive; flumazenil may reverse (class) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Severe respiratory insufficiency; sleep apnoea [EU-SmPC].", "Severe acute or chronic hepatic failure [EU-SmPC].", "Myasthenia [EU-SmPC]."],
  ae: { common: ["Drowsiness and reduced alertness (especially elderly), dizziness, headache, ataxia, confusion, insomnia, nightmares [EU-SmPC]."], serious: ["Anterograde amnesia (dose-related) [EU-SmPC]", "Behaviour change, aggression, agitation [EU-SmPC]", "Physical and psychological dependence with withdrawal/rebound [EU-SmPC]"] },
  monitor: ["Reassess need regularly; taper gradually [EU-SmPC]."],
  local: notBT("Diazepam is the listed benzodiazepine for anxiety and alcohol withdrawal [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("VICTAN 2 mg, comprimé pelliculé sécable (France)", "68104411"), PC("Ethyl loflazepate", 3299, "T3DB, LactMed"), LIT("Fazackerley EJ, et al. The respiratory effects of oral ethyl loflazepate in volunteers. Br J Clin Pharmacol 1987 (PMC1386066)", "PMC1386066"), LIT("Kanemura H, Sano F, Sugita K, Aihara M. Effects of ethyl loflazepate on refractory epilepsy in children. J Child Neurol 2011 (PMID 21596702)", "21596702"), NEML_SRC],
  dose: { tagline: "Long-acting benzodiazepine (France) — usually 2 mg/day (1–3 mg); halve in elderly, renal or liver disease.",
    cautionTitle: "Dependence and respiratory depression",
    caution: "Life-threatening overdose is possible with alcohol or other CNS depressants. Limit to 8–12 weeks including taper; dependence and withdrawal can occur [EU-SmPC, translated].",
    adult: [{ ind: "Anxiety", text: "1–3 mg/day, usually 2 mg." }, { ind: "Alcohol withdrawal", text: "8–10-day course." }],
    child: [{ ind: "—", text: "Adults only." }] }
});

FDB_M("potassium-canrenoate", {
  inn: "Potassium canrenoate (SOLUDACTONE)", atc: "C03DA02", cls: "Aldosterone antagonist (IV) — potassium-sparing diuretic",
  linked: ["spironolactone", "canrenone", "furosemide"],
  forms: ["Lyophilisate + solvent for IV use: 100 mg and 200 mg (SOLUDACTONE) [EU-SmPC]."],
  moa: "Aldosterone antagonist, converted to canrenone; spironolactone-class potassium-sparing diuretic [EU-SmPC].",
  pk: ["See canrenone [NEP]."],
  ind: { adult: ["Medical and surgical conditions with hyperaldosteronism and risk of potassium loss: post-operative electrolyte disorders; arrhythmia prophylaxis in cardiovascular surgery; oedema of heart failure; cirrhotic ascites [EU-SmPC].", "Adjunct in hypokalaemia that worsens arrhythmia or digitalis toxicity [EU-SmPC]."], paed: ["Not established in the sections read [NEP]."] },
  adult: [["IV", "Average 400–600 mg/day by IV injection or infusion; maximum 800 mg/24 h and 400 mg per single injection; inject one ampoule over ≥ 3 minutes [EU-SmPC]."], ["Dilution", "Dilute an ampoule in ≤ 100 mL glucose 5% or ≤ 500 mL 0.9% sodium chloride (precipitation risk) [EU-SmPC]."], ["Duration", "≤ 3 months [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "Fixed adult dose." },
  adj: { renal: "Contraindicated in severe renal failure [EU-SmPC].", hepatic: "Contraindicated in end-stage liver failure; not advised in cirrhosis with sodium < 125 mmol/L [EU-SmPC].", preg: "Feminisation of male fetuses at high doses in animals; human risk unknown [EU-SmPC].", other: "Diabetes (hyperglycaemia) increases hyperkalaemia risk; avoid if acidosis likely [EU-SmPC]." },
  tox: { human: "Drowsiness, confusion, hypotension, rash, nausea, vomiting, diarrhoea; hyponatraemia or hyperkalaemia [EU-SmPC].", animal: LD, manage: "Correct electrolytes; treat hyperkalaemia with rapid glucose (20–50%) plus insulin 0.25–0.5 unit per gram of glucose [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Severe renal failure; hyperkalaemia [EU-SmPC].", "Severe atrioventricular conduction disorders [EU-SmPC].", "End-stage liver failure [EU-SmPC].", "With potassium-raising diuretics (except in hypokalaemia) [EU-SmPC]."],
  ae: { common: ["Injection-site pain or discomfort; drowsiness; rash, urticaria [EU-SmPC]."], serious: ["Hyperkalaemia in renal failure [EU-SmPC]", "Erectile dysfunction, irregular periods, breast tenderness; gynaecomastia with long use (usually reversible) [EU-SmPC]"] },
  monitor: ["Serum (especially potassium) and urine electrolytes, renal and liver function in sick patients or with potent diuretics [EU-SmPC]."],
  local: notBT("Oral spironolactone is the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("SOLUDACTONE 200 mg, lyophilisat et solution pour usage parentéral (France)", "67730914"), NEML_SRC],
  dose: { tagline: "IV aldosterone antagonist — 400–600 mg/day (max 800 mg/day, 400 mg per injection over ≥ 3 min).",
    cautionTitle: "Hyperkalaemia",
    caution: "Contraindicated in hyperkalaemia and severe renal failure. Monitor potassium, especially with potent diuretics or diabetes [EU-SmPC, translated].",
    adult: [{ ind: "Hyperaldosteronism / oedema", text: "400–600 mg/day IV; max 800 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ornithine-oxoglurate", {
  inn: "Ornithine oxoglurate (L-ornithine α-ketoglutarate; CETORNAN)", atc: "A05BA06", cls: "Amino-acid salt — nutritional adjunct",
  linked: ["alanyl-glutamine"],
  forms: ["Powder for oral or enteral solution, 5 g and 10 g sachets (CETORNAN) [EU-SmPC]."],
  moa: "2 molecules of ornithine per oxoglutarate (13.08% nitrogen; 1.30 g N per 10 g sachet); metabolised to glutamate, glutamine, arginine, proline and polyamines; may slow protein catabolism [EU-SmPC].",
  pk: ["See RCP 5.2 [NEP]."],
  ind: { adult: ["Adjunct to natural or artificial nutrition in undernourished or hypercatabolic patients (undernutrition: ≥ 3 kg weight loss in 6 months with BMI < 22 or albumin < 36 g/L) [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Enteral (tube)", "2 × 10 g sachets per 24 h added to the feed; bolus after dissolving in 200 mL water [EU-SmPC]."], ["Oral", "2 × 10 g sachets per 24 h, each dissolved in a large glass of water or mixed in yoghurt or milk dessert [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "Fixed dose." },
  adj: { preg: "Use with caution in pregnancy and breastfeeding (no usable data) [EU-SmPC].", other: "Contains maltodextrin; not advised in glucose-galactose malabsorption [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "—" },
  contra: ["Phenylketonuria (contains aspartame) [EU-SmPC]."],
  ae: { common: ["Diarrhoea (as with any enteral hyperalimentation) [EU-SmPC]."], serious: [] },
  monitor: ["Nutritional status [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Standard nutritional support [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("CETORNAN 10 g, poudre pour solution buvable et solution entérale (France)", "62695427"), NEML_SRC],
  dose: { tagline: "Nutrition adjunct for undernourished or catabolic patients — 2 × 10 g sachets daily, oral or by tube.",
    adult: [{ ind: "Undernutrition", text: "20 g/day (2 sachets)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mecillinam", {
  inn: "Mecillinam (amdinocillin) — active form of pivmecillinam", atc: "J01CA11", cls: "Amidinopenicillin antibiotic",
  linked: ["pivmecillinam", "nitrofurantoin", "fosfomycin"],
  forms: ["Parenteral mecillinam: no current label found in the BDPM or CIMA [NEP]. Oral use is as the prodrug pivmecillinam (e.g. SELEXID 200 mg) [EU-SmPC]."],
  moa: "Amidinopenicillin; pivmecillinam is converted to mecillinam [EU-SmPC].",
  pk: ["Mecillinam is excreted in breast milk; no effect expected in breastfed infants at therapeutic doses [EU-SmPC]."],
  ind: { adult: ["As pivmecillinam: urinary tract infections in adult women [EU-SmPC]."], paed: ["No data for pivmecillinam (France) [EU-SmPC]."] },
  adult: [["Oral (as pivmecillinam, France)", "Uncomplicated cystitis 400 mg twice daily for 5 days; cystitis at risk of complication incl. pregnancy 400 mg twice daily for 7 days [EU-SmPC]."], ["IV mecillinam", "Not established — no current label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "See pivmecillinam." },
  adj: { renal: "Pivmecillinam: GFR 15–30 mL/min halve maintenance dose; < 15 mL/min divide by three [EU-SmPC].", preg: "> 1000 pregnancies without malformation or fetal toxicity; usable in pregnancy and breastfeeding [EU-SmPC]." },
  tox: { human: "Excess: nausea, vomiting, abdominal pain, diarrhoea; beta-lactam encephalopathy risk in overdose or renal failure [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Penicillin hypersensitivity; severe immediate reaction to another beta-lactam [EU-SmPC].", "Carnitine-deficiency disorders (e.g. carnitine transporter defect, methylmalonic or propionic acidaemia) — applies to pivmecillinam [EU-SmPC]."],
  ae: { common: ["Nausea, diarrhoea [EU-SmPC]."], serious: ["Anaphylaxis [EU-SmPC]", "Fatal pseudomembranous colitis reported [EU-SmPC]", "DRESS, SJS, TEN [EU-SmPC]"] },
  monitor: ["Urine culture where indicated [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Nitrofurantoin or per Bhutan STG for cystitis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("SELEXID 200 mg, comprimé pelliculé (pivmecillinam, France)", "60670489"), NEML_SRC],
  dose: { tagline: "Mecillinam is the active form of pivmecillinam — cystitis 400 mg pivmecillinam twice daily for 5 days.",
    adult: [{ ind: "Cystitis (as pivmecillinam)", text: "400 mg twice daily × 5 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("paraldehyde", {
  inn: "Paraldehyde", atc: "N05CC05", cls: "Older sedative / anticonvulsant (rectal)",
  linked: ["diazepam", "midazolam", "phenobarbital"],
  forms: ["Rectal use (often mixed with oil) — no current label found in DailyMed, BDPM or CIMA [NEP]."],
  moa: "Not established in sources read [NEP].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Historically a seizure treatment, largely displaced since phenytoin [Lit]."], paed: ["Rectal treatment of acute prolonged tonic-clonic convulsions in children [Lit]."] },
  adult: [["Seizures", "Not established in sources read [NEP]."]],
  paed: { tiers: ["Audit (4 hospitals, 53 episodes, age 5 months–16 years): mean dose 0.65 mL/kg (median 0.79 mL/kg) rectally; the abstract does not state the dilution [Lit]."], transition: "—", calcNote: "No calculator — dilution not stated in source." },
  adj: {},
  tox: { human: "No respiratory depression recorded in 53 rectal episodes [Lit].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["Seizure control; breathing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Rectal/IV diazepam or midazolam and phenobarbital are the usual options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Rowland AG, Gill AM, Stewart AB, Appleton RE, et al. Review of the efficacy of rectal paraldehyde in acute and prolonged tonic-clonic convulsions. Arch Dis Child 2009 (PMID 19357123)", "19357123"), LIT("Hall EA, Wheless JW, Phelps SJ. Status epilepticus: the slow and agonizing death of phenytoin. J Pediatr Pharmacol Ther 2020 (PMC6938285)", "PMC6938285"), NEML_SRC],
  dose: { tagline: "Old rectal anticonvulsant — stopped 62% of prolonged convulsions in a paediatric audit; no respiratory depression seen.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "Prolonged convulsion", text: "Audit mean 0.65 mL/kg rectally (dilution not stated)." }] }
});

})();
