/* Clinical Disease Guide — Drug monograph database, batch CU-50 (10 Dec 2026): ceftobiprole, rezafungin, tavaborole, sulconazole, atovaquone-proguanil.
   US FDA labels and UK SmPCs.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-50 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("ceftobiprole", {
  inn: "Ceftobiprole", atc: "J01DI01", cls: "Fifth-generation cephalosporin (anti-MRSA)", risk: "Standard",
  linked: ["vancomycin", "daptomycin"],
  forms: ["Powder for infusion 667 mg ceftobiprole medocaril sodium (= 500 mg ceftobiprole) per vial (Zevtera) [FDA]."],
  moa: "Beta-lactam binding PBP2a, so active against MRSA as well as some Gram-negatives [UNVERIFIED-KNOWLEDGE].",
  pk: ["Infuse over 2 hours (2.67 mg/mL adults and ≥ 12 y; 5.33 mg/mL under 12 y) [FDA].", "Removed by haemodialysis — give after dialysis [FDA]."],
  ind: { adult: ["S. aureus bacteraemia incl. right-sided endocarditis (MSSA and MRSA) [FDA].", "Acute bacterial skin and skin-structure infection [FDA].", "Community-acquired bacterial pneumonia [FDA]."], paed: ["CABP from 3 months to < 18 years [FDA]."] },
  adult: [["SAB", "667 mg every 6 h on days 1–8, then every 8 h from day 9; up to 42 days [FDA]."], ["ABSSSI / CABP", "667 mg every 8 h for 5–14 days [FDA]."], ["CrCl > 150", "667 mg every 6 h [FDA]."]],
  paed: { tiers: ["CABP 3 months–< 12 years: 20 mg/kg (max 667 mg) every 8 h [FDA].", "12–< 18 years: 13.3 mg/kg (max 667 mg) every 8 h; 7–14 days [FDA]."], transition: "Adult dose from 18 years.", calcNote: "mg/kg for children." },
  adj: { renal: "SAB: CrCl 30–< 50 667 mg q8h (q12h from day 9); 15–< 30 333 mg q8h (q12h from day 9); < 15/HD 333 mg q24h. ABSSSI/CABP: 30–< 50 667 mg q12h; 15–< 30 333 mg q12h; < 15/HD 333 mg q24h. Children ≥ 2 y with eGFR 15–< 50: reduce per label [FDA]." },
  tox: { human: "No information [FDA].", animal: LD, manage: "Stop; supportive; removed by haemodialysis [FDA]." },
  contra: ["Severe hypersensitivity to ceftobiprole or other cephalosporins [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, raised liver enzymes, infusion-site reactions, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [FDA]", "C. difficile diarrhoea [UNVERIFIED-KNOWLEDGE]", "Seizures in renal impairment [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Renal function for dose; cultures [FDA]."],
  local: notBT("Cloxacillin or vancomycin per NEML."),
  calc: [
    { drug: "ceftobiprole", indication_id: "absssi", label: "ABSSSI / CABP — 667 mg every 8 h (2-h infusion)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 667, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 667, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 667, unit: "mg" }], rounding: "Whole vial",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 667, interval_h: 12, note: "CrCl 30–< 50: 667 mg every 12 h" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 333, interval_h: 12, note: "CrCl 15–< 30: 333 mg every 12 h" }, { crcl_min: 0, crcl_max: 14.999, action: "reduce_dose", set_value: 333, interval_h: 24, note: "CrCl < 15 or haemodialysis: 333 mg every 24 h, after dialysis" }],
      flags: ["Infuse over 2 h", "667 mg medocaril = 500 mg ceftobiprole", "CrCl > 150: every 6 h", "5–14 days"], sources: ["FDA"] },
    { drug: "ceftobiprole", indication_id: "sab", label: "S. aureus bacteraemia — 667 mg every 6 h (days 1–8)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 667, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 667, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 667, unit: "mg" }], rounding: "Whole vial",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 667, interval_h: 8, note: "CrCl 30–< 50: 667 mg every 8 h on days 1–8, then every 12 h" }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 333, interval_h: 8, note: "CrCl 15–< 30: 333 mg every 8 h on days 1–8, then every 12 h" }, { crcl_min: 0, crcl_max: 14.999, action: "reduce_dose", set_value: 333, interval_h: 24, note: "CrCl < 15 or haemodialysis: 333 mg every 24 h, after dialysis" }],
      flags: ["Infuse over 2 h", "From day 9: every 8 h", "Up to 42 days"], sources: ["FDA"] },
    { drug: "ceftobiprole", indication_id: "child_u12", label: "CABP, 3 months–< 12 years — 20 mg/kg every 8 h", route: "IV", population: pop(3, 143.999, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 667, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 667, unit: "mg" }], rounding: "Nearest 1 mg", flags: ["Infuse at 5.33 mg/mL over 2 h", "Kidney impairment: label table"], sources: ["FDA"] },
    { drug: "ceftobiprole", indication_id: "child_12", label: "CABP, 12–< 18 years — 13.3 mg/kg every 8 h", route: "IV", population: pop(144, 215.999, null, null),
      basis: "mg_per_kg", dose: { value: 13.3, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 667, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 667, unit: "mg" }], rounding: "Nearest 1 mg", flags: ["Infuse at 2.67 mg/mL over 2 h", "Kidney impairment: label table"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZEVTERA (ceftobiprole medocaril sodium) for injection — US prescribing information, label 2026-10-13", CU_DM("2bd685df-7dc6-78a6-e063-6294a90a580b")], NEML_SRC],
  dose: { tagline: "Anti-MRSA cephalosporin — 667 mg IV over 2 h every 8 h (every 6 h early in S. aureus bacteraemia); children 13.3–20 mg/kg.",
    adult: [{ ind: "ABSSSI / CABP", text: "667 mg q8h.", calc: ["absssi"] }, { ind: "S. aureus bacteraemia", text: "667 mg q6h days 1–8, then q8h.", calc: ["sab"] }],
    child: [{ ind: "CABP < 12 y", text: "20 mg/kg q8h.", calc: ["child_u12"] }, { ind: "CABP 12–17 y", text: "13.3 mg/kg q8h.", calc: ["child_12"] }] }
});

FDB_M("rezafungin", {
  inn: "Rezafungin", atc: "J02AX08", cls: "Once-weekly echinocandin antifungal", risk: "Standard",
  linked: ["caspofungin", "micafungin", "anidulafungin"],
  forms: ["Powder for infusion 200 mg vial (Rezzayo) [FDA]."],
  moa: "Inhibits fungal 1,3-beta-D-glucan synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long half-life allows weekly dosing; highly protein bound, not dialysable [FDA]."],
  ind: { adult: ["Candidaemia and invasive candidiasis when there are limited or no alternatives [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Candidaemia", "400 mg IV loading dose, then 200 mg IV once weekly; safety beyond 4 weekly doses not established [FDA]."], ["Missed dose", "Give as soon as possible; ≥ 2 weeks missed: restart with 400 mg [FDA]."]],
  paed: { tiers: ["≥ 12 years: as adults [FDA]."], transition: "Same from 12 years.", calcNote: "Fixed weekly." },
  adj: { other: "Not studied in Candida endocarditis, osteomyelitis or meningitis [FDA]." },
  tox: { human: "No overdose reported [FDA].", animal: LD, manage: "Supportive; not dialysable [FDA]." },
  contra: ["Hypersensitivity to rezafungin or other echinocandins [FDA]."],
  ae: { common: ["Hypokalaemia, fever, diarrhoea, anaemia, vomiting [UNVERIFIED-KNOWLEDGE]."], serious: ["Infusion reactions [UNVERIFIED-KNOWLEDGE]", "Photosensitivity, liver reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Cultures; liver tests [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Fluconazole or amphotericin B per NEML."),
  calc: [
    { drug: "rezafungin", indication_id: "load", label: "Loading dose — 400 mg IV once", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 200, unit: "mg" }], rounding: "2 vials", flags: ["Then 200 mg once weekly"], sources: ["FDA"] },
    { drug: "rezafungin", indication_id: "weekly", label: "Maintenance — 200 mg IV once weekly", route: "IV", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 200, unit: "mg" }], rounding: "1 vial", flags: ["Safety beyond 4 weekly doses not established"], sources: ["FDA"] }
  ],
  sources: [["FDA", "REZZAYO (rezafungin) for injection — US prescribing information, label 2026-07-01", CU_DM("90073508-6dca-4d27-aa5a-ed837737c35b")], NEML_SRC],
  dose: { tagline: "Weekly echinocandin for candidaemia — 400 mg IV once, then 200 mg weekly.",
    adult: [{ ind: "Candidaemia", text: "400 mg, then 200 mg weekly.", calc: ["load", "weekly"] }],
    child: [{ ind: "≥ 12 y", text: "As adults.", calc: ["load", "weekly"] }] }
});

FDB_M("tavaborole", {
  inn: "Tavaborole", atc: "D01AE24", cls: "Topical oxaborole antifungal", risk: "Standard",
  linked: ["terbinafine", "ciclopirox"],
  forms: ["Topical solution 5% [FDA]."],
  moa: "Inhibits fungal leucyl-tRNA synthetase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Penetrates the nail plate [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Toenail onychomycosis from T. rubrum or T. mentagrophytes [FDA]."], paed: ["Not stated in this label [NEP]."] },
  adult: [["Onychomycosis", "Apply to the whole toenail and under the tip once daily for 48 weeks [FDA]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Topical only — not oral, eye or vaginal [FDA]." },
  tox: { human: "Not expected [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Ingrown toenail, application-site redness, peeling [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Nail regrowth over months [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Oral terbinafine where appropriate."),
  calc: [],
  sources: [["FDA", "Tavaborole topical solution 5% — US prescribing information, label 2025-02-18", CU_DM("6da415c6-a9be-42bf-829f-e72ccc5fe3ba")], NEML_SRC],
  dose: { tagline: "Topical nail antifungal — apply once daily to affected toenails for 48 weeks.",
    adult: [{ ind: "Onychomycosis", text: "Once daily × 48 weeks." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("sulconazole", {
  inn: "Sulconazole", atc: "D01AC09", cls: "Topical imidazole antifungal", risk: "Standard",
  linked: ["clotrimazole", "miconazole", "ketoconazole"],
  forms: ["Solution 1% (Exelderm) [FDA].", "Cream 1% [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits fungal ergosterol synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Relief within days; improvement within 1 week [FDA]."],
  ind: { adult: ["Tinea cruris, tinea corporis, tinea versicolor [FDA].", "Not proven for tinea pedis (solution) [FDA]."], paed: ["Not stated [NEP]."] },
  adult: [["Tinea", "Massage a small amount into affected and surrounding skin once or twice daily for 3 weeks; reconsider diagnosis if no better at 4 weeks [FDA]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Stop if irritation [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not expected [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to any ingredient [FDA]."],
  ae: { common: ["Itching, burning, stinging [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["Response by 4 weeks [FDA]."],
  local: notBT("Clotrimazole cream per NEML."),
  calc: [],
  sources: [["FDA", "EXELDERM (sulconazole nitrate) solution 1% — US prescribing information, label 2026-06-08", CU_DM("5b73e83e-8d3c-4d96-b4f6-9f854430add8")], NEML_SRC],
  dose: { tagline: "Topical azole for ringworm and tinea versicolor — once or twice daily for 3 weeks.",
    adult: [{ ind: "Tinea", text: "Once or twice daily × 3 weeks." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("atovaquone-proguanil", {
  inn: "Atovaquone + proguanil", atc: "P01BB51", cls: "Antimalarial combination", risk: "Standard",
  linked: ["atovaquone", "artemether", "chloroquine", "primaquine"],
  forms: ["Tablets 250 mg/100 mg (adult) [UK-SmPC].", "Paediatric tablets 62.5 mg/25 mg [UK-SmPC-2]."],
  moa: "Atovaquone blocks parasite mitochondrial electron transport; proguanil (cycloguanil) inhibits DHFR — acts on blood and liver stages of P. falciparum [UK-SmPC].",
  pk: ["Take with food or a milky drink at the same time daily; repeat if vomited within 1 h [UK-SmPC]."],
  ind: { adult: ["Prophylaxis of P. falciparum malaria [UK-SmPC].", "Treatment of acute uncomplicated P. falciparum malaria [UK-SmPC]."], paed: ["Prophylaxis from 11 kg; treatment from 5 kg [UK-SmPC-2]."] },
  adult: [["Prophylaxis", "1 adult tablet daily, starting 1–2 days before entering, during the stay and for 7 days after leaving [UK-SmPC]."], ["Treatment", "4 adult tablets as a single daily dose for 3 days [UK-SmPC]."]],
  paed: { tiers: ["Prophylaxis: 11–20 kg 1 paediatric tablet; 21–30 kg 2; 31–40 kg 3; > 40 kg 1 adult tablet daily [UK-SmPC-2].", "Treatment (daily × 3): 5–8 kg 2 paediatric tablets; 9–10 kg 3 paediatric; 11–20 kg 1 adult; 21–30 kg 2 adult; 31–40 kg 3 adult; > 40 kg 4 adult [UK-SmPC] [UK-SmPC-2]."], transition: "Adult dose above 40 kg.", calcNote: "Weight bands." },
  adj: { renal: "CrCl < 30: prophylaxis contraindicated; use alternatives for treatment where possible [UK-SmPC].", hepatic: "No change in mild–moderate impairment [UK-SmPC]." },
  tox: { human: "Effects like its side effects [UK-SmPC].", animal: LD, manage: "Supportive [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Prophylaxis with CrCl < 30 mL/min [UK-SmPC]."],
  ae: { common: ["Headache, abdominal pain, nausea, vomiting, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis (rare) [UK-SmPC]", "Severe skin reactions, hepatitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Parasitaemia in treatment; INR with warfarin [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Bhutan treats P. falciparum per national malaria guidelines (artemether-lumefantrine)."),
  calc: [
    { drug: "atovaquone-proguanil", indication_id: "prophylaxis", label: "Prophylaxis — once daily by weight (from 11 kg)", route: "PO", population: { min_age_months: null, max_age_months: null, min_weight_kg: 11, max_weight_kg: null },
      basis: "band", bands: [{ min_weight_kg: 11, max_weight_kg: 21, text: "1 paediatric tablet (62.5/25 mg) once daily", daily: 62.5 }, { min_weight_kg: 21, max_weight_kg: 31, text: "2 paediatric tablets (125/50 mg) once daily", daily: 125 }, { min_weight_kg: 31, max_weight_kg: 40.001, text: "3 paediatric tablets (187.5/75 mg) once daily", daily: 187.5 }, { min_weight_kg: 40.001, max_weight_kg: 999, text: "1 adult tablet (250/100 mg) once daily", daily: 250 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual", formulations: [{ form: "tablet", strength: 62.5, unit: "mg" }],
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "CrCl < 30: prophylaxis contraindicated" }],
      flags: ["mg = atovaquone", "Start 1–2 days before; continue 7 days after leaving", "With food or milk"], sources: ["UK-SmPC", "UK-SmPC-2"] },
    { drug: "atovaquone-proguanil", indication_id: "treatment", label: "Treatment — once daily for 3 days by weight (from 5 kg)", route: "PO", population: { min_age_months: null, max_age_months: null, min_weight_kg: 5, max_weight_kg: null },
      basis: "band", bands: [{ min_weight_kg: 5, max_weight_kg: 9, text: "2 paediatric tablets (125/50 mg) once daily × 3 days", daily: 125 }, { min_weight_kg: 9, max_weight_kg: 11, text: "3 paediatric tablets (187.5/75 mg) once daily × 3 days", daily: 187.5 }, { min_weight_kg: 11, max_weight_kg: 21, text: "1 adult tablet (250/100 mg) once daily × 3 days", daily: 250 }, { min_weight_kg: 21, max_weight_kg: 31, text: "2 adult tablets (500/200 mg) once daily × 3 days", daily: 500 }, { min_weight_kg: 31, max_weight_kg: 40.001, text: "3 adult tablets (750/300 mg) once daily × 3 days", daily: 750 }, { min_weight_kg: 40.001, max_weight_kg: 999, text: "4 adult tablets (1,000/400 mg) once daily × 3 days", daily: 1000 }],
      dose: { value: 0, unit: "mg", per: "dose" }, interval_h: 24, caps: {}, weight_basis: "actual", formulations: [{ form: "tablet", strength: 250, unit: "mg" }], renal: [],
      flags: ["mg = atovaquone", "CrCl < 30: use an alternative where possible", "With food or milk"], sources: ["UK-SmPC", "UK-SmPC-2"] }
  ],
  sources: [["UK-SmPC", "Malarone 250 mg/100 mg film-coated tablets — SmPC, eMC product 947, revised 22 Sep 2026", EMC(947)], ["UK-SmPC-2", "Malarone paediatric 62.5 mg/25 mg film-coated tablets — SmPC, eMC product 1662, revised 22 Sep 2026", EMC(1662)], NEML_SRC],
  dose: { tagline: "Malaria prevention and treatment — prophylaxis 1 adult tablet daily (from 1–2 days before to 7 days after); treatment 4 tablets daily × 3 days; children by weight.",
    adult: [{ ind: "Prophylaxis", text: "1 tablet daily.", calc: ["prophylaxis"] }, { ind: "Treatment", text: "4 tablets daily × 3 days.", calc: ["treatment"] }],
    child: [{ ind: "Prophylaxis (≥ 11 kg)", text: "By weight.", calc: ["prophylaxis"] }, { ind: "Treatment (≥ 5 kg)", text: "By weight.", calc: ["treatment"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"rezafungin":{"IN":[],"BD":[["Rezacon","Beacon Pharmaceuticals PLC","200 mg/10 ml"]],"src":["https://medex.com.bd/brands/39817/rezacon-200-mg-iv-infusion"]},"sulconazole":{"IN":[],"BD":[["Sulderm","Navana Pharmaceuticals Ltd","1%"]],"src":["https://medex.com.bd/brands/31198/sulderm-1-cream"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
