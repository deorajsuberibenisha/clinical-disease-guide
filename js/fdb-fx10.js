/* Clinical Disease Guide — Drug monograph database, batch FX-10 (10 Dec 2026): somapacitan, somatrogon, tapinarof, tirbanibulin, sofpironium-bromide.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-10 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("somapacitan", {
  inn: "Somapacitan", atc: "H01AC07", cls: "Long-acting (albumin-binding) growth hormone analogue",
  linked: ["somatropin", "somatrogon"],
  forms: ["Prefilled pens: 5 mg/1.5 mL (3.3 mg/mL), 10 mg/1.5 mL (6.7 mg/mL), 15 mg/1.5 mL (10 mg/mL) [FDA]."],
  moa: "GH analogue with reversible albumin binding that delays elimination, allowing weekly dosing [FDA].",
  pk: ["Albumin binding prolongs half-life — once-weekly dosing [FDA]."],
  ind: { adult: ["Adult growth hormone deficiency (replacement) [FDA]."], paed: ["From 2.5 years: GH deficiency; short stature born SGA without catch-up by 2 y; Noonan syndrome; idiopathic short stature; Turner syndrome [FDA]."] },
  adult: [["Adult GHD", "Start 1.5 mg SC once weekly; increase by about 0.5–1.5 mg every 2–4 weeks by response and IGF-1; max 8 mg weekly [FDA]."], ["Women on oral oestrogen", "Start 2 mg once weekly [FDA]."], ["Missed dose", "Give within 3 days, then resume the usual day [FDA]."]],
  paed: { tiers: ["GH deficiency: 0.16 mg/kg once weekly [FDA].", "SGA / Noonan / ISS / Turner: 0.24 mg/kg once weekly [FDA].", "Individualise by growth response; switching from daily GH — stop daily GH and start weekly on chosen day [FDA]."], transition: "Adult GHD dosing is fixed-mg, titrated by IGF-1.", calcNote: "Weekly mg/kg (actual weight)." },
  adj: { other: "May reduce insulin sensitivity — monitor glucose [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Acute critical illness after open-heart or abdominal surgery, multiple trauma, or acute respiratory failure [FDA].", "Hypersensitivity to somapacitan [FDA].", "Children with closed epiphyses; active malignancy; active proliferative or severe non-proliferative diabetic retinopathy; Prader-Willi with severe obesity, airway obstruction/sleep apnoea or severe respiratory impairment [FDA]."],
  ae: { common: ["Children: nasopharyngitis, headache, pyrexia, pain in extremity, injection-site reactions [FDA]."], serious: ["Severe hypersensitivity incl. anaphylaxis [FDA]", "Neoplasm progression; second neoplasm in childhood cancer survivors [FDA]", "Glucose intolerance / diabetes [FDA]", "Intracranial hypertension, SCFE, scoliosis progression, pancreatitis (GH class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Growth, IGF-1, glucose, thyroid function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "somapacitan", indication_id: "ghd", label: "Child GHD — 0.16 mg/kg SC once weekly", route: "SC", population: pop(30, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.16, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Dial the mg dose on the pen (several pen strengths)", flags: ["Once weekly", "Adjust to growth response"], sources: ["FDA"] },
    { drug: "somapacitan", indication_id: "sga", label: "SGA / Noonan / ISS / Turner — 0.24 mg/kg SC once weekly", route: "SC", population: pop(30, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.24, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Dial the mg dose on the pen (several pen strengths)", flags: ["Once weekly", "Adjust to growth response"], sources: ["FDA"] },
    { drug: "somapacitan", indication_id: "adult", label: "Adult GHD — start 1.5 mg SC once weekly (max 8 mg)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Dial the mg dose on the pen (several pen strengths)", flags: ["Oral oestrogen: start 2 mg", "Titrate by IGF-1, max 8 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SOGROYA (somapacitan-beco) injection — Novo Nordisk (BLA761156), label effective 2026-11-20", CU_DM("eadd03b4-adc3-4b88-8a24-9d205c5b85aa")], NEML_SRC],
  dose: { tagline: "Once-weekly growth hormone — children 0.16 mg/kg (GHD) or 0.24 mg/kg (SGA, Noonan, ISS, Turner); adults 1.5 mg titrated.",
    adult: [{ ind: "Adult GHD", text: "1.5 mg weekly, titrate to max 8 mg.", calc: ["adult"] }],
    child: [{ ind: "GH deficiency ≥ 2.5 y", text: "0.16 mg/kg weekly.", calc: ["ghd"] }, { ind: "SGA, Noonan, ISS, Turner", text: "0.24 mg/kg weekly.", calc: ["sga"] }] }
});

FDB_M("somatrogon", {
  inn: "Somatrogon", atc: "H01AC08", cls: "Long-acting (CTP-fused) growth hormone analogue",
  linked: ["somatropin", "somapacitan"],
  forms: ["Prefilled pens: 24 mg/1.2 mL (20 mg/mL, 0.2 mg steps), 60 mg/1.2 mL (50 mg/mL, 0.5 mg steps) [FDA]."],
  moa: "GH fused to CTP peptides, extending half-life for weekly dosing [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effective half-life about 38 h; present in circulation about a week [FDA]."],
  ind: { adult: ["—"], paed: ["Growth failure due to GH deficiency from 3 years [FDA]."] },
  adult: [["Note", "Paediatric indication only [FDA]."]],
  paed: { tiers: ["0.66 mg/kg (actual weight) SC once weekly, same day each week [FDA].", "Switching from daily GH: start the day after the last daily injection [FDA].", "If more than one injection is needed, use different sites [FDA]."], transition: "Not labelled for adults.", calcNote: "Weekly mg/kg." },
  adj: { other: "May reduce insulin sensitivity — monitor glucose [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Acute critical illness after open-heart or abdominal surgery, multiple trauma, or acute respiratory failure [FDA].", "Hypersensitivity to somatrogon [FDA].", "Closed epiphyses; active malignancy; active proliferative or severe non-proliferative diabetic retinopathy; Prader-Willi with severe obesity, airway obstruction/sleep apnoea or severe respiratory impairment [FDA]."],
  ae: { common: ["Injection-site reactions, nasopharyngitis, headache, pyrexia, anaemia, cough, vomiting, hypothyroidism, abdominal pain, rash, oropharyngeal pain [FDA]."], serious: ["Severe hypersensitivity [FDA]", "Neoplasm progression; second neoplasm [FDA]", "Glucose intolerance [FDA]", "Intracranial hypertension, SCFE, scoliosis, pancreatitis (GH class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Growth, IGF-1, glucose, thyroid [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "somatrogon", indication_id: "child", label: "Child GHD — 0.66 mg/kg SC once weekly", route: "SC", population: pop(36, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.66, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Dial the mg dose on the pen — steps 0.2 mg (24 mg pen) / 0.5 mg (60 mg pen)", flags: ["Once weekly, same day", "Split across sites if > 1 injection"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NGENLA (somatrogon-ghla) injection — Pfizer (BLA761184), label effective 2026-08-14", CU_DM("06dce529-b741-4a1b-8842-3ad77be6e308")], NEML_SRC],
  dose: { tagline: "Once-weekly growth hormone for paediatric GH deficiency (≥ 3 y) — 0.66 mg/kg.",
    adult: [{ ind: "—", text: "Paediatric indication only." }],
    child: [{ ind: "GH deficiency ≥ 3 y", text: "0.66 mg/kg once weekly.", calc: ["child"] }] }
});

FDB_M("tapinarof", {
  inn: "Tapinarof", atc: "D05AX07", cls: "Topical aryl hydrocarbon receptor agonist",
  linked: ["calcipotriol"],
  forms: ["Cream 1% (10 mg/g) [FDA]."],
  moa: "Activates the aryl hydrocarbon receptor, lowering IL-17 and restoring skin barrier [UNVERIFIED-KNOWLEDGE].",
  pk: ["Low systemic exposure after topical use [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Plaque psoriasis [FDA].", "Atopic dermatitis [FDA]."], paed: ["Atopic dermatitis from 2 years [FDA].", "Psoriasis in children: not established [FDA]."] },
  adult: [["Psoriasis / atopic dermatitis", "Thin layer to affected areas once daily; wash hands after (unless treating hands) [FDA]."]],
  paed: { tiers: ["Atopic dermatitis ≥ 2 years: thin layer once daily [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { other: "Not for oral, eye or vaginal use [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Psoriasis: folliculitis, nasopharyngitis, contact dermatitis, headache, itch, influenza [FDA].", "Atopic dermatitis: upper/lower respiratory infection, folliculitis, headache, asthma, vomiting, ear infection, limb pain, abdominal pain [FDA]."], serious: ["None specific labelled [FDA]"] },
  monitor: ["Skin response; folliculitis [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "VTAMA (tapinarof) cream 1% — Organon (NDA215272), label effective 2026-11-17", CU_DM("9309d20f-8cd4-4c96-93fa-7f730e83c7ab")], NEML_SRC],
  dose: { tagline: "Non-steroid cream for psoriasis and atopic dermatitis (≥ 2 y) — thin layer once daily.",
    adult: [{ ind: "Psoriasis / atopic dermatitis", text: "Thin layer once daily." }],
    child: [{ ind: "Atopic dermatitis ≥ 2 y", text: "Thin layer once daily." }] }
});

FDB_M("tirbanibulin", {
  inn: "Tirbanibulin", atc: "D06BX03", cls: "Topical microtubule inhibitor",
  linked: ["fluorouracil", "imiquimod"],
  forms: ["Ointment 1% unit-dose packets: 2.5 mg/250 mg and 3.5 mg/350 mg [FDA]."],
  moa: "Inhibits tubulin polymerisation and Src signalling in proliferating keratinocytes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Low systemic exposure; inactive metabolites [FDA]."],
  ind: { adult: ["Actinic keratosis of face or scalp (field up to 100 cm²) [FDA]."], paed: ["Not established under 18 [FDA]."] },
  adult: [["Actinic keratosis", "One packet once daily for 5 consecutive days to a field up to 100 cm² on face or balding scalp [FDA]."], ["Care", "Wash hands at once; do not wash or touch area for 8 h; keep away from eyes, mouth and lips [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Avoid until skin healed from other treatments [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Flush eyes with water if exposed [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Local skin reactions (erythema, flaking, crusting, swelling), application-site itch and pain [FDA]."], serious: ["Eye irritation on exposure [FDA]", "Severe local reactions — vesicles, erosion, ulceration [FDA]"] },
  monitor: ["Skin reaction at the treated field [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "KLISYRI (tirbanibulin) ointment 1% — Almirall (NDA213189), label effective 2026-06-24", CU_DM("589c8de8-b773-4d47-b60c-48471806cccc")], NEML_SRC],
  dose: { tagline: "5-day topical for actinic keratosis on face or scalp — one packet daily to ≤ 100 cm².",
    adult: [{ ind: "Actinic keratosis", text: "1 packet daily × 5 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sofpironium-bromide", {
  inn: "Sofpironium bromide", atc: "D11AA02", cls: "Topical anticholinergic (antimuscarinic)",
  linked: ["glycopyrronium", "oxybutynin"],
  forms: ["Topical gel 12.45% — metered pump, 72 mg sofpironium per 0.67 mL pump [FDA]."],
  moa: "Blocks muscarinic receptors on eccrine sweat glands [UNVERIFIED-KNOWLEDGE].",
  pk: ["Soft anticholinergic metabolised to an inactive form [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Primary axillary hyperhidrosis [FDA]."], paed: ["Primary axillary hyperhidrosis from 9 years [FDA]."] },
  adult: [["Axillary hyperhidrosis", "One pump per underarm once daily at bedtime, to clean dry skin; let dry 5 min; wash hands [FDA]."], ["Rules", "No shaving 8 h before; no shower 30 min before or washing 8 h after; flammable — no flame/smoking; once daily only [FDA]."]],
  paed: { tiers: ["≥ 9 years: same as adults [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { other: "Stop and seek care if urinary retention or blurred vision; watch for overheating in hot weather [FDA]." },
  tox: { human: "Anticholinergic effects [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Conditions worsened by anticholinergics: glaucoma, paralytic ileus, unstable cardiovascular status in acute haemorrhage, severe ulcerative colitis, toxic megacolon, myasthenia gravis, Sjögren's syndrome [FDA]."],
  ae: { common: ["Dry mouth, blurred vision, mydriasis, application-site pain, erythema, dermatitis, itch, irritation, urinary retention [FDA]."], serious: ["Urinary retention [FDA]", "Reduced sweating / heat illness [FDA]", "Blurred vision — avoid driving if affected [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Urinary and visual symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "SOFDRA (sofpironium) topical gel 12.45% — Botanix (NDA217347), label effective 2025-09-22", CU_DM("78f86f4f-658c-468b-bd54-49182ddcc7ac")], NEML_SRC],
  dose: { tagline: "Anticholinergic gel for underarm sweating (≥ 9 y) — one pump per underarm at bedtime.",
    adult: [{ ind: "Axillary hyperhidrosis", text: "1 pump per underarm nightly." }],
    child: [{ ind: "≥ 9 years", text: "Same as adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"tapinarof":{"IN":[["Psorituf","Eris Life Sciences Pvt Ltd","Psorituf 1% Tube Of 20Gm Cream"],["Tapio","Dr Reddy's Laboratories Ltd","Tapio 1% Tube Of 30Gm Cream"],["Tapyrix","Torrent Pharmaceuticals Ltd","Tapyrix 1% Tube Of 20Gm Cream"]],"BD":[["Tapina","Beximco Pharmaceuticals PLC","1%"],["Tapinor","Ziska Pharmaceuticals Ltd","1%"],["Tapirof","Nuvista Pharma PLC","1%"]],"src":["https://pharmeasy.in/online-medicine-order/psorituf-1-tube-of-20gm-cream-4868697","https://pharmeasy.in/online-medicine-order/tapio-1-tube-of-30gm-cream-4884426","https://pharmeasy.in/online-medicine-order/tapyrix-1-tube-of-20gm-cream-4891322","https://medex.com.bd/brands/35104/tapina-1-cream","https://medex.com.bd/brands/35106/tapinor-1-cream","https://medex.com.bd/brands/35107/tapirof-1-cream"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
