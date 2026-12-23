OPD_DATA.add("allergyClasses", {
 "penicillin": {
  "label": "Penicillin",
  "words": [
   "penicillin",
   "pen",
   "pcn",
   "amoxicillin",
   "amoxycillin",
   "amox",
   "amoxy",
   "ampicillin",
   "cloxacillin",
   "flucloxacillin",
   "benzylpenicillin",
   "benzathine",
   "augmentin",
   "co amoxiclav",
   "coamoxiclav",
   "piperacillin"
  ],
  "hides": ["penicillin"],
  "warns": ["cephalosporin"],
  "warnText": "Penicillin allergy: cephalosporins can cross-react. Check what the reaction was; avoid if it was anaphylaxis.",
  "sources": ["neml2025"]
 },
 "cephalosporin": {
  "label": "Cephalosporin",
  "words": [
   "cephalosporin",
   "ceftriaxone",
   "cefixime",
   "cefuroxime",
   "cefalexin",
   "cephalexin",
   "cefotaxime",
   "cefazolin",
   "ceftazidime",
   "cefadroxil",
   "cefoperazone"
  ],
  "hides": ["cephalosporin"],
  "warns": ["penicillin"],
  "warnText": "Cephalosporin allergy: penicillins can cross-react. Check what the reaction was.",
  "sources": ["neml2025"]
 },
 "sulfonamide": {
  "label": "Sulfonamide",
  "words": [
   "sulfa",
   "sulpha",
   "sulfonamide",
   "sulphonamide",
   "cotrimoxazole",
   "co trimoxazole",
   "septran",
   "bactrim",
   "sulfamethoxazole",
   "sulfadiazine"
  ],
  "hides": ["sulfonamide"],
  "warns": [],
  "warnText": "",
  "sources": ["neml2025"]
 },
 "nsaid": {
  "label": "NSAID",
  "words": [
   "nsaid",
   "ibuprofen",
   "brufen",
   "diclofenac",
   "voveran",
   "aspirin",
   "naproxen",
   "indomethacin",
   "mefenamic",
   "ketorolac",
   "piroxicam",
   "aceclofenac"
  ],
  "hides": ["nsaid"],
  "warns": [],
  "warnText": "",
  "sources": ["neml2025"]
 },
 "fluoroquinolone": {
  "label": "Fluoroquinolone",
  "words": [
   "fluoroquinolone",
   "quinolone",
   "ciprofloxacin",
   "cipro",
   "levofloxacin",
   "ofloxacin",
   "norfloxacin",
   "moxifloxacin"
  ],
  "hides": ["fluoroquinolone"],
  "warns": [],
  "warnText": "",
  "sources": ["neml2025"]
 },
 "macrolide": {
  "label": "Macrolide",
  "words": ["macrolide", "azithromycin", "azithro", "erythromycin", "clarithromycin"],
  "hides": ["macrolide"],
  "warns": [],
  "warnText": "",
  "sources": ["neml2025"]
 },
 "tetracycline": {
  "label": "Tetracycline",
  "words": ["tetracycline", "doxycycline", "doxy", "minocycline"],
  "hides": ["tetracycline"],
  "warns": [],
  "warnText": "",
  "sources": ["neml2025"]
 },
 "artemisinin": {
  "label": "Artemisinin",
  "words": ["artemisinin", "artemether", "arthemether", "artesunate", "coartem"],
  "hides": ["artemisinin"],
  "warns": ["artemisinin-severe"],
  "warnText": "Artemisinin allergy: check what the reaction was before giving artesunate, and discuss with the referral physician.",
  "sources": ["neml2025", "malaria2024"]
 },
 "aminoglycoside": {
  "label": "Aminoglycoside",
  "words": ["aminoglycoside", "gentamicin", "gentamycin", "amikacin", "streptomycin", "tobramycin", "kanamycin"],
  "hides": ["aminoglycoside"],
  "warns": [],
  "warnText": "",
  "sources": ["neml2025"]
 },
 "antivenom": {
  "label": "Antivenom or horse serum",
  "words": [
   "antivenom",
   "antivenin",
   "anti venom",
   "antisnake",
   "anti snake",
   "asv",
   "horse serum",
   "horse",
   "equine",
   "sheep serum",
   "erig"
  ],
  "hides": [],
  "warns": ["antivenom"],
  "warnText": "Reacted to antivenom or horse serum before: give it only for clear signs of venom, with adrenaline drawn up, and ring the specialist.",
  "sources": ["snakebite-bt2024", "who-snake2016"]
 },
 "horse-rig": {
  "label": "Horse serum or RIG",
  "words": [
   "rig",
   "erig",
   "rabies immunoglobulin",
   "horse serum",
   "horse",
   "equine",
   "antivenom",
   "antivenin",
   "anti venom",
   "asv"
  ],
  "hides": [],
  "warns": ["horse-rig"],
  "warnText": "Reacted to horse serum or RIG before: no skin test and no ban, but give it in a hospital, with adrenaline drawn up and someone who stays. Ring the specialist.",
  "sources": ["rabies-bt2024", "guide"]
 }
});
