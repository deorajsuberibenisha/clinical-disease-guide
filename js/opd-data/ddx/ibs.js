OPD_DATA.add("ddx", {
 "ibs": {
  "name": "Irritable bowel syndrome (IBS)",
  "page": "ibs-adult",
  "ask": [
   "On and off for months, tied to passing stool or to a change in the stools?",
   "Bloating; loose, hard or mixed stools; worse with stress or milk?",
   "Never wakes them at night? No blood, weight loss or fever?",
   "Under 50, and no family history of colorectal cancer?",
   "Worry, low mood, or trouble at home or work?"
  ],
  "exam": ["general", "abdomen"],
  "tests": [
   {"test": "cbc", "supports": "", "against": "Anaemia: not IBS, look for another cause"},
   {"test": "crp", "supports": "", "against": "Raised: think of inflammatory bowel disease or TB"},
   {"test": "stool-re", "supports": "", "against": "Parasites, blood or pus cells"}
  ],
  "treatment": [
   {
    "formulary": "DICYCLOMINE",
    "formulation": "Dicyclomine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 to 20 mg up to 3 times a day before meals, when the cramps are there", "calc": null},
    "note": "With an explanation, regular meals, less tea, chilli and fat, and less milk if it upsets them. Not with glaucoma, urine retention, obstruction, myasthenia or reflux oesophagitis (NEMF).",
    "link": "#/drug/dicyclomine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Dicyclomine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "10 mg at night, up to 30 mg. The tablet is 25 mg: half a tablet (12.5 mg) is the nearest dose",
     "calc": null
    },
    "note": "When dicyclomine has not helped (this guide's IBS chapter). Drowsiness and a dry mouth are common; not after a recent MI or with heart block. Dangerous in overdose: ask about mood.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch24"],
  "short": "Irritable bowel syndrome (IBS)",
  "weights": {"abdominal-pain": 1.2, "fever": -2, "diarrhoea-vomiting": 0.6},
  "signs": [],
  "look": [],
  "first": [],
  "avoid": null,
  "finds": [
   ["no-point", 1],
   ["well-moves", 1]
  ],
  "often": "look for weight loss, blood and a mass before you settle on it"
 }
});
