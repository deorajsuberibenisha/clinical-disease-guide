OPD_DATA.add("ddx", {
 "tooth-sensitivity": {
  "name": "Dentine hypersensitivity or cracked tooth",
  "page": "tooth-wear-sensitivity",
  "ask": [
   "A short sharp pain with cold, sweet or the brush, gone at once?",
   "Sharp on letting go after a bite? A crack.",
   "Doma, hard brushing, acid drinks, vomiting, grinding?"
  ],
  "exam": ["teeth"],
  "tests": [],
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Desensitising fluoride toothpaste twice a day, left on the teeth; soft brush. No acid drinks, no doma. Dentist: for a crack, a cavity, or no better in a month.",
  "sources": ["guide"],
  "short": "Dentine hypersensitivity or cracked tooth",
  "weights": {"mouth": 0.8},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Worn or bare roots; bite on a spatula: pain on letting go"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["tooth-broken", 1],
   ["caries", 1]
  ],
  "often": "the tooth looks sound; an ice cube or a bite brings the pain"
 }
});
