/* Clinical Disease Guide — Drug monograph database, batch FX-168 (14 Dec 2026): thioctic acid, tolfenamic acid, pyrvinium,
   diiodohydroxyquinoline, trimetaphan. No current label read. Sources: PubChem (DrugBank/HSDB/StatPearls) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-168 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("thioctic-acid", {
  inn: "Thioctic acid (alpha-lipoic acid)", atc: "A16AX01", cls: "Mitochondrial antioxidant / supplement",
  linked: ["pregabalin"],
  forms: [NOLAB, "Oral and IV products marketed in Germany/Eastern Europe and Asia; supplements elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cofactor of mitochondrial dehydrogenases; antioxidant [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Nutritional supplementation (DrugBank) [PubChem].", "Diabetic peripheral neuropathy symptoms (trials) [PubChem].", "Fixed low-dose pregabalin + thioctic acid non-inferior to high-dose pregabalin with better safety in painful diabetic neuropathy (RCT) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Diabetic neuropathy", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Avoid in pregnancy and breastfeeding (no long-term safety data) [PubChem].", other: "May lower blood glucose — monitor in diabetes [PubChem]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Pregnancy, breastfeeding (avoid) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hypoglycaemia with antidiabetics [PubChem]"] },
  monitor: ["Blood glucose in diabetes [PubChem]."],
  local: notBT(),
  calc: [],
  sources: [PC("Thioctic acid", 864, "DrugBank, HSDB, StatPearls"), LIT("Zárate E, Velásquez-Reyes LV, Espindola-Rey C, et al. Pregabalin plus thioctic acid for painful diabetic neuropathy: double-blind non-inferiority trial. Brain Commun 2026 (PMC12971004)", "PMC12971004"), NEML_SRC],
  dose: { tagline: "Antioxidant used for diabetic neuropathy — may lower blood sugar.",
    adult: [{ ind: "—", text: "Not established here." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tolfenamic-acid", {
  inn: "Tolfenamic acid (Clotam)", atc: "M01AG02", cls: "Fenamate NSAID",
  linked: ["mefenamic-acid", "sumatriptan"],
  forms: [NOLAB, "Marketed in Nordic countries/UK historically; widely used in veterinary medicine [UNVERIFIED-KNOWLEDGE; Lit]."],
  moa: "Inhibits prostaglandin synthesis and prostaglandin receptors [PubChem].",
  pk: ["Half-life 8–13.5 h; 6.1 h IV [PubChem]."],
  ind: { adult: ["Acute migraine attack pain [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Migraine attack", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "NSAID class precautions (GI, renal, CV) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "NSAID class [UNVERIFIED-KNOWLEDGE].", animal: "Cats: 4 mg/kg SC before ovariohysterectomy (PK study) [Lit].", manage: "—" },
  contra: ["NSAID class contraindications [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["NSAID class [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Ibuprofen/paracetamol for migraine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Tolfenamic acid", 610479, "DrugBank"), NEML_SRC],
  dose: { tagline: "Fenamate NSAID for acute migraine.",
    adult: [{ ind: "—", text: "No current label read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pyrvinium", {
  inn: "Pyrvinium (pamoate; Povan)", atc: "P02CX01", cls: "Cyanine-dye anthelmintic",
  linked: ["mebendazole", "albendazole", "pyrantel"],
  forms: [NOLAB],
  moa: "Interferes with worm glucose uptake; inhibits mitochondrial complex I [PubChem].",
  pk: ["Poorly absorbed (acts in gut) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pinworm: single oral dose, repeat after 2 weeks; whole household may be treated [PubChem]."], paed: ["Pinworm in children and adults [PubChem]."] },
  adult: [["Pinworm", "Single dose, repeat in 2 weeks — dose amount Not established in sources read [NEP]."]],
  paed: { tiers: ["As adults; amount Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Accidental parenteral injection case reported [PubChem]. Stains stool red [UNVERIFIED-KNOWLEDGE].", animal: "Vet: chloride salt 4 times as toxic as pamoate [PubChem].", manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Mebendazole/albendazole [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Pyrvinium", 5281035, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Old pinworm drug — single dose repeated after 2 weeks; treat the household.",
    adult: [{ ind: "Pinworm", text: "Single dose; repeat at 2 weeks." }],
    child: [{ ind: "Pinworm", text: "Single dose; repeat at 2 weeks." }] }
});

FDB_M("diiodohydroxyquinoline", {
  inn: "Diiodohydroxyquinoline (iodoquinol)", atc: "G01AC01", cls: "Halogenated hydroxyquinoline luminal amoebicide",
  linked: ["metronidazole", "diloxanide", "hydrocortisone-iodoquinol"],
  forms: [NOLAB],
  moa: "Luminal amoebicide (mechanism unclear) [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Intestinal amoebiasis — effective in cyst passers, much less in acute dysentery [PubChem].", "Trichomonas vaginitis; acrodermatitis enteropathica (large oral doses) [PubChem]."], paed: ["Not for chronic non-specific diarrhoea in children [PubChem]."] },
  adult: [["Amoebiasis (luminal)", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "Contraindicated with hepatic damage [PubChem].", other: "Interferes with thyroid function tests for months (iodine) [PubChem]." },
  tox: { human: "Optic neuritis/neuropathy with high or prolonged doses (class) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hepatic damage; iodine intolerance [PubChem].", "Traveller's or chronic non-specific diarrhoea [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Optic neuropathy (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Diloxanide for cyst passers; metronidazole for invasive disease [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Diiodohydroxyquinoline", 3728, "DrugBank, HSDB"), LIT("Abutaleb NS, Seleem MN. Repurposing diiodohydroxyquinoline for Clostridioides difficile infections. Antimicrob Agents Chemother 2020 (PMC7269495)", "PMC7269495"), NEML_SRC],
  dose: { tagline: "Luminal amoebicide for cyst passers — not for ordinary diarrhoea.",
    adult: [{ ind: "—", text: "No current label read." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("trimetaphan", {
  inn: "Trimetaphan (trimethaphan camsylate; Arfonad — discontinued)", atc: "C02BA01", cls: "Ganglion blocker (IV antihypertensive)",
  linked: ["sodium-nitroprusside", "labetalol"],
  forms: [NOLAB, "Arfonad 50 mg/mL injection discontinued [PubChem]."],
  moa: "Non-selective autonomic ganglion blockade [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Hypertensive emergencies; controlled hypotension in head and neck surgery (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Discontinued [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Releases histamine — caution in allergy [PubChem]." },
  tox: { human: "Many adverse effects from non-selective autonomic blockade; histamine-type reaction along the vein [PubChem].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Autonomic blockade effects [PubChem]."], serious: ["Severe hypotension [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Only by trained physicians with adequate facilities [PubChem]."],
  local: notBT("Labetalol IV [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Trimetaphan", 23576, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Discontinued IV ganglion blocker for hypertensive emergency/controlled hypotension.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
