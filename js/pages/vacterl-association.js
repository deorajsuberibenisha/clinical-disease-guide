/* VACTERL association — NEW (batch N-419, 22 Dec 2026). Related: oesophageal-atresia-child, anorectal-child, chd-child, congenital-kidney-anomalies, congenital-hand-differences, scoliosis, charge-syndrome, trisomy-13-18, genetic-counselling, neural-tube-defects. Sources (search summaries): Solomon reviews (PMC3943871, PMC3169446 — ≥ 3 features, evaluation, imaging); EUROCAT spectrum study 2019 (PubMed 31499513 — subtypes); PMC10249417 (echo recommendation); Orphanet J Rare Dis 2011 6:56; UNSW embryology; Lecturio; NORD. Incidence, differential (Fanconi, CHARGE etc.), component frequencies, newborn checks, staged surgery, long-term issues, prognosis recalled, marked. Calculator: vaccalc. */
registerPage({
id: "vacterl-association",
title: "VACTERL association",
subtitle: "Reviews and EUROCAT (via search summary): no firm consensus; most require ≥ 3 component features (vertebral, anal atresia, cardiac, tracheo-oesophageal fistula/oesophageal atresia, renal, limb) with no alternative explanation; EUROCAT 2019 — strict, VACTERL-like and VACTERL-plus subtypes; incidence uncertain due to differing criteria; evaluation — renal ultrasound (VCUG if renal anomaly), echocardiogram (strongly recommended), spinal imaging (MRI most sensitive; ultrasound adequate screening up to ~3 months), limb X-rays for radial dysplasia; finding one feature should prompt search for others. Recalled: ~1 in 10,000–40,000; mostly sporadic, diagnosis of exclusion; differentials — Fanconi anaemia (VACTERL-H with hydrocephalus; radial ray — chromosome breakage test), CHARGE, 22q11, trisomy 18, Feingold, Townes–Brocks, maternal diabetes; frequencies — vertebral ~60–80%, cardiac ~40–80%, TOF ~50–80%, renal ~50–80%, limb ~40–50%, anal ~55–90%; usually normal intelligence; immediate newborn checks — pass NG tube (coil on X-ray = OA), inspect anus, check limbs/thumbs, urine output; surgery staged (TOF repair, colostomy/PSARP, cardiac); long-term — scoliosis, CKD, tethered cord, feeding/GORD, tracheomalacia; survival improved, mortality mainly cardiac/renal.",
age: "Neonates and children", specs: ["paeds","neo","surg"],
keywords: ["vacterl association","vater association","vertebral anal cardiac tracheoesophageal renal limb","multiple congenital anomalies newborn","oesophageal atresia with anal atresia","radial ray anomaly newborn","vacterl-h","fanconi anaemia radial"],
related: ["oesophageal-atresia-child","anorectal-child","chd-child","congenital-kidney-anomalies","congenital-hand-differences","scoliosis","charge-syndrome","trisomy-13-18","genetic-counselling","neural-tube-defects"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When a newborn has one of the VACTERL features — vertebral defect, anal atresia, cardiac defect, tracheo-oesophageal fistula/oesophageal atresia, renal anomaly or limb (radial/thumb) defect — look actively for the others; three or more without another explanation makes VACTERL association; pass a nasogastric tube, inspect the anus, examine thumbs, and arrange echo, renal ultrasound, spinal imaging and limb X-rays; exclude Fanconi anaemia (chromosome breakage) when radial anomalies are present; intelligence is usually normal.${r(1,2)}</p>
<div class="glance">
<div><h4>Rule</h4><p>≥ 3 features.</p></div>
<div><h4>Echo</h4><p>All.</p></div>
<div><h4>Kidneys</h4><p>Ultrasound.</p></div>
<div><h4>Spine</h4><p>US &lt; 3 mo.</p></div>
<div><h4>Radial</h4><p>Fanconi test.</p></div>
<div><h4>IQ</h4><p>Usually normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a newborn with oesophageal or anal atresia should be screened for other VACTERL anomalies at JDWNRH (echo, renal and spinal ultrasound, limb X-rays) before surgery; complex cardiac repair may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000–40,000 births; diagnosis of exclusion (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-random co-occurrence of mesodermal defects in early embryogenesis; mostly sporadic, multifactorial, with maternal diabetes as a risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Number of features required; inclusion of subtypes.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Vertebral segmentation defects, hemivertebrae.</li><li>Anal atresia; OA/TOF (drooling, NG coil).</li><li>Cardiac (VSD etc.), renal (agenesis, dysplasia, VUR).</li><li>Radial aplasia, absent/hypoplastic thumb.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Fanconi anaemia", "Radial ray, pigment, chromosome breakage"],["CHARGE", "Coloboma, choanal atresia"],["22q11 deletion", "Hypocalcaemia, conotruncal"],["Trisomy 18", "Clenched hands, IUGR, karyotype"],["Townes–Brocks", "Ear anomalies, triphalangeal thumb"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo; renal ultrasound (VCUG if abnormal).</li><li>Spinal ultrasound/MRI; whole-spine X-ray.</li><li>Limb X-rays; chromosome breakage if radial; microarray.</li></ul>
` },

{ id: "staging", title: "VACTERL tool", html: `
<p>Tick features: the tool counts components and suggests work-up.</p>
<div class="calc" data-calc="vaccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stabilise; NG Replogle for OA; no feeds until assessed.${r(1,2)}</li><li>Staged surgery by urgency: TOF, anorectal (colostomy/PSARP), cardiac.</li><li>Renal protection; orthopaedic and hand surgery later.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>UTI prophylaxis if VUR (${dr("cotrimoxazole")}); antibiotics perioperatively.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infant of diabetic mother: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["OA + duct-dependent heart", "Cardiology before surgery"],["Single kidney + VUR", "Prophylaxis, nephrology"],["Radial anomaly + cytopenia", "Fanconi anaemia — haematology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scoliosis, CKD, tethered cord, GORD, tracheomalacia, constipation/incontinence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Multidisciplinary; renal function, spine and growth.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with one VACTERL feature", [F.s("Screen all components"), F.a, F.d("≥ 3 features?"), F.b([["Yes", F.e("VACTERL: exclude Fanconi/others, MDT")], ["No", F.e("Treat anomaly, genetics if needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No echo before surgery", "Anaesthetic risk", "Echo all"],["Missing Fanconi", "Later marrow failure", "Breakage test with radial defects"],["No spinal imaging", "Tethered cord missed", "Spinal ultrasound early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does VACTERL stand for?", "Vertebral, Anal, Cardiac, TE fistula, Renal, Limb.")}
${qa("Intern/MO", "How many features needed?", "At least three.")}
${qa("Specialist", "Key exclusion with radial anomaly?", "Fanconi anaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Solomon BD. VACTERL/VATER association review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3943871" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Spectrum of anomalies in VACTERL: EUROCAT (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31499513/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, evaluation imaging", "<span class='warn'>Search summary</span>", "Reviews/EUROCAT"],["Frequencies, differential, long-term", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vaccalc"]], "qc")}
` }
]
});
