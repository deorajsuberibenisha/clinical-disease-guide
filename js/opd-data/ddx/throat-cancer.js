OPD_DATA.add("ddx", {
 "throat-cancer": {
  "name": "Oropharyngeal, laryngeal or oral cancer",
  "page": "oropharyngeal-cancer",
  "ask": [
   "Over 45, or a smoker, a doma (areca nut) or tobacco chewer, or a heavy drinker?",
   "A sore throat for over 3 weeks, especially on one side?",
   "Pain on swallowing with ear pain and a hoarse voice? Together these suggest throat cancer (Murtagh).",
   "A lump in the neck, an ulcer that will not heal, blood in the saliva, or weight loss?"
  ],
  "exam": ["general", "mouth-ears", "neck", "nodes"],
  "tests": [
   {
    "test": "fnac",
    "supports": "Cancer cells in a neck lump",
    "against": "A negative result does not exclude cancer: ENT still needs to look"
   }
  ],
  "treatment": [
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "Do not keep repeating antibiotics for a sore throat that has lasted over 3 weeks", "calc": null},
    "note": "Examine the mouth, throat and neck, and refer to ENT to look at the throat and larynx and biopsy anything suspicious (this guide's oropharyngeal cancer chapter).",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch61"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch61"],
  "short": "Oropharyngeal or oral cancer",
  "weights": {"sore-throat": 2},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Ulcer or lump in the mouth or throat"},
   {"sys": "nodes", "text": "Neck lump"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["mouth-tumour", 3],
   ["hard-neck", 3],
   ["no-voice", 2]
  ]
 }
});
