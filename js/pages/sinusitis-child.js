/* Acute bacterial sinusitis in children — NEW (batch N-263, 22 Dec 2026). Related: urti-child, rhinosinusitis-adult, orbital-cellulitis, allergic-rhinitis, adenoid-snoring-child, otitis-child, brain-abscess, meningitis-child, penicillin-allergy, amr-stewardship. Sources (search summaries): AAP Clinical practice guideline for the diagnosis and management of acute bacterial sinusitis in children aged 1 to 18 years (Wald et al., Pediatrics 2013; PubMed 23796742; AAFP summary 2014; AAP EQIPP flowchart): persistent (&gt; 10 days), worsening, or severe onset (≥ 39°C with purulent discharge ≥ 3 days); antibiotics or 3-day observation for persistent illness; amoxicillin ± clavulanate first line; no imaging to distinguish from viral URI; contrast CT for orbital/CNS complications; reassess at 72 h. Doses, duration, allergy alternatives and recurrent work-up recalled, marked. Calculator: sinuschildcalc. */
registerPage({
id: "sinusitis-child",
title: "Acute bacterial sinusitis in children",
subtitle: "Most colds include sinus inflammation and resolve within 10 days. Acute bacterial sinusitis (ABS) complicates about 5–10% of upper respiratory infections in children. Causes: Strep. pneumoniae, H. influenzae (non-typeable), Moraxella catarrhalis. Diagnosis (AAP 2013, ages 1–18): a clinical diagnosis with any of 3 patterns: Persistent: nasal discharge (any colour) and/or daytime cough for more than 10 days without improvement; Worsening: new or worse discharge, cough or fever after initial improvement (\"double sickening\"); Severe onset: fever of 39°C or more with purulent nasal discharge for at least 3 consecutive days; Imaging (X-ray, CT, MRI, ultrasound) should NOT be used to diagnose uncomplicated ABS. Use contrast CT (or MRI) only for suspected orbital or intracranial complications. Treatment: Severe or worsening: antibiotics; Persistent: antibiotics or observe for 3 more days (shared decision); Amoxicillin (with or without clavulanate) first line: standard 45 mg/kg/day or high-dose 80–90 mg/kg/day in 2 doses where resistance is common, under 2, daycare, or recent antibiotics. Co-amoxiclav if recent antibiotics or not improving. Duration: 10 days, or 7 days after symptoms resolve; Penicillin allergy (non-severe): cefuroxime or cefpodoxime; severe: specialist (levofloxacin in older children). Avoid azithromycin and co-trimoxazole (resistance); Reassess at 72 hours: worse or not improved, change or start antibiotics; Saline irrigation may help; decongestants and antihistamines are not recommended; intranasal steroids may help with allergic rhinitis; Complications (urgent): periorbital or orbital cellulitis (eyelid swelling, proptosis, painful or limited eye movement, reduced vision), subperiosteal abscess, meningitis, epidural or subdural empyema, brain abscess, cavernous sinus thrombosis, Pott's puffy tumour (frontal bone osteomyelitis in adolescents). Recurrent: consider allergic rhinitis, adenoid hypertrophy, immunodeficiency, cystic fibrosis, ciliary dyskinesia.",
age: "Children 1–18 years", specs: ["paeds","ent"],
keywords: ["acute bacterial sinusitis children","AAP 2013 sinusitis","persistent nasal discharge 10 days","double sickening","severe onset 39 degrees 3 days","high dose amoxicillin sinusitis","co-amoxiclav sinusitis child","no imaging uncomplicated sinusitis","orbital cellulitis complication","Pott puffy tumour","recurrent sinusitis child","observation 3 days sinusitis"],
related: ["urti-child","rhinosinusitis-adult","orbital-cellulitis","allergic-rhinitis","adenoid-snoring-child","otitis-child","brain-abscess","meningitis-child","penicillin-allergy","amr-stewardship"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Child with a cold: diagnose bacterial sinusitis only if discharge/cough persists &gt; 10 days, worsens after improving, or starts severely (≥ 39°C + purulent discharge ≥ 3 days); no imaging unless complications; amoxicillin (high-dose where resistance) or watchful waiting for persistent cases; reassess at 72 h; urgent CT for eye swelling, proptosis or neurological signs.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Persistent</h4><p>&gt; 10 days.</p></div>
<div><h4>Worsening</h4><p>Double sickening.</p></div>
<div><h4>Severe</h4><p>≥ 39°C × 3 d.</p></div>
<div><h4>Imaging</h4><p>Only complications.</p></div>
<div><h4>Drug</h4><p>Amoxicillin.</p></div>
<div><h4>Review</h4><p>72 hours.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Antibiotics are frequently given for simple colds in Bhutan — apply the 10-day rule; household smoke worsens nasal symptoms; refer eye swelling with sinusitis urgently for CT and IV antibiotics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly over-diagnosed; complications under-recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Viral URI → ostial obstruction → bacterial superinfection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Standard vs high-dose amoxicillin; duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nasal discharge, cough (worse lying), fever, halitosis, facial pain (older).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral URI, allergic rhinitis, adenoiditis, nasal foreign body (unilateral, foul).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None routine; contrast CT if complications.</li></ul>
` },

{ id: "staging", title: "Sinusitis decision tool", html: `
<p>Enter symptom days and fever: the tool applies the AAP criteria and doses.</p>
<div class="calc" data-calc="sinuschildcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotic or observe; reassess at 72 h.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amoxicillin")}; ${dr("coamoxiclav")}; ${dr("cefuroxime")} (non-severe allergy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>&lt; 1 year: guideline does not apply.</li><li>Immunodeficiency/CF: specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Discharge 12 days, mild", "Antibiotic or observe 3 days"],["Fever 39.5 + purulent discharge 4 days", "Severe — high-dose amoxicillin"],["Eyelid swelling + painful eye movement", "Orbital cellulitis — CT, IV antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Orbital cellulitis, intracranial abscess, meningitis, Pott's puffy tumour.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>72-hour review; ENT if recurrent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with URI", [F.s("> 10 days, worsening, or severe?"), F.a, F.d("Complication signs?"), F.b([["Yes", F.e("Contrast CT, IV antibiotics")], ["No", F.e("Amoxicillin or observe 3 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for green mucus day 4", "Resistance, side effects", "10-day rule"],["Sinus X-ray", "Non-diagnostic", "Clinical diagnosis"],["Azithromycin first line", "Resistance", "Amoxicillin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Persistent definition?", "&gt; 10 days without improvement.")}
${qa("Intern/MO", "First-line antibiotic?", "Amoxicillin ± clavulanate.")}
${qa("Specialist", "When image?", "Suspected orbital/CNS complications.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wald ER, et al. AAP acute bacterial sinusitis guideline (Pediatrics 2013) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23796742/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAFP summary of AAP sinusitis guideline (2014) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2014/0415/p676.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">AAP EQIPP acute bacterial sinusitis flowchart (via search summary). <a href="https://eqipp.aap.org/File%20Library/Courses/Antibiotics/FlowchartABS.pdf" target="_blank" rel="noopener">AAP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria, imaging, first-line, 72 h", "<span class='warn'>Search summary</span>", "AAP 2013"],["Doses, duration, allergy, recurrent", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sinuschildcalc"]], "qc")}
` }
]
});
