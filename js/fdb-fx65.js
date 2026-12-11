/* Clinical Disease Guide — Drug monograph database, batch FX-65 (11 Dec 2026): choline-salicylate, alimemazine, benperidol, sultiame, tocofersolan.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-65 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("choline-salicylate", {
  inn: "Choline salicylate", atc: "N02BA03", cls: "Topical oral salicylate (mouth gel)",
  linked: ["benzydamine", "lidocaine", "hexetidine"],
  forms: ["Oral gel 8.714% w/w choline salicylate with cetalkonium chloride 0.01% (Bonjela) [UK-SmPC]."],
  moa: "Local salicylate analgesic and anti-inflammatory on the oral mucosa [UNVERIFIED-KNOWLEDGE].",
  pk: ["Salicylate absorbed through mucosa [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pain and inflammation of mouth ulcers, cold sores, denture and orthodontic sore spots; helps minor mouth infection [UK-SmPC]."], paed: ["Contraindicated under 16 years (Reye's syndrome) [UK-SmPC]."] },
  adult: [["Mouth ulcers / sore spots", "Massage about ½ inch of gel onto the sore area with a clean finger, not more than every 3 hours; with dentures wait ≥ 30 min before reinsertion [UK-SmPC]."]],
  paed: { tiers: ["< 16 y: do not use [UK-SmPC]."], transition: "Adults from 16 y.", calcNote: "Topical — no calculator." },
  adj: { preg: "Salicylate doses > 100 mg/day contraindicated in the third trimester [UK-SmPC]." },
  tox: { human: "Salicylate toxicity possible with excessive use [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Children and adolescents < 16 y (Reye's syndrome) [UK-SmPC].", "Active peptic ulcer [UK-SmPC].", "Hypersensitivity to salicylates, aspirin or other NSAIDs [UK-SmPC]."],
  ae: { common: ["Transient local stinging [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [UK-SmPC]"] },
  monitor: ["See a dentist or doctor if ulcers persist [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [UK("Bonjela (choline salicylate 8.714%) oral gel", 624, "20 Nov 2020"), NEML_SRC],
  dose: { tagline: "Salicylate mouth-ulcer gel — adults only (not under 16): small amount up to every 3 hours.",
    cautionTitle: "Not for under-16s (Reye's syndrome)", caution: "Not to be used in children and adolescents under the age of 16. This is because there is a possible association between salicylates and Reye's syndrome when given to children. Reye's syndrome is a very rare disease which affects the brain and liver and can be fatal [UK-SmPC].",
    adult: [{ ind: "Mouth ulcers", text: "½ inch gel ≤ every 3 h." }],
    child: [{ ind: "< 16 y", text: "Contraindicated." }] }
});

FDB_M("alimemazine", {
  inn: "Alimemazine (trimeprazine)", atc: "R06AD01", cls: "Sedating phenothiazine antihistamine",
  linked: ["promethazine", "chlorphenamine", "cetirizine"],
  forms: ["Syrup 30 mg/5 mL (Alfresed); 7.5 mg/5 mL syrup for children; tablets 10 mg elsewhere [UK-SmPC]."],
  moa: "H1 antagonist with central sedation comparable to chlorpromazine but little anti-adrenaline action [UK-SmPC].",
  pk: ["Oral [UK-SmPC]."],
  ind: { adult: ["Second-line relief of urticaria and pruritus (adults and children ≥ 3 y) [UK-SmPC]."], paed: ["Sedative premedication in children 3–7 y [UK-SmPC]."] },
  adult: [["Urticaria/pruritus", "10 mg two or three times daily; up to 100 mg/day used in intractable cases [UK-SmPC]."], ["Elderly", "10 mg once or twice daily [UK-SmPC]."]],
  paed: { tiers: ["Premedication 3–7 y: max 2 mg/kg 1–2 h before surgery [UK-SmPC].", "Urticaria ≥ 3 y: use the 7.5 mg/5 mL syrup [UK-SmPC].", "< 3 y: contraindicated [UK-SmPC]."], transition: "Adult dose in adults.", calcNote: "Premedication calculator (max 2 mg/kg)." },
  adj: { renal: "Avoid in renal dysfunction [UK-SmPC].", hepatic: "Avoid in hepatic dysfunction [UK-SmPC]." },
  tox: { human: "Do not exceed the dose — overdose: drowsiness, respiratory depression, arrhythmia, convulsions especially in children [UK-SmPC].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Children < 3 y [UK-SmPC].", "Hepatic or renal dysfunction, epilepsy, Parkinson's disease, hypothyroidism, phaeochromocytoma, myasthenia gravis, prostatic hypertrophy [UK-SmPC].", "Phenothiazine hypersensitivity; narrow-angle glaucoma; past agranulocytosis [UK-SmPC]."],
  ae: { common: ["Drowsiness, dry mouth [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression in young children [UNVERIFIED-KNOWLEDGE]", "Agranulocytosis, NMS (phenothiazine) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation; do not exceed recommended dose [UK-SmPC]."],
  local: notBT("Chlorphenamine and promethazine are on the NEML."),
  calc: [
    { drug: "alimemazine", indication_id: "adult", label: "Urticaria/pruritus — 10 mg two or three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 6, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", renal_note: "Avoid in renal or hepatic dysfunction", flags: ["Elderly: 10 mg once or twice daily"], sources: ["UK-SmPC"] },
    { drug: "alimemazine", indication_id: "premed", label: "Premedication 3–7 y — up to 2 mg/kg, 1–2 h before surgery", route: "PO", population: pop(36, 96, null, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_mg_per_kg_dose: 2 }, weight_basis: "actual",
      formulations: [{ form: "syrup", strength: 6, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Maximum dose — do not exceed"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Alfresed (alimemazine tartrate 30 mg/5 mL) syrup", 11999, "29 Apr 2026"), NEML_SRC],
  dose: { tagline: "Sedating antihistamine for itch and as a child premed — adults 10 mg BD–TDS; premed 3–7 y max 2 mg/kg.",
    adult: [{ ind: "Urticaria/pruritus", text: "10 mg BD–TDS.", calc: ["adult"] }],
    child: [{ ind: "Premed 3–7 y", text: "Max 2 mg/kg.", calc: ["premed"] }, { ind: "< 3 y", text: "Contraindicated." }] }
});

FDB_M("benperidol", {
  inn: "Benperidol", atc: "N05AD07", cls: "Butyrophenone antipsychotic",
  linked: ["haloperidol"],
  forms: ["Tablets 0.25 mg (Anquil) [UK-SmPC]."],
  moa: "Potent dopamine D2 antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral [UK-SmPC]."],
  ind: { adult: ["Control of deviant antisocial sexual behaviour [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Licensed use", "0.25–1.5 mg/day in divided doses, adjusted under close supervision; debilitated/elderly may need half the starting dose [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed low-dose calculator." },
  adj: { other: "Elderly or debilitated: half the normal starting dose may suffice [UK-SmPC]." },
  tox: { human: "EPS, hypotension, sedation, QT prolongation (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity, including other butyrophenones [UK-SmPC].", "Coma; CNS depression [UK-SmPC].", "Extrapyramidal symptoms, depressive disorders, Parkinson's disease [UK-SmPC]."],
  ae: { common: ["Extrapyramidal effects, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Neuroleptic malignant syndrome; sudden unexplained death reported with antipsychotics [UK-SmPC]"] },
  monitor: ["EPS, mood [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "benperidol", indication_id: "std", label: "0.25–1.5 mg/day in divided doses (start 0.25 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 1.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.25, unit: "mg", whole: true }], rounding: "Whole 0.25 mg tablets", flags: ["Titrate under close supervision", "Max 1.5 mg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Anquil (benperidol) 0.25 mg tablets", 6580, "19 Mar 2025"), NEML_SRC],
  dose: { tagline: "Potent butyrophenone licensed in the UK only for deviant antisocial sexual behaviour — 0.25–1.5 mg/day.",
    adult: [{ ind: "Licensed use", text: "0.25–1.5 mg/day divided.", calc: ["std"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("sultiame", {
  inn: "Sultiame (sulthiame)", atc: "N03AX03", cls: "Carbonic anhydrase inhibitor antiepileptic",
  linked: ["carbamazepine", "levetiracetam", "valproic-acid"],
  forms: ["Oral suspension 20 mg/mL (Ospolot) [UK-SmPC].", "Tablets 50 mg, 200 mg elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Carbonic anhydrase inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short half-life — give in 3 doses; steady state in 5–6 days [UK-SmPC]."],
  ind: { adult: ["Not stated for adults [NEP]."], paed: ["Rolandic epilepsy (benign childhood epilepsy with centrotemporal spikes), by a paediatric neurologist [UK-SmPC]."] },
  adult: [["—", "Licensed for children [UK-SmPC]."]],
  paed: { tiers: ["≥ 12 kg: build up over 1 week from 2.5 mg/kg/day to a maintenance 5–10 mg/kg/day in 3 divided doses [UK-SmPC]."], transition: "—", calcNote: "Maintenance 5–10 mg/kg/day ÷ 3." },
  adj: {},
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to sultiame, other sulfonamides or parabens [UK-SmPC].", "Hyperthyroidism, hypertension, acute porphyria [UK-SmPC]."],
  ae: { common: ["Paraesthesia, hyperventilation/tachypnoea, GI upset, weight loss [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe skin reactions (sulfonamide) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Blood pressure, FBC, renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Carbamazepine (NEML) or no treatment for mild Rolandic epilepsy."),
  calc: [
    { drug: "sultiame", indication_id: "maint", label: "Rolandic epilepsy — maintenance 5–10 mg/kg/day in 3 doses", route: "PO", population: pop(12, 216, 12, null),
      basis: "mg_per_kg", dose: { value: 5, value_max: 10, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "actual",
      formulations: [{ form: "oral suspension", strength: 20, unit: "mg/mL" }], rounding: "Nearest 0.25 mL", flags: ["Build up over 1 week from 2.5 mg/kg/day", "Paediatric neurologist only"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Ospolot (sulthiame) 20 mg/mL oral suspension", 100433, "6 Feb 2026"), NEML_SRC],
  dose: { tagline: "Antiepileptic for Rolandic epilepsy in children — build up to 5–10 mg/kg/day in 3 doses.",
    adult: [{ ind: "—", text: "Licensed for children." }],
    child: [{ ind: "Rolandic epilepsy (≥ 12 kg)", text: "5–10 mg/kg/day ÷ 3.", calc: ["maint"] }] }
});

FDB_M("tocofersolan", {
  inn: "Tocofersolan (TPGS vitamin E)", atc: "A11HA08", cls: "Water-miscible vitamin E (d-α-tocopheryl PEG succinate)",
  linked: ["ursodeoxycholic-acid", "phytomenadione"],
  forms: ["Oral solution 50 mg/mL tocofersolan = 50 mg d-α-tocopherol per mL (Vedrop) [UK-SmPC]."],
  moa: "Forms micelles, so vitamin E is absorbed despite low bile flow [UNVERIFIED-KNOWLEDGE].",
  pk: ["Bioavailability differs from other vitamin E products — prescribe in mL [UK-SmPC]."],
  ind: { adult: ["Not indicated over 18 y [UK-SmPC]."], paed: ["Vitamin E deficiency from malabsorption in congenital or hereditary chronic cholestasis, from full-term birth to 18 y [UK-SmPC]."] },
  adult: [["—", "Not indicated [UK-SmPC]."]],
  paed: { tiers: ["0.34 mL/kg/day (17 mg/kg d-α-tocopherol) once daily; adjust to plasma vitamin E [UK-SmPC]."], transition: "To 18 years.", calcNote: "17 mg/kg/day = 0.34 mL/kg/day." },
  adj: { renal: "No change in renal or liver impairment [UK-SmPC]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Premature infants (PEG content) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["—"] },
  monitor: ["Plasma vitamin E monthly for the first months, then regularly [UK-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "tocofersolan", indication_id: "child", label: "Cholestasis — 17 mg/kg/day (0.34 mL/kg) once daily", route: "PO", population: pop(0, 216, null, null),
      basis: "mg_per_kg", dose: { value: 17, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "oral solution (d-α-tocopherol)", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Prescribe in mL", "Adjust to plasma vitamin E"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Vedrop (tocofersolan) 50 mg/mL oral solution", 5949, "Dec 2024"), NEML_SRC],
  dose: { tagline: "Water-miscible vitamin E for children with chronic cholestasis — 0.34 mL/kg (17 mg/kg) once daily.",
    adult: [{ ind: "—", text: "Not indicated." }],
    child: [{ ind: "Cholestatic vitamin E deficiency", text: "0.34 mL/kg/day.", calc: ["child"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
