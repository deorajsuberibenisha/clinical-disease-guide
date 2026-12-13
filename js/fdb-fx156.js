/* Clinical Disease Guide — Drug monograph database, batch FX-156 (14 Dec 2026): hexachlorophene, lorcaserin, phenacemide,
   sulfafurazole, theobromine. No current label read. Sources: PubChem (DrugBank/HSDB/LactMed/CIR; HSDB quotes older US labels)
   and Europe PMC abstracts. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-156 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("hexachlorophene", {
  inn: "Hexachlorophene (pHisoHex)", atc: "D08AE01", cls: "Chlorinated bisphenol topical antiseptic",
  linked: ["chlorhexidine", "povidone-iodine"],
  forms: [NOLAB, "Formerly 3% skin cleanser/surgical scrub [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits membrane-bound electron transport (respiratory D-lactate dehydrogenase), causing leakage and protoplast lysis; uncouples oxidative phosphorylation [PubChem].",
  pk: ["Readily absorbed through damaged or infant skin; half-life about 24 h (6–44 h in newborns) [PubChem]."],
  ind: { adult: ["Surgical hand scrub and bacteriostatic skin cleanser; control of a Gram-positive (staphylococcal) outbreak when other measures fail [PubChem]."], paed: ["Not for routine bathing of infants (absorption) [PubChem]."] },
  adult: [["Surgical scrub", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Avoid routine total-body bathing; rinse thoroughly [PubChem]."], transition: "—", calcNote: "Topical." },
  adj: { preg: "Breastfeeding: possible milk contamination from nipple washing [PubChem]." },
  tox: { human: "Rapid, extensive absorption through burned or denuded skin, mucosa or under occlusion — neurotoxicity [PubChem].", animal: "Rats: 30 mg/kg/day orally for 5 days causes white-matter (myelin) neurotoxicity — used as a model [Lit].", manage: "Stop exposure; wash skin [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Burned or denuded skin, mucous membranes, occlusive dressings [PubChem].", "Routine prophylactic total-body bathing [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Neurotoxicity after excess absorption [PubChem; Lit]"] },
  monitor: ["—"],
  local: notBT("Chlorhexidine or povidone-iodine scrubs [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Hexachlorophene", 3598, "DrugBank, HSDB"), LIT("Liachenko S, Sarkar S. Rat brain white matter mapping in a hexachlorophene neurotoxicity model. Brain Res 2024 (PMID 38365131)", "38365131"), NEML_SRC],
  dose: { tagline: "Old surgical-scrub antiseptic — neurotoxic when absorbed through infant, burned or broken skin.",
    cautionTitle: "Absorption neurotoxicity",
    caution: "Do not use on burned or denuded skin, mucous membranes or under occlusive dressings, and not for routine total-body bathing [PubChem].",
    adult: [{ ind: "Surgical scrub", text: "No current label." }],
    child: [{ ind: "Infants", text: "Avoid routine bathing." }] }
});

FDB_M("lorcaserin", {
  inn: "Lorcaserin (Belviq — withdrawn 2020)", atc: "A08AA11", cls: "Selective 5-HT2C agonist anti-obesity drug (withdrawn)",
  linked: ["phentermine", "orlistat", "semaglutide"],
  forms: [NOLAB],
  moa: "Selective 5-HT2C full agonist on hypothalamic POMC neurons, reducing food intake [PubChem].",
  pk: ["Half-life about 11 h [PubChem]."],
  ind: { adult: ["Former US label: chronic weight management with diet and exercise in adults with BMI ≥ 30, or ≥ 27 with a weight-related comorbidity [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Obesity (trial)", "10 mg twice daily for 6 months reduced abdominal fat vs placebo (48 adults) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Contraindicated in pregnancy (weight loss offers no benefit; lower offspring weight in rats) [PubChem].", other: "Serotonin syndrome/NMS-like reactions with serotonergic drugs; valvular heart disease reported with 5-HT2B-active drugs [PubChem]. Withdrawn in 2020 after a cancer signal [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose experience; above-label doses caused headache, nausea and other effects [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [PubChem]."],
  ae: { common: ["Headache, nausea (higher doses) [PubChem]."], serious: ["Serotonin syndrome [PubChem]", "Valvular heart disease (class) [PubChem]"] },
  monitor: ["Not applicable — withdrawn [NEP]."],
  local: notBT("Diet and exercise; GLP-1 agonists where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Lorcaserin", 11658860, "DrugBank, HSDB"), LIT("Ramirez-Cisneros A, et al. Lorcaserin induces abdominal fat loss with metabolome/lipidome improvements. Diabetes Obes Metab 2026 (PMID 41574965)", "41574965"), NEML_SRC],
  dose: { tagline: "Withdrawn 5-HT2C anti-obesity drug — formerly 10 mg twice daily.",
    adult: [{ ind: "—", text: "Withdrawn (was 10 mg twice daily)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("phenacemide", {
  inn: "Phenacemide (Phenurone — discontinued)", atc: "N03AX07", cls: "Acetylurea anticonvulsant (highly toxic)",
  linked: ["carbamazepine", "phenytoin"],
  forms: [NOLAB],
  moa: "Blocks neuronal sodium or voltage-sensitive calcium channels; raises seizure threshold and limits spread [PubChem].",
  pk: ["Half-life 22–25 h [PubChem]."],
  ind: { adult: ["Only refractory temporal lobe epilepsy, with other drugs and close monitoring (historical) [PubChem]."], paed: ["Complex partial epilepsy in children with plasma-level monitoring (1987 study) [Lit]."] },
  adult: [["Refractory epilepsy", "Discontinued — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Can raise serum creatinine without true renal disease (blocks creatinine metabolism/RBC uptake) [PubChem; Lit]." },
  tox: { human: "Fatal liver necrosis; fatal aplastic anaemia/agranulocytosis; acute psychoses with suicidal tendency; nephritis with albuminuria [PubChem].", animal: LD, manage: "Stop drug [PubChem]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hepatitis → fatal hepatic necrosis [PubChem]", "Fatal bone-marrow depression [PubChem]", "Acute psychosis, suicidality [PubChem]", "Nephritis [PubChem]"] },
  monitor: ["Liver function, blood counts, mental state, urine (historical) [PubChem]."],
  local: notBT(),
  calc: [],
  sources: [PC("Phenacemide", 4753, "DrugBank, HSDB"), LIT("Cahen R, Martin A, Francois B, et al. Creatinine metabolism impairment by phenacemide. Ann Pharmacother 1994 (PMID 8123960)", "8123960"), LIT("Coker SB, Holmes EW, Egel RT. Phenacemide therapy of complex partial epilepsy in children. Neurology 1987 (PMID 3683877)", "3683877"), NEML_SRC],
  dose: { tagline: "Discontinued last-resort anticonvulsant — fatal liver necrosis, aplastic anaemia, psychosis.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sulfafurazole", {
  inn: "Sulfafurazole (sulfisoxazole)", atc: "J01EB05", cls: "Short-acting sulfonamide antibacterial",
  linked: ["sulfamethoxazole", "trimethoprim", "sulfadiazine"],
  forms: [NOLAB, "Former US products incl. erythromycin–sulfisoxazole suspension [UNVERIFIED-KNOWLEDGE]."],
  moa: "Sulfonamide (folate synthesis inhibitor) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 4.6–7.8 h; slower in elderly with reduced renal function [PubChem]."],
  ind: { adult: ["Former US label: acute, recurrent or chronic UTI; meningococcal meningitis (susceptible); H. influenzae meningitis with streptomycin; also otitis media, trachoma, nocardiosis, chancroid, toxoplasmosis [PubChem]."], paed: ["Contraindicated < 2 months except congenital toxoplasmosis with pyrimethamine [PubChem]."] },
  adult: [["UTI / other infections", "Not established — no current label read [NEP]."]],
  paed: { tiers: ["< 2 months: contraindicated (kernicterus) [PubChem]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Slower elimination in renal impairment [PubChem].", preg: "Contraindicated at term and when nursing infants < 2 months — kernicterus from bilirubin displacement [PubChem]." },
  tox: { human: "Rare fatal reactions: SJS, TEN, fulminant hepatic necrosis, agranulocytosis, aplastic anaemia [PubChem].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfonamide hypersensitivity [PubChem].", "Infants < 2 months (except congenital toxoplasmosis) [PubChem].", "Pregnancy at term; nursing infants < 2 months [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["SJS/TEN, hepatic necrosis, agranulocytosis, aplastic anaemia [PubChem]"] },
  monitor: ["Blood counts, rash [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Co-trimoxazole is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Sulfafurazole", 5344, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Short-acting sulfonamide — kernicterus risk at term and < 2 months; co-trimoxazole replaced it.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "< 2 months", text: "Contraindicated." }] }
});

FDB_M("theobromine", {
  inn: "Theobromine", atc: "C03BD01", cls: "Methylxanthine (cocoa alkaloid) — former diuretic/bronchodilator",
  linked: ["theophylline", "caffeine", "aminophylline"],
  forms: [NOLAB],
  moa: "Methylxanthine; stimulates medullary, vagal, vasomotor and respiratory centres [PubChem].",
  pk: ["Half-life about 6–10 h in humans (mean 7.1 h) [PubChem]."],
  ind: { adult: ["Formerly diuretic, myocardial stimulant, vasodilator, bronchodilator [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Former use — no dose in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: "LD50 dog oral 300 mg/kg (dogs eliminate it slowly, t½ 17.5 h) [PubChem].", manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Theobromine", 5429, "DrugBank, HSDB, CIR"), LIT("Vanichdilokkul P, et al. Microhardness of primary tooth dentin after remineralisation with theobromine (in vitro). Dent J 2026 (PMC13801807)", "PMC13801807"), NEML_SRC],
  dose: { tagline: "Cocoa methylxanthine — former diuretic/bronchodilator; toxic to dogs.",
    adult: [{ ind: "—", text: "Former use." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
