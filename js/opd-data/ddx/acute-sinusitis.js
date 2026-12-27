OPD_DATA.add("ddx", {
 "acute-sinusitis": {
  "name": "Acute sinusitis",
  "page": "rhinosinusitis-adult",
  "ask": [
   "A blocked nose with thick discoloured discharge, and pain or pressure over the cheeks, forehead or around the eyes?",
   "Worse on bending forward; frontal sinus pain often builds from mid-morning and eases by evening (Murtagh)?",
   "How long? Most settle in 2 to 3 weeks. Antibiotics only after 10 days without improvement, with severe illness (fever 39 °C or more) for 3 to 4 days, or when it worsens after first improving.",
   "Pain in the upper teeth? A dental abscess can cause or mimic it.",
   "Swelling around the eye, double or reduced vision, a stiff neck or confusion? Refer the same day."
  ],
  "exam": ["general", "nose-sinuses", "mouth-ears", "eyes"],
  "tests": [],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "With steam inhalation, warm compresses and salt-water nasal rinses. Most sinusitis is viral and settles in 2 to 3 weeks; antibiotics make little difference for most (this guide's sinusitis chapter).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OXYMETAZOLINE",
    "formulation": "Oxymetazoline 0.05% nasal drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 to 2 drops in each nostril twice daily, for up to 3 days (NEMF)", "calc": null},
    "note": "Longer use causes rebound blockage. Caution with hypertension, heart disease, diabetes, hyperthyroidism and angle-closure glaucoma (NEMF). Stocked from DH.",
    "link": "#/drug/oxymetazoline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "If symptoms have lasted 10 days or more: 2 sprays in each nostril twice daily (110 micrograms twice daily) for 14 days",
     "calc": null
    },
    "note": "A high-dose nasal steroid course (this guide's sinusitis chapter, from NICE). Stocked at NRH and RRH.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 12},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PHENOXYMETHYLPENICILLIN (Penicillin V)",
    "formulation": "Phenoxymethylpenicillin 250mg tablet",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "500 mg (2 tablets) every 6 hours for 5 days, only when antibiotics are needed (see the questions above)",
     "calc": null
    },
    "note": "The NICE choice in this guide's sinusitis chapter. Oral co-amoxiclav, the alternative there, is not on the NEML 2025 (only the injection). Review after 2 to 3 days: if no better, think of a dental cause or a complication.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, give it every 12 to 16 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "200 mg (2 capsules) on day 1, then 100 mg once daily, for 5 days in all", "calc": null},
    "note": "For a penicillin allergy, when antibiotics are needed (this guide's sinusitis chapter). Take with water, sitting up.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: avoid in pregnancy (NEMF)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch45"],
  "short": "Acute sinusitis",
  "weights": {"headache": 2, "fever": 1, "cough": 1, "nose": 1.5, "mouth": 0.5},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Tender cheeks or forehead, thick nasal discharge"},
   {"sys": "eyes", "text": "Swelling around the eye"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["proptosis", 2],
   ["sinus-tender", 3],
   ["thick-nose", 3],
   ["lid-swollen", 1]
  ]
 }
});
