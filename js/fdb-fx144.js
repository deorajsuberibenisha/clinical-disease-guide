/* Clinical Disease Guide — Drug monograph database, batch FX-144 (14 Dec 2026): cascara, benzododecinium, domiphen, glutathione,
   alprenolol. No current US/UK labels. Sources: current French RCPs from the BDPM (ANSM, updated 30/11/2026), translated from French
   (tag EU-SmPC; _work/research/intl2/); PubChem/DrugBank for alprenolol (_work/research/pubchem/). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-144 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("cascara", {
  inn: "Cascara (Rhamnus purshiana bark) — with frangula in DRAGÉES FUCA", atc: "A06AB07", cls: "Stimulant (anthranoid) laxative — herbal",
  linked: ["senna", "bisacodyl"],
  forms: ["Coated tablets: dry hydroalcoholic extract of frangula (buckthorn) 100 mg + cascara extract (DRAGÉES FUCA) [EU-SmPC]."],
  moa: "Alters intestinal water and electrolyte exchange and stimulates colonic motility [EU-SmPC].",
  pk: ["Not documented [EU-SmPC]."],
  ind: { adult: ["Short-term treatment of occasional constipation in adults [EU-SmPC]."], paed: ["Contraindicated < 10 years; not recommended 10–15 years [EU-SmPC]."] },
  adult: [["Occasional constipation", "1–2 tablets maximum per day; do not exceed 8–10 days [EU-SmPC]."]],
  paed: { tiers: ["< 10 years: contraindicated [EU-SmPC].", "10–15 years: generally not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { preg: "Avoid in pregnancy (insufficient follow-up data) and breastfeeding [EU-SmPC].", other: "Not recommended with drugs causing torsades de pointes (hypokalaemia) [EU-SmPC]. Contains lactose, glucose, sucrose [EU-SmPC]." },
  tox: { human: "Overdose: not applicable per RCP [EU-SmPC].", animal: LD, manage: "Fluids and potassium if diarrhoea [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Inflammatory colon disease (ulcerative colitis, Crohn's) [EU-SmPC].", "Occlusive or sub-occlusive syndrome; undiagnosed abdominal pain [EU-SmPC].", "Severe dehydration with electrolyte depletion [EU-SmPC].", "Children < 10 years [EU-SmPC]."],
  ae: { common: ["Diarrhoea, abdominal pain (especially irritable colon) [EU-SmPC]."], serious: ["Hypokalaemia [EU-SmPC]", "Harmless urine discoloration [EU-SmPC]"] },
  monitor: ["Limit duration to 8–10 days [EU-SmPC]."],
  local: notBT("Bisacodyl, senna or lactulose as available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("DRAGÉES FUCA, comprimé enrobé (France)", "61330596"), NEML_SRC],
  dose: { tagline: "Anthranoid herbal laxative — 1–2 tablets/day for ≤ 8–10 days in adults.",
    adult: [{ ind: "Occasional constipation", text: "1–2 tablets/day, ≤ 8–10 days." }],
    child: [{ ind: "< 10 y", text: "Contraindicated." }] }
});

FDB_M("benzododecinium", {
  inn: "Benzododecinium bromide — with polysorbate 80 in nasal solution (PRORHINEL)", atc: "D09AA05", cls: "Quaternary ammonium antiseptic (very weak) — nasal preparation",
  linked: ["benzalkonium"],
  forms: ["Nasal solution: spray (adult and child bottles), 5 mL and 10 mL plastic ampoules, pipette bottle [EU-SmPC]."],
  moa: "Polysorbate 80 is a surfactant; benzododecinium bromide is a quaternary ammonium local antiseptic of very weak activity [EU-SmPC].",
  pk: ["Not applicable [EU-SmPC]."],
  ind: { adult: ["Local adjunct treatment of nasopharyngeal mucosal infections [EU-SmPC]."], paed: ["Children and infants (washes/instillations) [EU-SmPC]."] },
  adult: [["Spray", "2 sprays each nostril 3 times daily [EU-SmPC]."], ["Wash", "1–3 washes daily with ½–1 ampoule (5 or 10 mL) per nostril [EU-SmPC]."], ["Instillation", "2–3 instillations daily [EU-SmPC]."]],
  paed: { tiers: ["Child spray: 2 sprays each nostril 2–3 times daily [EU-SmPC].", "Child wash: 1–2 daily with ½–1 × 5 mL ampoule per nostril [EU-SmPC].", "Infant wash: once daily with ½–1 × 5 mL ampoule per nostril [EU-SmPC].", "Child/infant instillation: 1–3 daily [EU-SmPC]."], transition: "—", calcNote: "Fixed volumes." },
  adj: { preg: "Use possible in pregnancy and breastfeeding [EU-SmPC].", other: "Nasal use only — never inject; do not blow the nose hard for 10 minutes after use [EU-SmPC]." },
  tox: { human: "Overdose: not applicable [EU-SmPC].", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to any component, especially benzododecinium bromide [EU-SmPC]."],
  ae: { common: ["Local or skin allergic reactions [EU-SmPC]."], serious: [] },
  monitor: ["—"],
  local: notBT("Normal saline nasal drops are the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("PRORHINEL RHUME, solution nasale (France)", "63520562"), NEML_SRC],
  dose: { tagline: "Weak quaternary-ammonium nasal wash/spray — adults 2 sprays each nostril 3×/day; infants once-daily washes.",
    adult: [{ ind: "Nasopharyngitis adjunct", text: "2 sprays/nostril 3×/day." }],
    child: [{ ind: "Child", text: "2 sprays/nostril 2–3×/day." }, { ind: "Infant", text: "1 wash/day, ½–1 × 5 mL ampoule per nostril." }] }
});

FDB_M("domiphen", {
  inn: "Domiphen bromide — in fluoride toothpaste (FLUOSELGINE)", atc: "A01AB06", cls: "Quaternary ammonium antiseptic (dental)",
  linked: ["sodium-fluoride"],
  forms: ["Toothpaste containing domiphen bromide and fluoride [EU-SmPC]."],
  moa: "Local antiseptic in a fluoride toothpaste for caries prevention [EU-SmPC].",
  pk: ["Local use — do not swallow [EU-SmPC]."],
  ind: { adult: ["Prevention of dental caries [EU-SmPC]."], paed: ["Children > 6 years [EU-SmPC]."] },
  adult: [["Caries prevention", "Brush carefully 3 times daily after each meal, vertically from gum to tooth tip, about 3 minutes [EU-SmPC]."]],
  paed: { tiers: ["> 6 years: as adults [EU-SmPC].", "≤ 6 years: not for use (reserved for adults and children > 6 years) [EU-SmPC]."], transition: "—", calcNote: "Topical." },
  adj: { other: "Count all fluoride sources (water, salt, tablets, drops, toothpaste) before prescribing fluoride; recommended total fluoride about 0.05 mg/kg/day [EU-SmPC]." },
  tox: { human: "Acute fluoride toxicity from 5 mg fluoride/kg: vomiting, diarrhoea, abdominal pain, rarely death. Chronic: dental fluorosis above 1.5 mg/day fluoride (0.10 mg/kg/day in children ≤ 6 years) [EU-SmPC].", animal: LD, manage: "Large accidental ingestion: induce vomiting or gastric lavage, give calcium (plenty of milk), observe several hours [EU-SmPC]." },
  contra: ["Hypersensitivity to any component [EU-SmPC]."],
  ae: { common: ["Not applicable per RCP [EU-SmPC]."], serious: ["Fluorosis with excessive cumulative fluoride [EU-SmPC]"] },
  monitor: ["Total fluoride intake in children [EU-SmPC]."],
  local: notBT("Standard fluoride toothpaste [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("FLUOSELGINE, pâte dentifrice (France)", "66424149"), NEML_SRC],
  dose: { tagline: "Antiseptic in a fluoride toothpaste — brush 3×/day after meals; > 6 years.",
    adult: [{ ind: "Caries prevention", text: "Brush 3×/day, ~3 min." }],
    child: [{ ind: "> 6 y", text: "As adults; do not swallow." }] }
});

FDB_M("glutathione", {
  inn: "Glutathione — in organ preservation solution (CELSIOR)", atc: "V03AB32", cls: "Antioxidant tripeptide — component of organ preservation solution",
  linked: ["acetylcysteine"],
  forms: ["1-litre bag of organ preservation solution containing glutathione 0.921 g with electrolytes and other components (CELSIOR) [EU-SmPC]."],
  moa: "Component of a cold storage/flush solution that protects donor organs during procurement, storage and transport [EU-SmPC].",
  pk: ["Not given to the recipient directly [EU-SmPC]."],
  ind: { adult: ["Preservation of thoracic (heart, lungs) and abdominal (kidney, liver, pancreas) organs from donor retrieval through storage and transport to transplantation [EU-SmPC]."], paed: ["Safety and efficacy in paediatric use not established; child heart flush volume given [EU-SmPC]."] },
  adult: [["Minimum flush volumes", "Heart 1–2 L (child 30 mL/kg); liver 6–8 L; lung 4–6 L; kidney 4–5 L; pancreas 4 L; multi-organ per organs [EU-SmPC]."], ["Handling", "Use only intact bag and foil overwrap; do not mix the oxygen-absorber sachet with the solution; filtering not needed [EU-SmPC]."]],
  paed: { tiers: ["Heart: 30 mL/kg flush [EU-SmPC]."], transition: "—", calcNote: "Organ flush — no calculator." },
  adj: {},
  tox: { human: "Residual solution entering the recipient circulation at unclamping may cause arrhythmia or hypotension; large volumes cause volume overload or electrolyte disturbance, especially with heart disease or renal failure [EU-SmPC].", animal: LD, manage: "Intensive supportive treatment [EU-SmPC]." },
  contra: ["See RCP section 4.3 (not read in full) [NEP]."],
  ae: { common: ["No specific adverse effects expected — not given directly to recipients [EU-SmPC]."], serious: ["Hypersensitivity [EU-SmPC]", "Arrhythmia/hypotension from residual solution [EU-SmPC]", "Post-transplant cardiac dysfunction if heart preservation is suboptimal [EU-SmPC]"] },
  monitor: ["Recipient haemodynamics and electrolytes at reperfusion [EU-SmPC]."],
  local: notBT("Transplant surgery is not performed in Bhutan [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("CELSIOR, solution pour conservation d'organes (France)", "65635346"), PC("Glutathione", 124886, "WHO ATC"), NEML_SRC],
  dose: { tagline: "Glutathione-containing organ preservation flush — heart 1–2 L, liver 6–8 L, lung 4–6 L, kidney 4–5 L.",
    adult: [{ ind: "Organ preservation", text: "Heart 1–2 L; liver 6–8 L; lung 4–6 L; kidney 4–5 L; pancreas 4 L." }],
    child: [{ ind: "Heart", text: "30 mL/kg." }] }
});

FDB_M("alprenolol", {
  inn: "Alprenolol", atc: "C07AA01", cls: "Non-selective beta-blocker",
  linked: ["propranolol", "atenolol"],
  forms: ["No current US or UK product label found (DailyMed, BDPM, CIMA searched 13–14 Dec 2026) [NEP]."],
  moa: "Non-selectively blocks β1 (heart) and β2 receptors, lowering heart rate and blood pressure; impairs AV-node conduction [PubChem].",
  pk: ["Protein binding 80–90%; hepatic metabolism to an active metabolite (4-hydroxy-alprenolol); half-life 2–3 hours [PubChem]."],
  ind: { adult: ["Hypertension, angina, arrhythmia (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension / angina", "Not established — no current label; no dose stated in the sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Non-selective beta-blocker class cautions: asthma, bradycardia, heart block, decompensated heart failure [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Beta-blocker overdose (class): bradycardia, hypotension, heart block, hypoglycaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine, glucagon, high-dose insulin/glucose, pacing (class) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Not applicable — not marketed [NEP]."],
  local: notBT("Propranolol and atenolol are listed beta-blockers [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Alprenolol", 2119, "DrugBank, WHO ATC"), NEML_SRC],
  dose: { tagline: "Old short-acting non-selective beta-blocker — no current label; use propranolol or atenolol.",
    adult: [{ ind: "Hypertension/angina", text: "Not marketed." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
