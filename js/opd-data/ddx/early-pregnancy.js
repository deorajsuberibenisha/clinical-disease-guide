OPD_DATA.add("ddx", {
 "early-pregnancy": {
  "name": "Pregnancy",
  "page": "antenatal-care",
  "ask": [
   "First day of the last normal period? Was it like the others?",
   "Sick, breasts sore, passing urine often?",
   "See her alone: is it wanted? Is she safe?",
   "Pain on one side, shoulder pain, faint, or any bleeding? Then ectopic.",
   "Medicines: for fits, warfarin, acne, BP?"
  ],
  "exam": ["general", "abdomen"],
  "tests": [
   {
    "test": "pregnancy-test",
    "supports": "Late period. Clear: again after 1 week",
    "against": "Clear 3 weeks after the last sex: not pregnant"
   },
   {"test": "ultrasound-abdomen", "supports": "Pain, bleeding or unsure dates", "against": ""},
   {"test": "hb", "supports": "First visit", "against": ""},
   {"test": "blood-group", "supports": "First visit", "against": ""},
   {"test": "hiv-rapid", "supports": "First visit, with syphilis and hepatitis B", "against": ""},
   {"test": "urine-re", "supports": "First visit", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet once a day through the pregnancy", "calc": null},
    "note": "It holds 0.4 mg of folic acid, the dose for the first 12 weeks (NEMF). Sickness in the first months: take it at night.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "FOLIC ACID",
    "formulation": "Folic acid 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg once a day until week 12", "calc": null},
    "note": "In place of the small dose when she takes fit medicine, or a baby before had an open spine (NEMF).",
    "link": "#/drug/folic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Tell her alone, and let her speak first. Book the first antenatal visit. No tobacco, no alcohol; check every medicine she takes. Not wanted: do not blame; refer to the hospital the same week, because the law gives few reasons and time is short.",
  "sources": ["guide", "neml2025", "murtagh-ch94"],
  "short": "Pregnancy",
  "weights": {"heavy-irregular-periods": 0.3},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Womb felt from 12 weeks"}
  ],
  "first": [],
  "avoid": null,
  "who": "fertile",
  "test": ["pregnancy test", "urine pregnancy test", "upt", "hcg", "beta hcg", "urine hcg"],
  "finds": [
   ["womb-up", 3]
  ]
 }
});
