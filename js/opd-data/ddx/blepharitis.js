OPD_DATA.add("ddx", {
 "blepharitis": {
  "name": "Blepharitis",
  "page": "blepharitis",
  "ask": [
   "Burning, itching lid margins, worst in the morning?",
   "Crusts at the lashes, lashes lost?",
   "Styes again and again?",
   "Dandruff or a red, oily face?",
   "Only one lid, and it never heals? Think of a tumour."
  ],
  "exam": ["eyes", "face"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "A little on the lid margins at bedtime, for 2 to 4 weeks", "calc": null},
    "note": "When cleaning alone has not helped after some weeks.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CARBOXYMETHYLCELLULOSE",
    "formulation": "Carboxymethyl cellulose 1% eye drop (10mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 to 2 drops every 3 to 4 hours when needed", "calc": null},
    "note": "Not on an infected or injured eye, nor with contact lenses in (NEMF). Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Every day, for months: a warm compress for 5 to 10 minutes, then clean the lashes with diluted baby shampoo (2 to 3 drops in half a cup of warm water).",
  "sources": ["guide", "murtagh-ch40"],
  "short": "Blepharitis",
  "weights": {"eye": 1},
  "signs": ["blepharitis"],
  "look": [
   {"sys": "eyes", "text": "Red lid margins, scales on the lashes"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["scales", 3],
   ["fine-dots", 1]
  ]
 }
});
