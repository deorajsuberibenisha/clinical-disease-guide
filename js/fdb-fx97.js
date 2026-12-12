/* Clinical Disease Guide — Drug monograph database, batch FX-97 (12 Dec 2026): olaflur, kanamycin (eye), oxytetracycline (eye), biotin, protirelin.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-97 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("olaflur", {
  inn: "Olaflur (amine fluoride, with dectaflur)", atc: "A01AA03", cls: "Topical dental fluoride",
  linked: ["sodium-fluoride"],
  forms: ["Dental solution 1% fluoride (olaflur 12.126 g + dectaflur 1.15 g per 100 g) (elmex fluid) [EU-SmPC].", "Gel 1.25% fluoride (elmex gelée) [EU-SmPC]."],
  moa: "Amine fluorides form a calcium fluoride layer on enamel, protecting against caries [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action; swallowed fluoride is absorbed [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Caries prevention, especially children, adolescents and people with braces or partial dentures; adjunct for early caries; sensitive tooth necks [EU-SmPC]."], paed: ["From 3 years under dental supervision [EU-SmPC]."] },
  adult: [["Dentist-applied fluid", "0.3–0.6 mL (3–6 mg fluoride) spread on tooth surfaces with cotton wool; rinse after 2–3 min [EU-SmPC]."], ["Frequency", "About twice a year, more often with high caries risk [EU-SmPC]."]],
  paed: { tiers: ["Children ≥ 3 years with raised caries risk under dental control: same as adults [EU-SmPC].", "Under 3 years: contraindicated (peppermint and levomenthol) [EU-SmPC]."], transition: "As adults.", calcNote: "Dental topical — no calculator." },
  adj: { preg: "No embryo risk known; fluoride enters breast milk — caution in breastfeeding [EU-SmPC].", other: "Avoid additional systemic fluoride on the same day [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Swallowing ≥ 100 mg fluoride (≥ 10 mL fluid) causes nausea, vomiting, diarrhoea within hours [EU-SmPC].", animal: LD, manage: "Calcium (e.g. milk, calcium tablets) to bind fluoride; medical review for large amounts [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; desquamative oral mucosal disease; people who cannot control swallowing; children under 3 years [EU-SmPC]."],
  ae: { common: ["None common [EU-SmPC]."], serious: ["Desquamative oral mucosal changes (very rare) [EU-SmPC]", "Hypersensitivity to flavour (peppermint) — possible bronchospasm in sensitised people [EU-SmPC]"] },
  monitor: ["Applied by dental staff [EU-SmPC]."],
  local: notBT("Fluoride toothpaste and varnish programmes [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("elmex fluid Dentallösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/010369", "Feb 2024 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Amine fluoride dental solution — 0.3–0.6 mL brushed on by the dentist about twice a year.",
    cautionTitle: "Swallowing",
    caution: "Must not be used in people in whom control of the swallowing reflex is not assured, or in children under 3 years because of peppermint flavour and levomenthol. Swallowing larger amounts of fluoride (100 mg fluoride, equal to 10 mL elmex fluid, and more) can cause nausea, vomiting and diarrhoea [EU-SmPC, translated].",
    adult: [{ ind: "Caries prevention", text: "0.3–0.6 mL by dentist, rinse after 2–3 min." }],
    child: [{ ind: "≥ 3 years", text: "As adults, under dental control." }] }
});

FDB_M("kanamycin", {
  inn: "Kanamycin (sulfate) — eye preparations", atc: "A07AA08 J01GB04 S01AA24", cls: "Aminoglycoside antibiotic (ophthalmic)",
  linked: ["gentamicin", "tobramycin", "chloramphenicol"],
  forms: ["Eye drops 5 mg/mL and eye ointment 5 mg/g kanamycin (Kanamycin-POS) [EU-SmPC]."],
  moa: "Aminoglycoside: bactericidal by blocking bacterial 30S ribosomes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic absorption from the eye negligible [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Local therapy of bacterial infections of eyelid, conjunctiva and cornea by sensitive organisms; wounds, burns, injuries of the outer eye and after eye surgery [EU-SmPC]."], paed: ["Adequate experience in children; no trials [EU-SmPC]."] },
  adult: [["Drops", "1 drop every 2–3 h into the conjunctival sac [EU-SmPC]."], ["Ointment", "About 1 cm strip every 3–4 h by day and at night [EU-SmPC]."], ["Duration", "Infection usually settles in 5–7 days; continue 2–3 days more; over 14 days only for good reason [EU-SmPC]."]],
  paed: { tiers: ["As adults [EU-SmPC]."], transition: "As adults.", calcNote: "Eye topical — no calculator." },
  adj: { preg: "Systemic kanamycin crosses the placenta (ototoxicity reported); eye use gives negligible exposure — use if needed [UNVERIFIED-KNOWLEDGE].", other: "Possible cross-allergy with other aminoglycosides [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Rinse eye [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; note possible cross-allergy with other aminoglycosides [EU-SmPC]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity (fever, itch, rash, eosinophilia, angioedema, contact dermatitis, urticaria) — rare, may require stopping [EU-SmPC]", "Overgrowth of resistant organisms or fungi with long use [EU-SmPC]"] },
  monitor: ["Review effect regularly; avoid touching eye with dropper or tube tip [EU-SmPC]."],
  local: notBT("Chloramphenicol or gentamicin eye drops are NEML options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Kanamycin-POS 5 mg/ml Augentropfen / 5 mg/g Augensalbe (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/005866", "Jan 2023 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Aminoglycoside eye drops and ointment — drops every 2–3 h or ointment every 3–4 h for about a week.",
    cautionTitle: "Duration",
    caution: "The infection has usually subsided after 5–7 days; treatment should then be continued for a further 2–3 days. Only in justified cases may treatment exceed 14 days. Note possible cross-allergy with other aminoglycosides [EU-SmPC, translated].",
    adult: [{ ind: "Bacterial eye infection", text: "Drops q2–3h or ointment q3–4h + night; 5–7 d + 2–3 d." }],
    child: [{ ind: "Bacterial eye infection", text: "As adults." }] }
});

FDB_M("oxytetracycline", {
  inn: "Oxytetracycline (hydrochloride) — eye ointment", atc: "A01AB25 D06AA03 G01AA07 J01AA06 S01AA04", cls: "Tetracycline antibiotic (ophthalmic)",
  linked: ["tetracycline", "doxycycline", "chloramphenicol"],
  forms: ["Eye ointment 10 mg/g (Oxytetracyclin-Augensalbe Jenapharm); also with prednisolone [EU-SmPC]."],
  moa: "Bacteriostatic tetracycline: inhibits bacterial protein synthesis (30S) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal systemic absorption from the eye [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute and chronic bacterial infections of the front of the eye — conjunctivitis, blepharitis, corneal ulcer complicating keratitis — including after injuries, chemical injuries and burns [EU-SmPC]."], paed: ["Not under 8 years [EU-SmPC]."] },
  adult: [["Usual", "About 1 cm strip (≈ 0.15 mg) into the lower conjunctival sac 3–6 times daily [EU-SmPC]."], ["Duration", "Continue 3 days after symptoms clear; over 14 days only on doctor's decision [EU-SmPC]."]],
  paed: { tiers: ["8 years and over: as adults [EU-SmPC].", "Under 8 years: should not be used [EU-SmPC]."], transition: "As adults from 8 years.", calcNote: "Eye topical — no calculator." },
  adj: { preg: "Contraindicated in pregnancy and breastfeeding (tooth discoloration, bone effects in the child) [EU-SmPC].", other: "None relevant topically [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No acute poisoning known; swallowing the ointment not expected to be toxic [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to oxytetracycline or other tetracyclines; ocular tuberculosis and fungal eye infection (risk of worsening and corneal perforation); pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Allergic reactions (rare) [EU-SmPC]", "Photodermatosis in sensitive people (rare) — stop [EU-SmPC]", "Secondary infection by resistant bacteria or fungi with long use [EU-SmPC]"] },
  monitor: ["Review if no improvement [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Tetracycline eye ointment is widely used for neonatal and trachoma prophylaxis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Oxytetracyclin-Augensalbe Jenapharm 10 mg/g (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/011142", "Jun 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Tetracycline eye ointment — 1 cm strip 3–6 times daily, continued 3 days after the eye settles; not under 8 years.",
    cautionTitle: "Pregnancy and young children",
    caution: "Must not be used in pregnancy and breastfeeding. Oxytetracyclin-Augensalbe JENAPHARM should not be used in children under 8 years. Contraindicated in ocular tuberculosis and fungal eye infection because of the risk of worsening the infection and possible corneal perforation [EU-SmPC, translated].",
    adult: [{ ind: "Bacterial eye infection", text: "1 cm 3–6 × daily; + 3 days after cure." }],
    child: [{ ind: "≥ 8 years", text: "As adults; not under 8." }] }
});

FDB_M("biotin", {
  inn: "Biotin (vitamin B7, vitamin H)", atc: "A11HA05", cls: "B-group vitamin",
  linked: [],
  forms: ["Tablets 5 mg (Biotin-ratiopharm); 2.5 and 10 mg tablets; in parenteral vitamin mixtures [EU-SmPC]."],
  moa: "Coenzyme of carboxylases (gluconeogenesis, fatty acid synthesis, amino acid metabolism) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Crosses the placenta and enters breast milk (normal milk 7–13 µg/L) [EU-SmPC]."],
  ind: { adult: ["Prevention and treatment of biotin deficiency [EU-SmPC].", "Biotin-dependent multiple carboxylase deficiency (very rare) [EU-SmPC]."], paed: ["Inherited carboxylase deficiency is typically diagnosed in infancy — specialist dosing [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Deficiency", "2.5–5 mg daily [EU-SmPC]."], ["Prevention", "Less than 0.2 mg daily is enough [EU-SmPC]."], ["Multiple carboxylase deficiency", "5–10 mg daily [EU-SmPC]."]],
  paed: { tiers: ["Not specified in this label [NEP]."], transition: "Adult dose.", calcNote: "Adult calculator." },
  adj: { preg: "No restriction at recommended doses [EU-SmPC].", other: "High-dose biotin interferes with streptavidin–biotin immunoassays (e.g. troponin, TSH, thyroid hormones) — false results [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Wide therapeutic range; no poisoning known [EU-SmPC].", animal: LD, manage: "None needed [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["None common [EU-SmPC]."], serious: ["Urticaria (very rare) [EU-SmPC]"] },
  monitor: ["Tell the laboratory about high-dose biotin before blood tests [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "biotin", indication_id: "adult", label: "Biotin deficiency — 2.5–5 mg once daily (adult; carboxylase deficiency 5–10 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Half tablet", flags: ["Interferes with some lab immunoassays"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Biotin-ratiopharm 5 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/003211", "Mar 2019 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Vitamin B7 — 2.5–5 mg daily for deficiency, 5–10 mg for carboxylase deficiency.",
    cautionTitle: "Low toxicity",
    caution: "Biotin has a wide therapeutic range; poisoning or overdose symptoms are not known. For prevention, less than 0.2 mg biotin per day is sufficient [EU-SmPC, translated].",
    adult: [{ ind: "Deficiency", text: "2.5–5 mg OD; carboxylase deficiency 5–10 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Specialist dosing." }] }
});

FDB_M("protirelin", {
  inn: "Protirelin (thyrotropin-releasing hormone, TRH)", atc: "V04CJ02", cls: "Diagnostic hypothalamic peptide",
  linked: ["thyrotropin-alfa", "levothyroxine"],
  forms: ["Injection 0.2 mg/mL, 1 mL ampoule (TRH Ferring) [EU-SmPC]."],
  moa: "Stimulates pituitary release of TSH (and prolactin) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapid elimination [EU-SmPC]."],
  ind: { adult: ["TRH test for thyroid and pituitary diagnosis [EU-SmPC]."], paed: ["Children from 2 weeks [EU-SmPC]."] },
  adult: [["Dose", "200–500 mcg (1–2½ ampoules); 200 mcg is usually enough [EU-SmPC]."], ["Test", "Basal TSH sample, inject slowly IV over ≥ 1 min, second TSH sample at about 30 min [EU-SmPC]."], ["Repeat", "At least 14 days apart [EU-SmPC]."]],
  paed: { tiers: ["From 2 weeks: 1 mcg/kg IV [EU-SmPC].", "Under 2 weeks: very little data (7–20 mcg/kg published) [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator uses 1 mcg/kg." },
  adj: { preg: "Usually not needed in pregnancy or breastfeeding; crosses the placenta and stimulates fetal TSH [EU-SmPC].", other: "Thyroid hormones, steroids, dopamine agonists and others blunt the TSH response [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose reported; rapidly eliminated [EU-SmPC].", animal: LD, manage: "No measures needed [EU-SmPC]." },
  contra: ["Hypersensitivity; acute myocardial infarction; unstable angina; increased seizure tendency; marked bronchial obstruction [EU-SmPC]."],
  ae: { common: ["For 1–3 min after IV: warmth, nausea, urge to pass urine, mild headache, light-headedness, flushing, pelvic or abdominal sensations [EU-SmPC]."], serious: ["Anaphylaxis possible [EU-SmPC]", "Pituitary tumour enlargement or apoplexy in large pituitary tumours (headache, visual loss, cranial nerve palsy) [EU-SmPC]"] },
  monitor: ["Observe after injection, especially with large pituitary tumours [EU-SmPC]."],
  local: notBT("TSH and free T4 measurement usually replace the TRH test [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "protirelin", indication_id: "adult", label: "TRH test — 200 mcg slow IV once (adult; up to 500 mcg)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mcg", per: "dose" }, interval_h: null, caps: { max_single: 500, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 200, unit: "mcg/mL" }], rounding: "Whole ampoule", flags: ["Single diagnostic dose", "TSH at 0 and 30 min"], sources: ["EU-SmPC"] },
    { drug: "protirelin", indication_id: "child", label: "TRH test, child ≥ 2 weeks — 1 mcg/kg slow IV once", route: "IV", population: pop(0.5, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1, unit: "mcg", per: "kg" }, interval_h: null, caps: { max_single: 200, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 200, unit: "mcg/mL" }], rounding: "0.01 mL (dilute if needed)", flags: ["Single diagnostic dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("TRH Ferring 0,2 mg Injektionslösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/003946", "Aug 2015 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Diagnostic TRH test — adult 200 mcg slow IV, child 1 mcg/kg; TSH measured before and at 30 minutes.",
    cautionTitle: "Pituitary tumours",
    caution: "In individual patients with large pituitary tumours, acute local complications due to tumour enlargement or pituitary apoplexy (headache, impaired consciousness, cranial nerve palsy, loss of vision up to blindness) have been described in temporal connection with protirelin. As with any IV peptide injection, anaphylaxis cannot be excluded [EU-SmPC, translated].",
    adult: [{ ind: "TRH test", text: "200 mcg slow IV; TSH 0 and 30 min.", calc: ["adult"] }],
    child: [{ ind: "TRH test (≥ 2 weeks)", text: "1 mcg/kg slow IV.", calc: ["child"] }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
