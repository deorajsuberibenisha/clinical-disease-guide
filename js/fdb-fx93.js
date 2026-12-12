/* Clinical Disease Guide — Drug monograph database, batch FX-93 (12 Dec 2026): tolperisone, tilidine (with naloxone), oxaceprol, phenylbutazone, felbinac.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-93 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("tolperisone", {
  inn: "Tolperisone (hydrochloride)", atc: "M02AX06 M03BX04", cls: "Centrally acting muscle relaxant",
  linked: ["baclofen", "tizanidine"],
  forms: ["Film-coated tablets 50 mg, 150 mg (Mydocalm and generics) [EU-SmPC]."],
  moa: "Centrally acting muscle relaxant with membrane-stabilising action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Symptomatic treatment of spasticity after stroke in adults [EU-SmPC]."], paed: ["Safety and efficacy in children not shown [EU-SmPC]."] },
  adult: [["Usual", "50–150 mg three times daily (150–450 mg/day) [EU-SmPC]."], ["Moderate renal or hepatic impairment", "Individual titration with close monitoring [EU-SmPC]."], ["Severe renal or hepatic impairment", "Not recommended [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Moderate: titrate carefully; severe: not recommended [EU-SmPC].", hepatic: "Moderate: titrate carefully; severe: not recommended [EU-SmPC].", preg: "No human data; use only if benefit clearly outweighs risk; contraindicated in breastfeeding [EU-SmPC].", other: "CYP2D6 substrates may have raised levels [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Somnolence, nausea, vomiting, epigastric pain, tachycardia, hypertension, bradykinesia, dizziness; severe: seizures, respiratory depression, apnoea, coma [EU-SmPC].", animal: LD, manage: "No specific antidote; symptomatic treatment [EU-SmPC]." },
  contra: ["Hypersensitivity to tolperisone or the related eperisone; myasthenia gravis; breastfeeding [EU-SmPC]."],
  ae: { common: ["Skin reactions, general symptoms, dizziness, gastrointestinal upset [EU-SmPC]."], serious: ["Hypersensitivity reactions — about half of post-marketing reports, up to anaphylactic shock; higher risk in women and people with other drug allergies [EU-SmPC]", "Confusion (very rare) [EU-SmPC]"] },
  monitor: ["Stop at the first sign of hypersensitivity (erythema, rash, urticaria, angioedema, tachycardia, hypotension, dyspnoea) [EU-SmPC]."],
  local: notBT("Baclofen is the usual oral antispasticity alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tolperisone", indication_id: "adult", label: "Post-stroke spasticity — 50–150 mg three times daily (adult; 150–450 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 150, max_daily: 450, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }, { form: "tablet", strength: 150, unit: "mg" }], rounding: "Whole tablet", renal_note: "Severe renal or hepatic impairment: not recommended.", flags: ["Allergy risk — stop if rash or angioedema", "After meals"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Mydocalm 50 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://www.fachinfo.de/fi/pdf/006616/mydocalm", "Oct 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Muscle relaxant now limited to post-stroke spasticity — 50–150 mg three times daily; watch for allergic reactions.",
    cautionTitle: "Hypersensitivity",
    caution: "Hypersensitivity reactions were the most frequently reported adverse reactions after marketing. They ranged from mild skin reactions to severe systemic reactions, including anaphylactic shock. Women and patients with hypersensitivity to other drugs or known allergies may be at increased risk [EU-SmPC, translated].",
    adult: [{ ind: "Post-stroke spasticity", text: "50–150 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tilidine", {
  inn: "Tilidine with naloxone", atc: "N02AX01", cls: "Opioid analgesic (prodrug) with naloxone",
  linked: ["tramadol", "naloxone", "tapentadol"],
  forms: ["Prolonged-release tablets tilidine/naloxone 50/4, 100/8, 150/12, 200/16 mg; oral drops (Tilidin-ratiopharm plus, Valoron N) [EU-SmPC]."],
  moa: "Tilidine is converted in the liver to nortilidine, a mu-opioid agonist; added naloxone is inactivated on first pass but blocks effect if injected or in opioid dependence [UNVERIFIED-KNOWLEDGE].",
  pk: ["Marked hepatic insufficiency (e.g. cirrhosis) can reduce activation and cause loss of effect [EU-SmPC]."],
  ind: { adult: ["Severe and very severe pain (adults and adolescents from 14 years) [EU-SmPC]."], paed: ["Not under 14 years [EU-SmPC]."] },
  adult: [["Start", "100 mg twice daily, 12 h apart (opioid-naive: 50 mg twice daily) [EU-SmPC]."], ["Range", "100–600 mg tilidine HCl per day; titrate stepwise [EU-SmPC]."], ["Renal, elderly", "No change needed [EU-SmPC]."], ["How", "Swallow whole, not divided [EU-SmPC]."]],
  paed: { tiers: ["Adolescents ≥ 14 years: adult dose [EU-SmPC].", "Under 14 years: not to be used (prolonged-release tablets) [EU-SmPC]."], transition: "Adult dose from 14 years.", calcNote: "Calculator covers ≥ 14 years." },
  adj: { renal: "No change [EU-SmPC].", hepatic: "Marked insufficiency: may lose effect [EU-SmPC].", preg: "Only after strictest risk–benefit assessment — no human data [EU-SmPC].", other: "Benzodiazepines and other CNS depressants (sedation, respiratory depression, death) [EU-SmPC]." },
  tox: { human: "Dizziness, drowsiness, nausea, vomiting, ataxia, agitation, hyperreflexia, hyperventilation; respiratory depression in severe overdose [EU-SmPC].", animal: LD, manage: "Naloxone; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; opioid dependence (risk of acute withdrawal); under 14 years; should not be used in other dependence disorders or porphyria [EU-SmPC]."],
  ae: { common: ["Dizziness, drowsiness, fatigue, headache, nervousness, nausea, vomiting [EU-SmPC]."], serious: ["Dependence and withdrawal [EU-SmPC]", "Hallucinations, confusion [EU-SmPC]", "Respiratory depression with CNS depressants [EU-SmPC]"] },
  monitor: ["Sedation and breathing, especially with benzodiazepines [EU-SmPC]."],
  local: notBT("Tramadol and morphine are available alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tilidine", indication_id: "adult", label: "Severe pain — 100 mg (+ naloxone 8 mg) prolonged-release twice daily (≥ 14 y; 100–600 mg/day)", route: "PO", population: pop(168, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 300, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prolonged-release tablet", strength: 100, unit: "mg" }, { form: "prolonged-release tablet", strength: 50, unit: "mg" }, { form: "prolonged-release tablet", strength: 150, unit: "mg" }], rounding: "Whole tablet — do not split", renal_note: "No renal adjustment.", flags: ["Opioid-naive: 50 mg twice daily", "Not in opioid dependence"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Tilidin-ratiopharm plus Retardtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/009605", "Sep 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "German oral opioid combined with naloxone — prolonged-release 100 mg twice daily, up to 600 mg a day.",
    cautionTitle: "Opioid dependence",
    caution: "Must not be taken in dependence on opiates (heroin, morphine) or opioids because of the risk of acute withdrawal. Concomitant use of opioids and sedatives such as benzodiazepines can cause sedation, respiratory depression, coma and death [EU-SmPC, translated].",
    adult: [{ ind: "Severe pain", text: "100 mg BD (naive 50 mg BD) → max 600 mg/day.", calc: ["adult"] }],
    child: [{ ind: "≥ 14 years", text: "Adult dose; not under 14.", calc: ["adult"] }] }
});

FDB_M("oxaceprol", {
  inn: "Oxaceprol", atc: "D11AX09 M01AX24", cls: "Hydroxyproline-derived antirheumatic",
  linked: ["glucosamine", "diclofenac", "ibuprofen"],
  forms: ["Film-coated tablets 200 mg (AHP 200) — contains sunset yellow E110 [EU-SmPC]."],
  moa: "Hydroxyproline derivative that inhibits leucocyte infiltration in joint inflammation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Supportive treatment of osteoarthritis pain in adults [EU-SmPC]."], paed: ["Adults only [EU-SmPC]."] },
  adult: [["Usual", "200 mg three times daily (morning, midday, evening), preferably before meals [EU-SmPC]."], ["Duration", "Individual, depending on the disease [EU-SmPC]."]],
  paed: { tiers: ["Adults only [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Contraindicated in severe renal insufficiency [EU-SmPC].", hepatic: "Contraindicated in severe hepatic insufficiency [EU-SmPC].", preg: "Insufficient data; avoid [EU-SmPC].", other: "Contraindicated with vitamin K antagonists (e.g. phenprocoumon) [EU-SmPC]." },
  tox: { human: "No overdose cases reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to oxaceprol or sunset yellow (E110); vitamin K antagonist therapy; severe hepatic or renal insufficiency [EU-SmPC]."],
  ae: { common: ["Hypersensitivity (oedema, itch, rash) — uncommon [EU-SmPC]."], serious: ["Vasculitis, angioedema, urticaria, allergic eosinophilia (very rare) — stop treatment [EU-SmPC]", "Acute depressed mood (frequency not known) [EU-SmPC]"] },
  monitor: ["Stop if severe allergic reaction [EU-SmPC]."],
  local: notBT("Paracetamol and NSAIDs are standard for osteoarthritis pain [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "oxaceprol", indication_id: "adult", label: "Osteoarthritis pain — 200 mg three times daily before meals (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole tablet", renal_note: "Contraindicated in severe renal or hepatic insufficiency.", flags: ["Not with warfarin-type anticoagulants"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("AHP 200 Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005828", "Sep 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Add-on for osteoarthritis pain — 200 mg three times daily before meals.",
    cautionTitle: "Anticoagulants",
    caution: "Contraindicated with anticoagulant therapy using vitamin K antagonists (e.g. Marcumar) and in severe hepatic and renal insufficiency. If severe allergic reactions occur, treatment must be stopped [EU-SmPC, translated].",
    adult: [{ ind: "Osteoarthritis pain", text: "200 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Adults only." }] }
});

FDB_M("phenylbutazone", {
  inn: "Phenylbutazone (sodium)", atc: "M01AA01 M02AA01", cls: "Pyrazolone NSAID (restricted)",
  linked: ["indometacin", "diclofenac", "naproxen"],
  forms: ["Injection 2 mL ampoule: phenylbutazone sodium 400 mg (= 373.4 mg phenylbutazone) + lidocaine 4 mg, IM only (Ambene parenteral) [EU-SmPC]."],
  moa: "Non-selective cyclo-oxygenase inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Very long half-life [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Single IM injection for pain and inflammation in acute flares of ankylosing spondylitis or rheumatoid arthritis, or acute gout — only when oral treatment is impossible [EU-SmPC]."], paed: ["Contraindicated in children and adolescents [EU-SmPC]."] },
  adult: [["Single dose", "1 ampoule (400 mg phenylbutazone sodium) deep IM, very slowly [EU-SmPC]."], ["Principle", "Lowest dose for the shortest time; injection gives no clinical advantage over oral, only extra risk [EU-SmPC]."], ["Longer use (exceptional)", "Blood counts before and during therapy [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Contraindicated [EU-SmPC].", hepatic: "Contraindicated [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Avoid other NSAIDs incl. COX-2 inhibitors [EU-SmPC]." },
  tox: { human: "GI upset and bleeding, confusion, hyperventilation, respiratory depression, seizures, coma, acute renal failure, liver dysfunction [EU-SmPC].", animal: LD, manage: "Symptomatic intensive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to phenylbutazone, lidocaine or other pyrazolones; bronchospasm, asthma, rhinitis or urticaria after aspirin or NSAIDs; unexplained blood or coagulation disorders; active or recurrent peptic ulcer or bleeding; GI bleeding or perforation with NSAIDs; cerebrovascular or other active bleeding; bleeding tendency; renal or hepatic impairment; severe heart failure; pregnancy and breastfeeding; children and adolescents [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, flatulence, constipation, dyspepsia [EU-SmPC]."], serious: ["Peptic ulcer, perforation or bleeding, sometimes fatal, especially in elderly people [EU-SmPC]", "Blood dyscrasias including agranulocytosis and aplastic anaemia [UNVERIFIED-KNOWLEDGE]", "Injection-site tissue damage and nerve injury [EU-SmPC]"] },
  monitor: ["Stop injection at once if severe pain or sensory disturbance [EU-SmPC].", "Blood count with any longer use [EU-SmPC]."],
  local: notBT("Diclofenac or indometacin are standard alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "phenylbutazone", indication_id: "adult", label: "Acute flare / gout — single 400 mg (sodium salt) deep IM injection (adult)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 200, unit: "mg/mL" }], rounding: "Whole ampoule (2 mL)", renal_note: "Contraindicated in renal or hepatic impairment.", flags: ["Single injection only", "Only if oral route impossible"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ambene parenteral 400 mg Injektionslösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/007551", "Sep 2025 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Old pyrazolone NSAID kept for one-off IM use in severe flares or gout when tablets cannot be taken — 400 mg once.",
    cautionTitle: "Restricted use",
    caution: "Parenteral Ambene offers no advantage over the oral form and should only be used if oral intake is not possible. No clinical benefit is to be expected from parenteral therapy, only additional risks. The dose of phenylbutazone should be as low as possible [EU-SmPC, translated].",
    adult: [{ ind: "Acute flare, gout", text: "400 mg deep IM once.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("felbinac", {
  inn: "Felbinac", atc: "M02AA08", cls: "Topical NSAID (active metabolite of fenbufen)",
  linked: ["diclofenac", "ketoprofen", "etofenamate"],
  forms: ["Gel 3% (30 mg felbinac per g) (ThermaCare Schmerzgel); contains 30% ethanol [EU-SmPC]."],
  moa: "Topical cyclo-oxygenase inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Low systemic exposure [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pain from acute sprains, strains and bruises of the limbs; soft-tissue rheumatism (tendinitis, tenosynovitis, bursitis) — adults and adolescents from 14 years [EU-SmPC]."], paed: ["From 14 years [EU-SmPC]."] },
  adult: [["Usual", "1–2 g gel (3–6 cm strip) two to four times daily, rubbed in gently [EU-SmPC]."], ["Maximum", "20 g gel per day whatever the area [EU-SmPC]."], ["How", "Intact skin only; no occlusive dressing; avoid eyes and mucosa [EU-SmPC]."]],
  paed: { tiers: ["Adolescents ≥ 14 years: adult dose [EU-SmPC]."], transition: "Adult dose from 14 years.", calcNote: "Topical — no calculator." },
  adj: { preg: "Should not be used in pregnancy (dystocia and delayed birth in animals) [EU-SmPC].", other: "None significant topically [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose experience; if swallowed by a child, consider the 30% ethanol content [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to felbinac, other NSAIDs or aspirin; previous asthma, skin reaction, rhinitis, nephrotic syndrome or interstitial nephritis with NSAIDs [EU-SmPC]."],
  ae: { common: ["Mild local erythema, dermatitis, itching [EU-SmPC]."], serious: ["Asthma attacks in predisposed people [EU-SmPC]"] },
  monitor: ["Continue at lower doses once clearly better [EU-SmPC]."],
  local: notBT("Oral NSAIDs or diclofenac gel where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("ThermaCare Schmerzgel (felbinac 3%) (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/023040", "Mar 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Topical NSAID gel for sprains and tendinitis — 1–2 g two to four times daily, at most 20 g a day.",
    cautionTitle: "Daily limit",
    caution: "A daily dose of 20 g gel should not be exceeded, regardless of the size of the area treated. Apply only to intact skin; avoid contact with mucous membranes or eyes; do not use under an occlusive dressing [EU-SmPC, translated].",
    adult: [{ ind: "Sprain, strain, tendinitis", text: "1–2 g gel 2–4 × daily; max 20 g/day." }],
    child: [{ ind: "≥ 14 years", text: "As adults." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
