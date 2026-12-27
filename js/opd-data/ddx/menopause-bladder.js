OPD_DATA.add("ddx", {
 "menopause-bladder": {
  "name": "Genitourinary syndrome of menopause (atrophic vaginitis)",
  "page": "menopause-adult",
  "ask": [
   "Have the periods stopped? Hot flushes?",
   "Dryness, soreness or dyspareunia, with burning and frequency?",
   "Bladder infections that keep coming back?",
   "Any postmenopausal bleeding? Refer: cancer has to be excluded."
  ],
  "exam": ["general", "abdomen", "bimanual"],
  "tests": [
   {"test": "urine-re", "supports": "Clean urine points here", "against": "Infection is common with it"},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "If there was bleeding", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "A water-based lubricant, and no soap. Hormone treatment put into the vagina works best; it is not on the NEML 2025, so ask a gynaecologist.",
  "sources": ["guide", "murtagh-ch64"],
  "short": "Atrophic vaginitis (menopause)",
  "weights": {"urine-symptoms": 1, "fever": -1, "vaginal-discharge": 0.5, "heavy-irregular-periods": 0.1},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Vagina pale and dry; any bleeding"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "fromAge": 45,
  "who": "f",
  "finds": [
   ["walls-pale", 3],
   ["pale-dry", 3]
  ]
 }
});
