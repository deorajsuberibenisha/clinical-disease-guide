OPD_DATA.add("ddx", {
 "krait-bite": {
  "name": "Krait bite",
  "page": "snakebite-adult",
  "ask": [
   "Woke in the night or morning with belly pain or vomiting? Slept on the floor, in the southern foothills?",
   "Drooping eyelids, double vision, trouble swallowing or a weak neck?",
   "A bite mark may not show, and the bite is often painless."
  ],
  "exam": ["general", "cns", "chest", "skin"],
  "tests": [
   {"test": "rft", "supports": "Muscle breakdown and kidney injury", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 vials in 100 to 400 mL saline IV over 1 hour", "calc": null},
    "note": "As soon as the eyelids droop or there is any weakness. Adrenaline 0.25 mL under the skin first (Bhutan's snake bite guideline), and more drawn up; stop for a reaction, treat it and restart slowly. The dose is the same for all ages (this guide's snake bite chapter).",
    "link": "#/drug/asv",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask, and help the breathing with a bag and mask if it weakens", "calc": null},
    "note": "Weak breathing kills in krait bite: keep breathing for the patient until a ventilator is reached.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   }
  ],
  "noFirstLineVerdict": "Without antivenom here: support the breathing and transfer now to a hospital that has it.",
  "sources": ["stg2024", "guide"],
  "short": "Krait bite",
  "weights": {"abdominal-pain": 0.5, "diarrhoea-vomiting": 0.6, "breathlessness": 0.2, "dizziness": 0.1},
  "signs": [
   "ptosis",
   "drooping eyelid",
   "drooping eyelids",
   "eyelids drooping",
   "drooping of eyelids",
   "drooping of the eyelids"
  ],
  "look": [
   {"sys": "cns", "text": "Drooping eyelids, weak neck"},
   {"sys": "skin", "text": "Bite mark (often none)"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Treat as a krait bite: watch the breathing, antivenom centre now",
   "words": [
    "ptosis",
    "drooping eyelid",
    "drooping eyelids",
    "eyelids drooping",
    "drooping of eyelids",
    "drooping of the eyelids"
   ]
  }
 }
});
