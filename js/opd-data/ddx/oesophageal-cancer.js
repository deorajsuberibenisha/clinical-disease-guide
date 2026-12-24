OPD_DATA.add("ddx", {
 "oesophageal-cancer": {
  "name": "Cancer of the food pipe",
  "page": "oesophageal-cancer-adult",
  "ask": [
   "Food sticks: first rice and meat, then soft food, then drinks?",
   "Weight loss, a hoarse voice, coughing on drinking?",
   "Tobacco, ara, very hot tea, doma?",
   "Trouble swallowing that is getting worse needs an endoscopy soon, at any age."
  ],
  "exam": ["general", "nodes", "abdomen", "chest"],
  "tests": [
   {"test": "endoscopy", "supports": "Shows it, and takes the sample", "against": ""},
   {"test": "cbc", "supports": "Anaemia", "against": ""},
   {"test": "cxr", "supports": "Food or liquid gone down the wrong way", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For the pain; crush or dissolve it if tablets stick.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer for an endoscopy within 2 weeks. Soft, rich food in small meals meanwhile. No trial of acid medicine first.",
  "sources": ["guide", "murtagh-ch30"],
  "short": "Cancer of the food pipe",
  "weights": {"chest-pain": 0.3},
  "signs": [
   "dysphagia",
   "food sticks",
   "food stuck",
   "food gets stuck",
   "difficulty swallowing",
   "difficulty in swallowing",
   "trouble swallowing"
  ],
  "look": [
   {"sys": "general", "text": "Wasting, pallor"},
   {"sys": "nodes", "text": "Gland above the left collarbone"}
  ],
  "first": [
   {"test": "endoscopy", "when": null}
  ],
  "avoid": null,
  "fromAge": 40,
  "finds": [
   ["virchow", 3],
   ["wasted", 2],
   ["pallor", 1]
  ]
 }
});
