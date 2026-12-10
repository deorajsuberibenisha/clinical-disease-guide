OPD_DATA.add("alerts", {
 "metformin-sickday": {
  "words": ["metformin"],
  "fields": ["pmh", "drug"],
  "text": "On metformin: during a febrile illness with vomiting, poor intake or dehydration, withhold it until eating and drinking normally (risk of lactic acidosis and kidney injury). Check RBS and creatinine.",
  "sources": ["neml2025"]
 },
 "warfarin": {
  "words": ["warfarin"],
  "fields": ["pmh", "drug"],
  "text": "On warfarin: antibiotics and the illness itself can change the INR. Check the INR within a few days of starting any antibiotic, and avoid NSAIDs.",
  "sources": ["neml2025"]
 },
 "immunocompromised": {
  "words": [
   "chemotherapy",
   "chemo",
   "hiv",
   "antiretroviral",
   "prednisolone",
   "methotrexate",
   "azathioprine",
   "tacrolimus",
   "ciclosporin",
   "cyclosporine",
   "transplant",
   "neutropenia"
  ],
  "fields": ["pmh", "drug"],
  "text": "Immunocompromised: fever may be the only sign of serious infection. After chemotherapy, fever with neutrophils below 0.5 is febrile neutropenia: start broad-spectrum antibiotics and refer urgently.",
  "sources": ["murtagh-ch42"]
 }
});
