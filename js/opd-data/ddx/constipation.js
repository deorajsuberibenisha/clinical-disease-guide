OPD_DATA.add("ddx", {
 "constipation": {
  "name": "Constipation",
  "page": "constipation-adult",
  "ask": [
   "Hard stools, straining, fewer than 3 a week? Since when?",
   "Little fibre or water; little movement?",
   "Medicines: codeine, tramadol, morphine, iron, amitriptyline, calcium or aluminium antacids?",
   "New after 50, with blood, weight loss or anaemia? Refer: colorectal cancer.",
   "Leaking loose stool in an older person? The rectum may be blocked with hard stool."
  ],
  "exam": ["general", "abdomen", "rectal"],
  "tests": [
   {"test": "cbc", "supports": "Anaemia: look for cancer", "against": ""},
   {"test": "rft", "supports": "Low potassium", "against": ""},
   {"test": "stool-occult-blood", "supports": "Bleeding: refer for colonoscopy", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "LACTULOSE",
    "formulation": "Lactulose 10g/15mL solution (100mL) bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "15 to 30 mL once daily, or 15 to 20 mL twice daily; changed to suit the stool", "calc": null},
    "note": "With more fibre, water and walking, and an unhurried time after breakfast. It takes up to 2 days to work. Never while the bowel may be obstructed: vomiting with distension, or no stool or flatus.",
    "link": "#/drug/lactulose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SENNA",
    "formulation": "Senna 15mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "15 to 30 mg (1 to 2 tablets) at night, for up to 7 days", "calc": null},
    "note": "Not for a pain without a cause found, or with rectal bleeding or impacted stool (NEMF). Never while the bowel may be obstructed: vomiting with distension, or no stool or flatus.",
    "link": "#/drug/senna",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "GLYCERINE",
    "formulation": "Glycerin suppository 4g",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 suppository (4 g) into the rectum when needed", "calc": null},
    "note": "Moisten it first. For hard stool in the rectum.",
    "link": "#/drug/glycerin_supp",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch24"],
  "short": "Constipation",
  "weights": {"abdominal-pain": 1.6, "fever": -1, "diarrhoea-vomiting": 0.3, "urine-symptoms": 0.2, "consciousness": 0.2},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Hard stool on the left or in the rectum"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["stool-left", 3],
   ["hard-stool", 3],
   ["fissure", 1]
  ]
 }
});
