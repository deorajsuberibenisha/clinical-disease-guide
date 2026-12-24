OPD_DATA.add("ddx", {
 "ace-inhibitor-cough": {
  "name": "Medicine side effect (usually an ACE inhibitor)",
  "page": "chronic-cough-adult",
  "ask": [
   "Taking enalapril, ramipril, lisinopril, captopril or perindopril?",
   "A dry, tickly cough that began after the medicine was started?",
   "Other medicines Murtagh lists: beta-blockers, inhaled steroids, sulfasalazine?"
  ],
  "exam": ["chest"],
  "tests": [],
  "treatment": [
   {
    "formulary": "ENALAPRIL",
    "formulation": "Enalapril 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Stop it and change the blood pressure medicine", "calc": null},
    "note": "Review the cough a few weeks after stopping (this guide's chronic cough chapter).",
    "link": "#/drug/enalapril",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch32"]
   },
   {
    "formulary": "LOSARTAN",
    "formulation": "Losartan 50mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "50 mg once daily in place of the ACE inhibitor", "calc": null},
    "note": "An angiotensin receptor blocker causes cough less often (this guide's chronic cough chapter).",
    "link": "#/drug/losartan",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Losartan: NEMF pregnancy category D."},
     "breastfeeding": {"action": "warn", "text": "Losartan: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "AMLODIPINE",
    "formulation": "Amlodipine 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg once daily in place of the ACE inhibitor", "calc": null},
    "note": "Only when the ACE inhibitor was for blood pressure alone. For heart failure, or kidney protection in diabetes or with protein in the urine, use losartan instead.",
    "link": "#/drug/amlodipine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Amlodipine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch32"],
  "short": "ACE inhibitor cough",
  "weights": {"cough": 2},
  "signs": ["enalapril", "ramipril", "lisinopril", "captopril", "perindopril", "ace inhibitor"],
  "look": [],
  "first": [],
  "avoid": null,
  "finds": [
   ["throat-red", 1]
  ],
  "often": "look at the medicine list"
 }
});
