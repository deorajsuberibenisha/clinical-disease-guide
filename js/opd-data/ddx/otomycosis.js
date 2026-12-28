OPD_DATA.add("ddx", {
 "otomycosis": {
  "name": "Otomycosis (fungal otitis externa)",
  "page": "otomycosis",
  "ask": [
   "Itch more than pain, blocked feeling?",
   "White or grey fluff with black dots, like wet paper?",
   "After antibiotic or steroid drops, water, oil in the ear?",
   "Diabetes, HIV?"
  ],
  "exam": ["ears"],
  "tests": [
   {"test": "rbs", "supports": "Comes back", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A thin film on the cleaned canal skin twice a day for 2 weeks", "calc": null},
    "note": "Only with an eardrum seen whole; with a hole, ENT. The dose is the NEMF's for skin. Clotrimazole 1% drops or cream for 2 weeks is this guide's choice, but NEML 2025 does not list it.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Cleaning is half the cure: mop or suck out all the fluff, again after 1 to 2 weeks. Stop antibiotic drops. Keep dry.",
  "sources": ["guide", "neml2025", "murtagh-ch39"],
  "short": "Otomycosis",
  "weights": {"ear": 1.8},
  "signs": ["otomycosis", "fungal hyphae", "wet newspaper", "black spores", "fungal debris"],
  "look": [
   {"sys": "ent", "text": "White or grey fluff, black dots, wet debris"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["fungus", 3],
   ["canal-sore", 1]
  ]
 }
});
