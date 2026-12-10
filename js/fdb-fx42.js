/* Clinical Disease Guide — Drug monograph database, batch FX-42 (10 Dec 2026): abametapir, amlexanox, dipivefrine, medrysone, methyl-aminolevulinate.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-42 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("abametapir", {
  inn: "Abametapir", atc: "P03AX07", cls: "Metalloproteinase-inhibiting pediculicide (lotion 0.74%)",
  linked: ["permethrin", "malathion", "ivermectin"],
  forms: ["Lotion 0.74% w/w (contains benzyl alcohol) [FDA].", DISC],
  moa: "Inhibits louse metalloproteinases needed for egg hatching and survival [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single 10-minute application [FDA]."],
  ind: { adult: ["Head lice [FDA]."], paed: ["Head lice from 6 months [FDA]."] },
  adult: [["Head lice", "Shake; apply to dry hair, enough (up to 1 bottle) to coat hair and scalp; leave 10 min; rinse; single application [FDA]."]],
  paed: { tiers: ["≥ 6 months: as adults; not under 6 months (benzyl alcohol) [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None [FDA]."],
  ae: { common: ["Erythema, rash, burning, contact dermatitis, vomiting, eye irritation, itch, hair colour change [FDA]."], serious: ["Neonatal benzyl alcohol toxicity under 6 months [FDA]"] },
  monitor: ["Nit combing; household measures [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "XEGLYZE (abametapir) lotion 0.74% — NDA206966, label revised 2022-07 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/206966Orig1s002lbl.pdf"], NEML_SRC],
  dose: { tagline: "Single-application head-lice lotion from 6 months — coat dry hair and scalp, 10 minutes, rinse.",
    adult: [{ ind: "Head lice", text: "One 10-min application." }],
    child: [{ ind: "≥ 6 months", text: "One 10-min application." }] }
});

FDB_M("amlexanox", {
  inn: "Amlexanox", atc: "A01AD07", cls: "Topical anti-inflammatory/antiallergic (oral mucoadhesive)",
  linked: ["triamcinolone"],
  forms: ["Mucoadhesive oral patch 2 mg (paste 5% also existed) [FDA].", DISC],
  moa: "Inhibits release of histamine and leukotrienes from mast cells and leucocytes [FDA].",
  pk: ["Low systemic levels [FDA]."],
  ind: { adult: ["Aphthous ulcers, adults and adolescents ≥ 12 y; not in immune deficiency [FDA]."], paed: ["≥ 12 y [FDA]."] },
  adult: [["Aphthous ulcer", "One patch per ulcer (max 3 at a time) four times daily after meals and at bedtime, until healed — max 10 days [FDA]."]],
  paed: { tiers: ["≥ 12 y: as adults [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to amlexanox or ingredients [FDA]."],
  ae: { common: ["Local pain or burning (9.8%) [FDA]."], serious: ["Contact dermatitis/rash — stop [FDA]"] },
  monitor: ["See dentist/doctor if not better in 10 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "Amlexanox mucoadhesive patch 2 mg — NDA021727, label 2004 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2004/21727lbl.pdf"], NEML_SRC],
  dose: { tagline: "Mouth-ulcer patch (aphthous ulcers, ≥ 12 y) — one 2 mg patch per ulcer four times daily, max 10 days.",
    adult: [{ ind: "Aphthous ulcer", text: "1 patch/ulcer QDS ≤ 10 d." }],
    child: [{ ind: "≥ 12 y", text: "As adults." }] }
});

FDB_M("dipivefrine", {
  inn: "Dipivefrine", atc: "S01EA02", cls: "Adrenaline prodrug (ophthalmic 0.1%)",
  linked: ["epinephrine", "timolol", "latanoprost"],
  forms: ["Eye drops 0.1% (hydrochloride) [FDA].", DISC],
  moa: "Converted to adrenaline in the eye; lowers IOP [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Control of IOP in chronic open-angle glaucoma [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established [FDA]."] },
  adult: [["Glaucoma", "1 drop every 12 h; can replace or add to other agents [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Narrow angles (risk of angle-closure) [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Conjunctival injection (6.5%), burning and stinging (6%), follicular conjunctivitis, mydriasis, blurred vision [FDA]."], serious: ["Macular oedema in aphakia (up to 30% with adrenaline) [FDA]", "Angle-closure in narrow angles [FDA]"] },
  monitor: ["IOP; macula in aphakic eyes [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "PROPINE (dipivefrin HCl ophthalmic solution 0.1%) — NDA018239, label 2000 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2001/18239s25lbl.pdf"], NEML_SRC],
  dose: { tagline: "Adrenaline-prodrug glaucoma drop — 1 drop every 12 h; not with narrow angles.",
    adult: [{ ind: "Glaucoma", text: "1 drop q12h." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("medrysone", {
  inn: "Medrysone", atc: "S01BA08", cls: "Ophthalmic corticosteroid (1% suspension)",
  linked: ["fluorometholone", "rimexolone", "loteprednol"],
  forms: ["Eye drops 1% suspension [FDA].", DISC],
  moa: "Weak anti-inflammatory glucocorticoid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well [FDA]."],
  ind: { adult: ["Allergic and vernal conjunctivitis, episcleritis, epinephrine sensitivity [FDA]."], paed: ["From 3 y [FDA]."] },
  adult: [["All", "1 drop into the conjunctival sac up to every 4 h [FDA]."]],
  paed: { tiers: ["≥ 3 y: as adults [FDA]."], transition: "Same.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Viral corneal/conjunctival disease incl. dendritic herpes keratitis, vaccinia, varicella [FDA].", "Mycobacterial and fungal eye infection [FDA].", "Hypersensitivity incl. to other corticosteroids [FDA]."],
  ae: { common: ["Stinging, blurred vision [UNVERIFIED-KNOWLEDGE]."], serious: ["Raised IOP/glaucoma, cataract, secondary infection with prolonged use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["IOP if > 10 days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "HMS (medrysone ophthalmic suspension) 1% — NDA016624, label 2002 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2002/16624s41lbl.pdf"], NEML_SRC],
  dose: { tagline: "Mild steroid eye drop for allergic/vernal conjunctivitis and episcleritis — 1 drop up to 4-hourly.",
    adult: [{ ind: "Conjunctivitis", text: "1 drop ≤ q4h." }],
    child: [{ ind: "≥ 3 y", text: "1 drop ≤ q4h." }] }
});

FDB_M("methyl-aminolevulinate", {
  inn: "Methyl aminolevulinate", atc: "L01XD03", cls: "Porphyrin precursor for photodynamic therapy (cream 16.8%)",
  linked: ["aminolevulinic-acid", "fluorouracil", "imiquimod"],
  forms: ["Cream 16.8%, 2 g tube [FDA].", DISC],
  moa: "Converted to protoporphyrin IX in lesions; red light causes cytotoxic oxygen species [UNVERIFIED-KNOWLEDGE].",
  pk: ["Applied under occlusion 3 h [FDA]."],
  ind: { adult: ["Thin/moderate non-hyperkeratotic non-pigmented actinic keratoses of face and scalp in immunocompetent patients, with red-light PDT [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["AK (PDT)", "Prepare lesion; apply cream (max 1 g per session); occlude 3 h; wipe off; red light (Aktilite) at 50–80 mm; 2 sessions 1 week apart; review at 3 months [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Office procedure — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Cutaneous photosensitivity [FDA].", "Porphyrin allergy [FDA].", "Sensitivity to components incl. peanut and almond oil [FDA]."],
  ae: { common: ["Erythema, pain/burning, itch, crusting, swelling (> 10%) [FDA]."], serious: ["Contact sensitisation (high rate) [FDA]", "Photosensitivity — protect skin after [FDA]"] },
  monitor: ["Lesion response at 3 months [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "METVIXIA (methyl aminolevulinate) cream 16.8% — NDA021415, label 2012 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/021415s004lbl.pdf"], NEML_SRC],
  dose: { tagline: "Photodynamic-therapy cream for facial/scalp actinic keratoses — 3 h occlusion then red light, 2 sessions a week apart.",
    adult: [{ ind: "AK", text: "PDT × 2, 1 week apart." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"abametapir":{"IN":[],"BD":[["Lyby","Nuvista Pharma PLC","7.4 mg/gm"]],"src":["https://medex.com.bd/brands/35081/lyby-74-mg-scalp-lotion"]},"amlexanox":{"IN":[["Lexanox","Macleods Pharmaceuticals","Lexanox Tube Of 10Gm Oral Paste"],["Amlenox","Zuventus Health Care Ltd","Amlenox Oral Paste 5%"]],"BD":[["Amlex","Advanced Chemical Industries PLC","5%"],["Apsol","Square Pharmaceuticals PLC","5%"],["Sorex","Eskayef Pharmaceuticals Ltd","5%"]],"src":["https://pharmeasy.in/online-medicine-order/lexanox-tube-of-10gm-oral-paste-4675682","https://pharmeasy.in/online-medicine-order/amlenox-oral-paste-5--30215","https://medex.com.bd/brands/630/amlex-5-oral-paste","https://medex.com.bd/brands/631/apsol-5-oral-paste","https://medex.com.bd/brands/632/sorex-5-oral-paste"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
