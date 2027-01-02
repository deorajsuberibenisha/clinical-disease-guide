OPD_DATA.add("ddx", {
 "neurocysticercosis": {
  "name": "Neurocysticercosis",
  "page": "neurocysticercosis",
  "ask": [
   "Pork, pigs at home, or a flat worm passed, by them or by someone in the house?",
   "Seizures of one side? Headache for weeks?",
   "Blurred vision, vomiting?"
  ],
  "exam": ["general", "cns", "fundi", "eyes", "skin-feel"],
  "tests": [
   {"test": "ct-head", "supports": "Cysts, rings or white spots", "against": ""},
   {"test": "mri-brain", "supports": "Shows living cysts better", "against": ""},
   {"test": "stool-re", "supports": "Tapeworm in the patient or the family", "against": "Usually negative"}
  ],
  "treatment": [
   {
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No albendazole for the brain in the OPD", "calc": null},
    "note": "Only the specialist, after a scan, an eye examination and a steroid: dying cysts swell, and bring seizures or blindness.",
    "link": "#/drug/albendazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Treat the seizures as epilepsy and refer for a CT. Most cysts found are old scars that need no worm medicine.",
  "sources": ["guide", "ncc-bhutan2018"],
  "short": "Neurocysticercosis",
  "weights": {"fits": 1.1},
  "signs": ["neurocysticercosis", "cysticercosis", "ncc"],
  "look": [
   {"sys": "eyes", "text": "Swollen discs; a cyst in the eye"},
   {"sys": "skin", "text": "Small firm nodules under the skin"}
  ],
  "first": [
   {"test": "ct-head", "when": null}
  ],
  "avoid": "Worm tablets for seizures before a scan",
  "finds": [
   ["papilloedema", 2]
  ],
  "often": "the examination is normal between seizures"
 }
});
