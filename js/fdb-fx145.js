/* Clinical Disease Guide — Drug monograph database, batch FX-145 (14 Dec 2026): agnus castus fruit, black cohosh rhizome, lavender oil,
   abetimus, alglucerase. Sources: current Spanish fichas técnicas (CIMA, AEMPS) translated from Spanish (tag EU-SmPC;
   _work/research/intl2/*-es.*); Europe PMC abstracts for abetimus and alglucerase (_work/research/epmc/). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-145 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const CIMA = (t, nreg) => ["EU-SmPC", t + " — ficha técnica translated from Spanish — CIMA (AEMPS), accessed 14 Dec 2026", "https://cima.aemps.es/cima/dochtml/ft/" + nreg + "/FT_" + nreg + ".html"];
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];

FDB_M("agni-casti-fructus", {
  inn: "Agnus castus fruit (Vitex agnus-castus L., fructus; AGNUCASTON)", atc: "G02CX03", cls: "Herbal medicine — premenstrual syndrome",
  linked: ["cimicifugae-rhizoma"],
  forms: ["Film-coated tablets 20 mg dry extract (AGNUCASTON) [EU-SmPC]."],
  moa: "Mechanism unknown; preclinical studies show inhibition of prolactin release and dopaminergic effects [EU-SmPC].",
  pk: ["No pharmacokinetic studies — constituents not fully known [EU-SmPC]."],
  ind: { adult: ["Premenstrual syndrome in women over 18 years [EU-SmPC]."], paed: ["Not recommended under 18 years (no data) [EU-SmPC]."] },
  adult: [["Premenstrual syndrome", "1 tablet once daily, swallowed whole with water; continuous use for more than 3 months (including during menstruation) for best effect; see a doctor if symptoms persist after 3 months [EU-SmPC]."]],
  paed: { tiers: ["Not recommended < 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "No data [EU-SmPC].", hepatic: "No data [EU-SmPC].", preg: "Not recommended in pregnancy; may affect lactation [EU-SmPC].", other: "Consult a doctor first with oestrogen-dependent cancer, pituitary disorders, or dopamine agonists/antagonists, oestrogens or anti-oestrogens; may mask symptoms of prolactin-secreting pituitary tumours [EU-SmPC]." },
  tox: { human: "No overdose reported — treat symptomatically [EU-SmPC].", animal: "Rats received up to 843.7 mg/kg for 26 weeks (limited preclinical data) [EU-SmPC].", manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Frequency unknown: headache, dizziness, nausea, abdominal pain, rash, urticaria, acne, menstrual disorders [EU-SmPC]."], serious: ["Severe allergic reaction with facial swelling, dyspnoea and difficulty swallowing [EU-SmPC]"] },
  monitor: ["Symptom review at 3 months [EU-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [CIMA("AGNUCASTON 20 mg comprimidos recubiertos (Spain)", "86154"), NEML_SRC],
  dose: { tagline: "Herbal PMS treatment — 20 mg extract once daily for at least 3 months.",
    adult: [{ ind: "Premenstrual syndrome", text: "1 tablet daily, ≥ 3 months." }],
    child: [{ ind: "< 18 y", text: "Not recommended." }] }
});

FDB_M("cimicifugae-rhizoma", {
  inn: "Black cohosh rhizome (Cimicifuga racemosa; REMIFEMIN)", atc: "G02CX04", cls: "Herbal medicine — menopausal symptoms",
  linked: ["agni-casti-fructus"],
  forms: ["Tablets of black cohosh rhizome extract (REMIFEMIN) [EU-SmPC]."],
  moa: "Mechanism and relevant constituents unknown [EU-SmPC].",
  pk: ["No pharmacokinetic studies [EU-SmPC]."],
  ind: { adult: ["Menopausal symptoms such as hot flushes and heavy sweating [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Menopausal symptoms", "1 tablet twice daily (morning and evening), swallowed with water; first effects after 2 weeks; do not continue beyond 6 months without medical advice [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "Fixed dose." },
  adj: { hepatic: "Use with caution with a history of liver disorder [EU-SmPC].", preg: "Not recommended in pregnancy or breastfeeding; use contraception if pregnancy possible [EU-SmPC].", other: "Not with oestrogens unless advised; not after breast or other hormone-dependent cancer without medical advice [EU-SmPC]." },
  tox: { human: "No overdose cases described [EU-SmPC].", animal: "Rat 6-month study: NOEL 21.06 mg native extract/kg [EU-SmPC].", manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to Cimicifuga racemosa or excipients [EU-SmPC]."],
  ae: { common: ["See RCP 4.8 [EU-SmPC]."], serious: ["Liver injury — stop and see a doctor with tiredness, loss of appetite, jaundice, severe upper abdominal pain with nausea/vomiting, dark urine [EU-SmPC]", "Vaginal bleeding needs medical review [EU-SmPC]"] },
  monitor: ["Symptoms of liver injury [EU-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [CIMA("REMIFEMIN comprimidos (Spain)", "64493"), NEML_SRC],
  dose: { tagline: "Herbal menopause remedy — 1 tablet twice daily; stop and check liver if jaundice or dark urine.",
    cautionTitle: "Liver injury",
    caution: "Stop treatment and consult a doctor immediately with signs of liver damage: tiredness, loss of appetite, jaundice, severe upper abdominal pain with nausea and vomiting, or dark urine [EU-SmPC, translated].",
    adult: [{ ind: "Hot flushes", text: "1 tablet twice daily (≤ 6 months)." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("lavandulae-aetheroleum", {
  inn: "Lavender oil (Lavandula angustifolia essential oil, silexan; LASEA)", atc: "N05BX05", cls: "Herbal anxiolytic",
  linked: ["valerianae-radix"],
  forms: ["Soft capsules 80 mg (LASEA) [EU-SmPC]."],
  moa: "Crosses the blood–brain barrier and changes quantitative EEG in healthy volunteers; mechanism otherwise not established [EU-SmPC].",
  pk: ["Main component linalool: Cmax about 1 h after a capsule; terminal half-life about 6–7 h [EU-SmPC].", "No clinically relevant effect on CYP1A2, 2C9, 2C19, 2D6 or 3A4 in a cocktail study [EU-SmPC]."],
  ind: { adult: ["Transient symptoms of anxiety in adults [EU-SmPC]."], paed: ["Not recommended < 18 years (no data) [EU-SmPC]."] },
  adult: [["Transient anxiety", "1 capsule (80 mg) once daily at about the same time; maximum 3 months; see a doctor if unchanged after 1 month or worse [EU-SmPC]."]],
  paed: { tiers: ["Not recommended < 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { renal: "Severe renal impairment roughly doubles linalool exposure (not clinically relevant); not recommended on dialysis (no data) [EU-SmPC].", hepatic: "Contraindicated in hepatic impairment [EU-SmPC].", preg: "Not recommended in pregnancy; avoid in breastfeeding [EU-SmPC].", other: "Swallow whole with water; do not take lying down; limited data > 65 years [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC].", "Hepatic impairment [EU-SmPC]."],
  ae: { common: ["Eructation (common) [EU-SmPC]."], serious: ["Severe hypersensitivity with swelling, circulatory or breathing problems — stop [EU-SmPC]", "Other GI complaints, allergic skin reactions (frequency unknown) [EU-SmPC]"] },
  monitor: ["Review after 1 month [EU-SmPC]."],
  local: notBT("Short-term anxiety: psychological support; listed anxiolytics per STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [CIMA("LASEA 80 mg cápsulas blandas (Spain)", "84238"), NEML_SRC],
  dose: { tagline: "Lavender-oil capsule for transient anxiety — 80 mg once daily, ≤ 3 months; not in liver impairment.",
    adult: [{ ind: "Transient anxiety", text: "80 mg once daily (≤ 3 months)." }],
    child: [{ ind: "< 18 y", text: "Not recommended." }] }
});

FDB_M("abetimus", {
  inn: "Abetimus sodium (LJP 394; Riquent — never approved)", atc: "L04AA22", cls: "Investigational B-cell tolerogen (dsDNA oligonucleotide conjugate)",
  linked: ["mycophenolate-mofetil", "cyclophosphamide"],
  forms: ["Investigational IV product only — never marketed [Lit]."],
  moa: "Oligonucleotide-based molecule designed to reduce anti-double-stranded DNA antibodies specifically [Lit].",
  pk: ["High-dose pharmacokinetics in healthy volunteers studied with coagulation assessment [Lit]."],
  ind: { adult: ["Investigated to delay renal flare in lupus nephritis; anti-dsDNA levels fell consistently [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Phase III trial regimen", "100 mg IV weekly for up to 22 months (trial only, not an approved dose) [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not applicable — not approved [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Lupus nephritis: mycophenolate or cyclophosphamide with steroids per specialist [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Cardiel MH, Tumlin JA, Furie RA, et al. Abetimus sodium for renal flare in SLE: randomized, controlled phase III trial. Arthritis Rheum 2008 (PMID 18668592)", "18668592"), LIT("Horowitz DM, Furie RA. Abetimus sodium: a medication for the prevention of lupus nephritis flares. Expert Opin Pharmacother 2009 (PMID 19505217)", "19505217"), LIT("Linnik MD, O'Rourke AM, Crowther MA. Pharmacokinetics of high-dose abetimus sodium in normal subjects. J Clin Pharmacol 2008 (PMID 18511650)", "18511650"), NEML_SRC],
  dose: { tagline: "Investigational anti-dsDNA tolerogen for lupus nephritis — phase III 100 mg weekly; never approved.",
    adult: [{ ind: "—", text: "Not approved (trial 100 mg IV weekly)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("alglucerase", {
  inn: "Alglucerase (placenta-derived glucocerebrosidase; Ceredase — discontinued)", atc: "A16AB01", cls: "Enzyme replacement therapy — Gaucher disease",
  linked: ["imiglucerase", "velaglucerase-alfa", "eliglustat", "miglustat"],
  forms: ["IV infusion (historical); replaced by recombinant imiglucerase [Lit]."],
  moa: "Replaces deficient glucocerebrosidase in Gaucher disease [Lit].",
  pk: [ "Not established in sources read [NEP]."],
  ind: { adult: ["Gaucher disease type 1 — first enzyme replacement therapy, marketed 1991; improved haematological and visceral signs [Lit]."], paed: ["Used across ages in the Gaucher registry era (historical) [Lit]."] },
  adult: [["Gaucher disease", "Historical product — dose not in sources read; use imiglucerase or velaglucerase [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Not established in sources read [NEP]."] },
  monitor: ["Gaucher response markers: haemoglobin, platelets, spleen/liver volume, bone MRI [Lit; UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Refer Gaucher disease to a metabolic centre [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Mistry PK, Batista JL, Andersson HC, et al. Transformation in pretreatment manifestations of Gaucher disease type 1 during two decades of alglucerase/imiglucerase ERT. Am J Hematol 2017 (PMC5600096)", "PMC5600096"), LIT("Weinreb NJ. The International Collaborative Gaucher Group Gaucher registry. Best Pract Res Clin Haematol 2023 (PMID 38092479)", "38092479"), LIT("Giraldo P, Roca M. Therapeutic targets in Gaucher's disease. Med Clin (Barc) 2011 (PMID 22230126)", "22230126"), NEML_SRC],
  dose: { tagline: "First Gaucher enzyme replacement (1991), placenta-derived — replaced by imiglucerase.",
    adult: [{ ind: "Gaucher type 1", text: "Discontinued — use imiglucerase/velaglucerase." }],
    child: [{ ind: "—", text: "Discontinued." }] }
});

})();
