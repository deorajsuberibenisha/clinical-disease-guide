/* Clinical Disease Guide — Drug monograph database, batch FX-148 (14 Dec 2026): magnesium pidolate, chlorobutanol, niflumic acid,
   ethchlorvynol, oxatomide. Sources: current French RCPs (BDPM, ANSM, updated 30/11/2026) translated from French (tag EU-SmPC;
   _work/research/intl2/); PubChem (DrugBank/HSDB/T3DB); Europe PMC abstracts. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-148 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("magnesium-pidolate", {
  inn: "Magnesium pidolate (magnesium pyrrolidone carboxylate; MAG 2)", atc: "A12CC08", cls: "Oral magnesium supplement",
  linked: ["magnesium-oxide", "magnesium-sulfate"],
  forms: ["Powder for oral solution in sachets, 2.25 g magnesium pidolate (MAG 2) [EU-SmPC]."],
  moa: "Magnesium is mainly intracellular; it lowers neuronal excitability and neuromuscular transmission and takes part in many enzyme reactions [EU-SmPC].",
  pk: ["See RCP 5.2 [NEP]."],
  ind: { adult: ["Suspected magnesium deficiency with a combination of: nervousness, irritability, mild anxiety, transient fatigue, minor sleep problems, digestive spasms or palpitations (healthy heart), muscle cramps, tingling [EU-SmPC]."], paed: ["Children ≥ 12 kg (about 2 years) [EU-SmPC]."] },
  adult: [["Magnesium deficiency", "2 sachets per day dissolved in a large glass of water, in divided doses before or with meals; ≤ 1 month; reassess if no improvement after 1 month [EU-SmPC]."]],
  paed: { tiers: ["Children: 9.6–28.8 mg/kg/day, i.e. 1–2 sachets per day [EU-SmPC].", "< 12 kg (about 2 years): strength not suitable [EU-SmPC]."], transition: "Adults: 2 sachets/day.", calcNote: "Fixed sachets." },
  adj: { renal: "Contraindicated with creatinine clearance < 30 mL/min [EU-SmPC].", preg: "Use only if needed in pregnancy; avoid in breastfeeding (passes into milk) [EU-SmPC].", other: "Contains sucrose [EU-SmPC]." },
  tox: { human: "Massive ingestion: risk of anuric syndrome [EU-SmPC].", animal: LD, manage: "Rehydration, forced diuresis; haemodialysis or peritoneal dialysis if renal failure [EU-SmPC]." },
  contra: ["Severe renal failure (CrCl < 30 mL/min) [EU-SmPC].", "Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Diarrhoea, abdominal pain [EU-SmPC]."], serious: ["Allergic-type reactions [EU-SmPC]"] },
  monitor: ["Symptoms at 1 month; renal function [EU-SmPC]."],
  local: notBT("Magnesium sulfate injection for true hypomagnesaemia [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("MAG 2, poudre pour solution buvable en sachet (France)", "64799780"), NEML_SRC],
  dose: { tagline: "Oral magnesium — adults 2 sachets/day; children 9.6–28.8 mg/kg/day (1–2 sachets); ≤ 1 month; not if CrCl < 30.",
    adult: [{ ind: "Mg deficiency symptoms", text: "2 sachets/day ≤ 1 month." }],
    child: [{ ind: "≥ 12 kg", text: "9.6–28.8 mg/kg/day (1–2 sachets)." }] }
});

FDB_M("chlorobutanol", {
  inn: "Chlorobutanol — with chlorhexidine in mouthwash (CHLORHEXIDINE/CHLOROBUTANOL 0.5 mL/0.5 g per 100 mL)", atc: "A04AD04", cls: "Antiseptic/local anaesthetic preservative — mouthwash component",
  linked: ["chlorhexidine"],
  forms: ["Mouthwash solution: chlorhexidine digluconate solution 0.5 mL + chlorobutanol 0.5 g per 100 mL (France) [EU-SmPC]."],
  moa: "Local antiseptic combination for the mouth [EU-SmPC].",
  pk: ["Chlorhexidine is poorly absorbed from the gut [EU-SmPC]."],
  ind: { adult: ["Local adjunct treatment of mouth disorders and post-operative dental/oral care — adults, adolescents, children > 6 years [EU-SmPC]."], paed: ["> 6 years [EU-SmPC]."] },
  adult: [["Mouthwash", "10–15 mL twice daily (up to 3 times daily; maximum 20 mL diluted, 3 times daily); dilute in the measuring cup with warm water, rinse for 1 minute, spit out [EU-SmPC]."], ["Duration", "Up to 2 weeks for gingivitis/periodontitis; longer only on medical advice; reassess if no improvement after 5 days [EU-SmPC]."]],
  paed: { tiers: ["> 6 years: as adults [EU-SmPC].", "< 6 years: contraindicated [EU-SmPC]."], transition: "—", calcNote: "Topical." },
  adj: { preg: "Better avoided in pregnancy (chlorobutanol showed reproductive toxicity orally in animals) [EU-SmPC].", other: "Do not swallow; keep away from eyes, nose and ears; brush teeth and rinse with water before use [EU-SmPC]." },
  tox: { human: "Ingestion: local irritation and burning of mouth, throat, oesophagus; systemic effects rare [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the active substances or excipients [EU-SmPC].", "Children < 6 years [EU-SmPC]."],
  ae: { common: ["Taste disturbance, burning sensation of mucosa (early, usually fade) [EU-SmPC]."], serious: ["Anaphylactic shock/reaction due to chlorhexidine [EU-SmPC]"] },
  monitor: ["Seek advice if symptoms > 5 days or fever [EU-SmPC]."],
  local: notBT("Chlorhexidine mouthwash [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("CHLORHEXIDINE/CHLOROBUTANOL SANDOZ 0,5 mL/0,5 g pour 100 mL, solution pour bain de bouche (France)", "60529613"), NEML_SRC],
  dose: { tagline: "Chlorhexidine–chlorobutanol mouthwash — 10–15 mL diluted twice daily, 1-minute rinse; > 6 years.",
    adult: [{ ind: "Oral care", text: "10–15 mL diluted 2–3×/day, ≤ 2 weeks." }],
    child: [{ ind: "< 6 y", text: "Contraindicated." }] }
});

FDB_M("niflumic-acid", {
  inn: "Niflumic acid (NIFLURIL)", atc: "M01AX02", cls: "NSAID (fenamate)",
  linked: ["mefenamic-acid", "ibuprofen", "diclofenac"],
  forms: ["Capsules 250 mg (NIFLURIL); 2.5% gel (NIFLUGEL) [EU-SmPC]."],
  moa: "Anti-inflammatory (NSAID) [EU-SmPC].",
  pk: ["See RCP 5.2 [NEP]."],
  ind: { adult: ["Long-term symptomatic treatment of chronic inflammatory rheumatism (notably rheumatoid arthritis) and some painful, disabling osteoarthritis [EU-SmPC].", "Short-term treatment of acute flares of osteoarthritis and soft-tissue rheumatism (tendinitis, bursitis) [EU-SmPC].", "Pain in ENT and stomatological inflammation (adjunct) [EU-SmPC]."], paed: ["From 12 years [EU-SmPC]."] },
  adult: [["Adult", "Usually 3–4 capsules (750–1000 mg) per 24 h in divided doses, with a meal and a large glass of water; up to 1500 mg/24 h in severe inflammation [EU-SmPC]."]],
  paed: { tiers: ["≥ 12 years: 2–3 capsules (500–750 mg) per 24 h [EU-SmPC].", "< 12 years: capsules not indicated [EU-SmPC]."], transition: "Adult dose in adults.", calcNote: "Fixed dose." },
  adj: { preg: "Contraindicated from 24 weeks' amenorrhoea — even one dose needs fetal cardiac and renal ultrasound; avoid before 24 weeks unless essential [EU-SmPC].", other: "NSAID class risks, including spread of a concurrent infection [EU-SmPC]." },
  tox: { human: "Usually benign: GI irritation, drowsiness (5%), headache; 7.5 g caused reversible acute glomerulonephritis [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; asthma or allergy triggered by niflumic acid, other NSAIDs or aspirin [EU-SmPC].", "Previous GI bleeding or perforation with an NSAID; active or recurrent peptic ulcer/bleeding [EU-SmPC].", "Pregnancy from 24 weeks [EU-SmPC].", "Further contraindications in RCP 4.3 not read in full [NEP]."],
  ae: { common: ["Rash, urticaria, pruritus [EU-SmPC]."], serious: ["Asthma attack in aspirin-sensitive patients [EU-SmPC]", "Anaphylactic shock, angioedema [EU-SmPC]", "Thrombocytopenia (rare) [EU-SmPC]"] },
  monitor: ["Lowest dose, shortest time [EU-SmPC]."],
  local: notBT("Ibuprofen or diclofenac are the listed NSAIDs [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("NIFLURIL 250 mg, gélule (France)", "66085510"), NEML_SRC],
  dose: { tagline: "Fenamate NSAID — adults 750–1000 mg/day (max 1500); ≥ 12 y 500–750 mg/day; never from 24 weeks' pregnancy.",
    cautionTitle: "Pregnancy from 24 weeks",
    caution: "Any use, even a single dose, is contraindicated from 24 weeks of amenorrhoea; exposure needs fetal/neonatal cardiac and renal ultrasound [EU-SmPC, translated].",
    adult: [{ ind: "Rheumatic pain", text: "250 mg 3–4×/day with food." }],
    child: [{ ind: "≥ 12 y", text: "500–750 mg/day." }] }
});

FDB_M("ethchlorvynol", {
  inn: "Ethchlorvynol (Placidyl — withdrawn)", atc: "N05CM08", cls: "Non-barbiturate sedative-hypnotic (obsolete)",
  linked: ["phenobarbital", "flumazenil"],
  forms: ["No current label (US product discontinued) [NEP]."],
  moa: "CNS depressant; mechanism not known, appears barbiturate-like at the GABA-A receptor [PubChem].",
  pk: ["Plasma half-life about 10–20 h; terminal 21–100 h (DrugBank); distribution half-life 5–6 h, elimination about 70 h (HSDB) [PubChem]."],
  ind: { adult: ["Formerly short-term (≤ 1 week) treatment of insomnia; replaced by other agents [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Insomnia", "Obsolete — dose not given in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Use cautiously with drugs metabolised by the liver (reduced dicoumarol response) [PubChem].", other: "Contraindicated in intermittent porphyria; tolerance and dependence with chronic use; withdrawal resembles delirium tremens, worst in elderly [PubChem]." },
  tox: { human: "Overdose resembles barbiturate poisoning with more severe respiratory depression and relative bradycardia; IV injection caused pulmonary oedema [PubChem; Lit]. 12.5 g ingestion with deep coma recovered after charcoal haemoperfusion (clearance 118–147 mL/min) [Lit].", animal: "Sheep: 10–15 mg/kg IV causes pulmonary hypertension and permeability pulmonary oedema [Lit].", manage: "Supportive; charcoal haemoperfusion has been used [Lit]." },
  contra: ["Intermittent porphyria [PubChem].", "History of drug abuse [PubChem]."],
  ae: { common: ["Mint-like aftertaste, dizziness, nausea, vomiting, hypotension, facial numbness, mild hangover [PubChem]."], serious: ["Idiosyncratic excitement, profound hypnosis, syncope [PubChem]", "Urticaria, thrombocytopenia, cholestatic jaundice [PubChem]", "Dependence and severe withdrawal [PubChem]"] },
  monitor: ["Not applicable — withdrawn [NEP]."],
  local: notBT(),
  calc: [],
  sources: [PC("Ethchlorvynol", 5281077, "DrugBank, HSDB, T3DB"), LIT("Kathpalia SC, Haslitt JH, Lim VS. Charcoal hemoperfusion for treatment of ethchlorvynol overdose. Artif Organs 1983 (PMID 6870601)", "6870601"), LIT("Conces DJ, Kreipke DL, Tarver RD. Pulmonary edema induced by intravenous ethchlorvynol. Am J Emerg Med 1986 (PMID 3778603)", "3778603"), LIT("Yell RP. Ethchlorvynol overdose. Am J Emerg Med 1990 (PMID 2331266)", "2331266"), NEML_SRC],
  dose: { tagline: "Obsolete hypnotic — overdose like barbiturates with worse respiratory depression; haemoperfusion used.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxatomide", {
  inn: "Oxatomide", atc: "R06AE06", cls: "Piperazine H1-antihistamine",
  linked: ["cetirizine", "ketotifen", "hydroxyzine"],
  forms: ["No current label read (marketed in some European and Asian countries) [NEP]."],
  moa: "H1-receptor antagonist [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Allergic conditions (H1 antihistamine); reports in alopecia areata used 30 mg twice daily [Lit]."], paed: ["Used for premedication in a child with mastocytosis: 0.5 mg/kg 12 h and 2 h before vaccination with betamethasone (case report) [Lit]."] },
  adult: [["Allergy", "Not established in a label read; 30 mg twice daily was the regimen most often reported in alopecia areata studies [Lit]."]],
  paed: { tiers: ["Case-report premedication 0.5 mg/kg per dose [Lit]."], transition: "—", calcNote: "No calculator — no label dose." },
  adj: { other: "Children: drowsiness at therapeutic doses; acute inflammation (e.g. gastroenteritis) may markedly increase sedation [Lit]." },
  tox: { human: "Toxic doses may cause long-lasting impaired consciousness; reported at therapeutic doses in a child with gastroenteritis [Lit].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Drowsiness (children) [Lit]."], serious: ["Prolonged impaired consciousness [Lit]"] },
  monitor: ["Sedation in children [Lit]."],
  local: notBT("Cetirizine or chlorphenamine are usual options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Antoniazzi S, Cattaneo D, Perrone V, et al. Long lasting impaired consciousness after oxatomide in a patient with gastroenteritis. Ital J Pediatr 2012 (PMC3337248)", "PMC3337248"), LIT("Pham C, Sung C, Juhasz M, et al. Antihistamines and dupilumab in alopecia areata: systematic review. J Drugs Dermatol 2022 (PMID 36219058)", "36219058"), LIT("Sarcina D, Giovannini M, Oranges T, et al. Bullous eruption after influenza vaccine booster in a child with mastocytosis. Front Immunol 2021 (PMC8322976)", "PMC8322976"), NEML_SRC],
  dose: { tagline: "Sedating piperazine antihistamine — reported 30 mg twice daily; prolonged drowsiness in sick children.",
    adult: [{ ind: "Allergy", text: "Reported 30 mg twice daily (no label read)." }],
    child: [{ ind: "—", text: "Case report 0.5 mg/kg; caution sedation." }] }
});

})();
