/* Clinical Disease Guide — Drug monograph database, batch FX-75 (11 Dec 2026): saccharomyces boulardii, nifuroxazide, otilonium bromide, mequitazine, alizapride.
   No US or UK labels exist. Sources: Spanish AEMPS, French ANSM and Belgian FAMHP SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-75 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const CIMA = "Spanish Agency of Medicines (CIMA)";
const ANSM = "French National Agency for Medicines (ANSM)";

FDB_M("saccharomyces-boulardii", {
  inn: "Saccharomyces boulardii CNCM I-745 (live yeast)", atc: "A07FA02", cls: "Probiotic antidiarrhoeal (live yeast)",
  linked: ["oral-rehydration-salts", "racecadotril", "zinc-sulfate", "fluconazole"],
  forms: ["Capsules 50 mg and 250 mg; powder sachets 250 mg (Ultra-Levura) [EU-SmPC]."],
  moa: "Live yeast acting within the gut lumen; not absorbed [EU-SmPC].",
  pk: ["Not absorbed — acts in the gut [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of acute non-specific diarrhoea [EU-SmPC].", "Prevention and symptomatic treatment of antibiotic-associated diarrhoea [EU-SmPC]."], paed: ["Children from 2 years (sachets); under 2 only on medical advice [EU-SmPC]."] },
  adult: [["Adults and adolescents > 12 y", "250–500 mg a day in two doses (morning and evening), before meals; lowest effective dose [EU-SmPC]."]],
  paed: { tiers: ["From 2 years: 250 mg a day (sachet dissolved in water) [EU-SmPC].", "Under 2 years: only on medical advice [EU-SmPC]."], transition: "Adult dose over 12.", calcNote: "Fixed-dose calculators." },
  adj: { preg: "No data — weigh benefit and risk in pregnancy and breast-feeding [EU-SmPC].", other: "Do not combine with oral or systemic antifungals (kills the yeast); do not mix with food or drink above 50 °C, iced or alcoholic [EU-SmPC]." },
  tox: { human: "Not absorbed — no overdose risk [EU-SmPC].", animal: LD, manage: "None needed [EU-SmPC]." },
  contra: ["Hypersensitivity, including to yeasts; patients with a central venous catheter, critically ill or immunosuppressed patients (fungaemia risk) [EU-SmPC]."],
  ae: { common: ["Rare flatulence; constipation [EU-SmPC]."], serious: ["Very rare Saccharomyces fungaemia and sepsis — mainly with central lines, critical illness or immunosuppression; some deaths [EU-SmPC]", "Very rare anaphylaxis, angioedema [EU-SmPC]"] },
  monitor: ["Diarrhoea > 2 days, blood in stool or fever: re-assess and rehydrate [EU-SmPC].", "Do not open capsules or sachets near patients with central or peripheral lines; wear gloves and wash hands [EU-SmPC]."],
  local: notBT("ORS and zinc remain the base of diarrhoea care [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "saccharomyces-boulardii", indication_id: "adult", label: "Acute or antibiotic-associated diarrhoea — 250 mg twice daily (> 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 250, max_daily: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 250, unit: "mg" }, { form: "sachet", strength: 250, unit: "mg" }], rounding: "Whole capsule/sachet", flags: ["Range 250–500 mg/day", "Never with a central line, critical illness or immunosuppression", "Not with antifungals"], sources: ["EU-SmPC"] },
    { drug: "saccharomyces-boulardii", indication_id: "child", label: "Child 2–12 y — 250 mg once daily", route: "PO", population: pop(24, 144, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 250, max_daily: 250, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "sachet", strength: 250, unit: "mg" }], rounding: "1 sachet in water", flags: ["Under 2 years only on medical advice", "Not hot (> 50 °C) drinks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ultra-Levura 250 mg cápsulas duras (Spain, AEMPS ficha técnica 78272) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/78272/FT_78272.pdf", CIMA), EU("Ultra-Levura 250 mg polvo para suspensión oral (AEMPS 78258) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/78258/FT_78258.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Live-yeast probiotic for acute and antibiotic-associated diarrhoea — 250–500 mg a day; never with central lines.",
    cautionTitle: "Fungaemia",
    caution: "Very rare cases of fungaemia (and positive blood cultures for Saccharomyces strains) and sepsis have been reported, mainly in patients with a central venous catheter, critically ill or immunosuppressed ... the outcome was fatal in some critically ill patients [EU-SmPC, translated].",
    adult: [{ ind: "Diarrhoea", text: "250 mg once or twice daily.", calc: ["adult"] }],
    child: [{ ind: "2–12 y", text: "250 mg once daily.", calc: ["child"] }, { ind: "< 2 y", text: "Medical advice only." }] }
});

FDB_M("nifuroxazide", {
  inn: "Nifuroxazide", atc: "A07AX03", cls: "Intestinal anti-infective (nitrofuran)",
  linked: ["oral-rehydration-salts", "metronidazole", "ciprofloxacin", "rifaximin"],
  forms: ["Capsules 100 mg and 200 mg (Ercefuryl) [EU-SmPC].", "Oral suspension 4% (now withdrawn for children in France) [EU-SmPC]."],
  moa: "Nitrofuran intestinal antibacterial acting locally in the gut [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorption is extremely low through intact gut mucosa, but enough to cause systemic effects [EU-SmPC]."],
  ind: { adult: ["Acute diarrhoea of presumed bacterial origin without signs of invasion (fever, toxic state); diet and rehydration still needed [EU-SmPC]."], paed: ["Contraindicated under 18 years (France, 2019) [EU-SmPC]."] },
  adult: [["Adults only", "200 mg capsule 4 times a day (800 mg/day in 2–4 doses), with a large glass of water; maximum 7 days [EU-SmPC]."], ["Re-assess", "If diarrhoea persists after 2 days, review and consider rehydration [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated in children and adolescents under 18 years [EU-SmPC]."], transition: "Adults only.", calcNote: "Adult fixed-dose calculator only." },
  adj: { preg: "Prefer to avoid in pregnancy; breast-feeding possible for a short course [EU-SmPC].", other: "Not advised with drugs causing a disulfiram-like (antabuse) reaction or with CNS depressants [EU-SmPC]." },
  tox: { human: "No specific data [EU-SmPC].", animal: LD, manage: "Observe and treat symptoms [EU-SmPC]." },
  contra: ["Hypersensitivity to nifuroxazide, nitrofurans or excipients; children and adolescents under 18 years [EU-SmPC]."],
  ae: { common: ["Frequency not known: rash, urticaria, eczema, photosensitivity, raised transaminases, discoloured urine [EU-SmPC]."], serious: ["Angioedema, anaphylactic shock, acute generalised exanthematous pustulosis [EU-SmPC]", "Thrombocytopenia, haemolytic anaemia, agranulocytosis [EU-SmPC]"] },
  monitor: ["Invasive diarrhoea (fever, blood) needs a systemic antibiotic instead [EU-SmPC].", "Rehydration status [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "nifuroxazide", indication_id: "adult", label: "Acute bacterial diarrhoea — 200 mg four times daily (adult, max 7 days)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 200, max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg" }], rounding: "Whole capsule", flags: ["Adults only — contraindicated under 18", "Max 7 days; review at 2 days", "Not for invasive (febrile, bloody) diarrhoea"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ercefuryl 200 mg, gélule (France, ANSM RCP R0374917) — translated from French", "https://agence-prd.ansm.sante.fr/php/ecodex/rcp/R0374917.htm", ANSM), ["EU-SmPC", "ANSM safety notice: nifuroxazide (Ercefuryl and generics) — prescription only and contraindicated under 18 years (2019)", "https://ansm.sante.fr/informations-de-securite/nifuroxazide-ercefuryl-r-et-ses-generiques-prescription-medicale-obligatoire-liste-i-et-contre-indication-chez-lenfant-et-ladolescent-de-moins-de-18-ans"], NEML_SRC],
  dose: { tagline: "Gut-acting nitrofuran for non-invasive bacterial diarrhoea in adults — 200 mg four times daily, max 7 days.",
    cautionTitle: "Adults only",
    caution: "Reserved for adults. Contraindicated in children and adolescents under 18 years. In infectious diarrhoea with clinical signs suggesting invasion, use antibacterials with good systemic diffusion [EU-SmPC, translated].",
    adult: [{ ind: "Acute diarrhoea", text: "200 mg QDS ≤ 7 days.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Contraindicated." }] }
});

FDB_M("otilonium-bromide", {
  inn: "Otilonium bromide", atc: "A03AB06", cls: "Quaternary ammonium antispasmodic (gut-selective)",
  linked: ["mebeverine", "dicycloverine"],
  forms: ["Film-coated tablets 40 mg (Spasmomen; 28 mg lactose) [EU-SmPC]."],
  moa: "Spasmolytic acting on colonic smooth muscle [EU-SmPC].",
  pk: ["Very poorly absorbed after oral dosing — acts mainly in the gut; no dose change in renal or hepatic impairment [EU-SmPC]."],
  ind: { adult: ["Colonic spasm, as in irritable bowel syndrome [EU-SmPC]."], paed: ["Not recommended under 18 years [EU-SmPC]."] },
  adult: [["IBS / colonic spasm", "40 mg 2–3 times a day with half a glass of water; usual course 4 weeks [EU-SmPC]."]],
  paed: { tiers: ["Not recommended under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No adjustment [EU-SmPC].", hepatic: "No adjustment [EU-SmPC].", preg: "Prefer to avoid; in pregnancy and breast-feeding only if absolutely necessary [EU-SmPC].", other: "No interaction studies [EU-SmPC]." },
  tox: { human: "No overdose symptoms expected [EU-SmPC].", animal: "Practically non-toxic at many times the usual dose in animals [EU-SmPC].", manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; intestinal obstruction [EU-SmPC]."],
  ae: { common: ["Uncommon headache, dizziness, dry mouth, nausea, vomiting, upper abdominal pain, itching, redness, fatigue [EU-SmPC]."], serious: ["Hypersensitivity (urticaria, angioedema) [EU-SmPC]"] },
  monitor: ["Caution in glaucoma, prostatic enlargement, pyloric stenosis [EU-SmPC].", "Not for continuous use without medical advice [EU-SmPC]."],
  local: notBT("Mebeverine and dicycloverine are common alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "otilonium-bromide", indication_id: "ibs", label: "IBS — 40 mg two or three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 40, max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 40, unit: "mg" }], rounding: "Whole tablet", flags: ["2–3 times daily by severity", "Usual course 4 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Spasmomen 40 mg comprimés pelliculés (Belgium, FAMHP SmPC, revision Oct 2024) — translated from French", "https://app.fagg-afmps.be/pharma-status/api/files/62bc7eca1e5c015ab3085f7e", "Federal Agency for Medicines and Health Products, Belgium"), NEML_SRC],
  dose: { tagline: "Gut-selective antispasmodic for irritable bowel syndrome — 40 mg two or three times daily.",
    cautionTitle: "Antispasmodic cautions",
    caution: "As with other spasmolytics, caution is recommended, and the dose may need adjusting, in patients on many medicines and those with glaucoma, prostatic hypertrophy or pyloric stenosis. Not recommended for continuous use except on medical advice [EU-SmPC, translated].",
    adult: [{ ind: "IBS", text: "40 mg BD–TDS.", calc: ["ibs"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("mequitazine", {
  inn: "Mequitazine", atc: "R06AD07", cls: "Phenothiazine H1 antihistamine (low-sedating at 5 mg)",
  linked: ["promethazine", "cetirizine"],
  forms: ["Syrup 1.25 mg per 2.5 mL spoon (0.5 mg/mL) [EU-SmPC].", "Tablets 5 mg and 10 mg [EU-SmPC]."],
  moa: "Phenothiazine H1 antagonist; less sedating than other first-generation antihistamines at 5 mg but sedating at 10 mg (narrow margin); anticholinergic [EU-SmPC].",
  pk: ["Rapid absorption; large volume of distribution [EU-SmPC].", "Metabolised by CYP2D6 and CYP3A4 — the levo-enantiomer accumulates in poor CYP2D6 metabolisers [EU-SmPC]."],
  ind: { adult: ["Allergic rhinitis (seasonal or perennial), conjunctivitis, urticaria [EU-SmPC]."], paed: ["Children from 2 years [EU-SmPC]."] },
  adult: [["Adults and adolescents ≥ 12 y and > 40 kg", "10 mg a day (8 spoons of syrup) in one or two doses; evening doses preferred if sedated [EU-SmPC]."]],
  paed: { tiers: ["Under 12 y / under 40 kg: 1.25 mg per 5 kg per day (0.25 mg/kg/day) in one or two doses [EU-SmPC].", "10–20 kg: 2.5–5 mg/day; 20–30 kg: 5–7.5 mg/day; 30–40 kg: 7.5–10 mg/day [EU-SmPC].", "Under 2 years: contraindicated [EU-SmPC]."], transition: "Adult dose from 12 y and > 40 kg.", calcNote: "Weight-based child calculator; fixed adult dose." },
  adj: { hepatic: "Severe hepatic impairment: caution (accumulation) [EU-SmPC].", preg: "Not recommended in pregnancy; contraindicated while breast-feeding [EU-SmPC].", other: "Contraindicated with QT-prolonging drugs; avoid strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion, duloxetine, terbinafine, cinacalcet), alcohol, sodium oxybate, methadone and some antimalarials [EU-SmPC]." },
  tox: { human: "Convulsions (especially children), reduced consciousness, coma; QT risk [EU-SmPC].", animal: LD, manage: "Specialist symptomatic care with cardiac monitoring incl. QT for 48 h [EU-SmPC]." },
  contra: ["Hypersensitivity; children under 2; congenital or acquired long QT, hypokalaemia, significant bradycardia; QT-prolonging drugs; past phenothiazine agranulocytosis; angle-closure glaucoma risk; urinary retention from prostate disease; breast-feeding [EU-SmPC]."],
  ae: { common: ["Sedation (more at start), dry mouth, constipation, blurred accommodation [EU-SmPC]."], serious: ["QT prolongation / torsades de pointes [EU-SmPC]", "Agranulocytosis (phenothiazine class) [EU-SmPC]", "Confusion and hallucinations in the elderly; urinary retention; anaphylaxis [EU-SmPC]"] },
  monitor: ["Caution beyond 10 days (levomequitazine accumulation) [EU-SmPC].", "Fever or infection on treatment — check blood count [EU-SmPC].", "Epilepsy — lowers seizure threshold [EU-SmPC]."],
  local: notBT("Cetirizine is the usual non-sedating option [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "mequitazine", indication_id: "adult", label: "Allergic rhinitis / urticaria — 5 mg twice daily (≥ 12 y and > 40 kg)", route: "PO", population: pop(144, null, 40, null),
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }, { form: "syrup", strength: 0.5, unit: "mg/mL" }], rounding: "Whole tablet or 2.5 mL spoons", flags: ["Or 10 mg once at night", "Contraindicated with QT-prolonging drugs", "Caution beyond 10 days"], sources: ["EU-SmPC"] },
    { drug: "mequitazine", indication_id: "child", label: "Child 2–12 y (< 40 kg) — 0.25 mg/kg/day in 1–2 doses", route: "PO", population: pop(24, 144, 10, 40),
      basis: "mg_per_kg", dose: { value: 0.125, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 5, max_daily: 10, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "syrup", strength: 0.5, unit: "mg/mL" }], rounding: "Nearest 2.5 mL spoon (1 spoon per 5 kg per day)", flags: ["Never under 2 years", "Sedation — prefer evening doses"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Primalan, sirop (France, ANSM RCP R0419725) — translated from French", "https://agence-prd.ansm.sante.fr/php/ecodex/rcp/R0419725.htm", ANSM), NEML_SRC],
  dose: { tagline: "Phenothiazine antihistamine for rhinitis and urticaria — 10 mg a day in adults; QT and CYP2D6 cautions.",
    cautionTitle: "QT prolongation",
    caution: "PRIMALAN is a racemate whose levo-enantiomer (levomequitazine) showed, in a dedicated ECG study, significant QT prolongation, particularly in CYP2D6 poor metabolisers. Use beyond ten days should therefore be cautious because of the risk of accumulation of the L-enantiomer [EU-SmPC, translated].",
    adult: [{ ind: "Allergy", text: "10 mg/day in 1–2 doses.", calc: ["adult"] }],
    child: [{ ind: "2–12 y, < 40 kg", text: "0.25 mg/kg/day.", calc: ["child"] }, { ind: "< 2 y", text: "Contraindicated." }] }
});

FDB_M("alizapride", {
  inn: "Alizapride (hydrochloride)", atc: "A03FA05", cls: "Benzamide antiemetic (D2 antagonist)",
  linked: ["metoclopramide", "ondansetron", "domperidone"],
  forms: ["Injection 50 mg/2 mL (Plitican) — French marketing stopped 2026; tablets withdrawn 2019 [EU-SmPC]."],
  moa: "Benzamide antiemetic of the neuroleptic class with very weak central neuroleptic action and no cholinergic action [EU-SmPC].",
  pk: ["Bioavailability 70–87% by form; half-life ~3 h; excreted mainly unchanged in urine [EU-SmPC]."],
  ind: { adult: ["Prevention and treatment of chemotherapy-induced nausea and vomiting — adults only [EU-SmPC]."], paed: ["Efficacy not established; adults only since 2019 [EU-SmPC]."] },
  adult: [["Chemotherapy nausea", "2–5 mg/kg per 24 h IM or IV, by emetogenicity, in at least two doses — one 30 min before chemotherapy, one 4–8 h after [EU-SmPC]."], ["High-dose protocols", "Up to 20 mg/kg/day: give as 5 × 15-minute infusions in 5% glucose, 2 h apart; ≤ 4500 mg per cycle; ≤ 1 week [EU-SmPC]."]],
  paed: { tiers: ["Not established — adults only [EU-SmPC]."], transition: "Adults.", calcNote: "Weight-based adult calculator (2–5 mg/kg/day)." },
  adj: { renal: "CrCl < 50 mL/min: 50% of the daily dose; < 10 mL/min: 25% [EU-SmPC].", preg: "Contraindicated in pregnancy; caution in breast-feeding [EU-SmPC].", other: "Contraindicated with levodopa and dopamine agonists; avoid alcohol; lithium — neuroleptic malignant/lithium toxicity risk; additive hypotension with antihypertensives and nitrates [EU-SmPC]." },
  tox: { human: "Extrapyramidal symptoms, somnolence, severe hypotension [EU-SmPC].", animal: LD, manage: "Benzodiazepines and/or anticholinergic antiparkinsonian drugs for extrapyramidal effects; support BP [EU-SmPC]." },
  contra: ["Hypersensitivity; prior neuroleptic tardive dyskinesia; known or suspected phaeochromocytoma; with levodopa or dopamine agonists; pregnancy [EU-SmPC]."],
  ae: { common: ["Somnolence, dizziness, headache, insomnia, diarrhoea; flushing with IV use [EU-SmPC]."], serious: ["Acute dystonia (young adults, even after one dose); tardive dyskinesia on long courses [EU-SmPC]", "Seizures with IM/IV use; neuroleptic malignant syndrome [EU-SmPC]", "Severe hypotension with fast or high-dose IV; hyperprolactinaemia [EU-SmPC]"] },
  monitor: ["Blood pressure during IV dosing, especially elderly and cardiac patients [EU-SmPC].", "Seizure risk in epilepsy; stop at once for hyperthermia/rigidity [EU-SmPC]."],
  local: notBT("Ondansetron and metoclopramide are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "alizapride", indication_id: "cinv", label: "Chemotherapy nausea — 2–5 mg/kg/day IV/IM in ≥ 2 doses (adult; shown at 2.5 mg/kg per dose)", route: "IV/IM", population: ADULT,
      basis: "mg_per_kg", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 250, max_daily: 500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 25, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", renal_note: "CrCl < 50: halve the daily dose; < 10: one quarter.", flags: ["First dose 30 min before chemotherapy, second 4–8 h after", "Up to 20 mg/kg/day in some protocols — specialist use", "Max 1 week; ≤ 4500 mg per cycle"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Plitican, solution injectable (France, ANSM RCP, updated 1 Jul 2023) — translated from French", "https://base-donnees-publique.medicaments.gouv.fr/medicament/68650684/extrait", ANSM), NEML_SRC],
  dose: { tagline: "Benzamide antiemetic for chemotherapy nausea — 2–5 mg/kg a day IV or IM, adults only.",
    cautionTitle: "Hypotension and extrapyramidal effects",
    caution: "With IV injection, severe hypotension is possible, particularly with high doses and/or too rapid injection ... Extrapyramidal symptoms may occur, particularly in young adults, even after a single dose: acute dystonias with facial spasm, involuntary movements, torticollis [EU-SmPC, translated].",
    adult: [{ ind: "Chemotherapy nausea", text: "2–5 mg/kg/day in ≥ 2 doses.", calc: ["cinv"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
