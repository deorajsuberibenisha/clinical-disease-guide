/* Calcific tendinopathy (calcific tendinitis of the shoulder) — NEW (batch N-326, 22 Dec 2026). Related: rotator-cuff-disorders, shoulder-adult, cppd-pseudogout, gout-adult, bursitis, hand-elbow-tendinopathy, hip-pain-adult-approach, neckpain-adult, heterotopic-ossification, diffuse-idiopathic-skeletal-hyperostosis. Sources (search summaries): Network meta-analysis of non-operative treatments for rotator cuff calcific tendinopathy (PubMed 27554465 — barbotage preferred, fewer adverse events; barbotage + ESWT better than ESWT); meta-analysis of RCTs (PMC6539165 — lavage likely better than ESWT or steroid, low-quality); Simpson 2020 systematic review (J Rehabil Med — methodological concerns); NICE IPG742 overview (conservative first; steroid, lavage/barbotage, surgery); Keele CAT (ESWT/barbotage safe, limited effectiveness); high-energy ESWT/needling review (PubMed 26382637). Epidemiology, phases, imaging, other sites recalled, marked. Calculator: calctcalc. */
registerPage({
id: "calcific-tendinopathy",
title: "Calcific tendinopathy (calcific tendinitis of the shoulder)",
subtitle: "Hydroxyapatite (basic calcium phosphate) deposits in tendons, most often supraspinatus, in adults aged 30–60 (recalled). Recalled course: Formative phase: chronic ache and impingement; Resorptive phase: severe acute pain that often wakes the patient, with a fluffy deposit; Often self-resolving; Treatment (via search summary): Conservative care first (analgesia, NSAIDs, physio), then subacromial steroid injection, ultrasound-guided lavage (barbotage) or ESWT; Network meta-analysis favours barbotage (fewer adverse events, better pain and deposit reduction); Overall evidence is of low quality; Arthroscopic removal for refractory cases; Recalled: X-ray and ultrasound confirm; exclude infection or gout in acute hot joints; also occurs at the hip (gluteal tendons), the longus colli (acute neck pain and odynophagia) and the hands.",
age: "Adults (30–60); women", specs: ["ortho","rheum","rehab"],
keywords: ["calcific tendinopathy","calcific tendinitis shoulder","supraspinatus calcification","hydroxyapatite deposition","basic calcium phosphate","resorptive phase acute shoulder pain","ultrasound guided barbotage","lavage needling","extracorporeal shockwave therapy","subacromial steroid injection","longus colli calcific tendinitis","arthroscopic calcium removal"],
related: ["rotator-cuff-disorders","shoulder-adult","cppd-pseudogout","gout-adult","bursitis","hand-elbow-tendinopathy","hip-pain-adult-approach","neckpain-adult","heterotopic-ossification","diffuse-idiopathic-skeletal-hyperostosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden severe shoulder pain in a 30–60-year-old, or chronic impingement-type pain, with a calcium deposit in the rotator cuff on X-ray or ultrasound is calcific tendinopathy — exclude infection and crystal arthritis, give analgesia, NSAIDs and physiotherapy, then offer subacromial steroid injection, ultrasound-guided barbotage (best supported) or shockwave therapy, and surgery only for refractory cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Supraspinatus.</p></div>
<div><h4>Crystal</h4><p>Hydroxyapatite.</p></div>
<div><h4>Acute</h4><p>Resorptive pain.</p></div>
<div><h4>First</h4><p>NSAID, physio.</p></div>
<div><h4>Then</h4><p>Barbotage.</p></div>
<div><h4>Or</h4><p>ESWT, steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, X-ray and ultrasound are available at regional hospitals; ultrasound-guided injection can be done at JDWNRH; barbotage and ESWT availability varies ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Calcification in 3–20% of shoulders; many asymptomatic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cell-mediated calcification of tendon; resorption causes inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best second-line procedure.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Acute severe pain, reduced movement, night pain, painful arc.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Septic arthritis, gout/CPPD, rotator cuff tear, frozen shoulder, referred neck pain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Shoulder X-ray (AP rotations), ultrasound; CRP/aspiration if hot joint.</li></ul>
` },

{ id: "staging", title: "Calcific tendinopathy tool", html: `
<p>Enter details: the tool suggests a step.</p>
<div class="calc" data-calc="calctcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise; barbotage preferred procedure.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diclofenac")}; ${dr("ibuprofen")}; ${dr("methylprednisolone")} (injection).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: steroid raises glucose transiently.</li><li>Longus colli: CT shows prevertebral calcification; NSAIDs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hot, febrile shoulder", "Aspirate to exclude sepsis"],["6 months failed physio + injection", "Barbotage/ESWT"],["Acute neck pain, odynophagia", "Consider longus colli tendinitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Frozen shoulder, bursitis, persistent pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 weeks after each step.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Shoulder pain + cuff calcification", [F.s("Exclude sepsis/crystal"), F.a, F.d("Improving with conservative care?"), F.b([["Yes", F.e("Continue physio")], ["No", F.e("Barbotage / ESWT / steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Surgery early", "Unneeded", "Stepwise"],["Missing septic joint", "Joint destruction", "Aspirate"],["Treating incidental calcification", "Overtreatment", "Correlate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Crystal?", "Hydroxyapatite.")}
${qa("Intern/MO", "Commonest tendon?", "Supraspinatus.")}
${qa("Specialist", "Preferred procedure?", "US-guided barbotage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NMA non-operative treatments calcific tendinopathy (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27554465/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Lavage meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6539165/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NICE IPG742 overview (via search summary). <a href="https://www.nice.org.uk/guidance/IPG742/documents/overview" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatments", "<span class='warn'>Search summary</span>", "NMA/NICE"],["Phases, sites", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "calctcalc"]], "qc")}
` }
]
});
