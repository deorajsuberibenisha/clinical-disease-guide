/* Clinical Disease Guide — Drug monograph database, batch FX-141 (14 Dec 2026): alanyl glutamine, almitrine, calcium glucoheptonate,
   enoxolone, ethylmorphine. No US/UK labels. Sources: current French RCPs from the BDPM (ANSM public database, updated 30/11/2026),
   translated from French (tag EU-SmPC); research digests in _work/research/intl2/. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-141 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];

FDB_M("alanyl-glutamine", {
  inn: "N(2)-L-alanyl-L-glutamine (DIPEPTIVEN)", atc: "B05XB02", cls: "Amino-acid supplement for parenteral nutrition (glutamine dipeptide)",
  linked: ["glutamine", "amino-acids"],
  forms: ["Concentrate for infusion 200 mg/mL (20 g per 100 mL) — must be diluted [EU-SmPC]."],
  moa: "Dipeptide source of glutamine (and alanine) for patients whose glutamine needs are increased [EU-SmPC].",
  pk: ["Mixtures with osmolarity > 800 mOsm/L must go through a central vein [EU-SmPC]."],
  ind: { adult: ["Artificial nutrition in intensive-care patients needing glutamine supply, always added to parenteral and/or enteral nutrition [EU-SmPC]."], paed: ["Safety and efficacy in children and adolescents not established [EU-SmPC]."] },
  adult: [["Daily dose", "1.5–2.5 mL/kg/day (0.3–0.5 g/kg alanyl-glutamine) — 100–175 mL for a 70 kg patient [EU-SmPC]."], ["Maximum", "2.5 mL/kg/day (0.5 g/kg), given with nutrition supplying ≥ 1.0 g/kg/day amino acids/protein [EU-SmPC]."], ["Limits", "Alanyl-glutamine ≤ about 30% of total amino-acid/protein intake; total amino acids/protein ≤ 2 g/kg/day [EU-SmPC]."]],
  paed: { tiers: ["Not established in children and adolescents [EU-SmPC]."], transition: "Adults only.", calcNote: "mL/kg/day — no calculator." },
  adj: { preg: "Avoid in pregnancy and breastfeeding — no data [EU-SmPC].", other: "Give only as part of nutrition support, never alone [EU-SmPC]." },
  tox: { human: "Incorrect dose or rate: hypervolaemia and acidosis, chills, nausea, vomiting — stop the infusion; haemodialysis/haemofiltration may be needed [EU-SmPC].", animal: LD, manage: "Stop infusion; correct fluid and acid–base; renal replacement if needed [EU-SmPC]." },
  contra: ["See full RCP section 4.3 (not read in full) [NEP]."],
  ae: { common: ["Chills, nausea, sweating, fever, headache — stop treatment if they occur [EU-SmPC]."], serious: ["Transient rise in liver enzymes and bilirubin during prolonged amino-acid PN; usually normal again after dose reduction [EU-SmPC]"] },
  monitor: ["Liver tests, acid–base and fluid balance during PN [EU-SmPC; UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Standard amino-acid PN solutions are used where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("DIPEPTIVEN 200 mg/mL, solution à diluer pour perfusion (Fresenius Kabi France)", "67704314"), NEML_SRC],
  dose: { tagline: "Glutamine dipeptide added to ICU parenteral/enteral nutrition — 1.5–2.5 mL/kg/day, max 2.5 mL/kg.",
    adult: [{ ind: "ICU nutrition", text: "1.5–2.5 mL/kg/day added to PN/EN." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("almitrine", {
  inn: "Almitrine (bismesilate; VECTARION injectable)", atc: "R07AB07", cls: "Respiratory stimulant — selective pulmonary vasoconstrictor",
  linked: ["nitric-oxide"],
  forms: ["Lyophilisate 15 mg with solvent for IV infusion [EU-SmPC]."],
  moa: "Enhances hypoxic pulmonary vasoconstriction, improving ventilation–perfusion matching and oxygenation; vasoconstrictor effect raises pulmonary artery pressure at high doses [EU-SmPC].",
  pk: ["Response judged by blood gases: stop if PaO₂/FiO₂ has not risen after 30 minutes [EU-SmPC]."],
  ind: { adult: ["Adjunct to mechanical ventilation in the most severe ARDS with refractory hypoxaemia and hypercapnia despite optimised support (protective ventilation, prone position), and/or when no other respiratory support (CO₂ removal, VV-ECMO) is available [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Severe ARDS", "2–4 µg/kg/min maximum by slow continuous IV infusion, adjusted to the clinical state; shortest possible duration [EU-SmPC]."], ["No response", "Stop if no improvement in PaO₂/FiO₂ after 30 minutes [EU-SmPC]."], ["Administration", "Slow IV infusion only — never IV push; dilute in isotonic glucose; cannula ≥ 18 G; no other drugs in the bottle [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Infusion rate µg/kg/min — no calculator." },
  adj: { hepatic: "Contraindicated in severe hepatic failure [EU-SmPC].", preg: "Contraindicated in pregnancy (animal reproductive toxicity) and breastfeeding; avoid pregnancy until 2 weeks after stopping [EU-SmPC].", other: "Monitor pulmonary artery pressure and right ventricular function [EU-SmPC]." },
  tox: { human: "Rapid large doses: reflex hypotension and tachycardia; supratherapeutic doses cause hypocapnia, corrected by CO₂-enriched gas [EU-SmPC].", animal: LD, manage: "Stop infusion; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Severe hepatic failure [EU-SmPC].", "Lactic acidosis [EU-SmPC].", "Severe pulmonary arterial hypertension [EU-SmPC].", "Right ventricular dysfunction or failure [EU-SmPC].", "Pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, gastric burning [EU-SmPC]."], serious: ["Raised transaminases and lactate, reversible on stopping [EU-SmPC]", "Transient rise in pulmonary artery pressure, especially > 4 µg/kg/min [EU-SmPC]", "Peripheral neuropathy after long-term oral use [EU-SmPC]"] },
  monitor: ["Arterial blood gases, PaO₂/FiO₂ [EU-SmPC].", "Pulmonary artery pressure and right ventricular function [EU-SmPC].", "Liver enzymes and lactate [EU-SmPC]."],
  local: notBT("Prone positioning and lung-protective ventilation are the evidence-based measures [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("VECTARION INJECTABLE 15 mg, lyophilisat et solution pour usage parentéral (Servier)", "60047143"), NEML_SRC],
  dose: { tagline: "Rescue pulmonary vasoconstrictor for the most severe refractory ARDS — 2–4 µg/kg/min IV; stop if no gain at 30 min.",
    cautionTitle: "Right heart",
    caution: "Almitrine is a vasoconstrictor that, especially at high IV doses, raises pulmonary artery pressure and can cause acute transient pulmonary hypertension and a fall in right ventricular ejection fraction; monitor pulmonary pressure and RV function [EU-SmPC, translated].",
    adult: [{ ind: "Refractory ARDS", text: "2–4 µg/kg/min IV infusion (max)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("calcium-glucoheptonate", {
  inn: "Calcium glucoheptonate (in combination: CALCIFORTE 500 mg oral solution)", atc: "A12AA10", cls: "Calcium salt — oral calcium supplement",
  linked: ["calcium-gluconate", "calcium-carbonate"],
  forms: ["Oral solution in ampoules with calcium gluconate and lactate salts — 500 mg elemental calcium per ampoule [EU-SmPC]."],
  moa: "Provides elemental calcium [EU-SmPC].",
  pk: ["Shake the ampoule (yeast deposit), dilute in a glass of water, take with meals [EU-SmPC]."],
  ind: { adult: ["Calcium deficiency, especially in growth, pregnancy and breastfeeding [EU-SmPC].", "Adjunct in osteoporosis (senile, post-menopausal, corticosteroid-induced, after immobilisation once mobile again) [EU-SmPC]."], paed: ["Calcium deficiency during growth, from 6 years [EU-SmPC]."] },
  adult: [["Calcium deficiency / osteoporosis", "1 g elemental calcium daily = 2 ampoules/day [EU-SmPC]."], ["Pregnancy/breastfeeding", "Do not exceed 1,500 mg calcium daily [EU-SmPC]."]],
  paed: { tiers: ["6–10 years: 500 mg calcium/day (1 ampoule) [EU-SmPC].", "> 10 years: 1 g calcium/day (2 ampoules) [EU-SmPC].", "< 6 years: not for use (reserved for adults and children > 6 years) [EU-SmPC]."], transition: "From 10 years: adult dose.", calcNote: "Fixed ampoule doses — no calculator." },
  adj: { renal: "Check serum and urine calcium regularly; avoid high doses [EU-SmPC].", other: "With vitamin D: strict monitoring of serum and urine calcium. Reduce or pause if urinary calcium > 7.5 mmol/24 h (300 mg/24 h) in adults or 0.12–0.15 mmol/kg/24 h (5–6 mg/kg/24 h) in children [EU-SmPC]." },
  tox: { human: "Thirst, polyuria, polydipsia, nausea, vomiting, dehydration, hypertension, vasomotor disturbance, constipation; in children growth arrest may precede these [EU-SmPC].", animal: LD, manage: "Stop all calcium and vitamin D, rehydrate; diuretics, corticosteroids as severity requires [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Hypercalcaemia, hypercalciuria, calcium stones, tissue calcification [EU-SmPC].", "Prolonged immobilisation with hypercalcaemia/hypercalciuria — start only when mobile again [EU-SmPC]."],
  ae: { common: ["Constipation, flatulence, nausea [EU-SmPC]."], serious: ["Hypercalciuria, hypercalcaemia with prolonged high doses [EU-SmPC]"] },
  monitor: ["Serum and urine calcium in long-term use, renal impairment or with vitamin D [EU-SmPC]."],
  local: notBT("Calcium carbonate tablets are the listed oral calcium [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("CALCIFORTE 500 mg, solution buvable en ampoule (France)", "65630160"), NEML_SRC],
  dose: { tagline: "Oral calcium ampoules — 1 g calcium/day (2 ampoules) in adults; 500 mg in children 6–10 y.",
    adult: [{ ind: "Deficiency / osteoporosis", text: "2 ampoules (1 g Ca) daily with meals." }],
    child: [{ ind: "6–10 y", text: "1 ampoule (500 mg Ca) daily." }, { ind: "> 10 y", text: "2 ampoules daily." }] }
});

FDB_M("enoxolone", {
  inn: "Enoxolone (glycyrrhetinic acid) — in combination lozenges (VOCADYS)", atc: "D03AX10", cls: "Liquorice-derived anti-inflammatory (topical / throat)",
  linked: [],
  forms: ["Lozenges (pâte à sucer) containing enoxolone 10 mg with a local anaesthetic, erysimum and terpene derivatives [EU-SmPC]."],
  moa: "Local anti-inflammatory; the combination includes a contact anaesthetic (ATC R02AD class) and terpene derivatives that can lower the seizure threshold [EU-SmPC].",
  pk: ["Pharmacokinetics not documented in the RCP [EU-SmPC]."],
  ind: { adult: ["Relief of throat irritation [EU-SmPC]."], paed: ["From 6 years [EU-SmPC]."] },
  adult: [["Throat irritation", "4–8 lozenges per day, at least 1 hour apart, away from meals; suck slowly, do not chew [EU-SmPC]."], ["Duration", "If symptoms persist > 5 days or with fever, reassess [EU-SmPC]."]],
  paed: { tiers: ["6–15 years: 2–4 lozenges per day, at least 2 hours apart [EU-SmPC].", "< 6 years: contraindicated [EU-SmPC]."], transition: "Adult dose from 15 years.", calcNote: "Fixed doses — no calculator." },
  adj: { preg: "Not recommended in pregnancy; avoid in breastfeeding (terpene neurotoxicity in infants) [EU-SmPC].", other: "Risk of aspiration from oropharyngeal anaesthesia — caution under 12 years; not before meals or drinks [EU-SmPC]." },
  tox: { human: "Overdose: 'not applicable' per RCP; excess or prolonged use exposes to systemic local-anaesthetic toxicity (seizures, cardiovascular depression) [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to local anaesthetics or enoxolone [EU-SmPC].", "Children < 6 years [EU-SmPC].", "History of seizures or epilepsy [EU-SmPC]."],
  ae: { common: ["Frequency not known [EU-SmPC]."], serious: ["Seizures, especially in children [EU-SmPC]", "Agitation, confusion, especially in the elderly [EU-SmPC]", "Sensitisation to local anaesthetics [EU-SmPC]", "Aspiration (false route) [EU-SmPC]"] },
  monitor: ["Respect the maximum daily number and spacing [EU-SmPC]."],
  local: notBT("Warm saline gargles and paracetamol are the usual measures [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("VOCADYS, pâte à sucer (France)", "62459793"), NEML_SRC],
  dose: { tagline: "Enoxolone throat lozenge combination — adults 4–8/day ≥ 1 h apart; children 6–15 y 2–4/day.",
    cautionTitle: "Seizures",
    caution: "Contains a terpene derivative that can lower the seizure threshold; convulsions are possible, especially in children and when doses or spacing are exceeded. Contraindicated under 6 years and with a history of seizures [EU-SmPC, translated].",
    adult: [{ ind: "Sore throat", text: "4–8 lozenges/day, ≥ 1 h apart." }],
    child: [{ ind: "6–15 y", text: "2–4 lozenges/day, ≥ 2 h apart." }] }
});

FDB_M("ethylmorphine", {
  inn: "Ethylmorphine (codethyline; hydrochloride) — with codeine in TUSSIPAX", atc: "R05DA01", cls: "Opioid antitussive",
  linked: ["codeine", "dextromethorphan"],
  forms: ["Film-coated tablets: codeine 10 mg + ethylmorphine hydrochloride (TUSSIPAX); syrup also listed [EU-SmPC]."],
  moa: "Centrally acting opioid cough suppressant (morphine ethyl ether) [EU-SmPC].",
  pk: ["Codeine is CYP2D6-dependent — ultrarapid metabolisers contraindicated [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of troublesome non-productive cough [EU-SmPC]."], paed: ["Tablet not suitable under 18 years [EU-SmPC]."] },
  adult: [["Dry cough (tablet)", "1 tablet per dose, repeat after ≥ 6 h if needed, max 4 tablets/day; short course (a few days) [EU-SmPC]."], ["Daily maxima", "Codeine base 60 mg and ethylmorphine hydrochloride 60 mg per day when no other central antitussive is taken [EU-SmPC]."], ["Elderly / hepatic impairment", "Halve the starting dose [EU-SmPC]."]],
  paed: { tiers: ["Under 18 years: tablet not suitable [EU-SmPC].", "Codeine contraindicated under 12 years (life-threatening adverse effects) [EU-SmPC]."], transition: "Adults only.", calcNote: "No child calculator." },
  adj: { hepatic: "Halve the starting dose [EU-SmPC].", preg: "Chronic use late in pregnancy can cause neonatal withdrawal; ethylmorphine pregnancy data insufficient [EU-SmPC].", other: "Contraindicated in breastfeeding; avoid alcohol [EU-SmPC]." },
  tox: { human: "Respiratory depression (cyanosis, slow breathing), drowsiness, vomiting, itch, ataxia, rarely pulmonary oedema, seizures in massive overdose; children (codeine toxic threshold 2 mg/kg single dose): pauses in breathing, miosis, seizures, facial flush and oedema, urticaria, collapse [EU-SmPC].", animal: LD, manage: "Respiratory support; naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Breastfeeding [EU-SmPC].", "Known CYP2D6 ultrarapid metabolisers [EU-SmPC].", "Respiratory insufficiency [EU-SmPC].", "Cough in asthma [EU-SmPC].", "Codeine: children < 12 years [EU-SmPC]."],
  ae: { common: ["Constipation, drowsiness, dizziness, nausea, vomiting [EU-SmPC]."], serious: ["Sphincter of Oddi spasm (biliary/pancreatic pain), pancreatitis [EU-SmPC]", "Bronchospasm, allergic skin reactions, respiratory depression (rare) [EU-SmPC]", "Abuse and dependence with prolonged use [EU-SmPC]"] },
  monitor: ["Limit to a few days [EU-SmPC]."],
  local: notBT("Dry cough: treat the cause; honey for children > 1 year [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("TUSSIPAX, comprimé pelliculé (codéine + éthylmorphine) (France)", "61876410"), NEML_SRC],
  dose: { tagline: "Opioid cough suppressant combined with codeine — adults 1 tablet ≥ 6-hourly, max 4/day, a few days only.",
    cautionTitle: "Opioid risks",
    caution: "Contains codeine and ethylmorphine: risk of respiratory depression, abuse and dependence; contraindicated in CYP2D6 ultrarapid metabolisers, breastfeeding, respiratory insufficiency and asthmatic cough [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "1 tablet, repeat after ≥ 6 h; max 4/day." }],
    child: [{ ind: "< 18 y", text: "Tablet not suitable." }] }
});

})();
