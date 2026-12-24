OPD_DATA.add("ddx", {
 "testicular-torsion": {
  "name": "Testicular torsion",
  "page": "testicular-torsion",
  "ask": [
   "Sudden pain in the testis or lower abdomen, with vomiting? Young men may only say 'stomach pain'.",
   "When did it start? The testis is usually saved if it is untwisted within 6 to 8 hours.",
   "The same pain before, gone by itself?",
   "Fever, burning urine and a slow start suggest epididymitis, not torsion."
  ],
  "exam": ["general", "abdomen", "hernia-scars", "testes"],
  "tests": [
   {"test": "urine-re", "supports": "", "against": "Pus cells suggest epididymitis; do not wait for the result"}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Surgeon now: the best result is within 6 hours. Do not wait for an ultrasound (this guide's torsion chapter).",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "75 mg deep IM once", "calc": null},
    "note": "Where morphine is not stocked, while the transfer is arranged. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate kidney impairment."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "NEMF: diclofenac is not recommended in severe kidney impairment."
     }
    ],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "The treatment is surgery, within 6 hours if possible. Treat the pain and send them now.",
  "sources": ["guide", "murtagh-ch24"],
  "short": "Testicular torsion",
  "weights": {"abdominal-pain": 0.6, "urine-symptoms": 0.3},
  "signs": [
   "testicular pain",
   "testis pain",
   "pain in the testis",
   "scrotal pain",
   "testicular swelling",
   "scrotal swelling",
   "high riding testis",
   "tender testis"
  ],
  "look": [
   {"sys": "abdomen", "text": "High, swollen, very tender testis"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible torsion: surgeon now; best within 6 hours",
   "words": [
    "testicular pain",
    "testis pain",
    "pain in the testis",
    "scrotal pain",
    "testicular swelling",
    "scrotal swelling",
    "high riding testis",
    "tender testis"
   ]
  },
  "who": "m",
  "finds": [
   ["high-testis", 3],
   ["hot-testis", 3],
   ["no-cremaster", 3]
  ]
 }
});
