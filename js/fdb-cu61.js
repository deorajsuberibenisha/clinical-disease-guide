/* Clinical Disease Guide — Drug monograph database, batch CU-61 (11 Dec 2026): meglumine antimoniate, sodium stibogluconate, amodiaquine, proguanil, procaine benzylpenicillin.
   No current US label or UK SmPC: sources = WHO Model Formulary 2008, WHO TRS 949 (Control of the leishmaniases, 2010), WHO guidelines for malaria (10 Sep 2026).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-61 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const WMF = ["WHO-WMF", "WHO Model Formulary 2008 — World Health Organization (published 2009)", "https://iris.who.int/handle/10665/44053"];
const LEISH = ["WHO-LEISH", "Control of the leishmaniases — WHO Technical Report Series 949, 2010", "https://iris.who.int/handle/10665/44412"];
const MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const NOFDA = "No current US FDA label or UK SmPC; WHO sources used.";
const SB_AE = { common: ["Anorexia, nausea, vomiting, abdominal pain, malaise, myalgia, arthralgia, headache, metallic taste, lethargy [WHO-LEISH]."], serious: ["Cardiotoxicity: T-wave inversion, QT prolongation, arrhythmia, sudden death — QTc > 0.5 s signals danger [WHO-LEISH]", "Raised pancreatic enzymes (pancreatitis uncommon), raised liver enzymes [WHO-LEISH]", "Leukopenia, anaemia, thrombocytopenia [WHO-LEISH]", "Substandard products can cause severe toxicity and death [WHO-LEISH]"] };

FDB_M("meglumine-antimonate", {
  inn: "Meglumine antimoniate", atc: "P01CB01", cls: "Pentavalent antimonial (antileishmanial)", risk: "Standard",
  linked: ["sodium-stibogluconate", "miltefosine", "amphotericin-b", "paromomycin"],
  forms: ["Injection 30% in 5 mL ampoule ≈ 8.1% antimony (81 mg Sb⁵⁺/mL) [WHO-WMF] [WHO-LEISH].", NOFDA],
  moa: "Pentavalent antimony active against Leishmania amastigotes [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM or IV (infusion over 5–10 min or slow injection through a fine needle); intralesional for cutaneous disease [WHO-LEISH]."],
  ind: { adult: ["Visceral, cutaneous and mucocutaneous leishmaniasis [WHO-WMF]."], paed: ["Same mg Sb/kg dosing [WHO-WMF]."] },
  adult: [["Visceral leishmaniasis", "20 mg Sb⁵⁺/kg daily IM for 28 days; on relapse, retreat at the same dose [WHO-WMF]."], ["Cutaneous (intralesional)", "1–3 mL into the lesion base, repeated once or twice at 1–2-day intervals if needed [WHO-WMF]."], ["Not intralesional when", "Near the eyes, ≥ 3 lesions, lesion > 3 cm, sporotrichoid, over a joint [WHO-WMF]."], ["South Asia", "Antimonial unresponsiveness up to 60% in Bihar and Nepal [WHO-LEISH]."]],
  paed: { tiers: ["20 mg Sb⁵⁺/kg daily; children < 10 kg minimum 2 mL (200 mg) [WHO-WMF]."], transition: "Same mg/kg.", calcNote: "Dose in mg of antimony (Sb⁵⁺), not mg of salt." },
  adj: { renal: "Renal failure raises the risk of fatal toxicity — monitor; prefer an alternative [WHO-WMF].", hepatic: "Liver disease raises risk [WHO-WMF].", preg: "Risk increased in pregnancy — use an alternative if possible [WHO-WMF].", other: "Higher fatal toxicity with arrhythmia, severe malnutrition, advanced HIV [WHO-WMF]. Mucocutaneous cure can cause dangerous swelling near the airway — steroids may be needed [WHO-WMF]." },
  tox: { human: "Dose- and duration-dependent cardiotoxicity [WHO-LEISH].", animal: LD, manage: "Stop and switch drug if hepato- or cardiotoxicity [WHO-LEISH]." },
  contra: ["Severe cardiac, liver or kidney disease [WHO-WMF].", "Breastfeeding [WHO-WMF]."],
  ae: SB_AE,
  monitor: ["ECG, serum chemistry and full blood count during treatment [WHO-LEISH]."],
  local: notBT("Kala-azar is treated through the national programme (liposomal amphotericin / miltefosine)."),
  calc: [
    { drug: "meglumine-antimonate", indication_id: "vl", label: "Visceral leishmaniasis — 20 mg Sb⁵⁺/kg IM daily × 28 days", route: "IM/IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "ampoule (Sb⁵⁺)", strength: 81, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      flags: ["mg of antimony, not of salt", "Child < 10 kg: minimum 2 mL", "ECG monitoring"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, LEISH, NEML_SRC],
  dose: { tagline: "Pentavalent antimonial for leishmaniasis — 20 mg Sb⁵⁺/kg daily for 28 days (intralesional for small skin lesions); watch the ECG.",
    adult: [{ ind: "Visceral leishmaniasis", text: "20 mg Sb/kg daily × 28 days.", calc: ["vl"] }, { ind: "Cutaneous", text: "1–3 mL intralesional." }],
    child: [{ ind: "Visceral leishmaniasis", text: "20 mg Sb/kg daily (< 10 kg: min 2 mL).", calc: ["vl"] }] }
});

FDB_M("sodium-stibogluconate", {
  inn: "Sodium stibogluconate", atc: "P01CB02", cls: "Pentavalent antimonial (antileishmanial)", risk: "Standard",
  linked: ["meglumine-antimonate", "miltefosine", "amphotericin-b", "paromomycin"],
  forms: ["Injection 100 mg Sb⁵⁺/mL (10% antimony) (Pentostam) [WHO-LEISH].", NOFDA],
  moa: "Pentavalent antimony active against Leishmania [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM or IV (infusion over 5–10 min or slow injection through a fine needle); intralesional for cutaneous disease [WHO-LEISH]."],
  ind: { adult: ["Visceral leishmaniasis; cutaneous leishmaniasis (systemic or intralesional) [WHO-LEISH]."], paed: ["Same mg Sb/kg [WHO-LEISH]."] },
  adult: [["Visceral leishmaniasis", "20 mg Sb⁵⁺/kg daily IM or IV for 28–30 days — no upper dose limit (the old 850 mg cap does not apply) [WHO-LEISH]."], ["East Africa", "SSG 20 mg/kg + paromomycin 15 mg/kg for 17 days; SSG alone 30 days [WHO-LEISH]."], ["South Asia", "Unresponsiveness up to 60% in Bihar and Nepal — antimonials no longer first line there [WHO-LEISH]."]],
  paed: { tiers: ["20 mg Sb⁵⁺/kg daily [WHO-LEISH]."], transition: "Same mg/kg.", calcNote: "Dose in mg of antimony; no maximum." },
  adj: { other: "As meglumine antimoniate: risk rises with cardiac, renal or liver disease, malnutrition, HIV, pregnancy [WHO-WMF]." },
  tox: { human: "Dose- and duration-dependent cardiotoxicity [WHO-LEISH].", animal: LD, manage: "Switch drug if hepato- or cardiotoxicity [WHO-LEISH]." },
  contra: ["Severe cardiac, liver or kidney disease (class) [WHO-WMF]."],
  ae: SB_AE,
  monitor: ["ECG, serum chemistry and full blood count [WHO-LEISH]."],
  local: notBT("Kala-azar is treated through the national programme."),
  calc: [
    { drug: "sodium-stibogluconate", indication_id: "vl", label: "Visceral leishmaniasis — 20 mg Sb⁵⁺/kg daily × 28–30 days (no cap)", route: "IM/IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (Sb⁵⁺)", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.5 mL",
      flags: ["mg of antimony", "No upper limit of 850 mg", "ECG monitoring"], sources: ["WHO-LEISH"] }
  ],
  sources: [LEISH, WMF, NEML_SRC],
  dose: { tagline: "Pentavalent antimonial for leishmaniasis — 20 mg Sb⁵⁺/kg daily for 28–30 days, no maximum; ECG monitoring.",
    adult: [{ ind: "Visceral leishmaniasis", text: "20 mg Sb/kg daily × 28–30 days.", calc: ["vl"] }],
    child: [{ ind: "Visceral leishmaniasis", text: "20 mg Sb/kg daily.", calc: ["vl"] }] }
});

FDB_M("amodiaquine", {
  inn: "Amodiaquine", atc: "P01BA06", cls: "4-aminoquinoline antimalarial (ACT partner)", risk: "Standard",
  linked: ["artesunate", "chloroquine"],
  forms: ["Fixed-dose artesunate + amodiaquine tablets 25/67.5, 50/135, 100/270 mg [WHO-MAL].", "Amodiaquine tablets 153 or 200 mg base [WHO-WMF].", NOFDA],
  moa: "Blood schizontocide; metabolised to desethylamodiaquine [WHO-MAL].",
  pk: ["Once daily for 3 days [WHO-MAL].", "No dose change in 2nd/3rd trimester or by age [WHO-MAL]."],
  ind: { adult: ["Uncomplicated P. falciparum malaria, always combined (artesunate + amodiaquine) [WHO-MAL] [WHO-WMF].", "Seasonal malaria chemoprevention with SP in African children [WHO-MAL]."], paed: ["From 5 months (WMF); ASAQ dosed by weight [WHO-WMF] [WHO-MAL]."] },
  adult: [["Artesunate + amodiaquine", "Target 10 mg/kg/day amodiaquine (range 7.5–15) + 4 mg/kg artesunate, once daily × 3 days; ≥ 36 kg: 200 + 540 mg daily [WHO-MAL]."]],
  paed: { tiers: ["< 9 kg: 25 + 67.5 mg daily × 3 [WHO-MAL].", "9–< 18 kg: 50 + 135 mg [WHO-MAL].", "18–< 36 kg: 100 + 270 mg [WHO-MAL].", "≥ 36 kg: 200 + 540 mg [WHO-MAL]."], transition: "Weight bands.", calcNote: "Weight-band ASAQ table." },
  adj: { hepatic: "Contraindicated in hepatic impairment [WHO-WMF].", other: "Avoid with zidovudine, efavirenz or cotrimoxazole (neutropenia, hepatotoxicity) unless no other ACT [WHO-MAL]. Underweight children: watch response [WHO-MAL]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hepatic impairment; blood disorders; retinopathy [WHO-WMF]."],
  ae: { common: ["GI upset [WHO-WMF]."], serious: ["Agranulocytosis/neutropenia, especially with HIV drugs [WHO-MAL] [WHO-WMF]", "Hepatitis [WHO-WMF]", "Retinopathy with long-term high dose [WHO-WMF]"] },
  monitor: ["Warn about fever, sore throat, bruising (blood disorder) and jaundice/anorexia (hepatitis) [WHO-WMF]."],
  local: notBT("Bhutan uses artemether–lumefantrine per national malaria guideline [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "amodiaquine", indication_id: "asaq", label: "Artesunate + amodiaquine — daily dose by weight × 3 days (mg amodiaquine)", route: "PO", population: pop(null, null, null, null),
      basis: "band", dose: { value: null, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1,
      bands: [
        { min_weight_kg: 0, max_weight_kg: 8.9999, text: "25 mg artesunate + 67.5 mg amodiaquine once daily × 3 days", daily: 67.5 },
        { min_weight_kg: 9, max_weight_kg: 17.9999, text: "50 + 135 mg once daily × 3 days", daily: 135 },
        { min_weight_kg: 18, max_weight_kg: 35.9999, text: "100 + 270 mg once daily × 3 days", daily: 270 },
        { min_weight_kg: 36, max_weight_kg: null, text: "200 + 540 mg once daily × 3 days", daily: 540 }],
      caps: {}, weight_basis: "actual", formulations: [], rounding: "Fixed-dose tablets", flags: ["Always with artesunate", "3 days", "Not with zidovudine/efavirenz/cotrimoxazole"], sources: ["WHO-MAL"] }
  ],
  sources: [MAL, WMF, NEML_SRC],
  dose: { tagline: "ACT partner for falciparum malaria — artesunate + amodiaquine once daily for 3 days by weight band (10 mg/kg/day amodiaquine).",
    adult: [{ ind: "Uncomplicated falciparum (ASAQ)", text: "≥ 36 kg: 200 + 540 mg daily × 3.", calc: ["asaq"] }],
    child: [{ ind: "Uncomplicated falciparum (ASAQ)", text: "By weight band × 3 days.", calc: ["asaq"] }] }
});

FDB_M("proguanil", {
  inn: "Proguanil", atc: "P01BB01", cls: "Biguanide antimalarial (prophylaxis)", risk: "Standard",
  linked: ["chloroquine", "atovaquone-proguanil"],
  forms: ["Tablets 100 mg (hydrochloride) [WHO-WMF].", NOFDA],
  moa: "Tissue schizontocide; antifolate [WHO-WMF].",
  pk: ["Take after food [WHO-WMF]."],
  ind: { adult: ["Malaria prophylaxis with chloroquine [WHO-WMF]."], paed: ["By age band [WHO-WMF]."] },
  adult: [["Prophylaxis (with chloroquine)", "200 mg daily after food [WHO-WMF]."], ["Travellers", "Seek care for fever within 1 year, especially 3 months, after return [WHO-WMF]."]],
  paed: { tiers: ["< 1 y: 25 mg daily [WHO-WMF].", "1–4 y: 50 mg [WHO-WMF].", "5–8 y: 100 mg [WHO-WMF].", "9–14 y: 150 mg [WHO-WMF]."], transition: "Adult 200 mg from 15 y.", calcNote: "Age bands (fixed blocks)." },
  adj: { renal: "Reduce dose in renal impairment (risk of haematological toxicity) [WHO-WMF].", preg: "Folate supplements needed [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Areas with known resistance to proguanil or pyrimethamine [WHO-WMF]."],
  ae: { common: ["Mild gastric intolerance, diarrhoea, constipation, mouth ulcers [WHO-WMF]."], serious: ["Rarely skin reactions, hair loss, cholestasis, vasculitis, angioedema [WHO-WMF]"] },
  monitor: ["Adherence; bite prevention [WHO-WMF]."],
  local: notBT("Chemoprophylaxis per national guideline for travellers."),
  calc: [
    { drug: "proguanil", indication_id: "adult", label: "Prophylaxis, ≥ 15 y — 200 mg daily (with chloroquine)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["After food", "With chloroquine"], sources: ["WHO-WMF"] },
    { drug: "proguanil", indication_id: "c9", label: "Prophylaxis, 9–14 y — 150 mg daily", route: "PO", population: pop(108, 179.999, null, null),
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }], rounding: "1½ tablets", flags: [], sources: ["WHO-WMF"] },
    { drug: "proguanil", indication_id: "c5", label: "Prophylaxis, 5–8 y — 100 mg daily", route: "PO", population: pop(60, 107.999, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 100, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "1 tablet", flags: [], sources: ["WHO-WMF"] },
    { drug: "proguanil", indication_id: "c1", label: "Prophylaxis, 1–4 y — 50 mg daily", route: "PO", population: pop(12, 59.999, null, null),
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 50, max_daily: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }], rounding: "½ tablet", flags: [], sources: ["WHO-WMF"] },
    { drug: "proguanil", indication_id: "c0", label: "Prophylaxis, < 1 y — 25 mg daily", route: "PO", population: pop(0, 11.999, null, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, max_daily: 25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }], rounding: "¼ tablet, crushed", flags: [], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Malaria prophylaxis with chloroquine — 200 mg daily after food (children by age: 25–150 mg).",
    adult: [{ ind: "Prophylaxis", text: "200 mg daily.", calc: ["adult"] }],
    child: [{ ind: "9–14 y", text: "150 mg daily.", calc: ["c9"] }, { ind: "5–8 y", text: "100 mg.", calc: ["c5"] }, { ind: "1–4 y", text: "50 mg.", calc: ["c1"] }, { ind: "< 1 y", text: "25 mg.", calc: ["c0"] }] }
});

FDB_M("procaine-benzylpenicillin", {
  inn: "Procaine benzylpenicillin", atc: "J01CE09", cls: "Depot penicillin (IM)", risk: "Standard",
  linked: ["benzathine-benzylpenicillin", "benzylpenicillin", "probenecid"],
  forms: ["Powder for injection 1 g (= 1 million IU) and 3 g (= 3 million IU) vials [WHO-WMF].", "US: only in combination with benzathine penicillin (Bicillin C-R) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Benzylpenicillin released slowly from the IM depot [UNVERIFIED-KNOWLEDGE].",
  pk: ["Deep IM only — never intravascular [WHO-WMF]."],
  ind: { adult: ["Syphilis, anthrax, pneumonia, diphtheria, cellulitis, mouth infections, animal bites [WHO-WMF]."], paed: ["Pneumonia; congenital syphilis [WHO-WMF]."] },
  adult: [["Sensitive infections", "0.6–1.2 g daily deep IM [WHO-WMF]."], ["Syphilis", "1.2 g daily for 10–15 days (up to 3 weeks in late syphilis) [WHO-WMF]."], ["Neurosyphilis", "1.2 g daily + probenecid 500 mg four times daily orally for 10–14 days [WHO-WMF]."]],
  paed: { tiers: ["Pneumonia: 50 mg/kg daily for 10 days [WHO-WMF].", "Congenital syphilis (up to 2 y): 50 mg/kg daily for 10 days [WHO-WMF]."], transition: "Adult 0.6–1.2 g.", calcNote: "mg/kg in children; 1 g = 1 million IU." },
  adj: { renal: "Renal failure — high doses risk CNS toxicity [WHO-WMF].", other: "Breastfeeding caution [WHO-WMF]." },
  tox: { human: "Neurotoxicity at high doses in renal failure; procaine (non-allergic embolic-toxic) reactions [WHO-WMF].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Previous hypersensitivity to any penicillin or to procaine [FDA] [WHO-WMF].", "Never inject into a vein or artery — deep IM only [WHO-WMF] [FDA]."],
  ae: { common: ["Pain and inflammation at the injection site [WHO-WMF]."], serious: ["Anaphylaxis, serum sickness, haemolytic anaemia, interstitial nephritis [WHO-WMF]", "Jarisch–Herxheimer reaction in syphilis [WHO-WMF]", "Neutropenia, thrombocytopenia [WHO-WMF]"] },
  monitor: ["Observe after injection for anaphylaxis [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Benzathine benzylpenicillin per NEML."),
  calc: [
    { drug: "procaine-benzylpenicillin", indication_id: "child", label: "Children: pneumonia / congenital syphilis — 50 mg/kg daily × 10 days", route: "IM", population: pop(0, 215.999, null, null),
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 1200, max_daily: 1200, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Nearest 50 mg (1 mg = 1,000 IU)", flags: ["Deep IM only", "10 days", "Cap = adult daily dose (1.2 g)"], sources: ["WHO-WMF"] },
    { drug: "procaine-benzylpenicillin", indication_id: "adult", label: "Adults — 0.6–1.2 g deep IM daily (syphilis 1.2 g)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 600, value_max: 1200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1200, max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Vial", flags: ["Syphilis 1.2 g × 10–15 days", "Neurosyphilis + probenecid"], sources: ["WHO-WMF"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], WMF, NEML_SRC],
  dose: { tagline: "Depot penicillin — adults 0.6–1.2 g deep IM daily; children 50 mg/kg daily × 10 days (pneumonia, congenital syphilis).",
    adult: [{ ind: "Syphilis / sensitive infections", text: "0.6–1.2 g IM daily.", calc: ["adult"] }],
    child: [{ ind: "Pneumonia / congenital syphilis", text: "50 mg/kg IM daily × 10 days.", calc: ["child"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"proguanil":{"IN":[["Promal","Astrum Healthcare Pvt Ltd","Promal 100Mg Strip Of 10 Tablets"],["Prgu","Speciality Meditech Pvt Ltd","Prgu 100Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/promal-100mg-tab-122769","https://pharmeasy.in/online-medicine-order/prgu-100-mg-tablet-10-3009365"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
