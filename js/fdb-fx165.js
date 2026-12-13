/* Clinical Disease Guide — Drug monograph database, batch FX-165 (14 Dec 2026): sulfadimidine, idoxuridine, menadione,
   methyclothiazide, plicamycin. No current label read. Sources: PubChem (DrugBank/HSDB/LactMed) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-165 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("sulfadimidine", {
  inn: "Sulfadimidine (sulfamethazine)", atc: "J01EB03", cls: "Short/intermediate-acting sulfonamide (now mainly veterinary)",
  linked: ["sulfadiazine", "sulfamethoxazole"],
  forms: [NOLAB, "Widely used in food animals; residues monitored in meat [Lit]."],
  moa: "Sulfonamide antibacterial [PubChem].",
  pk: ["Acetylated and hydroxylated; fast acetylators biphasic t½ 1.7 and 5.4 h (slow acetylators longer) [PubChem]."],
  ind: { adult: ["Bronchitis, prostatitis, UTI (DrugBank) [PubChem].", "Vet: pneumonia, enteric and other infections [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "No current human label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Sulfonamide hypersensitivity (class) [UNVERIFIED-KNOWLEDGE].", animal: "Vet: allergic reactions, arthropathy, anaemia, thrombocytopenia, hepatopathy, hypothyroidism; Dobermans more sensitive [PubChem].", manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfonamide sensitivity [PubChem]."],
  ae: { common: ["Not established in humans in sources read [NEP]."], serious: ["Hypersensitivity, blood dyscrasias (class) [PubChem]"] },
  monitor: ["—"],
  local: notBT("Co-trimoxazole [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Sulfadimidine", 5327, "DrugBank, HSDB"), LIT("Noah SM, Abd-Elghany SM, Sallam KI. Enrofloxacin, oxytetracycline and sulfadimidine residues in broiler carcasses, Egypt. Sci Rep 2026 (PMC13421688)", "PMC13421688"), NEML_SRC],
  dose: { tagline: "Sulfonamide now used mainly in animals; residues in meat are monitored.",
    adult: [{ ind: "—", text: "No current human label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("idoxuridine", {
  inn: "Idoxuridine (IDU)", atc: "S01AD01", cls: "Thymidine-analogue topical antiviral",
  linked: ["trifluridine", "aciclovir"],
  forms: [NOLAB, "Formerly ophthalmic solution/ointment; topical skin solution in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces thymidine in viral DNA, disrupting viral DNA polymerase and replication [PubChem].",
  pk: ["Topical use [PubChem]."],
  ind: { adult: ["Herpes simplex keratitis (former US label); vaccinia keratitis [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["HSV keratitis", "No current label; use aciclovir/ganciclovir eye ointment or trifluridine [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "Topical." },
  adj: { preg: "US category C — risk cannot be ruled out [PubChem]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Iodine sensitivity may cross-react [PubChem]."],
  ae: { common: ["Hypersensitivity — itching, redness, swelling (less frequent) [PubChem]."], serious: [] },
  monitor: ["Ophthalmology follow-up [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Aciclovir eye ointment [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Idoxuridine", 5905, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "First topical antiviral for herpes keratitis — replaced by aciclovir/trifluridine.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("menadione", {
  inn: "Menadione (vitamin K3; menadiol)", atc: "B02BA02", cls: "Synthetic water-soluble vitamin K",
  linked: ["phytomenadione", "warfarin"],
  forms: [NOLAB],
  moa: "Vitamin K precursor; redox-cycling quinone [PubChem].",
  pk: ["Not established in humans in sources read [NEP]."],
  ind: { adult: ["Hypoprothrombinaemia — inferior to vitamin K1 (phytomenadione) [PubChem].", "Experimental anticancer use (oxidative stress) [PubChem]."], paed: ["Should not be given to newborns [PubChem]."] },
  adult: [["—", "Use phytomenadione [PubChem]."]],
  paed: { tiers: ["Newborns: should not be given [PubChem]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Should not be given in the last weeks of pregnancy [PubChem]." },
  tox: { human: "Haemolysis and kernicterus in newborns (class concern) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Newborns; late pregnancy [PubChem].", "Warfarin/superwarfarin toxicity — ineffective, do not use [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Neonatal haemolysis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Phytomenadione is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Menadione", 4055, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Vitamin K3 — ineffective for warfarin reversal; not for newborns or late pregnancy. Use vitamin K1.",
    adult: [{ ind: "—", text: "Use phytomenadione." }],
    child: [{ ind: "Newborns", text: "Do not use." }] }
});

FDB_M("methyclothiazide", {
  inn: "Methyclothiazide", atc: "C03AA08", cls: "Thiazide diuretic",
  linked: ["hydrochlorothiazide", "trichlormethiazide"],
  forms: [NOLAB],
  moa: "Thiazide diuretic [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Hypertension alone or with other drugs; oedema of heart failure, cirrhosis, steroid/oestrogen therapy, some renal disease [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension / oedema", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Reversible pre-renal rise in urea from reduced renal blood flow [PubChem].", preg: "Breastfeeding: other diuretics in low doses preferred [NLM].", other: "Hypokalaemia can worsen diabetes; pronounced hypokalaemia with mineralocorticoid excess [PubChem]." },
  tox: { human: "Electrolyte disturbance (class) [PubChem].", animal: LD, manage: "—" },
  contra: ["Anuria; sulfonamide hypersensitivity (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Hypokalaemia [PubChem]."], serious: ["Necrotising vasculitis in elderly (link unproved) [PubChem]"] },
  monitor: ["Electrolytes, glucose, urea [PubChem]."],
  local: notBT("Hydrochlorothiazide [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Methyclothiazide", 4121, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Thiazide diuretic like hydrochlorothiazide — watch potassium and glucose.",
    adult: [{ ind: "—", text: "No current label read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("plicamycin", {
  inn: "Plicamycin (mithramycin; Mithracin — discontinued)", atc: "L01DC02", cls: "Antineoplastic antibiotic; anti-hypercalcaemic",
  linked: ["zoledronic-acid", "pamidronic-acid", "calcitonin-salmon"],
  forms: [NOLAB],
  moa: "Binds DNA and inhibits RNA synthesis; lowers calcium by blocking PTH action on osteoclasts [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Testicular cancer; hypercalcaemia/hypercalciuria of advanced cancer (historical) [PubChem].", "Limited value in cancer because of severe toxicity [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Discontinued; bisphosphonates for malignant hypercalcaemia [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Haemorrhagic syndrome: about 5% at ≤ 30 µg/kg/day for ≤ 10 doses, about 12% at higher doses [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Haemorrhagic syndrome [PubChem]"] },
  monitor: ["Platelets, prothrombin time and bleeding time before, during and for several days after [PubChem]."],
  local: notBT(),
  calc: [],
  sources: [PC("Plicamycin", 163659, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued cytotoxic once used for cancer hypercalcaemia — bleeding syndrome in 5–12%.",
    cautionTitle: "Specialist use only",
    caution: "Give by IV infusion only to hospitalised patients under a physician experienced in cancer chemotherapy [PubChem].",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
