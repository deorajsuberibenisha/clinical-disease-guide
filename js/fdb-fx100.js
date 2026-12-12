/* Clinical Disease Guide — Drug monograph database, batch FX-100 (12 Dec 2026): tocopherol (injection), eosin, chlortetracycline (ointment), pirenzepine, glycerol (suppositories).
   No US or UK labels exist. Sources: French BDPM RCPs, German Fachinformation and Spanish CIMA ficha técnica (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-100 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("tocopherol", {
  inn: "Tocopherol (alpha-tocopheryl acetate, vitamin E) — injection", atc: "A11HA03", cls: "Fat-soluble vitamin",
  linked: ["phytomenadione"],
  forms: ["Injection 100 mg/2 mL ampoule, deep IM (Vitamine E Provepharm); oral capsules widely available [EU-SmPC]."],
  moa: "Lipid-soluble antioxidant protecting cell membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Fat-soluble; absorption needs bile and pancreatic function — hence injection in malabsorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Vitamin E deficiency when oral route not possible [EU-SmPC].", "Vitamin E malabsorption: cystic fibrosis, cholestasis, pancreatic insufficiency, other malabsorption [EU-SmPC].", "Supplement during elemental enteral nutrition [EU-SmPC]."], paed: ["Children: weight-based [EU-SmPC]."] },
  adult: [["Adult", "100 mg once a month by deep IM injection [EU-SmPC]."]],
  paed: { tiers: ["5–10 mg/kg every 15 days IM, or IV mixed into lipid emulsion infusion [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator uses 5 mg/kg IM (range 5–10)." },
  adj: { preg: "May be used in pregnancy and breastfeeding if needed [EU-SmPC].", other: "Vitamin K antagonists — may raise INR and bleeding risk; check INR more often [EU-SmPC]." },
  tox: { human: "Diarrhoea, abdominal pain [EU-SmPC].", animal: LD, manage: "Stop vitamin E; treat bleeding or coagulation abnormalities specifically [EU-SmPC]." },
  contra: ["Hypersensitivity (including castor oil excipient) [EU-SmPC]."],
  ae: { common: ["Injection-site pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Sudden fall in blood pressure and anaphylactoid reactions from the polyoxyethylated castor oil (Cremophor) solubiliser [EU-SmPC]", "Bleeding with vitamin K deficiency or warfarin [EU-SmPC]"] },
  monitor: ["INR if on vitamin K antagonists [EU-SmPC]."],
  local: notBT("Oral vitamin E capsules are used where absorption allows [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tocopherol", indication_id: "adult", label: "Vitamin E deficiency / malabsorption — 100 mg deep IM once a month (adult)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 720, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 50, unit: "mg/mL" }], rounding: "Whole ampoule (2 mL)", flags: ["Deep IM only — not SC", "Castor-oil excipient: anaphylactoid risk"], sources: ["EU-SmPC"] },
    { drug: "tocopherol", indication_id: "child", label: "Child vitamin E malabsorption — 5 mg/kg IM every 15 days (label 5–10 mg/kg)", route: "IM", population: pop(0, 216, null, null),
      basis: "mg_per_kg", dose: { value: 5, unit: "mg", per: "kg" }, interval_h: 360, caps: { max_single: 100, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 50, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Range 5–10 mg/kg", "IV only within lipid emulsion"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vitamine E Provepharm 100 mg/2 mL, solution injectable IM (France) — RCP, translated from French", BU("60716659"), BD), NEML_SRC],
  dose: { tagline: "Vitamin E injection for malabsorption — adult 100 mg deep IM monthly; child 5–10 mg/kg every 15 days.",
    cautionTitle: "Castor oil and anticoagulants",
    caution: "The solution contains polyoxyethylated hydrogenated castor oil (Cremophor) as solubiliser, which can cause sudden falls in blood pressure and anaphylactoid reactions; give only by deep intramuscular injection, never subcutaneously. Vitamin E can alter coagulation (INR, prothrombin time) in vitamin K deficiency or with vitamin K antagonists, increasing bleeding risk [EU-SmPC, translated].",
    adult: [{ ind: "Deficiency / malabsorption", text: "100 mg deep IM monthly.", calc: ["adult"] }],
    child: [{ ind: "Malabsorption", text: "5–10 mg/kg IM every 15 days.", calc: ["child"] }] }
});

FDB_M("eosin", {
  inn: "Eosin (disodium) 2% solution", atc: "D08AX02", cls: "Drying dye, weak antiseptic",
  linked: ["povidone-iodine", "potassium-permanganate"],
  forms: ["Cutaneous solution 2% in sterile single-dose containers (Eosine aqueuse) [EU-SmPC]."],
  moa: "Drying dye with very weak antiseptic activity; water-soluble, almost no skin penetration [EU-SmPC].",
  pk: ["Practically no skin absorption [EU-SmPC]."],
  ind: { adult: ["Adjunct for skin conditions that are bacterial or at risk of superinfection, especially napkin (diaper) dermatitis in infants [EU-SmPC]."], paed: ["Infants included [EU-SmPC]."] },
  adult: [["Apply", "Once or twice daily with a compress or poured on the area [EU-SmPC]."]],
  paed: { tiers: ["As adults [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Not applicable [EU-SmPC].", other: "Avoid using with other skin solutions at the same time or one after another [EU-SmPC]." },
  tox: { human: "Not applicable [EU-SmPC].", animal: LD, manage: "Not applicable [EU-SmPC]." },
  contra: ["Hypersensitivity to eosin [EU-SmPC]."],
  ae: { common: ["Red staining of skin and clothes [UNVERIFIED-KNOWLEDGE]."], serious: ["Photosensitivity; localised rashes [EU-SmPC]"] },
  monitor: ["Stains skin red — can mask infection; review if not improving [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Barrier creams (zinc oxide) for nappy rash [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Eosine aqueuse 2%, solution pour application cutanée en récipient unidose (France) — RCP, translated from French", BU("62664143"), BD), NEML_SRC],
  dose: { tagline: "2% eosin drying solution — dab on once or twice daily, e.g. infant nappy rash.",
    cautionTitle: "Skin only",
    caution: "For cutaneous use only. Because of possible interference, simultaneous or successive use with other skin solutions should be avoided. Risk of photosensitisation and localised skin eruptions [EU-SmPC, translated].",
    adult: [{ ind: "Skin", text: "Apply 1–2 × daily." }],
    child: [{ ind: "Nappy rash", text: "Apply 1–2 × daily." }] }
});

FDB_M("chlortetracycline", {
  inn: "Chlortetracycline (hydrochloride) 3% ointment", atc: "A01AB21 D06AA02 J01AA03 S01AA02", cls: "Topical tetracycline antibiotic",
  linked: ["tetracycline", "mupirocin", "fusidic-acid"],
  forms: ["Ointment 3% (Aureomycine Evans 3%); eye ointment 1% in some countries [EU-SmPC]."],
  moa: "Bacteriostatic tetracycline: inhibits bacterial protein synthesis [EU-SmPC].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Staphylococcal and streptococcal skin infection: impetigo — alone for few localised lesions, as adjunct to systemic antibiotics in extensive forms; decolonising skin and mucosal carriage in staphylococcal carriers and after boils [EU-SmPC]."], paed: ["As adults [EU-SmPC]."] },
  adult: [["Apply", "2 or 3 times daily [EU-SmPC]."], ["Duration", "Not more than 8 days (risk of resistance) [EU-SmPC]."]],
  paed: { tiers: ["As adults [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Not applicable; do not use on the breast during breastfeeding (infant could swallow it) [EU-SmPC].", other: "Skin sensitisation may prevent later systemic use of a tetracycline [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Not applicable [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to chlortetracycline or excipients, especially wool fat (lanolin); breast infections during breastfeeding [EU-SmPC]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Allergic contact eczema, which can spread beyond treated areas [EU-SmPC]", "Photosensitisation [EU-SmPC]", "Lanolin contact dermatitis [EU-SmPC]"] },
  monitor: ["Avoid sun and UV exposure; not for weeping, macerated, skin-fold lesions or leg ulcers [EU-SmPC]."],
  local: notBT("Fusidic acid or mupirocin are usual topical alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Aureomycine Evans 3%, pommade (France) — RCP, translated from French", BU("61168404"), BD), NEML_SRC],
  dose: { tagline: "Tetracycline skin ointment for limited impetigo and staphylococcal carriage — 2–3 times daily for at most 8 days.",
    cautionTitle: "Duration and streptococci",
    caution: "Treatment should not exceed 8 days because of the risk of selecting resistant organisms. In streptococcal infection, systemic antibiotic treatment should be considered. Skin sensitisation may compromise later systemic use of an antibiotic of the same family. Avoid UV exposure (photosensitisation) [EU-SmPC, translated].",
    adult: [{ ind: "Impetigo, carriage", text: "2–3 × daily; ≤ 8 days." }],
    child: [{ ind: "Impetigo", text: "As adults." }] }
});

FDB_M("pirenzepine", {
  inn: "Pirenzepine (dihydrochloride)", atc: "A02BX03", cls: "Selective M1 antimuscarinic (antiulcer)",
  linked: ["omeprazole", "famotidine", "ranitidine"],
  forms: ["Tablets 50 mg (Gastrozepin) [EU-SmPC]."],
  moa: "Selective M1 muscarinic antagonist reducing gastric acid secretion [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion — care in severe renal impairment [EU-SmPC]."],
  ind: { adult: ["Duodenal ulcer; gastric ulcer (exclude cancer first) [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Usual", "50 mg twice daily (morning and evening), 30 min before meals [EU-SmPC]."], ["Severe or complicated ulcer", "50 mg three times daily [EU-SmPC]."], ["Duration", "4–8 weeks for healing [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "CrCl < 30: watch for side effects and reduce dose if needed [EU-SmPC].", preg: "Insufficient human data [EU-SmPC].", other: "Caution in glaucoma, prostatic enlargement, tachycardia; stop if visual disturbance or urinary retention [EU-SmPC]." },
  tox: { human: "Atropine-like: visual disturbance, tachycardia, dry mouth, warm dry flushed skin, urinary retention, ileus, restlessness or drowsiness [EU-SmPC].", animal: LD, manage: "Parasympathomimetic such as physostigmine [EU-SmPC]." },
  contra: ["Hypersensitivity; paralytic ileus [EU-SmPC]."],
  ae: { common: ["Dry mouth (very common); headache, accommodation disturbance, diarrhoea, constipation, rash [EU-SmPC]."], serious: ["Urinary retention (uncommon) [EU-SmPC]", "Tachycardia; anaphylaxis [EU-SmPC]", "Confusion (very rare) [EU-SmPC]"] },
  monitor: ["Anticholinergic effects, especially above 100 mg/day [EU-SmPC].", "Confirm ulcer healing; H. pylori eradication where indicated [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Omeprazole is the NEML ulcer drug [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "pirenzepine", indication_id: "adult", label: "Duodenal / gastric ulcer — 50 mg twice daily before meals (adult; severe 50 mg three times daily)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 50, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole tablet", renal_note: "CrCl < 30: reduce if side effects.", flags: ["Exclude gastric cancer", "Stop if urinary retention or blurred vision"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Gastrozepin 50 mg Tabletten (Germany) — Fachinformation, Hikma, translated from German", "https://www.hikma.com/media/jnbl3tyt/spcde-gastrozepin50mg-2501106-clean.pdf", "Nov 2025 (Hikma)"), NEML_SRC],
  dose: { tagline: "M1 antimuscarinic for peptic ulcer — 50 mg twice daily before meals (three times daily if severe) for 4–8 weeks.",
    cautionTitle: "Masking cancer",
    caution: "Treatment with Gastrozepin 50 mg can mask symptoms of gastric carcinoma and so delay its diagnosis; before treating gastric ulcers, malignancy should be excluded by suitable investigations. Stop treatment if anticholinergic effects such as visual disturbance or urinary retention occur [EU-SmPC, translated].",
    adult: [{ ind: "Peptic ulcer", text: "50 mg BD before meals; severe 50 mg TDS; 4–8 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("glycerol", {
  inn: "Glycerol (glycerin) — rectal suppositories", atc: "A06AG04 A06AX01", cls: "Osmotic / lubricant rectal laxative",
  linked: ["bisacodyl", "lactulose"],
  forms: ["Suppositories: adult 3 g, child 1.5 g, infant 920 mg glycerol (Supositorios de Glicerina Vilardell) [EU-SmPC]."],
  moa: "Osmotic dehydrating agent with hygroscopic and lubricant properties; stimulates rectal emptying [EU-SmPC].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Occasional constipation [EU-SmPC]."], paed: ["Children and infants with age-specific strengths [EU-SmPC]."] },
  adult: [["Adults and over 12 y", "1 adult suppository (3 g) daily [EU-SmPC]."], ["Limit", "Not more than 7 days in a row without medical advice [EU-SmPC]."]],
  paed: { tiers: ["Over 12 years: adult suppository 3 g daily [EU-SmPC].", "2–12 years: child suppository 1.5 g daily [EU-SmPC].", "Under 2 years: infant suppository 920 mg daily [EU-SmPC]."], transition: "Adult strength from 12 years.", calcNote: "Fixed suppository strengths — no calculator." },
  adj: { preg: "Use according to medical judgement [EU-SmPC].", other: "Avoid chronic use [EU-SmPC]." },
  tox: { human: "Prolonged misuse may cause irritable colon [EU-SmPC].", animal: LD, manage: "Stop; review bowel habit [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; anorectal disease, haemorrhagic proctocolitis, inflamed haemorrhoids; cramps, colic, nausea, vomiting or signs of appendicitis, bowel obstruction, acute inflammatory bowel disease, or abdominal pain of unknown cause; adult strength under 12 years [EU-SmPC]."],
  ae: { common: ["Anal itching, pain, irritation [EU-SmPC]."], serious: ["None specific [EU-SmPC]"] },
  monitor: ["Stop and reassess if blood in stool, pain, or no improvement [EU-SmPC]."],
  local: notBT("Bisacodyl suppositories and lactulose are NEML options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Supositorios de Glicerina Vilardell Adultos / Niños / Lactantes (Spain) — ficha técnica, translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/18942/FT_18942.pdf", "Apr 2012 (CIMA — AEMPS, Spain)"), NEML_SRC],
  dose: { tagline: "Glycerin suppository for occasional constipation — one a day (adult 3 g, child 1.5 g, infant 920 mg), up to 7 days.",
    cautionTitle: "Abdominal pain",
    caution: "Laxatives are contraindicated in patients with cramps, colic, nausea, vomiting or other signs of appendicitis, intestinal obstruction, acute inflammatory bowel disease, or any abdominal pain of unknown cause. Avoid chronic use; do not use for more than 7 consecutive days without medical advice. Stop if blood in stools, irritation or pain occurs [EU-SmPC, translated].",
    adult: [{ ind: "Constipation", text: "1 × 3 g suppository daily; ≤ 7 days." }],
    child: [{ ind: "2–12 y", text: "1 × 1.5 g daily." }, { ind: "< 2 y", text: "1 × 920 mg daily." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
