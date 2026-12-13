/* Clinical Disease Guide — Drug monograph database, batch FX-122 (13 Dec 2026): gabapentin enacarbil (HORIZANT), sulfur hexafluoride lipid
   microspheres (LUMASON), copper Cu-64 dotatate (DETECTNET), choline C-11, efanesoctocog alfa (ALTUVIIIO).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025;
   gabapentin and factor VIII are the NEML alternatives. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-122 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const DXTOX = { human: "Not applicable — single diagnostic dose [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Hydrate and void often to reduce radiation dose [UNVERIFIED-KNOWLEDGE]." };

FDB_M("gabapentin-enacarbil", {
  inn: "Gabapentin enacarbil", atc: "N03AX12", cls: "Gabapentin prodrug (extended-release, α2δ ligand)", risk: "Moderate",
  linked: ["gabapentin", "pregabalin", "ropinirole", "pramipexole"],
  forms: ["Extended-release tablets 300 mg, 600 mg (HORIZANT) [FDA]."],
  moa: "Prodrug absorbed by high-capacity transporters and converted to gabapentin, giving dose-proportional exposure [UNVERIFIED-KNOWLEDGE].",
  pk: ["Swallow whole with food; not interchangeable with other gabapentin products [FDA].", "Gabapentin is removed by haemodialysis (about 29%) [FDA]."],
  ind: { adult: ["Moderate-to-severe primary restless legs syndrome [FDA].", "Postherpetic neuralgia [FDA]."], paed: ["Not studied [FDA]."] },
  adult: [["RLS", "600 mg once daily at about 5 PM (1,200 mg adds no benefit) [FDA]."], ["PHN", "600 mg each morning for 3 days, then 600 mg twice daily (> 1,200 mg/day adds no benefit) [FDA]."], ["PHN stop", "600 mg each morning for 1 week [FDA]."]],
  paed: { tiers: ["Not studied [FDA]."], transition: "Adults only.", calcNote: "Fixed tablet doses — no calculator." },
  adj: { renal: "RLS: CrCl 30–59 start 300 mg/day → 600 mg; 15–29 300 mg/day; < 15 300 mg every other day; haemodialysis not recommended. PHN: CrCl 30–59 300 mg twice daily (up to 600 mg twice daily); 15–29 300 mg daily (up to twice daily); < 15 300 mg every other day; haemodialysis 300–600 mg after each dialysis [FDA].", other: "Not for people who sleep in the day and are awake at night [FDA]." },
  tox: { human: "Gabapentin overdose: diplopia, tremor, slurred speech, drowsiness, lethargy, diarrhoea; fatal respiratory depression with other CNS depressants [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Supportive; haemodialysis removes gabapentin [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Somnolence/sedation and dizziness [FDA]."], serious: ["Driving impairment [FDA]", "Suicidal thoughts [FDA]", "Respiratory depression with CNS depressants [FDA]", "Seizures on abrupt withdrawal [FDA]"] },
  monitor: ["Sedation; mood and suicidal thoughts [FDA].", "Renal function [FDA]."],
  local: notBT("Gabapentin is the NEML α2δ product [BT-NEML]."),
  calc: [],
  sources: [FDA("HORIZANT (gabapentin enacarbil) extended-release tablets — Arbor/Azurity", "4c486fc7-c8c4-4c6c-b30c-366dabaeaadd", "2025-04-28"), NEML_SRC],
  dose: { tagline: "Gabapentin prodrug — RLS 600 mg at 5 PM; PHN 600 mg twice daily; not interchangeable with gabapentin; adjust for CrCl.",
    cautionTitle: "Driving and sedation", caution: "May cause significant driving impairment, somnolence and dizziness — no driving until the effect is known; do not stop abruptly (translated from label sections 5.1–5.5).",
    adult: [{ ind: "RLS", text: "600 mg once daily at about 5 PM with food." }, { ind: "PHN", text: "600 mg AM ×3 days, then 600 mg twice daily." }],
    child: [{ ind: "Children", text: "Not studied." }] }
});

FDB_M("sulfur-hexafluoride-microspheres", {
  inn: "Sulfur hexafluoride lipid-type A microspheres (LUMASON)", atc: "V08DA05", cls: "Ultrasound contrast agent (microbubbles)", risk: "High",
  linked: ["perflutren"],
  forms: ["Kit: vial of lyophilised powder + 5 mL NaCl 0.9% prefilled syringe; reconstituted suspension [FDA]."],
  moa: "Gas-filled phospholipid microspheres reflect ultrasound strongly, opacifying blood pool or bladder [UNVERIFIED-KNOWLEDGE].",
  pk: ["Sulfur hexafluoride is exhaled through the lungs [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Suboptimal echocardiograms — LV opacification and endocardial border delineation [FDA].", "Liver ultrasound to characterise focal lesions [FDA]."], paed: ["Echocardiography and liver ultrasound [FDA].", "Urinary-tract ultrasound for vesicoureteral reflux (intravesical) [FDA]."] },
  adult: [["Echocardiography", "2 mL IV, then NaCl flush; may repeat once [FDA]."], ["Liver", "2.4 mL IV, then flush; may repeat once [FDA]."]],
  paed: { tiers: ["Echo: 0.03 mL/kg IV, max 2 mL; may repeat once [FDA].", "Liver: 0.03 mL/kg IV, max 2.4 mL; may repeat once [FDA].", "Bladder (VUR): 1 mL via 6–8 F urinary catheter into a partly saline-filled bladder [FDA]."], transition: "Adult volumes are fixed.", calcNote: "0.03 mL/kg — capped at 2 mL (echo) or 2.4 mL (liver)." },
  adj: { other: "Avoid intra-arterial injection. Most serious reactions occur within 30 minutes [FDA]." },
  tox: DXTOX,
  contra: ["Known or suspected hypersensitivity to sulfur hexafluoride microspheres or components such as PEG [FDA]."],
  ae: { common: ["Headache (1%), nausea, dysgeusia, injection-site pain, feeling hot, chest discomfort (0.2–0.5%) [FDA]."], serious: ["Serious cardiopulmonary reactions including deaths [FDA]", "Anaphylaxis (PEG) [FDA]"] },
  monitor: ["Observe vital signs during and for 30 minutes after injection in high-risk patients [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("LUMASON (sulfur hexafluoride lipid-type A microspheres) — Bracco", "69822a55-226c-f133-e3b8-2b5826667c5b", "2026-09-09"), NEML_SRC],
  dose: { tagline: "Ultrasound microbubble contrast — echo 2 mL IV, liver 2.4 mL IV (children 0.03 mL/kg); bladder 1 mL for VUR.",
    boxedTitle: "Serious cardiopulmonary reactions", boxed: "Serious cardiopulmonary reactions, including deaths, have occurred uncommonly during or after ultrasound contrast injection, mostly within 30 minutes. Assess for contraindications and keep resuscitation equipment and trained staff ready (translated from label).",
    adult: [{ ind: "Echocardiography", text: "2 mL IV; may repeat once." }, { ind: "Liver", text: "2.4 mL IV; may repeat once." }],
    child: [{ ind: "Echo / liver", text: "0.03 mL/kg IV (max 2 / 2.4 mL)." }, { ind: "Vesicoureteral reflux", text: "1 mL intravesical." }] }
});

FDB_M("copper-cu64-dotatate", {
  inn: "Copper Cu-64 dotatate (DETECTNET)", atc: "V09IX", cls: "PET diagnostic radiopharmaceutical (somatostatin-receptor ligand)", risk: "Moderate",
  linked: ["gallium-68ga-edotreotide", "lutetium-lu-177-dotatate", "octreotide"],
  forms: ["10 mL vial, 148 MBq (4 mCi) at calibration — 37 MBq/mL [FDA]."],
  moa: "Binds somatostatin receptors, highest affinity for SSTR2, which malignant neuroendocrine cells overexpress; Cu-64 emits positrons for PET [FDA].",
  pk: ["Use within 2 hours of calibration; image 45–90 minutes after injection [FDA]."],
  ind: { adult: ["PET localisation of somatostatin receptor-positive neuroendocrine tumours in adults [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose", "148 MBq (4 mCi) IV over about 1 minute [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed activity — no calculator." },
  adj: { other: "Uptake also occurs in other tumours and conditions — risk of misreading. Somatostatin analogues compete for SSTR2 — image just before an analogue dose; wash out 28 days for long-acting and 2 days for short-acting analogues [FDA]." },
  tox: DXTOX,
  contra: ["None [FDA]."],
  ae: { common: ["Rash, pruritus (mostly self-limiting) [FDA]."], serious: ["Radiation exposure [FDA]"] },
  monitor: ["Hydrate before and after; void often [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DETECTNET (copper Cu 64 dotatate injection) — Curium", "f898c8a7-beb7-4318-a8ea-6f058d69342b", "2025-01-31"), NEML_SRC],
  dose: { tagline: "Cu-64 somatostatin-receptor PET for neuroendocrine tumours — 148 MBq IV, image at 45–90 minutes.",
    adult: [{ ind: "NET localisation", text: "148 MBq (4 mCi) IV." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("choline-c11", {
  inn: "Choline C-11 injection", atc: "V09IX07", cls: "PET diagnostic radiopharmaceutical", risk: "Moderate",
  linked: ["fluciclovine-18f", "gallium-68ga-gozetotide"],
  forms: ["Vial, 148–1,225 MBq (4–33.1 mCi)/mL at end of synthesis; on-site cyclotron production [FDA]."],
  moa: "Labelled choline is taken up into cell membranes, increased in prostate cancer cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["C-11 half-life about 20 minutes — image immediately [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["PET of suspected prostate cancer recurrence (raised PSA) with non-informative bone scan, CT or MRI [FDA].", "Not a replacement for histological confirmation [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose", "370–740 MBq (10–20 mCi) IV bolus; image 0–15 minutes after injection [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed activity — no calculator." },
  adj: { other: "PSA < 2 ng/mL has been linked to poor imaging performance; a negative scan does not exclude recurrence [FDA]." },
  tox: DXTOX,
  contra: ["None [FDA]."],
  ae: { common: ["Not established in primary source [NEP]."], serious: ["Allergic reactions [FDA]", "Radiation exposure (≈ 3.2 mSv at 740 MBq) [FDA]"] },
  monitor: ["Resuscitation equipment available [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Choline C 11 Injection — Mayo Clinic PET Radiochemistry Facility", "8e046642-5038-4094-b1bb-a1915558fb1c", "2025-12-26"), NEML_SRC],
  dose: { tagline: "C-11 choline PET for recurrent prostate cancer — 370–740 MBq IV, image straight away.",
    adult: [{ ind: "Suspected recurrence", text: "370–740 MBq IV bolus." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("efanesoctocog-alfa", {
  inn: "Efanesoctocog alfa (antihaemophilic factor recombinant, Fc-VWF-XTEN fusion — ALTUVIIIO)", atc: "B02BD02", cls: "Extended half-life recombinant factor VIII", risk: "High",
  linked: ["coagulation-factor-viii", "emicizumab", "tranexamic-acid"],
  forms: ["Powder vials 250, 500, 750, 1,000, 2,000, 3,000, 4,000 IU with 3 mL water prefilled syringe [FDA]."],
  moa: "FVIII fused to Fc, a VWF D'D3 domain and XTEN polypeptides — independent of endogenous VWF, allowing once-weekly dosing [UNVERIFIED-KNOWLEDGE].",
  pk: ["50 IU/kg raises FVIII by about 100 IU/dL (2 IU/dL per IU/kg) [FDA].", "Use a one-stage clotting assay; chromogenic assays overestimate about 2.5-fold [FDA]."],
  ind: { adult: ["Haemophilia A: routine prophylaxis, on-demand treatment of bleeds, perioperative management [FDA]."], paed: ["Same indications in children [FDA]."] },
  adult: [["Prophylaxis", "50 IU/kg IV once weekly [FDA]."], ["Bleed (minor, moderate or major)", "50 IU/kg once; 30 IU/kg can be used for minor/moderate bleeds within 2–3 days of a prophylactic dose; further 30–50 IU/kg every 2–3 days if needed [FDA]."], ["Surgery", "50 IU/kg pre-operatively; then 30–50 IU/kg every 2–3 days as needed (one extra dose for minor surgery) [FDA]."], ["Target formula", "IU = kg × desired rise (IU/dL) × 0.5 [FDA]."]],
  paed: { tiers: ["50 IU/kg once weekly, as adults [FDA]."], transition: "Same per-kg dose.", calcNote: "50 IU/kg once weekly." },
  adj: { other: "Leave at least 72 hours between the last 50 IU/kg bleed dose and restarting prophylaxis [FDA]." },
  tox: { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." },
  contra: ["Severe hypersensitivity, including anaphylaxis, to ALTUVIIIO or excipients [FDA]."],
  ae: { common: ["Headache (20%), arthralgia (16%) in adults and adolescents; fever (12%) under 12 years [FDA]."], serious: ["Anaphylaxis [FDA]", "FVIII inhibitors [FDA]"] },
  monitor: ["FVIII activity (one-stage assay); inhibitor assay if levels or bleeding control are inadequate [FDA]."],
  local: notBT("Standard factor VIII concentrate is the NEML product [BT-NEML]."),
  calc: [{ drug: "efanesoctocog-alfa", indication_id: "proph", label: "Haemophilia A — 50 IU/kg once weekly (also single bleed dose)", route: "IV", population: { min_age_months: null, max_age_months: null, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: 50, unit: "IU", per: "dose" }, interval_h: 168, divided_doses: 1, caps: {}, weight_basis: "actual", formulations: [], rounding: "Nearest vial content", renal: [], flags: ["Once weekly prophylaxis", "Same dose treats a bleed"], sources: ["FDA"] }],
  sources: [FDA("ALTUVIIIO (antihemophilic factor (recombinant), Fc-VWF-XTEN fusion protein-ehtl) — Bioverativ/Sanofi", "01411972-df40-4ccf-88f0-d3220e5abda9", "2026-10-20"), NEML_SRC],
  dose: { tagline: "Once-weekly factor VIII — 50 IU/kg IV weekly; same 50 IU/kg treats a bleed or covers surgery.",
    adult: [{ ind: "Prophylaxis", text: "50 IU/kg IV once weekly.", calc: ["proph"] }, { ind: "Bleed / surgery", text: "50 IU/kg; then 30–50 IU/kg every 2–3 days as needed." }],
    child: [{ ind: "Prophylaxis", text: "50 IU/kg IV once weekly.", calc: ["proph"] }] }
});
})();
