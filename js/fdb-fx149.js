/* Clinical Disease Guide — Drug monograph database, batch FX-149 (14 Dec 2026): dichlorobenzyl alcohol, hyaluronic acid, oxprenolol,
   oxyphenbutazone, etretinate. Sources: current French RCPs (BDPM, ANSM, updated 30/11/2026) translated from French (tag EU-SmPC);
   PubChem (DrugBank/HSDB); Europe PMC abstracts (_work/research/). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-149 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP translated from French — " + BD, BU(cis)];
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("dichlorobenzyl-alcohol", {
  inn: "2,4-Dichlorobenzyl alcohol — with amylmetacresol in throat lozenges (e.g. STREPSILS)", atc: "R02AA03", cls: "Local oropharyngeal antiseptic",
  linked: ["chlorhexidine"],
  forms: ["Lozenges: amylmetacresol 0.6 mg + dichlorobenzyl alcohol 1.2 mg (France) [EU-SmPC]."],
  moa: "Local antiseptic combination (ATC R02AA20 for the combination) [EU-SmPC].",
  pk: ["Local action [EU-SmPC]."],
  ind: { adult: ["Mild sore throat without fever — adults and children > 6 years [EU-SmPC]."], paed: ["> 6 years [EU-SmPC]."] },
  adult: [["Sore throat (adults, children > 6 y)", "1 lozenge 3–6 times daily, 2–3 hours apart; maximum 6 per 24 h; suck slowly, do not chew or swallow, preferably between meals [EU-SmPC]."], ["Duration", "Not beyond 5 days (oral flora imbalance); see a doctor if symptoms last > 3 days or with fever [EU-SmPC]."]],
  paed: { tiers: ["> 6 years: as adults [EU-SmPC].", "< 6 years: contraindicated [EU-SmPC]."], transition: "—", calcNote: "Fixed dose." },
  adj: { preg: "Not advised in pregnancy or in women of childbearing potential without contraception (no data) [EU-SmPC].", other: "Contains maltitol and isomalt (mild laxative; fructose intolerance) and colouring E110 [EU-SmPC]." },
  tox: { human: "Overdose: no serious effect expected; GI discomfort [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Children < 6 years [EU-SmPC]."],
  ae: { common: ["Not listed beyond hypersensitivity [EU-SmPC]."], serious: ["Hypersensitivity: rash, angioedema, urticaria, bronchospasm, hypotension with syncope [EU-SmPC]"] },
  monitor: ["Review if fever or > 3 days [EU-SmPC]."],
  local: notBT("Warm saline gargles; paracetamol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("AMYLMETACRESOL/ALCOOL DICHLOROBENZYLIQUE VIATRIS CONSEIL 0,6 mg/1,2 mg, pastille (France)", "65179483"), NEML_SRC],
  dose: { tagline: "Antiseptic throat lozenge — 1 every 2–3 h, max 6/day, ≤ 5 days; not under 6 years.",
    adult: [{ ind: "Mild sore throat", text: "1 lozenge 3–6×/day (max 6)." }],
    child: [{ ind: "> 6 y", text: "As adults." }, { ind: "< 6 y", text: "Contraindicated." }] }
});

FDB_M("hyaluronic-acid", {
  inn: "Hyaluronic acid (sodium hyaluronate; intra-articular HYALGAN)", atc: "M09AX01", cls: "Intra-articular viscosupplement",
  linked: ["hyaluronidase", "triamcinolone"],
  forms: ["Pre-filled syringe 20 mg/2 mL sodium hyaluronate from rooster combs (HYALGAN) [EU-SmPC]. Also used in eye, nasal and skin products (other ATC codes) [NEP]."],
  moa: "Purified hyaluronic acid fraction — a natural polysaccharide of synovial fluid and connective tissue [EU-SmPC].",
  pk: ["See RCP 5.2 [NEP]."],
  ind: { adult: ["Symptomatic treatment of painful knee osteoarthritis with effusion [EU-SmPC]."], paed: ["Contraindicated < 16 years [EU-SmPC]."] },
  adult: [["Knee osteoarthritis", "One intra-articular injection of 20 mg/2 mL weekly, maximum 5 weeks; strict asepsis; aspirate before injecting to avoid a vessel [EU-SmPC]."]],
  paed: { tiers: ["< 16 years: contraindicated [EU-SmPC]."], transition: "Adults only.", calcNote: "Fixed dose." },
  adj: { preg: "Avoid in pregnancy (no human experience) and breastfeeding (no data); animal studies negative [EU-SmPC]." },
  tox: { human: "Overdose: not applicable [EU-SmPC].", animal: "Not embryotoxic or teratogenic in animals [EU-SmPC].", manage: "—" },
  contra: ["Hypersensitivity (including related substances) [EU-SmPC].", "Current anticoagulant treatment (haematoma risk) [EU-SmPC].", "Children < 16 years [EU-SmPC]."],
  ae: { common: ["Local pain, inflammation, joint effusion [EU-SmPC]."], serious: ["Fever, pseudo-anaphylactic reactions [EU-SmPC]", "Septic arthritis if asepsis fails [EU-SmPC]"] },
  monitor: ["Signs of joint infection [EU-SmPC]."],
  local: notBT("Paracetamol, topical/oral NSAIDs, exercise; intra-articular steroid by specialists [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("HYALGAN 20 mg/2 ml, solution injectable pour voie intra-articulaire (France)", "64052038"), NEML_SRC],
  dose: { tagline: "Knee viscosupplement — 20 mg intra-articular weekly for up to 5 weeks; not with anticoagulants.",
    adult: [{ ind: "Knee OA with effusion", text: "20 mg/2 mL IA weekly × ≤ 5." }],
    child: [{ ind: "< 16 y", text: "Contraindicated." }] }
});

FDB_M("oxprenolol", {
  inn: "Oxprenolol", atc: "C07AA02", cls: "Non-selective beta-blocker with intrinsic sympathomimetic activity",
  linked: ["propranolol", "atenolol", "alprenolol"],
  forms: ["No current US, French or Spanish label found (DailyMed, BDPM, CIMA searched 13–14 Dec 2026) [NEP]."],
  moa: "Competes with catecholamines at β1 receptors in heart and vascular smooth muscle (and β2), like propranolol [PubChem].",
  pk: ["Half-life 1–2 hours [PubChem]."],
  ind: { adult: ["Hypertension, angina, arrhythmias, anxiety [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension / angina", "Not established — no current label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Non-selective beta-blocker class cautions: asthma, bradycardia, heart block, decompensated heart failure [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Beta-blocker overdose (class): bradycardia, hypotension, heart block [UNVERIFIED-KNOWLEDGE].", animal: "S-oxprenolol 50 mg/kg/day reduced mortality in a rat cancer-cachexia model [Lit].", manage: "Atropine, glucagon, pacing (class) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Heart rate, BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Propranolol or atenolol [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxprenolol", 4631, "DrugBank"), LIT("Yuan L, Springer J, Palus S, et al. The atypical β-blocker S-oxprenolol reduces cachexia and improves survival in a rat cancer cachexia model. J Cachexia Sarcopenia Muscle 2023 (PMC9891926)", "PMC9891926"), NEML_SRC],
  dose: { tagline: "Non-selective beta-blocker with partial agonist activity — no current label found; use propranolol/atenolol.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxyphenbutazone", {
  inn: "Oxyphenbutazone (withdrawn)", atc: "M01AA03", cls: "Pyrazolone NSAID — active metabolite of phenylbutazone",
  linked: ["phenylbutazone", "ibuprofen"],
  forms: ["Withdrawn for human systemic use (blood dyscrasias) [PubChem; UNVERIFIED-KNOWLEDGE]."],
  moa: "NSAID; mild uricosuric effect, probably via a metabolite [PubChem].",
  pk: ["Biological half-life about 2 days in humans [PubChem]."],
  ind: { adult: ["Formerly anti-inflammatory (incl. topical); episcleritis and uveitis with rheumatoid arthritis [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn — no dose given [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Was taken immediately after meals or with milk to reduce gastric irritation [PubChem]." },
  tox: { human: "Case reports of fatal severe anaemia/leucocytosis after 1 g over 5 days and of leukaemia after exposure [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Gastric irritation [PubChem]."], serious: ["Blood dyscrasias (fatal cases reported) [PubChem]"] },
  monitor: ["Not applicable — withdrawn [NEP]."],
  local: notBT("Ibuprofen [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxyphenbutazone", 4641, "HSDB"), NEML_SRC],
  dose: { tagline: "Withdrawn pyrazolone NSAID (phenylbutazone metabolite) — fatal blood dyscrasias; half-life ~2 days.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("etretinate", {
  inn: "Etretinate (Tegison/Tigason — withdrawn; replaced by acitretin)", atc: "D05BB01", cls: "Oral retinoid (aromatic)",
  linked: ["acitretin", "isotretinoin", "methotrexate", "ciclosporin"],
  forms: ["No current label in US/EU; still prescribed in Japan per recent reports [Lit]."],
  moa: "Retinoid for psoriasis [PubChem].",
  pk: ["Retained in the body for a very long time; etretinate is also found in serum after acitretin treatment [Lit]; alcohol promotes this conversion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Severe recalcitrant psoriasis (erythrodermic, generalised pustular) unresponsive to or intolerant of standard therapy [PubChem]. Off-label: severe oral lichen planus [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Psoriasis", "1 mg/kg/day was a studied dose in palmoplantar pustular disease and had the most adverse events in a network meta-analysis [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Contraindicated (category X): major fetal abnormalities including meningomyelocele, meningoencephalocele, synostoses, facial dysmorphia, syndactyly and limb malformations; fetal abnormalities occurred up to 2 years after stopping [PubChem]." },
  tox: { human: "Retinoid toxicity (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy and women who may become pregnant (avoidance period after stopping not determined) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Teratogenicity [PubChem]", "Highest adverse-event rate among oral options for palmoplantar pustulosis [Lit]"] },
  monitor: ["Pregnancy prevention [PubChem]."],
  local: notBT("Refer severe psoriasis to dermatology [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Etretinate", 5282375, "DrugBank, HSDB"), LIT("Alshareef KM, Abualola AH, et al. Non-biologic and biologic treatments in palmoplantar pustular psoriasis and pustulosis: systematic review/NMA. Australas J Dermatol 2025 (PMID 39776413)", "39776413"), LIT("Jeong JH, Hyun GH, Park YJ, Kwon SW, Lee AY. Clinical factors affecting serum retention of teratogenic etretinate after acitretin. Biomol Ther 2022 (PMC9622308)", "PMC9622308"), NEML_SRC],
  dose: { tagline: "Withdrawn long-retained oral retinoid — teratogenic for years after stopping; acitretin replaced it.",
    cautionTitle: "Teratogen",
    caution: "Contraindicated in pregnancy; fetal abnormalities have occurred up to 2 years after stopping treatment [PubChem].",
    adult: [{ ind: "Severe psoriasis", text: "Withdrawn in US/EU (studied 1 mg/kg/day)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
