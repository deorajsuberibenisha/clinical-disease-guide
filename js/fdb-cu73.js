/* Clinical Disease Guide — Drug monograph database, batch CU-73 (12 Dec 2026): incobotulinumtoxinA, rimabotulinumtoxinB, letibotulinumtoxinA, ferumoxytol, crotamiton.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-73 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const BOT_ADJ = { other: "Units are specific to each botulinum toxin product and cannot be converted to or compared with any other product's units [FDA]." };
FDB_M("incobotulinumtoxina", {
  inn: "IncobotulinumtoxinA (botulinum toxin type A, complexing-protein free)", atc: "M03AX01", cls: "Acetylcholine release inhibitor (neurotoxin)", risk: "Standard",
  linked: ["onabotulinumtoxina", "rimabotulinumtoxinb", "letibotulinumtoxina"],
  forms: ["Powder for injection 50, 100 or 200 Units; reconstitute with preservative-free 0.9% saline [FDA]."],
  moa: "Blocks acetylcholine release at cholinergic nerve terminals [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Chronic sialorrhoea; upper limb spasticity; cervical dystonia; blepharospasm; glabellar/forehead/lateral canthal lines [FDA]."], paed: ["Chronic sialorrhoea and upper limb spasticity from 2 years [FDA]."] },
  adult: [["Chronic sialorrhoea", "100 Units per session: 30 Units per parotid and 20 Units per submandibular gland; no sooner than every 16 weeks [FDA]."], ["Upper limb spasticity", "Up to 400 Units divided among affected muscles [FDA]."], ["Cervical dystonia", "Initial 120 Units per session [FDA]."], ["Blepharospasm", "Initial 50 Units (25 Units per eye); max 100 Units per session [FDA]."], ["Facial lines", "Glabellar 20 Units; all three areas together max 64 Units; repeat no more often than every 3 months [FDA]."]],
  paed: { tiers: ["Upper limb spasticity (≥ 2 y): 8 Units/kg per single limb (max 200 Units); both limbs 16 Units/kg (max 400 Units) [FDA].", "Chronic sialorrhoea (≥ 2 y): weight-band table, from 20 Units total at 12–15 kg to 75 Units at ≥ 30 kg [FDA]."], transition: "Adult doses in adults.", calcNote: "Paediatric single-limb spasticity block; sialorrhoea by label table." },
  adj: BOT_ADJ,
  tox: { human: "Botulinum-like systemic weakness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive/respiratory care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known hypersensitivity to any botulinum toxin product or excipients [FDA].", "Infection at the proposed injection site(s) [FDA]."],
  ae: { common: ["Dry mouth, dysphagia (sialorrhoea, cervical dystonia); eyelid ptosis (blepharospasm) [UNVERIFIED-KNOWLEDGE]."], serious: ["Distant spread of toxin effect [FDA]"] },
  monitor: ["Swallowing and breathing after treatment [FDA]."],
  local: notBT(),
  calc: [
    { drug: "incobotulinumtoxina", indication_id: "ped_uls", label: "Paediatric upper limb spasticity (≥ 2 y) — 8 Units/kg per limb (max 200 Units)", route: "IM", population: pop(24, 215, null, null),
      basis: "mg_per_kg", dose: { value: 8, unit: "Units", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 200, unit: "Units" }, weight_basis: "actual",
      formulations: [], rounding: "Whole Units", flags: ["Per single upper limb", "Both limbs: 16 Units/kg, max 400 Units"], sources: ["FDA"] }
  ],
  sources: [FDA("XEOMIN (incobotulinumtoxinA) for injection — Merz", "3f35d6e0-3450-4abc-a0da-cc7b277e7c6e", "2026-07-10"), NEML_SRC],
  dose: { tagline: "Botulinum toxin A (Xeomin) — sialorrhoea 100 U, cervical dystonia 120 U, blepharospasm 50 U; children spasticity 8 U/kg per limb.",
    boxedTitle: "Distant spread of toxin effect",
    boxed: "Postmarketing reports indicate that the effects of XEOMIN and all botulinum toxin products may spread from the area of injection to produce symptoms consistent with botulinum toxin effects. These may include asthenia, generalized muscle weakness, diplopia, blurred vision, ptosis, dysphagia, dysphonia, dysarthria, urinary incontinence and breathing difficulties. These symptoms have been reported hours to weeks after injection. Swallowing and breathing difficulties can be life threatening and there have been reports of death. The risk of symptoms is probably greatest in children treated for spasticity but symptoms can also occur in adults treated for spasticity and other conditions, particularly in those patients who have underlying conditions that would predispose them to these symptoms. In unapproved uses, including lower limb spasticity in children, and in approved indications, cases of spread of effect have been reported at doses comparable to those used to treat cervical dystonia and at lower doses. [FDA]",
    adult: [{ ind: "Chronic sialorrhoea", text: "100 Units per session, ≥ 16 weeks apart." }, { ind: "Upper limb spasticity", text: "Up to 400 Units." }, { ind: "Cervical dystonia", text: "120 Units initially." }, { ind: "Blepharospasm", text: "50 Units (25 per eye)." }],
    child: [{ ind: "Upper limb spasticity (≥ 2 y)", text: "8 Units/kg per limb, max 200 Units.", calc: ["ped_uls"] }] }
});

FDB_M("rimabotulinumtoxinb", {
  inn: "RimabotulinumtoxinB (botulinum toxin type B)", atc: "M03AX01", cls: "Acetylcholine release inhibitor (neurotoxin, type B)", risk: "Standard",
  linked: ["onabotulinumtoxina", "incobotulinumtoxina"],
  forms: ["Injection 5,000 Units/mL: 2,500 Units/0.5 mL, 5,000 Units/1 mL, 10,000 Units/2 mL vials [FDA]."],
  moa: "Cleaves synaptobrevin, blocking acetylcholine release [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action; effect lasts 12–16 weeks in cervical dystonia [FDA]."],
  ind: { adult: ["Cervical dystonia in adults [FDA].", "Chronic sialorrhoea in adults [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Cervical dystonia", "2,500–5,000 Units divided among affected muscles (patients who have tolerated botulinum toxin) [FDA]."], ["Chronic sialorrhoea", "1,500–3,500 Units: 500–1,500 Units per parotid and 250 Units per submandibular gland; no more often than every 12 weeks [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed unit ranges." },
  adj: BOT_ADJ,
  tox: { human: "Botulinum-like systemic weakness [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive/respiratory care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any botulinum toxin product [FDA].", "Infection at the injection site [FDA]."],
  ae: { common: ["Dry mouth, dysphagia [UNVERIFIED-KNOWLEDGE]."], serious: ["Distant spread of toxin effect [FDA]"] },
  monitor: ["Swallowing and breathing [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rimabotulinumtoxinb", indication_id: "cd", label: "Cervical dystonia — 2,500–5,000 Units per session", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 2500, value_max: 5000, unit: "Units", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 5000, unit: "Units" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5000, unit: "Units/mL" }], rounding: "Nearest 0.1 mL", flags: ["Divided among affected muscles"], sources: ["FDA"] },
    { drug: "rimabotulinumtoxinb", indication_id: "sial", label: "Chronic sialorrhoea — 1,500–3,500 Units per session", route: "Intraglandular", population: ADULT,
      basis: "fixed", dose: { value: 1500, value_max: 3500, unit: "Units", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 3500, unit: "Units" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 5000, unit: "Units/mL" }], rounding: "Nearest 0.1 mL", flags: ["Parotid 500–1,500 Units each; submandibular 250 Units each", "≥ 12 weeks apart"], sources: ["FDA"] }
  ],
  sources: [FDA("MYOBLOC (rimabotulinumtoxinB) injection — Solstice/Supernus", "675cb354-9d13-482e-8ac2-22f709c58b4f", "2026-10-05"), NEML_SRC],
  dose: { tagline: "Botulinum toxin B (Myobloc) — cervical dystonia 2,500–5,000 U; sialorrhoea 1,500–3,500 U every ≥ 12 weeks.",
    boxedTitle: "Distant spread of toxin effect",
    boxed: "Postmarketing reports indicate that the effects of MYOBLOC and all botulinum toxin products may spread from the area of injection to produce symptoms consistent with botulinum toxin effects. These may include asthenia, generalized muscle weakness, diplopia, blurred vision, ptosis, dysphagia, dysphonia, dysarthria, urinary incontinence, and breathing difficulties. These symptoms have been reported hours to weeks after injection. Swallowing and breathing difficulties can be life threatening and there have been reports of death. The risk of symptoms is probably greatest in children treated for spasticity but symptoms can also occur in adults treated for spasticity and other conditions, particularly in those patients who have underlying conditions that would predispose them to these symptoms. In unapproved uses, including spasticity in children and adults, and in approved indications, cases of spread of effect have occurred at doses comparable to those used to treat cervical dystonia and at lower doses. [FDA]",
    adult: [{ ind: "Cervical dystonia", text: "2,500–5,000 Units.", calc: ["cd"] }, { ind: "Chronic sialorrhoea", text: "1,500–3,500 Units.", calc: ["sial"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("letibotulinumtoxina", {
  inn: "LetibotulinumtoxinA-wlbg", atc: "M03AX01", cls: "Acetylcholine release inhibitor (aesthetic botulinum toxin)", risk: "Standard",
  linked: ["onabotulinumtoxina", "incobotulinumtoxina"],
  forms: ["Powder for injection 50 or 100 Units; reconstitute to 4 Units/0.1 mL [FDA]."],
  moa: "Blocks acetylcholine release [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary improvement of moderate–severe glabellar lines in adults [FDA]."], paed: ["Not indicated [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Glabellar lines", "20 Units per session: 4 Units (0.1 mL) into each of 5 sites (2 per corrugator, 1 procerus) [FDA]."]],
  paed: { tiers: ["Not indicated [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 20 Units." },
  adj: BOT_ADJ,
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to any botulinum toxin preparation or excipients [FDA].", "Infection at the injection site [FDA]."],
  ae: { common: ["Headache, eyelid ptosis [UNVERIFIED-KNOWLEDGE]."], serious: ["Distant spread of toxin effect [FDA]"] },
  monitor: ["Advise on swallowing/breathing symptoms [FDA]."],
  local: notBT(),
  calc: [
    { drug: "letibotulinumtoxina", indication_id: "gl", label: "Glabellar lines — 20 Units (5 × 4 Units)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "Units", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 20, unit: "Units" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole Units", flags: ["4 Units into each of 5 sites"], sources: ["FDA"] }
  ],
  sources: [FDA("LETYBO (letibotulinumtoxinA-wlbg) for injection — Hugel", "910e5d0e-4d0b-4de8-8e2d-97879a044181", "2024-11-18"), NEML_SRC],
  dose: { tagline: "Aesthetic botulinum toxin A — glabellar lines 20 Units (5 × 4 Units); not for spasticity.",
    boxedTitle: "Distant spread of toxin effect",
    boxed: "The effects of all botulinum toxin products, including LETYBO, may spread from the area of injection to produce symptoms consistent with botulinum toxin effects. These symptoms have been reported hours to weeks after injection. Swallowing and breathing difficulties can be life threatening and there have been reports of death. LETYBO is not approved for the treatment of spasticity or any conditions other than glabellar lines. [FDA]",
    adult: [{ ind: "Glabellar lines", text: "20 Units per session.", calc: ["gl"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("ferumoxytol", {
  inn: "Ferumoxytol", atc: "B03AC", cls: "Intravenous iron (superparamagnetic iron oxide)", risk: "Standard",
  linked: ["saccharated-iron-oxide", "ferrous-sulfate"],
  forms: ["Injection 510 mg elemental iron/17 mL (30 mg/mL) single-dose vial [FDA]."],
  moa: "Iron oxide nanoparticle; iron released in macrophages for haemoglobin synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life ~15 h; capacity-limited elimination; not removed by haemodialysis [FDA]."],
  ind: { adult: ["Iron deficiency anaemia in adults intolerant of or not responding to oral iron, or with chronic kidney disease [FDA]."], paed: ["Safety and effectiveness not established < 18 years [FDA]."] },
  adult: [["IDA", "510 mg IV infusion, then a second 510 mg dose 3–8 days later; infuse in 50–200 mL saline or 5% dextrose over ≥ 15 min, patient reclined [FDA]."], ["Haemodialysis", "Give once BP is stable and after ≥ 1 h of dialysis [FDA]."], ["Response", "Check Hb, ferritin, iron, TSAT ≥ 1 month after the second dose; may repeat for persistent/recurrent IDA [FDA]."], ["Spacing", "≥ 30 min from other drugs that can cause hypersensitivity or hypotension [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 510 mg × 2." },
  adj: { preg: "Limited data; untreated IDA and maternal anaphylaxis both carry fetal risk [FDA].", other: "Alters MRI images for months [FDA] [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Iron accumulation/haemosiderosis [FDA].", animal: LD, manage: "Not dialysable; consider iron overload management [FDA]." },
  contra: ["Hypersensitivity to ferumoxytol [FDA].", "History of allergic reaction to any IV iron [FDA]."],
  ae: { common: ["Diarrhoea, headache, nausea, dizziness, hypotension, constipation (≥ 2%) [FDA]."], serious: ["Anaphylaxis, cardiorespiratory arrest [FDA]", "Hypotension [FDA]", "Iron overload [FDA]"] },
  monitor: ["BP and pulse during and ≥ 30 min after infusion [FDA].", "Haematologic response; avoid in iron overload [FDA]."],
  local: notBT("Iron sucrose (saccharated iron oxide) is the usual IV iron [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "ferumoxytol", indication_id: "ida", label: "Iron deficiency anaemia — 510 mg IV, repeat once 3–8 days later", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 510, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 510, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 30, unit: "mg/mL" }], rounding: "Whole vial (17 mL)", flags: ["Second 510 mg dose 3–8 days later", "Over ≥ 15 min; observe 30 min"], sources: ["FDA"] }
  ],
  sources: [FDA("FERAHEME (ferumoxytol) injection — AMAG/Covis", "32b0e320-a739-11dc-a704-0002a5d5c51b", "2026-05-31"), NEML_SRC],
  dose: { tagline: "IV iron — 510 mg over ≥ 15 min, repeat once after 3–8 days; anaphylaxis risk, observe 30 min.",
    boxedTitle: "Risk for serious hypersensitivity / anaphylaxis",
    boxed: "Fatal and serious hypersensitivity reactions including anaphylaxis have occurred in patients receiving Feraheme. Initial symptoms may include hypotension, syncope, unresponsiveness, cardiac/cardiorespiratory arrest. Only administer Feraheme as an intravenous infusion over at least 15 minutes and only when personnel and therapies are immediately available for the treatment of anaphylaxis and other hypersensitivity reactions. Observe for signs or symptoms of hypersensitivity reactions during and for at least 30 minutes following Feraheme infusion including monitoring of blood pressure and pulse during and after Feraheme administration. Hypersensitivity reactions have occurred in patients in whom a previous Feraheme dose was tolerated. [FDA]",
    adult: [{ ind: "Iron deficiency anaemia", text: "510 mg IV, then 510 mg 3–8 days later.", calc: ["ida"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("crotamiton", {
  inn: "Crotamiton", atc: "D04AX01 P03AX03", cls: "Scabicide and antipruritic (topical)", risk: "Standard",
  linked: ["permethrin", "benzyl-benzoate", "ivermectin"],
  forms: ["Lotion 10% [FDA]."],
  moa: "Scabicidal and antipruritic [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Scabies eradication; symptomatic treatment of pruritic skin [FDA]."], paed: ["Safety and effectiveness in children not established [FDA]."] },
  adult: [["Scabies", "Shake well; massage into the whole body from chin to toes incl. folds and under trimmed nails; second application 24 h later; change clothing and bedding next morning; cleansing bath 48 h after the last application [FDA]."], ["Pruritus", "Massage gently into affected areas until absorbed; repeat as needed [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Not for eyes, mouth or vagina [FDA]." },
  tox: { human: "Ingestion: burning mouth, GI irritation, nausea, vomiting, abdominal pain [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity/allergy to crotamiton or primary irritation to topical drugs [FDA]."],
  ae: { common: ["Dermatitis, pruritus, rash; allergic sensitisation (few patients) [FDA]."], serious: [] },
  monitor: ["Treat close contacts and launder bedding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Permethrin and benzyl benzoate are the usual scabicides [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("CROTAN (crotamiton 10%) lotion — Marnel", "6f7478fa-ed2b-4943-9d40-1fd0161a0854", "2026-09-25"), NEML_SRC],
  dose: { tagline: "10% lotion for scabies (chin to toes, repeat at 24 h, wash off at 48 h) and itch.",
    adult: [{ ind: "Scabies", text: "Apply chin to toes; repeat after 24 h; bathe 48 h after last application." }, { ind: "Pruritus", text: "Massage into itchy areas as needed." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-12 */
(function(){ const B = {"crotamiton":{"IN":[["Crotorax","Abbott Healthcare Pvt Ltd","Crotorax 10% Bottle Of 60Ml Lotion"],["Crotowin","Zee Laboratories Ltd","Crotowin Lotion"]],"BD":[["Cronix","UniMed UniHealth Pharmaceuticals Ltd","10%"],["Curex","Kumudini Pharma Ltd","10%"],["Crodex","Gaco Pharmaceuticals Ltd","10%"]],"src":["https://pharmeasy.in/online-medicine-order/crotorax-10-lotion-60ml-42322","https://pharmeasy.in/online-medicine-order/crotowin-lotion-96334","https://medex.com.bd/brands/40250/cronix-10-cream","https://medex.com.bd/brands/367/curex-10-cream","https://medex.com.bd/brands/365/crodex-10-cream"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
