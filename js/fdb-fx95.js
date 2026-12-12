/* Clinical Disease Guide — Drug monograph database, batch FX-95 (12 Dec 2026): trofosfamide, brivudine, benzbromarone, methantheline, chlormadinone.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-95 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("trofosfamide", {
  inn: "Trofosfamide", atc: "L01AA07", cls: "Oral oxazaphosphorine alkylating agent",
  linked: ["cyclophosphamide", "ifosfamide"],
  forms: ["Film-coated tablets 50 mg (Ixoten) [EU-SmPC]."],
  moa: "Oxazaphosphorine prodrug activated in the liver to alkylating metabolites, like cyclophosphamide and ifosfamide [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hepatic activation [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Non-Hodgkin lymphoma after failure of standard therapy [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Continuous therapy", "150 mg daily (3 × 50 mg spread over the day), individually adjusted [EU-SmPC]."], ["Low counts", "Reduce or pause for a few days if white cells or platelets fall sharply [EU-SmPC]."], ["Combinations", "Lower doses or longer breaks with other myelotoxic drugs [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Only after careful risk–benefit [EU-SmPC].", hepatic: "Only after careful risk–benefit [EU-SmPC].", preg: "Contraindicated in the first trimester and breastfeeding; later only on strictest indication [EU-SmPC].", other: "Other myelosuppressants and radiotherapy; monitor glucose in diabetes [EU-SmPC]." },
  tox: { human: "Myelosuppression, infection, cystitis and urotoxicity [EU-SmPC].", animal: LD, manage: "No specific antidote; supportive care incl. treatment of infection, myelosuppression and cystitis [EU-SmPC]." },
  contra: ["Hypersensitivity; severe bone-marrow depression; first trimester of pregnancy; breastfeeding [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, alopecia, fatigue [UNVERIFIED-KNOWLEDGE]."], serious: ["Myelosuppression and immunosuppression; serious infections [EU-SmPC]", "Haemorrhagic cystitis and urotoxicity (oxazaphosphorine class) [EU-SmPC]", "Secondary malignancy, infertility (class effects) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood counts regularly; caution with infection or prior chemo/radiotherapy [EU-SmPC].", "Blood glucose in diabetes [EU-SmPC].", "Specialist oncology use only [EU-SmPC]."],
  local: notBT("Specialist oncology drug; cyclophosphamide-based regimens are standard [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "trofosfamide", indication_id: "adult", label: "Relapsed NHL — 50 mg three times daily continuous (adult, oncologist only)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Whole tablet", flags: ["Check blood counts", "Cytotoxic — handle safely"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ixoten 50 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/001144", "Apr 2024 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Oral alkylating agent for relapsed non-Hodgkin lymphoma — 50 mg three times daily, adjusted to blood counts.",
    cautionTitle: "Myelosuppression",
    caution: "Ixoten should be used with caution in patients with severely impaired bone-marrow function, marked immunosuppression and infection. Especially in patients who are receiving or have received chemotherapy, haematotoxic substances and/or radiotherapy, sometimes severe immunosuppression and myelosuppression must be expected. Use only by physicians experienced in oncology [EU-SmPC, translated].",
    adult: [{ ind: "Relapsed NHL", text: "50 mg TDS continuous; adjust to counts.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("brivudine", {
  inn: "Brivudine", atc: "J05AB15", cls: "Nucleoside antiviral (anti-varicella-zoster)",
  linked: ["aciclovir", "valaciclovir", "famciclovir"],
  forms: ["Tablets 125 mg (Zostex) [EU-SmPC]."],
  moa: "Thymidine analogue phosphorylated by viral thymidine kinase; inhibits VZV DNA synthesis. Its metabolite bromovinyluracil irreversibly inhibits dihydropyrimidine dehydrogenase (DPD) [UNVERIFIED-KNOWLEDGE].",
  pk: ["No significant change in exposure in hepatic or renal impairment [EU-SmPC]."],
  ind: { adult: ["Early treatment of acute herpes zoster in immunocompetent adults [EU-SmPC]."], paed: ["Not indicated in children [EU-SmPC]."] },
  adult: [["Usual", "125 mg once daily for 7 days, same time each day [EU-SmPC]."], ["Timing", "Start within 72 h of first skin signs or 48 h of first vesicles [EU-SmPC]."], ["Repeat", "No second course after the first 7 days [EU-SmPC]."], ["Elderly, renal or hepatic impairment", "No adjustment [EU-SmPC]."]],
  paed: { tiers: ["Not indicated [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "No adjustment [EU-SmPC].", hepatic: "No adjustment [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Fluoropyrimidines (5-FU incl. topical, capecitabine, tegafur, flucytosine): potentially fatal interaction — contraindicated and keep at least 4 weeks apart [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Symptomatic and supportive [EU-SmPC]." },
  contra: ["Recent, current or planned (within 4 weeks) fluoropyrimidine chemotherapy incl. topical 5-FU and prodrugs; recent or current flucytosine; immunosuppressed patients; children; hypersensitivity; pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Nausea (2.1%) [EU-SmPC]."], serious: ["Hepatitis (rare but most serious) [EU-SmPC]", "Fatal fluoropyrimidine toxicity if combined with 5-FU or its prodrugs [EU-SmPC]", "CNS and psychiatric effects; skin reactions [EU-SmPC]"] },
  monitor: ["Ask about cancer chemotherapy, topical 5-FU and flucytosine before prescribing [EU-SmPC].", "See a doctor if symptoms persist or worsen during the 7 days [EU-SmPC]."],
  local: notBT("Aciclovir is the NEML antiviral for zoster [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "brivudine", indication_id: "adult", label: "Herpes zoster — 125 mg once daily for 7 days (immunocompetent adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 125, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 125, max_daily: 125, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 125, unit: "mg" }], rounding: "Whole tablet", renal_note: "No renal or hepatic adjustment.", flags: ["NEVER with 5-FU, capecitabine, tegafur, flucytosine", "One 7-day course only"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Zostex 125 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/006967", "Feb 2021 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Once-daily zoster antiviral — 125 mg for 7 days; potentially fatal with 5-fluorouracil and related drugs.",
    cautionTitle: "Fatal interaction with fluoropyrimidines",
    caution: "Brivudine must not be used in patients who have recently received, are receiving, or are due to receive within 4 weeks cancer chemotherapy with medicines containing 5-fluorouracil (5-FU), including its topical preparations, its prodrugs (e.g. capecitabine, tegafur) and combination products containing them or other fluoropyrimidines. The interaction between brivudine and fluoropyrimidines is potentially fatal [EU-SmPC, translated].",
    adult: [{ ind: "Herpes zoster", text: "125 mg OD × 7 days, start ≤ 72 h.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("benzbromarone", {
  inn: "Benzbromarone", atc: "M04AB03", cls: "Uricosuric",
  linked: ["allopurinol", "probenecid", "febuxostat"],
  forms: ["Tablets 50 mg (Narcaricin mite) [EU-SmPC]."],
  moa: "Inhibits renal tubular reabsorption of uric acid (URAT1) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Hepatic metabolism (CYP2C9) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Hyperuricaemia ≥ 500 µmol/L (8.5 mg/dL) not controlled by diet; urate disease except urate nephropathy, urate stones and primary over-production; secondary hyperuricaemia from drug or radiation treatment of tumours [EU-SmPC]."], paed: ["Not for under 14 years [EU-SmPC]."] },
  adult: [["Start", "25 mg daily (½ tablet), rising gradually [EU-SmPC]."], ["Maintenance (adults and adolescents ≥ 14 y)", "50–100 mg once daily after a meal [EU-SmPC]."], ["Essential", "Plenty of fluid; urine pH 6.6–6.8; avoid purine-rich food and alcohol (especially beer) [EU-SmPC]."]],
  paed: { tiers: ["Adolescents ≥ 14 years: adult dose [EU-SmPC].", "Under 14: not intended [EU-SmPC]."], transition: "Adult dose from 14 years.", calcNote: "Calculator covers ≥ 14 years." },
  adj: { renal: "Contraindicated in renal impairment [EU-SmPC].", hepatic: "Contraindicated in pre-existing liver disease [EU-SmPC].", preg: "Contraindicated in pregnancy; avoid in breastfeeding [EU-SmPC].", other: "Not for acute gout attacks; not in secondary hyperuricaemia from blood diseases [EU-SmPC]." },
  tox: { human: "No specific poisoning picture known [EU-SmPC].", animal: LD, manage: "Reduce absorption, speed elimination; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity; impaired renal function; tendency to kidney stones; pre-existing liver disease or its symptoms; pregnancy [EU-SmPC]."],
  ae: { common: ["GI complaints — nausea, fullness, diarrhoea (uncommon) [EU-SmPC]."], serious: ["Cytolytic hepatitis, sometimes fulminant (very rare) [EU-SmPC]", "Uric acid stones early in treatment [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver enzymes before and during treatment; warn patients to stop and see a doctor if nausea, vomiting, abdominal pain, weakness or jaundice [EU-SmPC].", "Urine pH and fluid intake [EU-SmPC]."],
  local: notBT("Allopurinol is the NEML urate-lowering drug [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "benzbromarone", indication_id: "adult", label: "Hyperuricaemia — start 25 mg daily, maintain 50–100 mg once daily (≥ 14 y)", route: "PO", population: pop(168, null, null, null),
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 100, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Half tablet", renal_note: "Contraindicated in renal impairment.", flags: ["Liver enzymes", "Fluids + urine pH 6.6–6.8"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Narcaricin mite 50 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/020870", "Feb 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Potent uricosuric for gout — start 25 mg, then 50–100 mg daily with plenty of fluid; liver toxicity risk.",
    cautionTitle: "Liver damage",
    caution: "Before giving Narcaricin mite, patients must be told about the possibility of severe liver disorders and that treatment must be stopped immediately and a doctor consulted if symptoms such as nausea, vomiting, abdominal pain, weakness and jaundice occur. Transaminase activity must be measured before and during treatment [EU-SmPC, translated].",
    adult: [{ ind: "Hyperuricaemia, gout", text: "25 mg → 50–100 mg OD.", calc: ["adult"] }],
    child: [{ ind: "≥ 14 years", text: "As adults.", calc: ["adult"] }] }
});

FDB_M("methantheline", {
  inn: "Methanthelinium bromide", atc: "A03AB07", cls: "Quaternary antimuscarinic",
  linked: ["glycopyrronium", "propantheline", "oxybutynin"],
  forms: ["Coated tablets 50 mg (Vagantin) [EU-SmPC]."],
  moa: "Peripheral antimuscarinic that reduces sweat-gland activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Main effect after about 2 h, lasting about 6 h [EU-SmPC]."],
  ind: { adult: ["Persistent, excessive idiopathic primary axillary hyperhidrosis for at least 1 year, not controlled by topical treatment [EU-SmPC]."], paed: ["Contraindicated under 12; caution from 12 years [EU-SmPC]."] },
  adult: [["As needed", "50 mg for situations such as stress or exams [EU-SmPC]."], ["Regular", "50 mg every 6 h, up to three times daily (max 150 mg/day), 15–30 min before meals [EU-SmPC]."], ["If side effects", "Reduce to 2 tablets daily, dropping the evening dose [EU-SmPC]."], ["Duration", "No data beyond 4 weeks [EU-SmPC]."]],
  paed: { tiers: ["Under 12: contraindicated [EU-SmPC].", "12 years and over: caution, insufficient data [EU-SmPC]."], transition: "Adults.", calcNote: "Adult calculator." },
  adj: { renal: "Caution [EU-SmPC].", hepatic: "Caution in pre-existing liver disease [EU-SmPC].", preg: "Insufficient human data; avoid [EU-SmPC].", other: "Other anticholinergics add effects [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Anticholinergic: visual disturbance, tachycardia, dry mouth, flushing [EU-SmPC].", animal: LD, manage: "Cholinesterase inhibitor (e.g. neostigmine); pilocarpine locally in glaucoma [EU-SmPC]." },
  contra: ["Hypersensitivity; mechanical GI stenosis; severe chronic inflammatory bowel disease; toxic megacolon; urinary retention with prostate adenoma or urethral stricture; angle-closure glaucoma; arrhythmias; tachycardia; myasthenia gravis; children under 12 [EU-SmPC]."],
  ae: { common: ["Dry mouth, accommodation disturbance, constipation [EU-SmPC]."], serious: ["Mydriasis, urinary retention, tachycardia [EU-SmPC]", "Allergic dermatitis [EU-SmPC]"] },
  monitor: ["Not for secondary hyperhidrosis — treat the cause (diabetes, hyperthyroidism, obesity) [EU-SmPC]."],
  local: notBT("Topical aluminium chloride is first-line for axillary hyperhidrosis [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "methantheline", indication_id: "adult", label: "Axillary hyperhidrosis — 50 mg up to three times daily, 6 h apart (adult; max 150 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 50, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Whole tablet", flags: ["Before meals", "Not in glaucoma or urinary retention"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vagantin 50 mg überzogene Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/025903", "Jun 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Oral antimuscarinic for severe underarm sweating — 50 mg as needed or up to three times daily.",
    cautionTitle: "Anticholinergic contraindications",
    caution: "Must not be used in mechanical GI stenosis, severe chronic inflammatory bowel disease, toxic megacolon, urinary retention with prostate adenoma or other urethral strictures, angle-closure glaucoma, arrhythmias, tachycardia or myasthenia gravis. Children under 12 years must not take Vagantin [EU-SmPC, translated].",
    adult: [{ ind: "Axillary hyperhidrosis", text: "50 mg as needed or q6h up to TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated under 12; caution 12–17." }] }
});

FDB_M("chlormadinone", {
  inn: "Chlormadinone acetate", atc: "G03DB06", cls: "Progestogen (anti-androgenic)",
  linked: ["medroxyprogesterone", "dydrogesterone", "cyproterone"],
  forms: ["Tablets 2 mg (Chlormadinon 2 mg fem Jenapharm) [EU-SmPC].", "With ethinylestradiol as contraceptive (Belara) [EU-SmPC]."],
  moa: "Progestogen with anti-androgenic activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Adjunct to oestrogen replacement (postmenopause, gonadal dysgenesis); secondary amenorrhoea after positive progestogen test; dysfunctional bleeding; irregular cycles and menstrual complaints [EU-SmPC]."], paed: ["Dysfunctional bleeding after menarche [EU-SmPC]."] },
  adult: [["With oestrogen HRT", "2 mg daily for 12–14 days per month, or 1–2 mg daily continuously [EU-SmPC]."], ["Gonadal dysgenesis", "Oestrogen 22 days plus 2 mg daily on cycle days 11–22, then 7 days off [EU-SmPC]."], ["Secondary amenorrhoea", "2 mg daily on cycle days 14–25 [EU-SmPC]."], ["Bleeding < 3 weeks", "6 mg daily for 10 days [EU-SmPC]."], ["Bleeding > 3 weeks", "Oestrogen 21 days with 2–4 mg chlormadinone daily in the last 12 days [EU-SmPC]."]],
  paed: { tiers: ["Post-menarche dysfunctional bleeding: adult regimens [EU-SmPC]."], transition: "Adult dosing.", calcNote: "Adult calculator." },
  adj: { hepatic: "Contraindicated in acute or past liver disease until enzymes normal, liver tumours, cholestasis [EU-SmPC].", preg: "No indication in pregnancy [EU-SmPC].", other: "Not contraceptive — use non-hormonal contraception if needed; enzyme inducers reduce effect [EU-SmPC]." },
  tox: { human: "No special measures needed; accidental ingestion by children not expected to be serious [EU-SmPC].", animal: LD, manage: "Supportive [EU-SmPC]." },
  contra: ["Current or past breast cancer or suspicion; undiagnosed genital bleeding; past or current venous thromboembolism; current or recent arterial thromboembolism (angina, MI); thrombophilia; acute or past liver disease until enzymes normal; liver tumours; porphyria; cholestasis; meningioma or history of it; hypersensitivity [EU-SmPC]."],
  ae: { common: ["Breakthrough bleeding (most frequent), headache, abdominal discomfort, breast tension [EU-SmPC]."], serious: ["Meningioma (contraindicated if present or past) [EU-SmPC]", "Venous thromboembolism [EU-SmPC]", "Depressed mood [EU-SmPC]"] },
  monitor: ["General and gynaecological examination before starting and at least yearly [EU-SmPC].", "Check liver if upper abdominal pain; stop with migraine-like headache [EU-SmPC]."],
  local: notBT("Medroxyprogesterone is the NEML progestogen [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "chlormadinone", indication_id: "hrt", label: "HRT add-on — 2 mg daily for 12–14 days per month (or 1–2 mg continuously)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, max_daily: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg" }], rounding: "Half tablet", flags: ["With an oestrogen", "Not contraceptive"], sources: ["EU-SmPC"] },
    { drug: "chlormadinone", indication_id: "bleed", label: "Dysfunctional bleeding < 3 weeks — 6 mg daily (2 mg three times) for 10 days", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 2, max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "mg" }], rounding: "Whole tablet", flags: ["10 days", "Exclude organic causes"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Chlormadinon 2 mg fem Jenapharm Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/014461", "Oct 2025 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Progestogen for HRT, amenorrhoea and dysfunctional bleeding — usually 2 mg daily in cycles; 6 mg daily for 10 days for bleeding.",
    cautionTitle: "Meningioma and thrombosis",
    caution: "Must not be used with current or past meningioma, breast cancer, undiagnosed genital bleeding, venous or recent arterial thromboembolism, or liver tumours. Chlormadinone 2 mg is not contraceptive and does not protect against HIV or other sexually transmitted infections [EU-SmPC, translated].",
    adult: [{ ind: "HRT add-on", text: "2 mg × 12–14 d/month or 1–2 mg daily.", calc: ["hrt"] }, { ind: "Dysfunctional bleeding", text: "6 mg/day × 10 d (< 3 weeks).", calc: ["bleed"] }, { ind: "Secondary amenorrhoea", text: "2 mg days 14–25." }],
    child: [{ ind: "Post-menarche bleeding", text: "As adults.", calc: ["bleed"] }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
