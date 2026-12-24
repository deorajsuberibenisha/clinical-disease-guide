OPD_DATA.add("ddx", {
 "epiglottitis": {
  "name": "Epiglottitis",
  "page": "epiglottitis",
  "ask": [
   "A severe sore throat that came on quickly, with a high fever?",
   "Drooling or unable to swallow, with a muffled voice?",
   "Noisy breathing (stridor), or sitting forward to breathe?",
   "In adults the throat can look almost normal: the pain is out of proportion to what you see."
  ],
  "exam": ["general", "neck"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "2 g (8 vials of 250 mg, or 2 of 1 g) IV once daily; give the first dose and transfer", "calc": null},
    "note": "Keep the patient sitting up and calm, with oxygen. Do not lie them down or look in the throat with a spatula. Transfer with someone who can manage the airway (this guide's epiglottitis chapter).",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch61"]
   }
  ],
  "noFirstLineVerdict": "Keep the patient sitting up with oxygen, do not examine the throat, and transfer at once with someone who can manage the airway.",
  "sources": ["guide", "murtagh-ch61"],
  "short": "Epiglottitis",
  "weights": {"sore-throat": 2, "fever": 1, "breathlessness": 0.2},
  "signs": ["drooling", "stridor"],
  "look": [
   {"sys": "general", "text": "Drooling, stridor, sitting forward"}
  ],
  "first": [],
  "avoid": "A spatula in the throat if drooling or stridor",
  "act": {
   "text": "Airway at risk: keep them sitting up with oxygen, do not look in the throat, transfer now",
   "words": ["drooling", "stridor"],
   "unless": ["pesticide", "insecticide", "small pupils", "pinpoint pupils"],
   "sameAs": "airway-block"
  },
  "finds": [
   ["drools", 3],
   ["stridor", 3]
  ]
 }
});
