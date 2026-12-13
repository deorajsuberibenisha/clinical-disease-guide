/* Clinical Disease Guide — Drug monograph database, batch FX-146 (14 Dec 2026): valerian root, ivy leaf, ketazolam, algeldrate,
   alginic acid. Sources: current Spanish fichas técnicas (CIMA, AEMPS) translated from Spanish (tag EU-SmPC; _work/research/intl2/);
   French RCP (BDPM) for alginate; PubChem and Europe PMC abstracts for algeldrate (_work/research/). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-146 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const CIMA = (t, nreg) => ["EU-SmPC", t + " — ficha técnica translated from Spanish — CIMA (AEMPS), accessed 14 Dec 2026", "https://cima.aemps.es/cima/dochtml/ft/" + nreg + "/FT_" + nreg + ".html"];
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("valerianae-radix", {
  inn: "Valerian root (Valeriana officinalis L., radix; VALDISPERT)", atc: "N05CM09", cls: "Herbal sedative / hypnotic",
  linked: ["lavandulae-aetheroleum"],
  forms: ["Coated tablets 125 mg dry root extract (VALDISPERT) [EU-SmPC]."],
  moa: "Sedative effects confirmed in preclinical and controlled clinical studies; mechanism not established [EU-SmPC].",
  pk: ["No data [EU-SmPC].", "Effect builds gradually — not suitable for acute nervousness or insomnia [EU-SmPC]."],
  ind: { adult: ["Relief of mild nervous tension and sleep disorders [EU-SmPC]."], paed: ["From 12 years; not recommended under 12 [EU-SmPC]."] },
  adult: [["Nervousness (> 12 y, adults, elderly)", "1–3 tablets 3 times daily [EU-SmPC]."], ["Sleep disorders", "2 tablets 30–60 minutes before bed; 1 extra tablet in the afternoon if needed [EU-SmPC]."], ["Duration", "2–4 weeks for optimal effect; see a doctor if symptoms persist or worsen after 2 weeks [EU-SmPC]."]],
  paed: { tiers: ["> 12 years: adult dose [EU-SmPC].", "< 12 years: not recommended [EU-SmPC]."], transition: "12 years.", calcNote: "Fixed dose." },
  adj: { preg: "Not recommended in pregnancy or breastfeeding (no data) [EU-SmPC].", other: "Can enhance other CNS depressants and alcohol; may cause drowsiness — caution driving [EU-SmPC]." },
  tox: { human: "About 20 g of valerian root caused benign symptoms (fatigue, abdominal cramps, chest tightness, dizziness, hand tremor, mydriasis) that resolved within 24 h [EU-SmPC].", animal: "Low toxicity in rodents (acute and 4–8-week repeat-dose studies) [EU-SmPC].", manage: "Observation and supportive care [EU-SmPC]." },
  contra: ["Hypersensitivity to valerian root extract [EU-SmPC]."],
  ae: { common: ["Rare; most often migraine and GI symptoms (nausea, abdominal cramps) — frequency unknown [EU-SmPC]."], serious: [] },
  monitor: ["Review at 2 weeks [EU-SmPC]."],
  local: notBT("Sleep hygiene first [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [CIMA("VALDISPERT 125 mg comprimidos recubiertos (Spain)", "66139"), NEML_SRC],
  dose: { tagline: "Herbal sedative — sleep: 2 tablets 30–60 min before bed; nerves: 1–3 tablets 3×/day; 2–4 weeks.",
    adult: [{ ind: "Insomnia", text: "2 × 125 mg 30–60 min before bed." }, { ind: "Nervous tension", text: "1–3 tablets 3×/day." }],
    child: [{ ind: "> 12 y", text: "Adult dose." }] }
});

FDB_M("hederae-helicis-folium", {
  inn: "Ivy leaf dry extract (Hedera helix L., folium; HEDETUS)", atc: "R05CA12", cls: "Herbal expectorant",
  linked: ["guaifenesin", "bromhexine"],
  forms: ["Oral liquid 5.4 mg/mL dry ivy-leaf extract, with measuring cup [EU-SmPC]."],
  moa: "Mechanism unknown [EU-SmPC].",
  pk: ["No pharmacokinetic data [EU-SmPC]."],
  ind: { adult: ["Expectorant in productive cough — adults, adolescents and children > 2 years [EU-SmPC]."], paed: ["From 2 years [EU-SmPC]."] },
  adult: [["Productive cough (adults, adolescents, elderly)", "5 mL 2–3 times daily (54–81 mg extract) [EU-SmPC]."], ["Duration", "As short as possible; see a doctor if symptoms persist > 5 days or worsen [EU-SmPC]."]],
  paed: { tiers: ["6–11 years: 5 mL twice daily (54 mg) [EU-SmPC].", "2–5 years: 2.5 mL twice daily (27 mg); persistent/recurrent cough at 2–4 years needs a medical diagnosis first [EU-SmPC].", "< 2 years: contraindicated (respiratory symptoms may worsen) [EU-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Fixed volumes." },
  adj: { preg: "Not recommended in pregnancy or breastfeeding [EU-SmPC].", other: "Not with opioid antitussives (codeine, dextromethorphan) without advice; caution with gastritis or gastric ulcer; sorbitol 292.6 mg/mL [EU-SmPC]." },
  tox: { human: "Nausea, vomiting, diarrhoea, nervousness; a child under 4 developed aggression and diarrhoea after accidental ingestion equal to 1.8 g of plant substance [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to ivy, other Araliaceae or excipients [EU-SmPC].", "Children < 2 years [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, diarrhoea (frequency unknown) [EU-SmPC]."], serious: ["Allergic reactions: urticaria, rash, dyspnoea [EU-SmPC]"] },
  monitor: ["Seek review with breathlessness, fever or purulent sputum [EU-SmPC]."],
  local: notBT("Fluids and honey (> 1 year); treat the cause [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [CIMA("HEDETUS 5,4 mg/ml jarabe (Spain)", "81073"), NEML_SRC],
  dose: { tagline: "Herbal expectorant syrup — adults 5 mL 2–3×/day; 6–11 y 5 mL twice; 2–5 y 2.5 mL twice; not < 2 y.",
    adult: [{ ind: "Productive cough", text: "5 mL 2–3×/day." }],
    child: [{ ind: "6–11 y", text: "5 mL twice daily." }, { ind: "2–5 y", text: "2.5 mL twice daily." }, { ind: "< 2 y", text: "Contraindicated." }] }
});

FDB_M("ketazolam", {
  inn: "Ketazolam (SEDOTIME)", atc: "N05BA10", cls: "Long-acting benzodiazepine (anxiolytic, muscle relaxant)",
  linked: ["diazepam", "clonazepam", "lorazepam", "flumazenil"],
  forms: ["Hard capsules 15 mg, 30 mg, 45 mg (SEDOTIME) [EU-SmPC]."],
  moa: "Benzodiazepine with anxiolytic, sedative-hypnotic, muscle-relaxant and anticonvulsant actions [EU-SmPC].",
  pk: ["Well absorbed; rapidly demethylated to active N-desmethyl metabolites; a small fraction becomes diazepam [EU-SmPC]."],
  ind: { adult: ["Pathological anxiety not controlled by non-drug treatment, only when severe, disabling or causing marked distress [EU-SmPC].", "Spasticity after stroke, spinal trauma, cervical syndrome, encephalitic rigidity [EU-SmPC]."], paed: ["No data to justify use in children [EU-SmPC]."] },
  adult: [["Anxiety", "Start 15 mg once daily; usual 15–60 mg every 24 h; 30 mg at bedtime is often effective [EU-SmPC]."], ["Elderly", "Start 15 mg daily; adjust to need and tolerance [EU-SmPC]."], ["Duration", "Shortest possible; total ≤ 8–12 weeks including taper [EU-SmPC]."], ["Administration", "Swallow capsules whole; usually one bedtime dose [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Adapt dose to avoid marked sedation [EU-SmPC].", hepatic: "Contraindicated in severe hepatic impairment; adapt dose otherwise [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding; late-pregnancy/labour exposure causes neonatal hypothermia, hypotonia, respiratory depression [EU-SmPC].", other: "Tolerance, dependence, rebound and withdrawal; avoid alcohol and other CNS depressants [EU-SmPC]." },
  tox: { human: "Rarely life-threatening alone; with other depressants (including alcohol): drowsiness to coma, ataxia, hypotonia, hypotension, respiratory depression, very rarely death [EU-SmPC].", animal: LD, manage: "Supportive; flumazenil may reverse benzodiazepine effects [EU-SmPC; UNVERIFIED-KNOWLEDGE]." },
  contra: ["Myasthenia gravis [EU-SmPC].", "Benzodiazepine hypersensitivity [EU-SmPC].", "Severe respiratory insufficiency; sleep apnoea [EU-SmPC].", "Severe hepatic insufficiency [EU-SmPC].", "Pregnancy, breastfeeding [EU-SmPC]."],
  ae: { common: ["Drowsiness, blunted emotions, reduced alertness, confusion, fatigue, headache, dizziness, muscle weakness, ataxia, diplopia — mostly at start [EU-SmPC]."], serious: ["Anterograde amnesia [EU-SmPC]", "Unmasking of depression [EU-SmPC]", "Paradoxical reactions: agitation, aggression, delusions [EU-SmPC]", "Falls and fractures, especially elderly or with alcohol [EU-SmPC]", "Dependence and withdrawal [EU-SmPC]"] },
  monitor: ["Regular review of need; taper gradually [EU-SmPC]."],
  local: notBT("Diazepam is the listed benzodiazepine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [CIMA("SEDOTIME 15 mg cápsulas duras (Spain)", "56235"), NEML_SRC],
  dose: { tagline: "Long-acting benzodiazepine (Spain) — 15–60 mg once daily, often 30 mg at night; ≤ 8–12 weeks.",
    cautionTitle: "Dependence and CNS depression",
    caution: "Limit duration (≤ 8–12 weeks including taper); dependence and withdrawal can occur. Combined with alcohol or other CNS depressants, overdose can cause respiratory depression and coma [EU-SmPC, translated].",
    adult: [{ ind: "Anxiety", text: "15 mg at night → 15–60 mg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("algeldrate", {
  inn: "Algeldrate (aluminium hydroxide gel)", atc: "A02AB02", cls: "Aluminium antacid",
  linked: ["aluminium-hydroxide", "magnesium-hydroxide"],
  forms: ["Antacid ingredient, usually combined with magnesium hydroxide [Lit]."],
  moa: "Neutralises gastric acid (MeSH: antacid; also an immunological adjuvant) [PubChem].",
  pk: ["Some aluminium is absorbed: serum aluminium rose in 7 of 8 volunteers 7 h after 6 g algeldrate, unlike hydrotalcite [Lit]."],
  ind: { adult: ["Antacid for dyspepsia (combination products) [Lit; PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Dyspepsia", "Not established — dose per national combination-product label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Aluminium accumulates in renal failure (class) [UNVERIFIED-KNOWLEDGE].", other: "Antacids reduce absorption of many drugs — separate doses (class) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Aluminium absorption demonstrated [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Constipation (aluminium class) [UNVERIFIED-KNOWLEDGE]."], serious: ["Aluminium accumulation in renal failure (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Aluminium/magnesium hydroxide suspension is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Algeldrate", 22721319, "MeSH, WHO ATC"), LIT("van der Voet GB, de Wolff FA. Intestinal absorption of aluminium from antacids: hydrotalcite vs algeldrate. J Toxicol Clin Toxicol 1986 (PMID 3573126)", "3573126"), LIT("Propst A, Propst T, Judmaier G. Ranitidine effervescent tablets vs magnesium hydroxide–aluminium oxide on intragastric acidity. Arzneimittelforschung 1996 (PMID 8767354)", "8767354"), NEML_SRC],
  dose: { tagline: "Aluminium hydroxide gel antacid — combination products; aluminium is partly absorbed.",
    adult: [{ ind: "Dyspepsia", text: "Per combination-product label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("alginic-acid", {
  inn: "Alginic acid / sodium alginate (with sodium bicarbonate — GAVISCON-type)", atc: "A02BX13", cls: "Alginate raft-forming anti-reflux agent",
  linked: ["omeprazole", "calcium-carbonate"],
  forms: ["Oral suspensions and tablets combining sodium alginate with sodium bicarbonate ± calcium carbonate (e.g. GAVISCON) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Forms a viscous raft on gastric contents that reduces reflux [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts locally [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Gastro-oesophageal reflux symptoms; in systemic sclerosis, alginate + PPI was not cost-effective vs standard care in Thailand unless much cheaper [Lit]."], paed: ["Not established in sources read [NEP]."] },
  adult: [["Reflux symptoms", "Not established in sources read — follow the product label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Sodium content matters in heart failure and renal impairment (class) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Antacids and omeprazole per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Foocharoen C, Kingkaew P, Teerawattananon Y, et al. Cost-effectiveness of alginic acid with PPI for GERD in systemic sclerosis. Int J Rheum Dis 2023 (PMID 37665078)", "37665078"), NEML_SRC],
  dose: { tagline: "Alginate raft-forming reflux remedy — dose per product label.",
    adult: [{ ind: "Reflux", text: "Per product label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
