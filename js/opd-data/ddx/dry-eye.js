OPD_DATA.add("ddx", {
 "dry-eye": {
  "name": "Dry eye disease (keratoconjunctivitis sicca)",
  "page": "dry-eye",
  "ask": [
   "Gritty, burning, worse by evening, in wind, smoke or at a screen?",
   "Dry mouth and joint pain? Sjögren syndrome.",
   "Antihistamine, amitriptyline or other drying medicines?",
   "Does the eye close fully at night? Facial palsy, leprosy.",
   "Pain or less vision? Not a simple dry eye."
  ],
  "exam": ["eyes", "mouth-ears", "joint"],
  "tests": [
   {"test": "fluorescein", "supports": "Gritty for weeks: fine dots on the lower cornea", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CARBOXYMETHYLCELLULOSE",
    "formulation": "Carboxymethyl cellulose 1% eye drop (10mL)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 to 2 drops every 3 to 4 hours when needed", "calc": null},
    "note": "Not on an infected or injured eye, nor with contact lenses in (NEMF). Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Out of the smoke and wind, blink often, rest from the screen. Drops from DH.",
  "sources": ["guide", "murtagh-ch40"],
  "short": "Dry eye disease",
  "weights": {"eye": 1},
  "signs": ["dry eye", "dry eyes", "sjogren", "sjogrens"],
  "look": [
   {"sys": "eyes", "text": "Fine dots of fluorescein on the lower cornea; does the lid close?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["fine-dots", 3]
  ]
 }
});
