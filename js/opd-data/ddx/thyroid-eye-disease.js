OPD_DATA.add("ddx", {
 "thyroid-eye-disease": {
  "name": "Thyroid eye disease (Graves orbitopathy)",
  "page": "thyroid-eye-disease",
  "ask": [
   "Staring or bulging, gritty, diplopia?",
   "Weight loss, tremor, palpitation, goitre?",
   "Tobacco?",
   "Colours fading, or the eye does not close? Today."
  ],
  "exam": ["eyes", "neck", "pulse", "hands"],
  "tests": [
   {"test": "tsh", "supports": "Every one", "against": "Normal does not exclude it"},
   {"test": "ct-sinuses", "supports": "One eye only: a tumour until shown otherwise", "against": ""}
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
  "noFirstLineVerdict": "TSH, no tobacco, head up at night, refer to the eye team and the physician.",
  "sources": ["guide"],
  "short": "Thyroid eye disease",
  "weights": {"eye": 0.3},
  "signs": ["exophthalmos", "thyroid eye disease", "graves eye disease", "lid lag", "lid retraction"],
  "look": [
   {"sys": "eyes", "text": "White seen above the iris, lid lag, does it close?"},
   {"sys": "nodes", "text": "Goitre"}
  ],
  "first": [
   {"test": "tsh", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["stare", 3],
   ["goitre", 2],
   ["proptosis", 2],
   ["eyes-limited", 2]
  ]
 }
});
