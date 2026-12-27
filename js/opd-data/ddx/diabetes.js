OPD_DATA.add("ddx", {
 "diabetes": {
  "name": "Diabetes mellitus",
  "page": "dm-adult",
  "ask": [
   "Thirst, polyuria day and night, and losing weight?",
   "Candidiasis, balanitis, furuncles, or infections that keep coming back?",
   "Family history, overweight, or diabetes in a pregnancy?",
   "Vomiting, abdominal pain or deep (Kussmaul) breathing? Check ketones now."
  ],
  "exam": ["general", "hydration", "heart", "skin", "cns"],
  "tests": [
   {"test": "rbs", "supports": "200 mg/dL or more with symptoms is diabetes", "against": ""},
   {"test": "hba1c", "supports": "6.5% or more", "against": ""},
   {"test": "urine-ketones", "supports": "Glucose over 250, vomiting or weight loss", "against": ""},
   {"test": "urine-re", "supports": "Glucose, protein, infection", "against": ""},
   {"test": "rft", "supports": "Before metformin", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METFORMIN",
    "formulation": "Metformin 500mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 mg once daily with food for a week, then twice daily", "calc": null},
    "note": "With food advice and walking. Ketones, or glucose of 300 or more with symptoms: insulin, so refer today. Pause it when vomiting or very ill.",
    "link": "#/drug/metformin",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Metformin: NEMF pregnancy category D. Diabetes in pregnancy is treated with a specialist."
     },
     "breastfeeding": {"action": "warn", "text": "Metformin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 45,
      "action": "warn",
      "text": "Metformin: 1 g a day at most, and check the kidneys every 3 to 6 months (this guide's metformin card)."
     },
     {"belowCrcl": 30, "action": "hide", "text": "Metformin: contraindicated under 30 (NEMF)."}
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Food advice and walking for everyone; refer for a medicine that suits this patient.",
  "sources": ["stg2024", "guide"],
  "short": "Diabetes mellitus",
  "weights": {
   "urine-symptoms": 1.4,
   "fever": 0,
   "abdominal-pain": 0.1,
   "dizziness": 0.3,
   "rash-itch": 0.3,
   "vaginal-discharge": 0.4
  },
  "signs": [],
  "look": [
   {"sys": "general", "text": "Weight, dry mouth"},
   {"sys": "skin", "text": "Furuncles, candidiasis in the folds"},
   {"sys": "cns", "text": "Feeling in the feet"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["boils", 2],
   ["glove", 2],
   ["mouth-dry", 1],
   ["wasted", 1],
   ["dark-folds", 2]
  ]
 }
});
