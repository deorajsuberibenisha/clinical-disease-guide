OPD_DATA.add("ddx", {
 "needlestick": {
  "name": "Needlestick or blood exposure",
  "page": "occupational-blood-exposure",
  "ask": [
   "Which needle, how deep, blood on it? At what hour?",
   "The source: HIV, hepatitis B, hepatitis C? Test them today, with consent.",
   "Hepatitis B vaccine: 3 doses?",
   "Pregnant, or on other medicines?"
  ],
  "exam": ["wound"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Source and staff, today; staff again later", "against": ""},
   {"test": "hbsag", "supports": "Source and staff", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOLUTEGRAVIR (DTG) + LAMIVUDINE (3TC) + TENOFOVIR (TDF)",
    "formulation": "Dolutegravir 50mg + Lamivudine 300mg + Tenofovir 300mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet once a day for 28 days, the first one now", "calc": null},
    "note": "Source with HIV, or not known and likely. Within 72 hours, best within hours. Stocked at JDWNRH and the regional hospitals: phone at once.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 50, "action": "warn", "text": "Tenofovir can harm weak kidneys: ask the HIV team."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "HEPATITIS B VACCINE",
    "formulation": "Hepatitis B vaccine injection with vaccine vial monitor (10mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 mL (20 micrograms) IM into the upper arm now, after 1 month and after 6 months", "calc": null},
    "note": "When never vaccinated.",
    "link": "#/drug/hepb_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Wash with soap and water, no squeezing. Report it today.",
  "sources": ["guide", "murtagh-ch122", "neml2025"],
  "short": "Needlestick or blood exposure",
  "weights": {"injury": 0.2},
  "signs": [
   "needle stick",
   "needlestick",
   "needle stick injury",
   "needlestick injury",
   "needle prick injury",
   "nsi",
   "pricked by needle",
   "pricked with needle",
   "used needle",
   "sharps injury",
   "blood splash",
   "splash of blood",
   "blood exposure",
   "occupational exposure",
   "exposure to blood",
   "body fluid exposure"
  ],
  "look": [],
  "first": [
   {"test": "hiv-rapid", "when": null},
   {"test": "hbsag", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Needlestick or blood splash: wash, no squeezing. Test the source today; the HIV medicine works only within 72 hours, best within hours (see Treatment)",
   "words": [
    "needle stick",
    "needlestick",
    "needle stick injury",
    "needlestick injury",
    "needle prick injury",
    "nsi",
    "pricked by needle",
    "pricked with needle",
    "used needle",
    "sharps injury",
    "blood splash",
    "splash of blood",
    "blood exposure",
    "occupational exposure",
    "exposure to blood",
    "body fluid exposure",
    "needle stick",
    "needlestick",
    "needle stick injury",
    "needlestick injury",
    "needle prick",
    "needle prick injury",
    "nsi",
    "pricked by needle",
    "pricked with needle",
    "used needle",
    "sharps injury",
    "blood splash",
    "splash of blood",
    "blood exposure",
    "occupational exposure",
    "exposure to blood",
    "body fluid exposure"
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": ["months ago", "last month", "weeks ago"]
  },
  "finds": [
   ["wound-hole", 1]
  ],
  "often": "the skin shows little: ask about the source"
 }
});
