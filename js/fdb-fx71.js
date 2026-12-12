/* Clinical Disease Guide — Drug monograph database, batch FX-71 (11 Dec 2026): framycetin, gramicidin, phenazone, buclizine, clioquinol.
   No US labels exist. Each survives in the UK only inside a combination product; monographs follow the current UK SmPC (eMC) for that product.
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-71 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const SOFRADEX = UK("Sofradex Ear/Eye Drops, Solution (framycetin 0.5%, dexamethasone 0.05%, gramicidin 0.005%)", 100047, "12 Jun 2025");
const SOFRA_CAUTION = "Treatment with corticosteroid/antibiotic combinations should not be continued for more than 7 days in the absence of any clinical improvement, since prolonged use may lead to occult extension of infections due to the masking effect of the steroid ... Topical corticosteroids should never be given for an undiagnosed red eye as inappropriate use is potentially blinding [UK-SmPC].";

FDB_M("framycetin", {
  inn: "Framycetin sulfate", atc: "D09AA01 R01AX08 S01AA07", cls: "Aminoglycoside antibiotic — topical (ear, eye, skin)",
  linked: ["gramicidin", "dexamethasone", "neomycin", "ciprofloxacin"],
  forms: ["Ear/eye drops 0.5% with dexamethasone 0.05% and gramicidin 0.005% (Sofradex) [UK-SmPC].", "Single-agent drops and tulle dressings in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Aminoglycoside with a neomycin-like spectrum, including Staph. aureus and most clinically significant gram-negative organisms [UK-SmPC].",
  pk: ["Absorbed from inflamed skin and wounds; rapidly excreted unchanged by the kidneys; half-life 2–3 h [UK-SmPC]."],
  ind: { adult: ["Eye: short-term treatment of steroid-responsive eye conditions needing antibiotic cover, after excluding fungal and viral disease [UK-SmPC].", "Ear: otitis externa [UK-SmPC]."], paed: ["Same as adults [UK-SmPC]."] },
  adult: [["Eye", "1–2 drops to each affected eye up to six times daily, or more often if needed [UK-SmPC]."], ["Ear", "2–3 drops into the ear three or four times daily [UK-SmPC]."], ["Duration", "Short — not more than 7 days [UK-SmPC]."]],
  paed: { tiers: ["As adults; risk of adrenal suppression with prolonged use in infants [UK-SmPC]."], transition: "—", calcNote: "Drops — no calculator." },
  adj: { renal: "Ototoxicity of aminoglycosides is enhanced by renal or hepatic impairment [UK-SmPC].", preg: "Only if benefit outweighs risk; risk of fetal ototoxicity with aminoglycosides [UK-SmPC].", other: "Mitochondrial m.1555A>G mutation raises aminoglycoside ototoxicity risk [UK-SmPC]. CYP3A inhibitors (e.g. cobicistat) raise steroid exposure [UK-SmPC]." },
  tox: { human: "Long intensive use may cause systemic effects; swallowing one bottle (≤ 10 mL) unlikely to be serious [UK-SmPC].", animal: LD, manage: "Supportive [UK-SmPC]." },
  contra: ["Hypersensitivity; viral or fungal eye/ear infection; untreated purulent infection [UK-SmPC].", "Eye: tuberculosis, glaucoma, herpes simplex or other viral corneal disease [UK-SmPC].", "Ear: perforated eardrum (ototoxicity) [UK-SmPC]."],
  ae: { common: ["Delayed hypersensitivity: irritation, burning, stinging, itching, dermatitis [UK-SmPC]."], serious: ["Raised intraocular pressure, glaucoma, cataract, corneal/scleral perforation with prolonged steroid use [UK-SmPC]", "Irreversible deafness if it reaches the middle ear or open wounds [UK-SmPC]"] },
  monitor: ["Intraocular pressure and review if treatment is repeated or prolonged [UK-SmPC]."],
  local: notBT("Ciprofloxacin and chloramphenicol drops are the Bhutan alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [SOFRADEX, NEML_SRC],
  dose: { tagline: "Topical aminoglycoside in Sofradex ear/eye drops — short courses only, never with a perforated eardrum.",
    cautionTitle: "Steroid-antibiotic drops", caution: SOFRA_CAUTION,
    adult: [{ ind: "Eye", text: "1–2 drops up to 6 times daily, ≤ 7 days." }, { ind: "Otitis externa", text: "2–3 drops 3–4 times daily." }],
    child: [{ ind: "Children", text: "As adults; short courses." }] }
});

FDB_M("gramicidin", {
  inn: "Gramicidin", atc: "R02AB30", cls: "Cyclic polypeptide antibiotic — topical only",
  linked: ["framycetin", "neomycin", "polymyxin-b", "dexamethasone"],
  forms: ["Ear/eye drops 0.005% with framycetin 0.5% and dexamethasone 0.05% (Sofradex) [UK-SmPC].", "Also in throat lozenges and neomycin–polymyxin combinations in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Antimicrobial cyclic polypeptide active against many gram-positive bacteria; used locally, often with other antimicrobials and a corticosteroid [UK-SmPC].",
  pk: ["Too toxic to be given systemically (properties similar to tyrothricin) [UK-SmPC]."],
  ind: { adult: ["As part of Sofradex: steroid-responsive eye conditions needing antibiotic cover; otitis externa [UK-SmPC]."], paed: ["As adults [UK-SmPC]."] },
  adult: [["Eye", "1–2 drops up to six times daily [UK-SmPC]."], ["Ear", "2–3 drops three or four times daily [UK-SmPC]."], ["Duration", "Not more than 7 days [UK-SmPC]."]],
  paed: { tiers: ["As adults [UK-SmPC]."], transition: "—", calcNote: "Drops — no calculator." },
  adj: { preg: "Only if benefit outweighs risk (combination product) [UK-SmPC]." },
  tox: { human: "Topical only — never systemic [UK-SmPC].", animal: LD, manage: "Supportive [UK-SmPC]." },
  contra: ["As for Sofradex: viral/fungal infection, untreated purulent infection, glaucoma, herpetic keratitis, perforated eardrum [UK-SmPC]."],
  ae: { common: ["Delayed hypersensitivity — irritation, stinging, itching [UK-SmPC]."], serious: ["Steroid eye complications (glaucoma, cataract) from the combination [UK-SmPC]"] },
  monitor: ["Stop if sensitivity develops [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [SOFRADEX, NEML_SRC],
  dose: { tagline: "Topical-only polypeptide antibiotic, found in Sofradex ear/eye drops.",
    cautionTitle: "Steroid-antibiotic drops", caution: SOFRA_CAUTION,
    adult: [{ ind: "Eye / ear", text: "As Sofradex: eye 1–2 drops ≤ 6×/day; ear 2–3 drops 3–4×/day." }],
    child: [{ ind: "Children", text: "As adults." }] }
});

FDB_M("phenazone", {
  inn: "Phenazone (antipyrine) — ear drops with lidocaine", atc: "N02BB01 S02DA03", cls: "Pyrazolone analgesic — otic (combined with a local anaesthetic)",
  linked: ["lidocaine", "paracetamol", "ciprofloxacin", "acetic-acid"],
  forms: ["Ear drops phenazone 40 mg/g + lidocaine hydrochloride 10 mg/g (Otigo) [UK-SmPC].", "Oral phenazone is no longer used in most countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Phenazone: pyrazolone with analgesic and anti-inflammatory action; lidocaine: amide local anaesthetic [UK-SmPC].",
  pk: ["Systemic absorption unlikely with an intact eardrum; no PK studies [UK-SmPC]."],
  ind: { adult: ["Local relief of ear pain in middle-ear disease without perforation: acute congestive otitis media, influenzal (viral bullous) otitis, barotraumatic otitis [UK-SmPC]."], paed: ["Suitable for children; no age adjustment [UK-SmPC]."] },
  adult: [["Ear pain", "4 drops into the affected ear canal two or three times daily; warm the bottle in the hands first [UK-SmPC]."], ["Duration", "Re-evaluate if no better in 7 days or rapidly worse [UK-SmPC]."]],
  paed: { tiers: ["Same dose as adults [UK-SmPC].", "Caution under 3 months (methaemoglobinaemia) [UK-SmPC]."], transition: "—", calcNote: "Ear drops — no calculator." },
  adj: { preg: "Usable in pregnancy and breast-feeding if needed at the recommended dose for ≤ 7 days, after advice [UK-SmPC].", other: "May cause a positive anti-doping test [UK-SmPC]." },
  tox: { human: "No overdose reported [UK-SmPC].", animal: LD, manage: "Supportive [UK-SmPC]." },
  contra: ["Hypersensitivity; infectious or traumatic perforation of the eardrum, including myringotomy [UK-SmPC]."],
  ae: { common: ["Rare local allergy (itch, rash), canal hyperaemia [UK-SmPC]."], serious: ["Methaemoglobinaemia from the local anaesthetic (infants < 3 months, G6PD deficiency, haemoglobinopathy) [UK-SmPC]"] },
  monitor: ["Check the eardrum is intact before use; stop if discharge appears (possible perforation) [UK-SmPC]."],
  local: notBT("Oral paracetamol or ibuprofen is the usual analgesic for otitis media [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [UK("Otigo 40 mg/10 mg/g ear drops, solution (phenazone, lidocaine)", 11888, "13 May 2025"), NEML_SRC],
  dose: { tagline: "Analgesic–anaesthetic ear drops for otitis media pain — 4 drops 2–3 times daily, intact eardrum only.",
    cautionTitle: "Check the eardrum",
    caution: "The product should not be used in the presence of a perforated tympanic membrane, which would include the presence of a myringotomy, in case of penetration of the active substances into the middle ear, risking ototoxicity. The patient should be advised that treatment should be stopped, and medical advice sought, if ear discharge develops during the course of treatment, which may indicate perforation [UK-SmPC].",
    adult: [{ ind: "Otitis media pain", text: "4 drops 2–3 times daily, ≤ 7 days." }],
    child: [{ ind: "Children", text: "Same as adults; caution < 3 months." }] }
});

FDB_M("buclizine", {
  inn: "Buclizine hydrochloride (in Migraleve)", atc: "R06AE01", cls: "Sedating piperazine antihistamine — antiemetic",
  linked: ["cyclizine", "paracetamol", "codeine", "sumatriptan"],
  forms: ["Migraleve Pink tablet: buclizine 6.25 mg + paracetamol 500 mg + codeine phosphate 8 mg (Yellow tablet has no buclizine) [UK-SmPC].", "Buclizine alone is sold in India as an appetite stimulant syrup — not supported by this source [UNVERIFIED-KNOWLEDGE]."],
  moa: "Piperazine H1 antagonist with antimuscarinic and central sedative properties, used mainly as an antiemetic [UK-SmPC].",
  pk: ["Not described for buclizine in the source [NEP]."],
  ind: { adult: ["As Migraleve: short-term treatment of acute moderate pain not relieved by paracetamol, ibuprofen or aspirin alone, such as migraine attacks with headache, nausea and vomiting [UK-SmPC]."], paed: ["12 years and over (codeine content) [UK-SmPC]."] },
  adult: [["Migraine (≥ 16 years)", "Two Pink tablets as soon as an attack starts or is imminent; then two Yellow tablets every 4 hours if needed. Max 8 tablets (2 Pink + 6 Yellow) in 24 h [UK-SmPC]."], ["Pharmacy supply", "Limit to 3 days [UK-SmPC]."]],
  paed: { tiers: ["12–15 years: one Pink tablet at onset, then one Yellow every 4 h; max 4 tablets (1 Pink + 3 Yellow) in 24 h [UK-SmPC].", "Under 12: contraindicated (codeine) [UK-SmPC]."], transition: "Adult dose from 16 years.", calcNote: "Combination product — no calculator." },
  adj: { renal: "Codeine: caution [UK-SmPC].", hepatic: "Codeine and paracetamol: caution [UK-SmPC].", preg: "Buclizine safety in pregnancy not established (animal harm only at > 120× human dose). Migraleve contraindicated in breast-feeding (codeine) [UK-SmPC].", other: "Additive sedation with alcohol and CNS depressants; additive antimuscarinic effects [UK-SmPC]." },
  tox: { human: "Overdose of the combination is dominated by paracetamol and codeine toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Manage as paracetamol and opioid overdose [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; children under 12; under-18s after tonsillectomy/adenoidectomy for OSA; CYP2D6 ultra-rapid metabolisers; breast-feeding; head injury, raised ICP, respiratory depression, risk of ileus [UK-SmPC]."],
  ae: { common: ["Drowsiness (sedating antihistamine) [UK-SmPC].", "Constipation, nausea from codeine [UNVERIFIED-KNOWLEDGE]."], serious: ["Opioid dependence and medication-overuse headache with codeine [UK-SmPC]"] },
  monitor: ["Caution in prostatic hypertrophy, urinary retention, angle-closure glaucoma [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Migraleve (P) — Pink: paracetamol 500 mg, codeine 8 mg, buclizine 6.25 mg; Yellow: paracetamol 500 mg, codeine 8 mg", 1062, "13 Jul 2026"), NEML_SRC],
  dose: { tagline: "Sedating antiemetic antihistamine inside Migraleve Pink tablets for migraine with nausea.",
    cautionTitle: "Codeine in the same tablet",
    caution: "Codeine should not be used in children below the age of 12 years because of the risk of opioid toxicity due to the variable and unpredictable metabolism of codeine to morphine ... Codeine may cause addiction if taken continuously for more than three days [UK-SmPC].",
    adult: [{ ind: "Migraine", text: "2 Pink at onset, then 2 Yellow 4-hourly; max 8 tablets/24 h." }],
    child: [{ ind: "12–15 years", text: "1 Pink, then 1 Yellow 4-hourly; max 4/24 h." }, { ind: "< 12 years", text: "Contraindicated." }] }
});

FDB_M("clioquinol", {
  inn: "Clioquinol (iodochlorhydroxyquin) — topical with betamethasone", atc: "D08AH30 D09AA10 G01AC02 P01AA02 S02AA05", cls: "Hydroxyquinoline anti-infective (antibacterial and anticandidal) — topical",
  linked: ["betamethasone", "clotrimazole", "fusidic-acid"],
  forms: ["Cream and ointment: betamethasone valerate 0.1% + clioquinol 3% [UK-SmPC].", "Oral clioquinol was withdrawn worldwide after SMON neurotoxicity [UNVERIFIED-KNOWLEDGE]."],
  moa: "Anti-infective with antibacterial and anticandidal activity [UK-SmPC].",
  pk: ["Absorption rises with inflamed skin and occlusion [UK-SmPC]."],
  ind: { adult: ["Steroid-responsive dermatoses with present, suspected or likely secondary bacterial or fungal infection: eczema, prurigo nodularis, limited psoriasis, seborrhoeic dermatitis, contact reactions, discoid lupus; infected insect bites; anal and genital intertrigo [UK-SmPC]."], paed: ["Children 2 years and over; courses ≤ 5 days, no occlusion [UK-SmPC]."] },
  adult: [["Usual", "Apply a small quantity two or three times daily until improvement, then once daily or less [UK-SmPC]."], ["Stop rule", "Do not continue beyond 7 days without improvement [UK-SmPC]."]],
  paed: { tiers: ["≥ 2 years: limit to 5 days, no occlusion [UK-SmPC].", "Under 2 years: contraindicated for dermatoses incl. nappy rash [UK-SmPC]."], transition: "—", calcNote: "Topical — no calculator." },
  adj: { preg: "Inadequate safety evidence; small risk of fetal effects from steroid; use only if benefit outweighs risk; avoid applying to breasts when feeding [UK-SmPC].", other: "Do not use with vigabatrin (possible additive eye toxicity). Stains hair, skin and fabric. Fabrics soaked with the product are a fire hazard [UK-SmPC]." },
  tox: { human: "Theoretical neurotoxicity with prolonged use or occlusion; HPA suppression and Cushing's from absorbed steroid [UK-SmPC].", animal: LD, manage: "Withdraw the steroid gradually under supervision [UK-SmPC]." },
  contra: ["Hypersensitivity; rosacea, acne, perioral dermatitis; primary viral, fungal or bacterial skin infection; yeast infection; perianal or genital pruritus; dermatoses in children under 2 [UK-SmPC]."],
  ae: { common: ["Local itch, burning [UNVERIFIED-KNOWLEDGE]."], serious: ["Skin atrophy (face), steroid withdrawal flare, HPA suppression [UK-SmPC]", "Cataract or glaucoma if used near the eyes [UK-SmPC]"] },
  monitor: ["Review after 7 days; limit courses in children and on the face to 5 days [UK-SmPC]."],
  local: notBT("Clotrimazole with a mild steroid is the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [UK("Betamethasone valerate/Clioquinol 1 mg/30 mg/g Cream", 12911, "16 Oct 2025"), NEML_SRC],
  dose: { tagline: "Topical antibacterial–anticandidal combined with a potent steroid for infected eczema — short courses.",
    cautionTitle: "Neurotoxicity and fire risk",
    caution: "There is a theoretical risk of neurotoxicity from the topical application of clioquinol, particularly when Betamethasone/Clioquinol skin preparations are used for prolonged periods or under occlusion ... Instruct patients not to smoke or go near naked flames - risk of severe burns [UK-SmPC].",
    adult: [{ ind: "Infected dermatoses", text: "Apply 2–3 times daily; stop at 7 days if no better." }],
    child: [{ ind: "≥ 2 years", text: "Max 5 days, no occlusion." }, { ind: "< 2 years", text: "Contraindicated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
