/* Clinical Disease Guide — Drug monograph database, batch FX-143 (14 Dec 2026): piretanide, reserpine, sterculia, tertatolol,
   ticarcillin. No current US/UK labels. Sources: current French RCPs from the BDPM (ANSM public database, updated 30/11/2026),
   translated from French (tag EU-SmPC); digests in _work/research/intl2/. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-143 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];

FDB_M("piretanide", {
  inn: "Piretanide (EURELIX)", atc: "C03CA03", cls: "Loop diuretic (sulfonamide)",
  linked: ["furosemide", "bumetanide", "torasemide"],
  forms: ["Gastro-resistant capsules 6 mg [EU-SmPC]."],
  moa: "Loop diuretic [EU-SmPC].",
  pk: ["Take in the morning after breakfast or at midday after a meal; swallow whole with plenty of water [EU-SmPC]."],
  ind: { adult: ["Hypertension [EU-SmPC]."], paed: ["Contraindicated under 15 years (no data) [EU-SmPC]."] },
  adult: [["Hypertension", "1 capsule (6 mg) once daily [EU-SmPC]."], ["Renal impairment", "Remains effective in mild–moderate renal impairment if the dose is increased [EU-SmPC]."]],
  paed: { tiers: ["< 15 years: contraindicated [EU-SmPC]."], transition: "From 15 years.", calcNote: "Fixed dose." },
  adj: { renal: "Contraindicated if CrCl < 20 mL/min or anuria/oligoanuria [EU-SmPC].", hepatic: "Contraindicated in pre-coma/coma with hepatic encephalopathy [EU-SmPC].", preg: "Contraindicated in pregnancy (fetoplacental ischaemia) and breastfeeding (excreted in milk) [EU-SmPC].", other: "Close monitoring in hypotension, diabetes (glucose), gout (urate), partial urinary obstruction (prostatic hypertrophy) [EU-SmPC]." },
  tox: { human: "Fluid and electrolyte loss: hypotension, hypokalaemia, hyponatraemia, hypochloraemia, alkalosis; severe: hypovolaemia, dehydration, circulatory collapse, haemoconcentration with thrombosis risk [EU-SmPC].", animal: LD, manage: "Replace fluid and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity, including to sulfonamides [EU-SmPC].", "Severe hyponatraemia or hypokalaemia; hypovolaemia; dehydration [EU-SmPC].", "Hepatic pre-coma/coma [EU-SmPC].", "CrCl < 20 mL/min, anuria/oligoanuria; urinary tract obstruction [EU-SmPC].", "Pregnancy, breastfeeding, children < 15 years [EU-SmPC]."],
  ae: { common: ["Frequency unknown [EU-SmPC]."], serious: ["Hypokalaemia, hyponatraemia, hypocalcaemia, hypomagnesaemia, dehydration [EU-SmPC]", "Hyperglycaemia, unmasked diabetes, raised cholesterol/triglycerides, hyperuricaemia and gout [EU-SmPC]", "Thrombocytopenia, leucopenia [EU-SmPC]", "Tinnitus and deafness [EU-SmPC]"] },
  monitor: ["Electrolytes, glucose, uric acid, renal function [EU-SmPC]."],
  local: notBT("Furosemide is the listed loop diuretic; thiazides are preferred for hypertension [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("EURELIX 6 mg, gélule gastro-résistante (France)", "62715965"), NEML_SRC],
  dose: { tagline: "Low-dose loop diuretic for hypertension — 6 mg once daily after breakfast.",
    adult: [{ ind: "Hypertension", text: "6 mg once daily." }],
    child: [{ ind: "< 15 y", text: "Contraindicated." }] }
});

FDB_M("reserpine", {
  inn: "Reserpine — with bendroflumethiazide in TENSIONORME", atc: "C02AA02", cls: "Rauwolfia alkaloid (catecholamine depleter) antihypertensive",
  linked: ["bendroflumethiazide", "methyldopa"],
  forms: ["Scored tablets: bendroflumethiazide 2.5 mg + reserpine (TENSIONORME) [EU-SmPC]."],
  moa: "Depletes catecholamine stores in sympathetic nerve endings; combined here with a thiazide diuretic [EU-SmPC; UNVERIFIED-KNOWLEDGE].",
  pk: ["One tablet in the morning usually suffices [EU-SmPC]."],
  ind: { adult: ["Essential hypertension in adults intolerant of or with contraindications to reference treatments, when eligible for triple therapy including a diuretic [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension", "1 tablet daily in the morning; adjust in ½-tablet steps to max 2 tablets/day, split morning and evening [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Contraindicated in severe renal impairment [EU-SmPC].", hepatic: "Thiazide can precipitate hepatic encephalopathy — stop at once if it appears [EU-SmPC].", preg: "Thiazides not justified for pregnancy hypertension (fetoplacental ischaemia); breastfeeding firmly discouraged [EU-SmPC].", other: "Watch mood, especially early; stop 2–3 weeks before surgery if possible; caution with peptic ulcer or ulcerative colitis (increased GI motility and secretion) [EU-SmPC]." },
  tox: { human: "Mainly fluid/electrolyte disorders (hyponatraemia, hypokalaemia), fatigue, confusion, calf cramps, polyuria or oliguria to anuria [EU-SmPC].", animal: LD, manage: "Remove the drug; restore fluid and electrolytes [EU-SmPC]." },
  contra: ["Hypersensitivity to rauwolfia alkaloids or sulfonamides [EU-SmPC].", "Depression, especially with suicidal tendencies [EU-SmPC].", "Irreversible MAOIs and levodopa [EU-SmPC].", "Active peptic ulcer [EU-SmPC].", "Severe renal impairment [EU-SmPC]."],
  ae: { common: ["Frequency unknown [EU-SmPC]."], serious: ["Depression, nightmares, paradoxical anxiety [EU-SmPC]", "Somnolence, lassitude, bradycardia, orthostatic hypotension, nasal congestion [EU-SmPC]", "Hypokalaemia with alkalosis, hyponatraemia, hyperuricaemia [EU-SmPC]", "Hypersalivation, gastric hypersecretion [EU-SmPC]", "Thrombocytopenia [EU-SmPC]"] },
  monitor: ["Mood, blood pressure, electrolytes [EU-SmPC]."],
  local: notBT("Amlodipine, enalapril, hydrochlorothiazide per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("TENSIONORME, comprimé sécable (bendrofluméthiazide + réserpine) (France)", "61977014"), NEML_SRC],
  dose: { tagline: "Reserpine + thiazide reserve antihypertensive — 1 tablet each morning, max 2; watch for depression.",
    cautionTitle: "Depression",
    caution: "Contraindicated in depressive states, especially with suicidal tendencies; monitor mental state, especially at the start [EU-SmPC, translated].",
    adult: [{ ind: "Hypertension", text: "1 tablet each morning (max 2/day)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sterculia", {
  inn: "Sterculia gum (karaya; NORMAFIBE)", atc: "A06AC03", cls: "Bulk-forming laxative (herbal)",
  linked: ["ispaghula"],
  forms: ["Coated granules 62 g/100 g, with measuring spoon [EU-SmPC]."],
  moa: "Bulk-forming laxative [EU-SmPC].",
  pk: ["Not absorbed; acts in the gut [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Symptomatic treatment of constipation (adults, adolescents, children > 6 years) [EU-SmPC]."], paed: ["From 6 years [EU-SmPC]."] },
  adult: [["Constipation (> 12 years and adults)", "1–3 measuring spoons 2–3 times daily, after meals, swallowed without chewing with a large glass of water [EU-SmPC]."], ["Review", "See a doctor if symptoms worsen or persist after 3 days [EU-SmPC]."]],
  paed: { tiers: ["6–12 years: 1 measuring spoon 2–3 times daily [EU-SmPC].", "< 6 years: contraindicated (pharmaceutical form) [EU-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Spoon doses." },
  adj: { preg: "May be used in pregnancy and breastfeeding if needed [EU-SmPC].", other: "Never just before bed or lying down; enough water — oesophageal obstruction risk [EU-SmPC]." },
  tox: { human: "Intestinal obstruction, especially with too little fluid [EU-SmPC].", animal: LD, manage: "As for other causes of bowel obstruction [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Occlusive or sub-occlusive syndrome; undiagnosed abdominal pain; faecal impaction; colonic atony [EU-SmPC].", "Children < 6 years [EU-SmPC]."],
  ae: { common: ["Frequency unknown: abdominal distension, flatulence, diarrhoea, nausea, abdominal pain [EU-SmPC]."], serious: ["Oesophageal obstruction (bezoar, impaction), intestinal obstruction [EU-SmPC]", "Allergic reactions [EU-SmPC]"] },
  monitor: ["Adequate fluid intake [EU-SmPC]."],
  local: notBT("Ispaghula, lactulose or bisacodyl as available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("NORMAFIBE 62 g/100 g, granulés enrobés (France)", "61503895"), NEML_SRC],
  dose: { tagline: "Bulk laxative granules — 1–3 spoons 2–3×/day with a large glass of water; never lying down.",
    cautionTitle: "Obstruction",
    caution: "Oesophageal obstruction (bezoar, impaction) can occur with overdose, oesophageal stricture, insufficient water or when taken lying down [EU-SmPC, translated].",
    adult: [{ ind: "Constipation", text: "1–3 spoons 2–3×/day after meals." }],
    child: [{ ind: "6–12 y", text: "1 spoon 2–3×/day." }] }
});

FDB_M("tertatolol", {
  inn: "Tertatolol (hydrochloride; ARTEX)", atc: "C07AA16", cls: "Non-selective beta-blocker",
  linked: ["propranolol", "atenolol"],
  forms: ["Coated scored tablets 5 mg [EU-SmPC]."],
  moa: "Beta-adrenergic blocker [EU-SmPC].",
  pk: ["Once-daily morning dosing [EU-SmPC]."],
  ind: { adult: ["Hypertension [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension", "5 mg once daily in the morning; higher doses may be prescribed in severe hypertension; can be combined with other antihypertensives [EU-SmPC]."], ["Hepatic impairment (prothrombin < 70%)", "½ tablet (2.5 mg) daily [EU-SmPC]."], ["Elderly / heart failure", "Start low with close monitoring; heart failure: very low, slowly increasing doses [EU-SmPC]."], ["Bradycardia", "Reduce if resting HR < 50–55/min with symptoms [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No adjustment if CrCl ≥ 10 mL/min; contraindicated if < 10 mL/min [EU-SmPC].", hepatic: "Halve the dose if prothrombin < 70% [EU-SmPC].", preg: "Avoid in pregnancy as a precaution; beta-blockade persists for days in the newborn (watch for bradycardia, hypoglycaemia) [EU-SmPC].", other: "Diabetes: increase glucose self-monitoring at start [EU-SmPC]." },
  tox: { human: "Hypotension, bradycardia, AV block, QRS widening, low cardiac output, lethargy to coma, seizures, respiratory failure, hypoglycaemia [EU-SmPC].", animal: LD, manage: "Atropine, then isoprenaline/glucagon or pacing for bradycardia (beta-blocker overdose measures) [EU-SmPC; UNVERIFIED-KNOWLEDGE]." },
  contra: ["Very severe renal impairment (CrCl < 10 mL/min) [EU-SmPC].", "Other beta-blocker contraindications in RCP section 4.3 (not read in full) [NEP]."],
  ae: { common: ["Insomnia, nightmares, bradycardia, GI upset (epigastric pain, nausea, vomiting), impotence, asthenia, cold extremities [EU-SmPC]."], serious: ["Hypoglycaemia [EU-SmPC]"] },
  monitor: ["Heart rate, blood pressure, glucose in diabetes [EU-SmPC]."],
  local: notBT("Atenolol or propranolol are listed alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("ARTEX 5 mg, comprimé enrobé sécable (France)", "69859092"), NEML_SRC],
  dose: { tagline: "Once-daily beta-blocker for hypertension — 5 mg each morning; 2.5 mg in liver impairment.",
    adult: [{ ind: "Hypertension", text: "5 mg once daily." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ticarcillin", {
  inn: "Ticarcillin (sodium) — with clavulanic acid (CLAVENTIN)", atc: "J01CA13", cls: "Carboxypenicillin + β-lactamase inhibitor",
  linked: ["piperacillin-tazobactam", "amoxicillin-clavulanate"],
  forms: ["Powder for infusion 3 g/200 mg and 5 g/200 mg (ticarcillin/clavulanic acid) [EU-SmPC]."],
  moa: "Bactericidal β-lactam; clavulanic acid inhibits many β-lactamases [EU-SmPC].",
  pk: ["Removed by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Infections due to susceptible organisms: respiratory, ENT, digestive and intra-abdominal (especially peritoneal), septicaemia, skin and soft tissue, bone and joint, urinary, mixed aerobic–anaerobic infections — not meningitis [EU-SmPC]."], paed: ["Paediatric dosing in the full RCP (not read) [NEP]."] },
  adult: [["Normal renal function", "12–15 g/day of ticarcillin; 5 g/200 mg every 8 h as 20–30 min infusion in immunocompromised haematology patients [EU-SmPC]."], ["Clavulanate limits", "Never > 200 mg clavulanic acid per injection or 1,200 mg per day in adults [EU-SmPC]."], ["CrCl 30–60 mL/min", "3 g/200 mg or 5 g/200 mg every 8 h [EU-SmPC]."], ["CrCl < 30 mL/min", "Further reduction per RCP table (not read in full) [NEP]."]],
  paed: { tiers: ["Not read [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Adjust by creatinine clearance; seizures with high doses in renal failure [EU-SmPC].", preg: "No teratogenic signal in animals; human data insufficient [EU-SmPC].", other: "Sodium load with high doses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Mainly in unadjusted renal failure: bleeding/impaired platelet aggregation, neuropsychiatric disturbance, seizures, muscle hyperexcitability [EU-SmPC].", animal: LD, manage: "Stop; symptomatic; haemodialysis removes it [EU-SmPC]." },
  contra: ["Penicillin (β-lactam) allergy — RCP section 4.3 not read in full [NEP]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, candidiasis; maculopapular rash [EU-SmPC]."], serious: ["Urticaria, angioedema, anaphylaxis (exceptional) [EU-SmPC]", "Stevens–Johnson, erythema multiforme, toxic epidermal necrolysis (very exceptional) [EU-SmPC]", "Pseudomembranous colitis [EU-SmPC]", "Seizures in renal failure or high doses [EU-SmPC]"] },
  monitor: ["Renal function; signs of bleeding at high doses [EU-SmPC]."],
  local: notBT("Piperacillin–tazobactam or ceftazidime-based regimens per local antibiogram [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("CLAVENTIN 5 g/200 mg, poudre pour solution pour perfusion (France)", "67557120"), NEML_SRC],
  dose: { tagline: "Antipseudomonal carboxypenicillin + clavulanate — 12–15 g/day ticarcillin IV; max 1.2 g clavulanate/day.",
    adult: [{ ind: "Serious infections", text: "12–15 g/day ticarcillin (e.g. 5 g/200 mg 8-hourly)." }],
    child: [{ ind: "—", text: "See full RCP." }] }
});

})();
