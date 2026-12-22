OPD_DATA.add("ddx", {
 "urine-retention": {
  "name": "Urine retention",
  "page": "bph-adult",
  "ask": [
   "Cannot pass urine, or only dribbles, with a painful swelling above the pubis?",
   "Weak stream, straining, getting up at night for months (prostate)?",
   "New medicines: amitriptyline, dicyclomine, cold tablets, opioids?",
   "Numb between the legs, weak legs, or no control of stool? Refer now: the spinal cord or its roots."
  ],
  "exam": ["general", "abdomen", "rectal", "cns"],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "A full bladder; wide kidneys", "against": ""},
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
  "short": "Urine retention",
  "weights": {"abdominal-pain": 0.8},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Bladder felt above the pubis; prostate"},
   {"sys": "cns", "text": "Leg power, feeling between the legs"}
  ],
  "first": [],
  "avoid": null,
  "ageUp": {"from": 50, "add": 0.6},
  "who": "m"
 }
});
