/* Clinical Disease Guide — Drug monograph database, batch FX-142 (14 Dec 2026): gemeprost, josamycin, kaolin, lysozyme, omoconazole.
   No US/UK labels. Sources: current French RCPs from the BDPM (ANSM public database, updated 30/11/2026), translated from French
   (tag EU-SmPC); digests in _work/research/intl2/. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-142 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];

FDB_M("gemeprost", {
  inn: "Gemeprost (CERVAGEME)", atc: "G02AD03", cls: "Prostaglandin E1 analogue (vaginal pessary) — cervical ripening / uterine evacuation",
  linked: ["misoprostol", "mifepristone", "dinoprostone"],
  forms: ["Vaginal pessary (ovule) 1 mg [EU-SmPC]."],
  moa: "PGE1 analogue that softens and dilates the cervix and stimulates uterine contractions [EU-SmPC].",
  pk: ["Warm pessaries in the closed pack for a few minutes at room temperature before use [EU-SmPC]."],
  ind: { adult: ["Gynaecology: cervical preparation before intrauterine procedures [EU-SmPC].", "First trimester: cervical preparation before surgical termination, retained products after termination, miscarriage [EU-SmPC].", "Second trimester: evacuation of the uterus in ruptured membranes, fetal death in utero, therapeutic termination [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["First trimester / gynaecology", "1 pessary in the posterior vaginal fornix 3 hours before the procedure [EU-SmPC]."], ["Second trimester", "1 pessary every 6 hours until expulsion, maximum 5 pessaries; if no sign of imminent expulsion 30 hours after the first, use another method [EU-SmPC]."], ["Pregnancy continuing?", "Because fetal effects are unknown, termination must be verified/completed once a pessary has been inserted [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "Fixed doses." },
  adj: { other: "Most uterine ruptures followed failure to respect the 6-hour interval and/or the 5 mg maximum in 30 hours [EU-SmPC]." },
  tox: { human: "No overdose reported; toxic dose not established; overdose with other PGE1 analogues: hyperthermia among other effects [EU-SmPC].", animal: LD, manage: "Supportive; monitor uterine tone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to gemeprost or prostaglandins [EU-SmPC].", "Decompensated heart failure, severe hypertension [EU-SmPC].", "Vascular (especially coronary) history [EU-SmPC].", "Obstetric: induction of labour at term and other obstetric contraindications listed in the RCP [EU-SmPC]."],
  ae: { common: ["Painful uterine contractions (respond to antispasmodics/analgesics), bleeding, diarrhoea, nausea, vomiting [EU-SmPC].", "Vagal symptoms: flushing, chills, headache, dizziness; fever in some [EU-SmPC]."], serious: ["Uterine rupture [EU-SmPC]", "Coronary spasm leading to myocardial infarction [EU-SmPC]", "Anaphylaxis, angioedema [EU-SmPC]"] },
  monitor: ["Uterine tone and pain, blood loss, blood pressure [EU-SmPC; UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Misoprostol (with mifepristone where permitted) is the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("CERVAGEME 1 mg, ovule (France)", "63857729"), NEML_SRC],
  dose: { tagline: "Vaginal PGE1 pessary — 1 mg 3 h before first-trimester procedures; 1 mg 6-hourly (max 5) for second-trimester evacuation.",
    cautionTitle: "Uterine rupture and coronary spasm",
    caution: "Respect at least 6 hours between pessaries and a maximum of 5 mg in 30 hours — most uterine ruptures followed breaches of these limits. Coronary spasm with myocardial infarction has been reported; contraindicated with coronary or vascular history [EU-SmPC, translated].",
    adult: [{ ind: "1st trimester", text: "1 mg PV 3 h before procedure." }, { ind: "2nd trimester", text: "1 mg PV 6-hourly, max 5." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("josamycin", {
  inn: "Josamycin (JOSACINE)", atc: "J01FA07", cls: "Macrolide antibiotic (16-membered)",
  linked: ["erythromycin", "azithromycin", "clarithromycin"],
  forms: ["Dispersible tablets 1000 mg; also 500 mg tablets and granules for oral suspension 125/250/500 mg per 5 mL (France) [EU-SmPC]."],
  moa: "Macrolide — inhibits bacterial protein synthesis [EU-SmPC].",
  pk: ["Disperse tablets in water and shake before swallowing [EU-SmPC]."],
  ind: { adult: ["Documented group A streptococcal tonsillitis when β-lactams cannot be used [EU-SmPC].", "Acute sinusitis (when β-lactam impossible), superinfected acute bronchitis, exacerbations of chronic bronchitis [EU-SmPC].", "Community pneumonia without risk factors or severity and not suggesting pneumococcus; atypical pneumonia at any severity [EU-SmPC].", "Mild skin infections (impetigo, ecthyma, erysipelas, erythrasma), dental infections, non-gonococcal genital infections [EU-SmPC].", "Prophylaxis of rheumatic fever relapse in β-lactam allergy [EU-SmPC]."], paed: ["Granule presentations exist for children; 1 g tablet only > 40 kg [EU-SmPC]."] },
  adult: [["Usual (adults and children > 40 kg)", "1–2 g/day in 2 divided doses (½–1 × 1 g tablet morning and evening) [EU-SmPC]."], ["Streptococcal tonsillitis", "2 g/day: 1 g morning and 1 g evening for 5 days [EU-SmPC]."]],
  paed: { tiers: ["> 40 kg: adult dose [EU-SmPC].", "< 40 kg: use the paediatric granule presentations — weight-based dose not read [NEP]."], transition: "40 kg.", calcNote: "No child calculator (paediatric RCP not read)." },
  adj: { preg: "Avoid in pregnancy unless needed (animal toxicity at high doses) [EU-SmPC].", other: "Macrolides pass into breast milk; amounts are low relative to paediatric doses [EU-SmPC]." },
  tox: { human: "Gastrointestinal upset (nausea, diarrhoea) [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["See RCP section 4.3 (not read in full) — macrolide hypersensitivity expected [NEP]."],
  ae: { common: ["Nausea, vomiting, epigastric pain, diarrhoea, abdominal pain [EU-SmPC]."], serious: ["Arrhythmia [EU-SmPC]", "Pseudomembranous colitis [EU-SmPC]", "Stevens–Johnson syndrome, toxic epidermal necrolysis, bullous dermatosis, erythema multiforme [EU-SmPC]", "Anaphylaxis, angioedema, serum sickness [EU-SmPC]", "Cholestatic or cytolytic hepatitis [EU-SmPC]", "Purpura, vasculitis [EU-SmPC]"] },
  monitor: ["Clinical response; interactions with CYP3A4 substrates expected (macrolide class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Azithromycin and erythromycin are the listed macrolides [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("JOSACINE 1000 mg, comprimé dispersible (France)", "60212424"), NEML_SRC],
  dose: { tagline: "16-membered macrolide (France) — 1–2 g/day in 2 doses; strep throat 1 g twice daily for 5 days.",
    adult: [{ ind: "Usual", text: "1–2 g/day in 2 doses." }, { ind: "Strep tonsillitis", text: "1 g twice daily × 5 days." }],
    child: [{ ind: "> 40 kg", text: "Adult dose." }, { ind: "< 40 kg", text: "Paediatric granules (dose not read)." }] }
});

FDB_M("kaolin", {
  inn: "Kaolin (heavy) — in antacid combination GASTROPAX", atc: "A07BC02", cls: "Adsorbent clay (antidiarrhoeal/antacid combinations)",
  linked: ["calcium-carbonate"],
  forms: ["Powder for oral suspension: calcium carbonate 20 g, magnesium trisilicate and heavy kaolin per 100 g (GASTROPAX) [EU-SmPC]."],
  moa: "Combination antacid — one teaspoon neutralises 56 mEq H⁺; kaolin is an adsorbent clay (aluminium silicate) [EU-SmPC].",
  pk: ["Pharmacokinetics not documented [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of pain in oesophageal, gastric and duodenal disorders in adults [EU-SmPC]."], paed: ["Must not be used in children [EU-SmPC]."] },
  adult: [["Dyspepsia pain", "1 teaspoon (4 g) in a glass of water when pain occurs; max 6 doses/day; usually ≤ 10 days [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated in children [EU-SmPC]."], transition: "Adults only.", calcNote: "No calculator." },
  adj: { renal: "Contraindicated in severe renal impairment; in renal impairment/dialysis, consider aluminium and magnesium content and monitor calcium — prolonged high doses risk encephalopathy, dementia, microcytic anaemia, worsening dialysis osteomalacia [EU-SmPC].", preg: "Not recommended in pregnancy or breastfeeding; kaolin can chelate iron [EU-SmPC].", other: "Antacids reduce absorption of many oral drugs — separate doses; avoid with raltegravir; sodium 164 mg per teaspoon [EU-SmPC]." },
  tox: { human: "Overdose: not applicable per RCP [EU-SmPC].", animal: LD, manage: "—" },
  contra: ["Hypersensitivity [EU-SmPC].", "Children [EU-SmPC].", "Severe renal impairment [EU-SmPC].", "Hypercalcaemia [EU-SmPC]."],
  ae: { common: ["Diarrhoea or constipation [EU-SmPC]."], serious: ["Hypercalcaemia, kidney stones, renal failure with prolonged high doses (calcium) [EU-SmPC]", "Iron-deficiency anaemia and phosphate depletion with prolonged/high-dose kaolin [EU-SmPC]"] },
  monitor: ["Calcium in renal impairment [EU-SmPC]."],
  local: notBT("Listed antacids (aluminium/magnesium hydroxide) and omeprazole [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("GASTROPAX, poudre pour solution buvable (France)", "66679160"), NEML_SRC],
  dose: { tagline: "Adsorbent clay in an antacid powder — 1 teaspoon when painful, max 6/day, ≤ 10 days; adults only.",
    adult: [{ ind: "Dyspepsia", text: "1 tsp (4 g) in water PRN, max 6/day." }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("lysozyme", {
  inn: "Lysozyme (hydrochloride) — with cetylpyridinium in throat lozenges (LYSOPAÏNE)", atc: "D06BB07", cls: "Enzyme (egg-white muramidase) — local antibacterial in throat lozenges",
  linked: ["cetylpyridinium"],
  forms: ["Lozenges: cetylpyridinium chloride 1.5 mg + lysozyme hydrochloride (sorbitol-sweetened) [EU-SmPC]."],
  moa: "Bacteriolytic enzyme; the combination is active against Staphylococcus aureus in vitro (35 °C, 15 minutes' contact) [EU-SmPC].",
  pk: ["Not applicable [EU-SmPC]."],
  ind: { adult: ["Local adjunct treatment of mild sore throat without fever, adults and children > 6 years [EU-SmPC]."], paed: ["From 6 years [EU-SmPC]."] },
  adult: [["Mild sore throat", "3–6 lozenges per day, dissolved slowly, at least 2 hours apart; no longer than 5 days [EU-SmPC]."]],
  paed: { tiers: ["> 6 years: as adults [EU-SmPC].", "< 6 years: contraindicated [EU-SmPC]."], transition: "—", calcNote: "Fixed dose." },
  adj: { preg: "Not recommended in pregnancy [EU-SmPC].", other: "Contains about 1.4 g sorbitol per lozenge — not for hereditary fructose intolerance; mild laxative effect [EU-SmPC]." },
  tox: { human: "Insufficient overdose data [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children < 6 years [EU-SmPC].", "Hypersensitivity, including lysozyme or egg allergy [EU-SmPC]."],
  ae: { common: ["Frequency unknown [EU-SmPC]."], serious: ["Allergic reactions (allergic oedema, rash, urticaria) [EU-SmPC]"] },
  monitor: ["Reassess if symptoms last > 5 days or fever appears [EU-SmPC]."],
  local: notBT("Salt-water gargles and paracetamol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("LYSOPAÏNE cétylpyridinium lysozyme citron gingembre sans sucre, comprimé à sucer (France)", "62466236"), NEML_SRC],
  dose: { tagline: "Egg-white enzyme in antiseptic throat lozenges — 3–6/day, ≥ 2 h apart, ≤ 5 days; not in egg allergy.",
    adult: [{ ind: "Mild sore throat", text: "3–6 lozenges/day, ≥ 2 h apart, ≤ 5 days." }],
    child: [{ ind: "> 6 y", text: "As adults." }] }
});

FDB_M("omoconazole", {
  inn: "Omoconazole (nitrate; FONGAMIL)", atc: "D01AC13", cls: "Imidazole antifungal (topical)",
  linked: ["clotrimazole", "miconazole", "econazole", "ketoconazole"],
  forms: ["Cream 1%, cutaneous solution 1%, cutaneous powder 1% [EU-SmPC]."],
  moa: "Imidazole antifungal active against Candida and dermatophytes [EU-SmPC].",
  pk: ["Low absorption through healthy skin — systemic effects practically excluded [EU-SmPC]."],
  ind: { adult: ["Candidosis: intertrigo (genitocrural, anal, perianal, others), perlèche, vulvitis, balanitis [EU-SmPC].", "Dermatophytosis: tinea corporis, tinea cruris, athlete's foot, kerion [EU-SmPC].", "Pityriasis versicolor [EU-SmPC]."], paed: ["No paediatric data [EU-SmPC]."] },
  adult: [["All indications", "Apply once daily with gentle massage until fully absorbed; continue until lesions have fully cleared [EU-SmPC]."], ["Minimum duration", "Non-macerated fold candidosis 2–4 weeks; mucosal (anitis, balanitis, perlèche) 3 weeks; tinea corporis 2–3 weeks; toe-web intertrigo 2–6 weeks; tinea cruris 2–3 weeks; kerion 4–6 weeks; pityriasis versicolor 3 weeks [EU-SmPC]."]],
  paed: { tiers: ["No data [EU-SmPC]."], transition: "—", calcNote: "Topical." },
  adj: { preg: "Skin use possible in pregnancy and breastfeeding; caution on mucosa; do not apply to the breasts while breastfeeding [EU-SmPC].", other: "Caution on broken skin, large areas and in infants (occlusion under nappies) [EU-SmPC]." },
  tox: { human: "No overdose reported; excess use worsens irritation and erythema [EU-SmPC].", animal: LD, manage: "Stop and wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Local burning, irritation, erythema [EU-SmPC]."], serious: [] },
  monitor: ["Clinical clearance [EU-SmPC]."],
  local: notBT("Clotrimazole or miconazole cream are the listed topical azoles [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("FONGAMIL 1%, crème (France)", "65932917"), NEML_SRC],
  dose: { tagline: "Once-daily topical imidazole for candida, tinea and pityriasis versicolor — 2–6 weeks by site.",
    adult: [{ ind: "Skin/mucosal mycoses", text: "Apply once daily until cleared (2–6 weeks)." }],
    child: [{ ind: "—", text: "No data." }] }
});

})();
