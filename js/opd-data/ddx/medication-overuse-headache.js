OPD_DATA.add("ddx", {
 "medication-overuse-headache": {
  "name": "Medication-overuse headache",
  "page": "headache-adult",
  "ask": [
   "A dull headache on most days, often there on waking, in someone who takes painkillers for headache?",
   "Simple painkillers on 15 or more days a month, or codeine, ergotamine or combination tablets on 10 or more days a month, for over 3 months?",
   "Shop-bought tablets with codeine or caffeine? Count every tablet, and the cups of tea and coffee.",
   "Migraine or tension-type headache in the past that has slowly become daily?"
  ],
  "exam": ["general", "cns", "fundi"],
  "tests": [],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "avoid",
    "dose": {
     "text": "Stop it if taken on 15 or more days a month: no painkillers for headache for at least a month",
     "calc": null
    },
    "note": "Stop all the overused painkillers for at least a month. Warn that the headache gets worse for a while before it improves, and review after 4 to 8 weeks (this guide's headache chapter). Refer if an opioid is being overused or stopping has failed.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Stop codeine and combination painkillers", "calc": null},
    "note": "Codeine is the commonest culprit, with ergotamine and caffeine (Murtagh).",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "To prevent the underlying headache while painkillers are stopped: 12.5 mg (half a tablet) at night, increased slowly to 25 to 75 mg",
     "calc": null
    },
    "note": "Stocked from DH. Not after a recent heart attack, or with an irregular heart rhythm, heart block, mania or severe liver disease; best avoided in older people (falls, confusion). Drowsiness and a dry mouth are common; it is dangerous in overdose, so ask about mood and give small supplies (this guide's amitriptyline card and headache chapter).",
    "link": "#/drug/amitriptyline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "PROPRANOLOL",
    "formulation": "Propranolol 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "If migraine lies underneath: 40 mg (1 tablet) twice daily, increased every 3 to 4 weeks as needed",
     "calc": null
    },
    "note": "Start prevention at the same time as stopping painkillers (this guide's headache chapter). Not with asthma, heart block or a slow pulse. Stocked from DH.",
    "link": "#/drug/propranolol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch45"],
  "short": "Medication-overuse headache",
  "weights": {"headache": 2, "fever": -1},
  "signs": [],
  "look": [],
  "first": [],
  "avoid": null,
  "finds": [
   ["scalp-sore", 1]
  ],
  "often": "count the days with painkillers"
 }
});
