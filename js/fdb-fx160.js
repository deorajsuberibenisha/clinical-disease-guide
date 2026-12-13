/* Clinical Disease Guide — Drug monograph database, batch FX-160 (14 Dec 2026): cefaloridine, meticillin, sulfamethizole,
   cefapirin, diethyltoluamide (DEET). No current human label read (cefapirin: only US veterinary labels). Sources: PubChem
   (DrugBank/HSDB/LactMed) and Europe PMC abstracts. Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-160 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current human label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("cefaloridine", {
  inn: "Cefaloridine (cephaloridine; Ceporin)", atc: "J01DB02", cls: "First-generation parenteral cephalosporin (nephrotoxic; obsolete)",
  linked: ["cefalotin", "cefazolin"],
  forms: [NOLAB],
  moa: "Inhibits bacterial cell-wall synthesis like penicillin [PubChem].",
  pk: ["Peak 30 min after injection; t½ 60–90 min; little left after 8 h [PubChem]. Accumulates in renal impairment — 1 g IM detectable for 4 days in azotaemia; very long t½ in 48-h-old infants [PubChem]."],
  ind: { adult: ["Spectrum close to cefalotin; also subconjunctival/topical for intraocular infection and corneal ulcer (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Obsolete — use cefazolin [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Neonates: toxic levels even with much reduced doses [PubChem]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Should not be given in renal impairment — accumulates [PubChem]." },
  tox: { human: "Nephrotoxicity — outweighs its lower local irritation [PubChem].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Renal impairment [PubChem]."],
  ae: { common: ["Less injection irritation than cefalotin [PubChem]."], serious: ["Nephrotoxicity [PubChem]"] },
  monitor: ["Renal function [PubChem]."],
  local: notBT("Cefazolin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Cefaloridine", 5773, "HSDB"), NEML_SRC],
  dose: { tagline: "Obsolete nephrotoxic first-generation cephalosporin.",
    adult: [{ ind: "—", text: "Obsolete." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("meticillin", {
  inn: "Meticillin (methicillin)", atc: "J01CF03", cls: "Penicillinase-resistant penicillin (obsolete; gives MRSA its name)",
  linked: ["flucloxacillin", "cloxacillin", "nafcillin"],
  forms: [NOLAB],
  moa: "β-lactamase-stable penicillin; cell-wall synthesis inhibitor [PubChem].",
  pk: ["Half-life 25–60 min [PubChem]."],
  ind: { adult: ["Penicillinase-producing S. aureus incl. bone/joint infection and endocarditis (former US label) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Obsolete — use flucloxacillin/cloxacillin or cefazolin [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Never in preference to penicillin G when the organism is penicillin-sensitive [PubChem]." },
  tox: { human: "Interstitial nephritis (class reputation) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "—" },
  contra: ["Penicillin allergy (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["IM injection more painful than other penicillins; needs dosing every 2–3 h IM [PubChem]."], serious: ["Superinfection from altered flora [PubChem]"] },
  monitor: ["—"],
  local: notBT("Cloxacillin is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Meticillin", 6087, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Obsolete anti-staphylococcal penicillin — resistance to it defines MRSA.",
    adult: [{ ind: "—", text: "Obsolete." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sulfamethizole", {
  inn: "Sulfamethizole", atc: "B05CA04", cls: "Short-acting sulfonamide (urinary antibacterial)",
  linked: ["sulfafurazole", "sulfamethoxazole", "nitrofurantoin"],
  forms: [NOLAB],
  moa: "Sulfonamide [PubChem].",
  pk: ["Half-life 3–8 h (short-acting) [PubChem]."],
  ind: { adult: ["UTI (pyelonephritis, cystitis) without obstruction or foreign bodies, due to susceptible organisms (former US label) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["UTI", "No current label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Hypersensitivity rises with dose [PubChem].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sulfonamide hypersensitivity (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Rash, pruritus, urticaria [PubChem]."], serious: ["Erythema multiforme/SJS, Lyell's syndrome, TEN [PubChem]"] },
  monitor: ["Rash [PubChem]."],
  local: notBT("Nitrofurantoin or co-trimoxazole [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Sulfamethizole", 5328, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Short-acting urinary sulfonamide — largely replaced.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cefapirin", {
  inn: "Cefapirin (cephapirin)", atc: "J01DB08", cls: "First-generation cephalosporin (now veterinary)",
  linked: ["cefalotin", "cefazolin"],
  forms: [NOLAB, "US veterinary intramammary products (cephapirin sodium for lactating cows; benzathine for dry cows) [DailyMed search]."],
  moa: "Cell-wall synthesis inhibitor; spectrum like cefalotin [PubChem].",
  pk: ["Half-life 43 min (1 g IV/IM); IM absorption t½ 1.25 h [PubChem]."],
  ind: { adult: ["Alternative to penicillin for streptococcal/staphylococcal infections (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "No current human label [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Cephalosporin doses need modification in renal impairment; sodium load with large doses [PubChem].", other: "Higher hypersensitivity in penicillin-allergic patients [PubChem]." },
  tox: { human: "Superinfection with Gram-negatives [PubChem].", animal: LD, manage: "—" },
  contra: ["Cephalosporin allergy (class) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hypersensitivity [PubChem]", "Superinfection [PubChem]"] },
  monitor: ["—"],
  local: notBT("Cefazolin/cefalexin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Cefapirin", 30699, "DrugBank, HSDB"), ["DailyMed", "DailyMed search 'cephapirin' — veterinary intramammary labels only, 14 Dec 2026", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=cephapirin"], NEML_SRC],
  dose: { tagline: "First-generation cephalosporin — now used for mastitis in dairy cows.",
    adult: [{ ind: "—", text: "No current human label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diethyltoluamide", {
  inn: "Diethyltoluamide (DEET)", atc: "P03BX01", cls: "Topical insect repellent",
  linked: ["permethrin"],
  forms: ["Lotions, sprays, wipes, sticks; registered for skin, clothing and horses [PubChem]. Concentration/age rules: Not established in sources read [NEP]."],
  moa: "Repels mosquitoes, ticks, biting flies; mechanism not fully defined [PubChem].",
  pk: ["Efficiently absorbed through skin and gut; elimination half-life about 2.5 h [PubChem]."],
  ind: { adult: ["Repelling mosquitoes, ticks and other biting pests (malaria, dengue, Lyme prevention) [PubChem]."], paed: ["Absorption studied in children 5–7 years after 12% DEET [PubChem]. Age limits: Not established in sources read [NEP]."] },
  adult: [["Insect repellent", "Apply to exposed skin as directed on the product; not to skin folds that stay in contact (elbow creases, behind knees, groin) [PubChem]."]],
  paed: { tiers: ["Follow product label [NEP]."], transition: "—", calcNote: "Topical." },
  adj: { preg: "Breastfeeding: CDC and US EPA consider DEET safe and effective when used as directed; avoid applying to the breast [NLM]." },
  tox: { human: "Mostly skin effects: irritation, contact dermatitis, urticaria; serious skin reactions when skin was occluded during sleep in the tropics. Very irritating to eyes [PubChem]. Ingestion: rapid-onset seizures; survivors usually recover within 36 h [PubChem].", animal: "LD50 rat oral 1,892 mg/kg; dermal > 5,000 mg/kg [PubChem].", manage: "Supportive; anticonvulsants for seizures; no induced emesis; GI decontamination only if a large amount was swallowed < 1 h before [PubChem]." },
  contra: ["Skin folds kept in contact; occluded skin [PubChem]."],
  ae: { common: ["Skin irritation, peeling, dryness [PubChem]."], serious: ["Seizures after ingestion [PubChem]", "Severe occlusion skin reactions [PubChem]"] },
  monitor: ["—"],
  local: notBT("Bed nets and permethrin-treated clothing [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Diethyltoluamide (DEET)", 4284, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Standard insect repellent — safe in breastfeeding when used as directed; swallowing it can cause seizures.",
    adult: [{ ind: "Repellent", text: "Exposed skin as labelled; avoid skin folds and occlusion." }],
    child: [{ ind: "—", text: "Follow product label; keep away from mouth and eyes." }] }
});

})();
