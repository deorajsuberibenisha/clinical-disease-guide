OPD_DATA.add("ddx", {
 "urine-retention": {
  "name": "Urinary retention",
  "page": "bph-adult",
  "ask": [
   "Cannot pass urine, or only dribbles, with a painful swelling above the pubis?",
   "Weak stream, straining, getting up at night for months (prostate)?",
   "New medicines: amitriptyline, dicyclomine, cold tablets, opioids?",
   "Saddle anaesthesia, weak legs, or no control of stool? Refer now: the spinal cord or its roots."
  ],
  "exam": ["general", "abdomen", "rectal", "cns"],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "A distended bladder; hydronephrosis", "against": ""},
   {"test": "rft", "supports": "Kidney damage from the back pressure", "against": ""},
   {"test": "urine-re", "supports": "Infection", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TAMSULOSIN",
    "formulation": "Tamsulosin 0.4mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.4 mg once daily, after the catheter is in", "calc": null},
    "note": "Pass a catheter first: it is the treatment. Then refer (STG 2024). Can cause dizziness on standing.",
    "link": "#/drug/tamsulosin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DICYCLOMINE",
    "formulation": "Dicyclomine 10mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No dicyclomine or amitriptyline", "calc": null},
    "note": "They stop the bladder from emptying.",
    "link": "#/drug/dicyclomine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "The treatment is a catheter, which can be passed here. Then refer; tamsulosin is stocked from DH.",
  "sources": ["stg2024", "guide"],
  "short": "Urinary retention",
  "weights": {"abdominal-pain": 0.8, "urine-symptoms": 1, "consciousness": 0.3},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Bladder felt above the pubis; prostate"},
   {"sys": "cns", "text": "Leg power, feeling between the legs"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Not passing urine: feel or scan the bladder now. Full: catheter, measure what drains, RFT, refer. Empty: the kidneys (potassium, ECG, RFT), refer",
   "words": [
    "cannot pass urine",
    "cannot pass any urine",
    "cannot urinate",
    "cannot pee",
    "can not pass urine",
    "can not pass any urine",
    "can not urinate",
    "can not pee",
    "can t pass urine",
    "can t pass any urine",
    "can t urinate",
    "can t pee",
    "cant pass urine",
    "cant pass any urine",
    "cant urinate",
    "cant pee",
    "unable to pass urine",
    "unable to pass any urine",
    "unable to urinate",
    "unable to pee",
    "not able to pass urine",
    "not able to pass any urine",
    "not able to urinate",
    "not able to pee",
    "could not pass urine",
    "could not pass any urine",
    "could not urinate",
    "could not pee",
    "inability to pass urine",
    "inability to pass any urine",
    "inability to urinate",
    "inability to pee",
    "retention",
    "retention of urine",
    "urinary retention",
    "aur",
    "anuria",
    "anuric",
    "no urine",
    "not passing urine",
    "not passed urine",
    "not passed any urine",
    "not passing any urine",
    "not urinated",
    "palpable bladder",
    "bladder palpable",
    "distended bladder"
   ],
   "only": {
    "complaints": ["urine-symptoms", "abdominal-pain"]
   },
   "sameAs": ["cauda-equina", "gastroenteritis"]
  },
  "ageUp": {"from": 50, "add": 0.6},
  "finds": [
   ["bladder", 3],
   ["pubis-dull", 2],
   ["prostate-large", 2],
   ["prostate-hard", 2],
   ["saddle", 2],
   ["legs-weak", 2]
  ]
 }
});
