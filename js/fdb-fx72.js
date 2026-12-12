/* Clinical Disease Guide — Drug monograph database, batch FX-72 (11 Dec 2026): bismuth subnitrate, iodoform, aminoacridine, lactic acid, triclosan.
   No US labels. Each survives in the UK inside a topical combination product; monographs follow that product's UK SmPC (eMC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-72 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const BIPP = UK("Bismuth Subnitrate & Iodoform Paste For Gauze (BIPP: iodoform 40%, bismuth subnitrate 20%, liquid paraffin 40%)", 3596, "4 Jan 2007");
const BIPP_CAUTION = "Hypersensitivity to iodine can result in an erythematous rash which subsides on removal of the gauze. Although rare, there are reports within the published literature of the development of encephalopathy associated with the application of BIPP, however none of the cases reported have occurred following ENT procedures [UK-SmPC].";

FDB_M("bismuth-subnitrate", {
  inn: "Bismuth subnitrate (in BIPP paste)", atc: "A02BX12", cls: "Astringent / absorbent — topical packing paste",
  linked: ["iodoform", "povidone-iodine", "tranexamic-acid", "oxymetazoline"],
  forms: ["BIPP paste: bismuth subnitrate 20% + iodoform 40% in liquid paraffin, spread on ribbon gauze [UK-SmPC].", "Oral bismuth subnitrate antacids still sold in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Astringent and absorbent; iodoform in the paste releases iodine (antiseptic, anaesthetic) [UK-SmPC].",
  pk: ["Not systemically absorbed from the packed cavity (per label) [UK-SmPC]."],
  ind: { adult: ["Antiseptic ribbon-gauze packing after ENT surgery (ear, mastoid) [UK-SmPC].", "Nasal packing in acute epistaxis [UK-SmPC]."], paed: ["Not specifically addressed [NEP]."] },
  adult: [["Packing", "Spread the paste evenly on sterile ribbon gauze and pack into the post-surgical cavity or nose; not for open wounds [UK-SmPC]."]],
  paed: { tiers: ["Not addressed in the label [NEP]."], transition: "—", calcNote: "Packing paste — no calculator." },
  adj: { preg: "Insufficient safety evidence — not recommended in pregnancy [UK-SmPC].", other: "Caution in hyperthyroidism (iodine) [UK-SmPC]." },
  tox: { human: "Severe iodine poisoning: headache, somnolence, delirium, rapid feeble pulse; unlikely with small ear cavities [UK-SmPC].", animal: LD, manage: "Remove the pack; general supportive care [UK-SmPC]." },
  contra: ["Hypersensitivity to iodoform, iodine or bismuth [UK-SmPC]."],
  ae: { common: ["Iodine rash that settles when the gauze is removed [UK-SmPC]."], serious: ["Encephalopathy (rare literature reports, not after ENT use) [UK-SmPC]"] },
  monitor: ["Rash or confusion while packed — remove the gauze [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [BIPP, NEML_SRC],
  dose: { tagline: "Astringent in BIPP paste — the yellow antiseptic ribbon-gauze pack used in ENT and epistaxis.",
    cautionTitle: "Iodine reactions", caution: BIPP_CAUTION,
    adult: [{ ind: "ENT / epistaxis packing", text: "Paste on ribbon gauze, packed into the cavity." }],
    child: [{ ind: "—", text: "Not addressed." }] }
});

FDB_M("iodoform", {
  inn: "Iodoform (in BIPP paste)", atc: "D09AA13", cls: "Iodine-releasing antiseptic — topical packing paste",
  linked: ["bismuth-subnitrate", "povidone-iodine", "tranexamic-acid"],
  forms: ["BIPP paste: iodoform 40% + bismuth subnitrate 20% in liquid paraffin [UK-SmPC].", "Iodoform pastes are also used in paediatric dentistry (pulpectomy) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Marked anaesthetic effect and antiseptic action due to release of iodine [UK-SmPC].",
  pk: ["Not systemically absorbed from the packed cavity (per label) [UK-SmPC]."],
  ind: { adult: ["Antiseptic gauze to prevent infection after ENT surgery [UK-SmPC].", "Nasal packing in acute epistaxis [UK-SmPC]."], paed: ["Not specifically addressed [NEP]."] },
  adult: [["Packing", "Spread evenly on sterile ribbon gauze; pack into the post-surgical cavity or nose; not for open wounds [UK-SmPC]."]],
  paed: { tiers: ["Not addressed [NEP]."], transition: "—", calcNote: "Packing paste — no calculator." },
  adj: { preg: "Not recommended in pregnancy [UK-SmPC].", other: "Caution in hyperthyroidism [UK-SmPC]." },
  tox: { human: "Severe iodine poisoning: headache, somnolence, delirium, rapid feeble pulse [UK-SmPC].", animal: LD, manage: "Remove the pack; supportive care [UK-SmPC]." },
  contra: ["Hypersensitivity to iodoform, iodine or bismuth [UK-SmPC]."],
  ae: { common: ["Erythematous iodine rash [UK-SmPC]."], serious: ["Encephalopathy (rare) [UK-SmPC]"] },
  monitor: ["Thyroid status if large areas or long packing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [BIPP, NEML_SRC],
  dose: { tagline: "Iodine-releasing antiseptic in BIPP ribbon-gauze packs for ENT surgery and nosebleeds.",
    cautionTitle: "Iodine reactions", caution: BIPP_CAUTION,
    adult: [{ ind: "ENT / epistaxis packing", text: "Paste on ribbon gauze, packed into the cavity." }],
    child: [{ ind: "—", text: "Not addressed." }] }
});

FDB_M("aminoacridine", {
  inn: "Aminoacridine hydrochloride (aminacrine) — oral gel with lidocaine", atc: "D08AA02", cls: "Acridine antiseptic — oral topical",
  linked: ["lidocaine", "choline-salicylate", "benzydamine", "chlorhexidine"],
  forms: ["Oral gel aminoacridine 0.05% + lidocaine hydrochloride 0.66% (Medijel); contains sucrose [UK-SmPC]."],
  moa: "Slow-acting disinfectant, germicidal against bacteria and fungi; exact mode unknown [UK-SmPC].",
  pk: ["If absorbed, rapidly eliminated by the kidneys; one dose contains only 0.15 mg [UK-SmPC]."],
  ind: { adult: ["Relief of pain from common mouth ulcers and denture rubbing [UK-SmPC]."], paed: ["Adults and children; not for teething [UK-SmPC]."] },
  adult: [["Mouth ulcer / denture pain", "Apply to the sore area with a clean finger or cotton wool; repeat after 20 minutes if needed. Each dose ~300 mg gel (lidocaine 2 mg, aminoacridine 0.15 mg) [UK-SmPC]."]],
  paed: { tiers: ["Children: as adults; not for teething [UK-SmPC]."], transition: "—", calcNote: "Oral gel — no calculator." },
  adj: { preg: "Not established but not considered a hazard [UK-SmPC]." },
  tox: { human: "A 15 g tube holds 99 mg lidocaine — overdose not a problem [UK-SmPC].", animal: LD, manage: "Supportive [UK-SmPC]." },
  contra: ["Hypersensitivity; hereditary fructose intolerance, glucose-galactose malabsorption, sucrase-isomaltase insufficiency (sucrose) [UK-SmPC]."],
  ae: { common: ["Rare lidocaine hypersensitivity [UK-SmPC]."], serious: ["None listed [UK-SmPC]"] },
  monitor: ["See a doctor or dentist if not better within 7 days [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("MEDIJEL Gel (lidocaine 0.66%, aminoacridine 0.05%)", 6610, "16 Sep 2020"), NEML_SRC],
  dose: { tagline: "Acridine antiseptic in Medijel mouth-ulcer gel with lidocaine — dab on, repeat after 20 minutes if needed.",
    cautionTitle: "Persistent ulcers",
    caution: "If symptoms persist longer than 7 days following the use of the product a doctor or dentist should be consulted. Not suitable for treatment of teething in children [UK-SmPC].",
    adult: [{ ind: "Mouth ulcers", text: "Apply to the ulcer; repeat after 20 min if needed." }],
    child: [{ ind: "Children", text: "As adults; not for teething." }] }
});

FDB_M("lactic-acid", {
  inn: "Lactic acid — wart paint with salicylic acid", atc: "G01AD01", cls: "Keratolytic (topical)",
  linked: ["salicylic-acid", "podophyllotoxin", "imiquimod"],
  forms: ["Wart paint: salicylic acid 16.7% + lactic acid 15% in flexible collodion with colophony (Duofilm) [UK-SmPC].", "Vaginal lactic acid gels for bacterial vaginosis are sold as devices — not covered here [UNVERIFIED-KNOWLEDGE]."],
  moa: "Alters keratinisation and reduces hyperkeratosis; at high concentration causes epidermolysis destroying wart tissue and virus; mildly antiseptic [UK-SmPC].",
  pk: ["Salicylic acid absorbed through skin (9–25% in other products); peak 6–12 h; ~95% of absorbed dose in urine in 24 h [UK-SmPC]."],
  ind: { adult: ["Warts [UK-SmPC]."], paed: ["Children 2 years and over; under 12 under supervision [UK-SmPC]."] },
  adult: [["Warts", "Once daily, preferably at bedtime: soak 5 min, dry, rub the surface with a file or pumice, paint a thin layer on the wart only, let dry; cover large or plantar warts. Continue until clear or for 12 weeks [UK-SmPC]."]],
  paed: { tiers: ["2–12 years: as adults under supervision [UK-SmPC].", "Under 2 years: not recommended [UK-SmPC]."], transition: "—", calcNote: "Topical — no calculator." },
  adj: { preg: "Not recommended in pregnancy or breast-feeding (salicylate) [UK-SmPC].", other: "May increase absorption of other topical medicines on the same area [UK-SmPC]." },
  tox: { human: "Swallowing or excessive/prolonged use can cause salicylate toxicity [UK-SmPC].", animal: LD, manage: "As clinically indicated [UK-SmPC]." },
  contra: ["Hypersensitivity; open wounds, irritated or infected skin; face, anogenital area, moles, birthmarks, mucous membranes, hairy or unusual-looking warts [UK-SmPC]."],
  ae: { common: ["Application-site reaction, itch, burning, redness, scaling (very common) [UK-SmPC]."], serious: ["Blistering and exfoliation of healthy skin; allergic dermatitis (colophony) [UK-SmPC]"] },
  monitor: ["Stop if undue irritation; keep off normal skin and eyes [UK-SmPC]."],
  local: notBT("Salicylic acid preparations and cryotherapy are the usual wart treatments [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [UK("Duofilm (salicylic acid 16.7%, lactic acid 15%)", 1176, "16 Mar 2016"), NEML_SRC],
  dose: { tagline: "Keratolytic in salicylic–lactic wart paint — paint the wart nightly for up to 12 weeks.",
    cautionTitle: "Keep off healthy skin",
    caution: "Do not use on open wounds, irritated or reddened skin, or any area that is infected. Duofilm should not be used on the face, anogenital regions, moles, birthmarks, mucous membranes, warts with hair growing from them, red edges or an unusual colour. Avoid applying to normal skin [UK-SmPC].",
    adult: [{ ind: "Warts", text: "Paint once nightly after soaking and filing; up to 12 weeks." }],
    child: [{ ind: "2–12 years", text: "As adults, supervised." }, { ind: "< 2 years", text: "Not recommended." }] }
});

FDB_M("triclosan", {
  inn: "Triclosan — antiseptic bath emollient", atc: "D08AE04 D09AA06", cls: "Chlorinated bisphenol antiseptic (topical)",
  linked: ["liquid-paraffin", "chlorhexidine", "povidone-iodine"],
  forms: ["Bath additive: light liquid paraffin 52.5%, benzalkonium chloride 6%, triclosan 2% (Oilatum Plus) [UK-SmPC].", "Also in soaps and other bath products [UNVERIFIED-KNOWLEDGE]."],
  moa: "Triclosan is a chlorinated bisphenol antiseptic; benzalkonium is a quaternary ammonium antiseptic; paraffin is the emollient [UK-SmPC].",
  pk: ["Low systemic exposure expected [UK-SmPC]."],
  ind: { adult: ["Bath additive for prophylactic treatment of eczema at risk of infection [UK-SmPC]."], paed: ["From 6 months [UK-SmPC]."] },
  adult: [["Eczema at risk of infection", "Always diluted, once daily, no soap: 20 mL (2 capfuls) in an 8-inch (20 cm) bath or 10 mL in a 4-inch bath; soak 10–15 min and pat dry [UK-SmPC]."]],
  paed: { tiers: ["Children and adolescents: as adults [UK-SmPC].", "Infants over 6 months: 1 mL in a ~15 L baby bath [UK-SmPC].", "Under 6 months: not recommended [UK-SmPC]."], transition: "—", calcNote: "Bath additive — no calculator." },
  adj: { preg: "No effect expected (low exposure); wash residue off the breast before feeding [UK-SmPC]." },
  tox: { human: "Swallowing may cause nausea, vomiting, diarrhoea, oesophageal erosion and necrosis [UK-SmPC].", animal: LD, manage: "As clinically indicated or per poisons centre [UK-SmPC]." },
  contra: ["Hypersensitivity to any ingredient [UK-SmPC]."],
  ae: { common: ["Skin exfoliation, redness, dermatitis, itch, burning [UK-SmPC]."], serious: ["Undiluted use: blisters, caustic injury, necrosis [UK-SmPC]"] },
  monitor: ["Stop if rash or irritation at correct dilution [UK-SmPC]."],
  local: notBT("Plain emollients (liquid paraffin) are the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [UK("Oilatum Plus bath additive (light liquid paraffin, benzalkonium chloride, triclosan)", 5457, "20 Jun 2022"), NEML_SRC],
  dose: { tagline: "Antiseptic in Oilatum Plus bath emollient for infection-prone eczema — always diluted, once daily.",
    cautionTitle: "Never undiluted; fire risk",
    caution: "If undiluted product is applied directly to the skin, it may cause application site skin irritation and hypersensitivity reactions including skin exfoliation, pain, blister, caustic injury and necrosis ... Instruct patients not to smoke or go near naked flames – risk of severe burns [UK-SmPC].",
    adult: [{ ind: "Eczema", text: "20 mL in a full bath once daily, soak 10–15 min." }],
    child: [{ ind: "> 6 months", text: "1 mL in a baby bath." }, { ind: "< 6 months", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
