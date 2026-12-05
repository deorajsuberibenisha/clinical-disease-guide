/* Cystic fibrosis — children and adults.
   NEW page (batch N-42, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Cystic fibrosis (Sept 2025, updated Mar 2026: autosomal recessive, CFTR on
   chromosome 7; F508del ~85% of alleles; US incidence ~1/3,300 White, ~1/32,000 Asian American births; thick secretions in lungs, pancreas,
   liver, intestine, sweat glands, vas deferens; pancreatic insufficiency ~85%; meconium ileus ~20%; CF-related diabetes ~20% of adolescents,
   up to 50% of adults; liver disease ~30% (cirrhosis 3–4%); male infertility ~98%; airway organisms S. aureus early, then Pseudomonas; MRSA
   ~25%; B. cepacia complex 1.2%; newborn screening by IRT; sweat chloride ≤ 30 normal, 30–59 intermediate, ≥ 60 consistent with CF —
   confirm with 2 tests or 2 CF-causing variants; not before 48 h of life, ideally 2–4 weeks; faecal elastase; cultures 4×/year; spirometry
   from about age 5; FEV1 best prognostic marker; multidisciplinary care; airway clearance, exercise; dornase alfa or 7% hypertonic saline;
   bronchodilators; oral steroids for ABPA / refractory bronchospasm; high-dose ibuprofen (levels 50–100 mcg/mL); CFTR modulators —
   elexacaftor/tezacaftor/ivacaftor from age 2 with ≥ 1 F508del, vanzacaftor triple from age 6; modulators cover ~90% of people with CF;
   pancreatic enzymes with all meals and snacks, avoid very high doses (fibrosing colonopathy); 30–50% extra calories; double multivitamin,
   vitamin D, E, K; salt supplements in infancy and heat; DIOS — contrast enemas / lavage; ursodeoxycholic acid weak evidence; insulin for
   CFRD; massive haemoptysis — bronchial artery embolisation; pneumothorax — chest drain; median age at death 36.9 y (2023), predicted
   survival 68 y for those born in 2023; lung transplant). Bhutan STG / NEML: no cystic fibrosis section; dornase, CFTR modulators and
   pancreatin not on NEML (grep 5 Dec 2026). CF is rare in South Asian populations but under-diagnosed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cystic-fibrosis",
title: "Cystic Fibrosis",
subtitle: "Salty sweat, greasy stools, poor weight gain and chest infections that never quite clear — do a sweat test, then fight for lungs and nutrition every day",
age: "Child + adult", specs: ["paeds", "resp", "gi", "medicine"],
keywords: ["cystic fibrosis", "CF", "mucoviscidosis", "CFTR", "F508del", "sweat chloride test", "sweat test", "immunoreactive trypsinogen", "IRT newborn screen", "meconium ileus", "pancreatic insufficiency", "faecal elastase", "steatorrhoea", "failure to thrive", "Pseudomonas", "Burkholderia cepacia", "bronchiectasis child", "dornase alfa", "hypertonic saline", "airway clearance", "CFTR modulator", "elexacaftor tezacaftor ivacaftor", "Trikafta", "pancreatic enzymes", "Creon", "DIOS", "CF-related diabetes", "ABPA", "nasal polyps child", "salt loss"],
related: ["bronchiectasis-adult", "pneumonia-child", "chronic-cough-adult", "coeliac-malabsorption", "asthma-child", "dm-adult", "infertility-adult", "chronic-pancreatitis-adult", "preterm-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Meconium ileus; recurrent chest infections or chronic wet cough; bulky greasy stools with poor weight gain; salty-tasting skin; nasal polyps in a child; rectal prolapse ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Sweat chloride ≥ 60 mmol/L on two occasions, or one test plus two CF-causing CFTR variants. 30–59 = intermediate ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Daily airway clearance and exercise; mucolytics (dornase alfa or hypertonic saline); early antibiotics for exacerbations; enzymes with every meal; high-calorie diet with fat-soluble vitamins ${r(1)}.</p></div>
<div><h4>Modulators</h4><p>CFTR modulators (elexacaftor/tezacaftor/ivacaftor) work for ~90% of patients and have transformed survival — check genotype ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CF is rare in South Asian populations but is under-diagnosed; think of it in any child with failure to thrive plus chronic cough or steatorrhoea. There is no Bhutan STG section ${r(2)}. Sweat testing and CFTR genetics need referral abroad ${LB.exp("SWEAT TEST / CFTR GENETICS ACCESS FROM BHUTAN")}. Dornase alfa, pancreatic enzymes and CFTR modulators are not on the NEML 2025 ${r(3)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cystic fibrosis is an autosomal recessive disease of the <b>CFTR</b> chloride channel (chromosome 7). The commonest variant, <b>F508del</b>, makes up ~85% of CF alleles in the US. Incidence is ~1 in 3,300 White and ~1 in 32,000 Asian American births ${r(1)}.</p>
${tbl(["Organ", "Frequency / effect"], [
["Lungs", "Thick mucus, chronic infection (S. aureus early, Pseudomonas later; MRSA ~25%; B. cepacia complex ~1%), bronchiectasis — main cause of death " + r(1)],
["Pancreas", "Exocrine insufficiency ~85%; CF-related diabetes ~20% of adolescents, up to 50% of adults " + r(1)],
["Gut", "Meconium ileus ~20% of newborns; distal intestinal obstruction syndrome (DIOS); rectal prolapse " + r(1)],
["Liver", "CF liver disease ~30%; cirrhosis 3–4% " + r(1)],
["Reproductive", "~98% of men infertile (absent vas deferens); women have thick cervical mucus " + r(1)],
["Sweat glands", "Salt loss — hyponatraemic dehydration in heat " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Faulty CFTR reduces chloride and bicarbonate secretion and increases sodium absorption across epithelia. Airway surface liquid becomes thin, mucus becomes thick, and cilia cannot clear it. Retained mucus is colonised, then a cycle of infection, neutrophil inflammation and airway damage leads to bronchiectasis. Pancreatic ducts block, so enzymes do not reach the gut and fat, protein and fat-soluble vitamins are lost. In sweat glands chloride is not reabsorbed — hence salty sweat and the sweat test ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Dornase alfa vs hypertonic saline", "Both are recommended mucolytics; choice depends on age, tolerance and access " + r(1)],
["High-dose ibuprofen", "Slows lung decline in children but needs drug-level monitoring (50–100 mcg/mL); rarely used in practice " + r(1)],
["Ursodeoxycholic acid", "Widely used for CF liver disease, but evidence of benefit is weak " + r(1)],
["Diagnosis in resource-limited settings", "Sweat test may be unavailable; diagnosis then rests on clinical picture and referral " + LB.exp("LOW-RESOURCE CF DIAGNOSIS PATHWAY")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Newborn:</b> meconium ileus (abdominal distension, bilious vomiting, no meconium), prolonged jaundice ${r(1)}.</li>
<li><b>Infancy and childhood:</b> chronic wet cough, wheeze, recurrent pneumonia, failure to thrive despite good appetite, bulky offensive greasy stools, rectal prolapse, salty skin, hyponatraemic dehydration in hot weather ${r(1)}.</li>
<li><b>Older children and adults:</b> bronchiectasis, nasal polyps and sinusitis, finger clubbing, haemoptysis, pancreatitis, diabetes, male infertility, liver disease ${r(1)}.</li>
<li>Mild variants can present late with only sinusitis, pancreatitis or infertility ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "How it differs"], [
["Primary ciliary dyskinesia", "Neonatal respiratory distress, situs inversus, chronic otitis; normal sweat test " + r(1)],
["Immunodeficiency", "Infections at many sites; check immunoglobulins"],
["Asthma", "Dry cough, reversible wheeze, no steatorrhoea " + P("asthma-child", "Asthma")],
["Coeliac disease / other malabsorption", "Steatorrhoea without lung disease; coeliac serology " + P("coeliac-malabsorption", "Malabsorption")],
["Tuberculosis, foreign body", "Localised chest signs; TB contact history"]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Newborn screen:</b> immunoreactive trypsinogen (IRT), followed by DNA panel and sweat test where available ${r(1)}.</li>
<li><b>Sweat chloride</b> (pilocarpine iontophoresis): ≤ 29 mmol/L unlikely; 30–59 intermediate; ≥ 60 consistent with CF. Not before 48 h of life; ideally at 2–4 weeks ${r(1)}.</li>
<li><b>CFTR genotyping</b> — confirms diagnosis and decides modulator eligibility ${r(1)}.</li>
<li><b>Faecal elastase</b> for pancreatic insufficiency ${r(1)}.</li>
<li><b>Sputum or cough-swab cultures</b> about 4 times a year; spirometry from about age 5 (FEV1 is the best predictor of survival) ${r(1)}.</li>
<li>Chest X-ray/CT for bronchiectasis; LFT and ultrasound for liver disease; OGTT for CF-related diabetes ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Sweat test and CF care helper", html: `<div class="calc" data-calc="cfsweat"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Lungs</h4>
<ul>
<li>Airway clearance (chest physiotherapy, devices, huffing) once or twice daily, plus regular exercise ${r(1)}.</li>
<li>Mucolytics: dornase alfa or 7% hypertonic saline (give a bronchodilator first) ${r(1)}.</li>
<li>Bronchodilators for wheeze; oral steroids for ABPA or refractory bronchospasm ${r(1)}.</li>
<li><b>Exacerbation</b> (more cough and sputum, falling FEV1, weight loss): antibiotics chosen by the last culture; IV antipseudomonal antibiotics (e.g. aminoglycoside plus beta-lactam), usually for 2 weeks ${r(1)}.</li>
<li>Eradicate first Pseudomonas isolates; chronic Pseudomonas — alternate-month inhaled tobramycin or aztreonam plus oral azithromycin 3 times a week ${r(1)}.</li>
</ul>
<h4>CFTR modulators</h4>
<ul><li>Elexacaftor/tezacaftor/ivacaftor from age 2 with at least one F508del (or other responsive variant); vanzacaftor/tezacaftor/deutivacaftor from age 6. Specialist prescribing and monitoring ${r(1)}.</li></ul>
<h4>Nutrition and gut</h4>
<ul>
<li>Pancreatic enzymes with every meal and snack; avoid very high doses (fibrosing colonopathy) ${r(1)}.</li>
<li>30–50% extra calories; double-dose multivitamin plus vitamins A, D, E, K; salt supplements in infancy and hot weather ${r(1)}.</li>
<li>DIOS: oral laxatives/lavage; contrast enema; surgery only if these fail ${r(1)}.</li>
<li>CF-related diabetes: insulin (not oral agents) ${r(1)}.</li>
</ul>
<h4>Advanced disease</h4>
<ul><li>Massive haemoptysis: bronchial artery embolisation. Pneumothorax: chest drain. Lung transplant for end-stage disease ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("hypertonic_saline"), "7% nebulised, after bronchodilator " + r(1)],
[dr("salbutamol"), "Before mucolytics; wheeze " + r(1)],
[dr("azithromycin"), "Chronic Pseudomonas (anti-inflammatory) " + r(1)],
[dr("ciprofloxacin"), "Oral option for Pseudomonas exacerbation/eradication " + r(1)],
[dr("prednisolone"), "ABPA, refractory bronchospasm " + r(1)],
[dr("cholecalciferol") + ", " + dr("vitamin_a") + ", " + dr("vitamin_k"), "Fat-soluble vitamin replacement " + r(1)],
[dr("insulin_soluble"), "CF-related diabetes " + r(1)],
["Dornase alfa", "Mucolytic, once daily nebulised " + r(1)],
["Pancreatic enzymes (pancrelipase)", "Every meal and snack " + r(1)],
["Elexacaftor/tezacaftor/ivacaftor", "Modulator — genotype-guided " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants:</b> salt supplements; watch for hyponatraemic dehydration ${r(1)}.</li>
<li><b>Adolescents:</b> adherence falls; screen for diabetes and mental health ${r(1)}.</li>
<li><b>Pregnancy:</b> possible with good lung function; plan with the CF team; check modulator use ${r(1)}.</li>
<li><b>Men:</b> infertility from absent vas deferens; sperm retrieval and IVF possible ${r(1)} ${P("infertility-adult", "Infertility")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Toddler with failure to thrive, greasy stools and cough; no sweat test locally", "Faecal elastase if available, chest X-ray, refer for sweat test/genetics; start enzymes and vitamins on specialist advice " + LB.exp("BHUTAN CF REFERRAL ROUTE")],
["Intermediate sweat chloride (30–59)", "Repeat test and CFTR genotyping; follow in clinic " + r(1)],
["Heat wave, lethargic infant with CF", "Hyponatraemic dehydration — check sodium, IV fluids " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Bronchiectasis, respiratory failure, haemoptysis, pneumothorax, ABPA, nasal polyps, DIOS, rectal prolapse, CF-related diabetes, liver cirrhosis, osteoporosis, infertility. In the US the median age at death was 36.9 years in 2023, and predicted survival for babies born in 2023 is about 68 years; FEV1 is the strongest predictor ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Specialist CF clinic about every 3 months: growth, spirometry, cultures ${r(1)}.</li><li>Yearly: bloods (LFT, vitamins), OGTT ${LB.exp("CFRD OGTT FROM AGE 10 — CFF/ADA")}, liver ultrasound as needed, bone density in adults ${r(1)}.</li><li>Vaccines including yearly influenza ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected CF", [F.s("Meconium ileus · chronic wet cough · steatorrhoea · failure to thrive · salty skin"), F.a, F.s("Sweat chloride (≥ 48 h of age)"), F.a, F.b([["≥ 60", F.s("CF — confirm by 2nd test or 2 variants")], ["30–59", F.s("Intermediate — repeat + genetics")], ["≤ 29", F.s("CF unlikely")]]), F.a, F.e("CF team: airway clearance, enzymes, nutrition, modulator if eligible")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating repeated 'pneumonia' without asking about stools and growth", "Years of missed CF", "Ask about stools, weight, salty skin " + r(1)],
["Sweat test in the first 48 hours", "Unreliable result", "Test after 48 h, ideally 2–4 weeks " + r(1)],
["Very high enzyme doses", "Fibrosing colonopathy", "Dose by fat intake and weight " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Sweat chloride value consistent with CF?", "≥ 60 mmol/L (confirm with a second test or two CF-causing variants).")}
${qa("Intern/MO", "Newborn presentation in ~20%?", "Meconium ileus.")}
${qa("Registrar", "Which drug class works for ~90% of people with CF?", "CFTR modulators (elexacaftor/tezacaftor/ivacaftor).")}
${qa("Specialist", "Risk of excessive pancreatic enzyme doses?", "Fibrosing colonopathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cystic fibrosis. Sept 2025 (updated Mar 2026). <a href="https://www.merckmanuals.com/professional/pediatrics/cystic-fibrosis-cf/cystic-fibrosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no cystic fibrosis section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck cystic fibrosis", "<span class='pass'>Read</span>", "Updated Mar 2026"], ["Bhutan STG / NEML", "<span class='unv'>No section</span>", "Referral route and test access marked unverified"], ["CFRD screening age", "<span class='unv'>Not in source read</span>", "Marked"]], "qc")}` }
]
});
})();
