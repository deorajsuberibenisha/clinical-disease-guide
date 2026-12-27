OPD_DATA.add("ddx", {
 "osteonecrosis": {
  "name": "Avascular necrosis of the femoral head (osteonecrosis)",
  "page": "osteonecrosis",
  "ask": [
   "Groin or buttock ache for weeks, a limp, worse on standing?",
   "Steroid tablets or injections, also from a shop or for asthma or lupus?",
   "Heavy alcohol, HIV, sickle cell disease, a broken or dislocated hip before?",
   "The other hip too?"
  ],
  "exam": ["general", "joint", "back", "limb"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Both hips, front and frog-leg: a dense patch, a thin line under the surface, then a flat head",
    "against": "Normal for months: does not exclude it"
   },
   {"test": "mri-joint", "supports": "Finds it early", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": "High ESR: infection or TB"}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Crutches, and refer early: the hip can be saved before the head goes flat. Stop alcohol. Never stop a long steroid suddenly.",
  "sources": ["guide", "murtagh-ch53"],
  "short": "Avascular necrosis of the hip",
  "weights": {"joint-pain": 0.4, "fever": -1},
  "signs": ["avascular necrosis", "avn", "osteonecrosis"],
  "look": [
   {"sys": "msk", "text": "Limp; hip sore on turning in and lifting out"}
  ],
  "first": [
   {
    "test": "xray-joint",
    "when": "both hips",
    "needs": ["hip", "hips", "groin"]
   }
  ],
  "avoid": null,
  "finds": [
   ["hip-in", 3],
   ["limp", 1]
  ]
 }
});
