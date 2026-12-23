/* CT head interpretation for clinicians — NEW (batch N-217, 22 Dec 2026). Related: headinjury-adult, headinjury-child, stroke-adult, sah-adult, intracerebral-haemorrhage, normal-pressure-hydrocephalus, brain-tumour-adult, chest-xray-interpretation, imaging-radiation-safety, brain-abscess. Sources (search summaries): Emergency CT head interpretation resources (Br J Hosp Med 2019 hmed.2019.80.11.c156; SAEM CDEM M3 curriculum brain imaging; PMC7808021; IUMS Interpretation of Emergency Head CT; PubMed 21093681 head CT interpretation in trauma primer; LITFL CT head interpretation; PubMed 28882376 structured template study; Radiopaedia "Blood Can Be Very Bad"): mnemonic Blood, Cisterns, Brain, Ventricles, Bone for systematic reading; Monro–Kellie fixed box; acute haemorrhage hyperdense; review brain, bone, soft tissue windows, outside to in; trauma primer focuses on surgical findings; structured template increased trainee accuracy and reduced missed critical diagnoses; CVA may show normal CT, oedema beginning at 6–12 h. Haematoma shapes, early ischaemic signs, ASPECTS, midline shift, SAH sensitivity recalled, marked. Calculator: ctheadcalc. */
registerPage({
id: "ct-head-interpretation",
title: "CT head interpretation for clinicians",
subtitle: "Non-contrast CT head is the first-line emergency brain scan for head injury, suspected stroke, thunderclap headache, reduced consciousness, seizures and suspected raised ICP. Use a systematic approach, e.g. \"Blood Can Be Very Bad\" (Blood, Cisterns, Brain, Ventricles, Bone), and review brain, subdural and bone windows. Blood: acute blood is hyperdense (bright). Extradural is lens-shaped (biconvex), does not cross sutures and is often arterial (middle meningeal artery with temporal fracture). Subdural is crescentic, crosses sutures and stops at the dural reflections; acute is bright, subacute isodense (easily missed), chronic dark. Subarachnoid blood is in the sulci, Sylvian fissures and basal cisterns. Intraparenchymal haemorrhage; intraventricular blood; Cisterns: effacement of the basal cisterns suggests raised ICP or herniation; Brain: grey–white differentiation and symmetry. Early ischaemic signs: loss of the insular ribbon, lentiform obscuration, sulcal effacement, hyperdense MCA sign. ASPECTS scores the MCA territory out of 10. Look for oedema, mass, midline shift (> 5 mm significant) and pneumocephalus; Ventricles: size (hydrocephalus with dilated temporal horns), compression, blood; Bone: fractures (skull base, depressed), sinus opacification, scalp swelling; CT can be normal early in stroke (changes evolve over 6–12 hours). CT within 6 hours of thunderclap headache is highly sensitive for subarachnoid haemorrhage. Use the Canadian CT head rule or NICE criteria for trauma. A structured template improves trainee accuracy. Always have the final report from a radiologist.",
age: "All ages", specs: ["emerg","neuro","surg"],
keywords: ["CT head interpretation","CT brain reading","blood can be very bad","extradural haematoma","subdural haematoma","subarachnoid haemorrhage CT","early ischaemic signs","ASPECTS","midline shift","hydrocephalus CT","skull fracture CT","hyperdense MCA sign"],
related: ["headinjury-adult","headinjury-child","stroke-adult","sah-adult","intracerebral-haemorrhage","normal-pressure-hydrocephalus","brain-tumour-adult","chest-xray-interpretation","imaging-radiation-safety","brain-abscess"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Read systematically — Blood, Cisterns, Brain, Ventricles, Bone; use brain, bone and soft tissue windows; acute blood is bright; early stroke CT can be normal (oedema from 6–12 h); structured templates reduce missed findings.${r(1,2,3)}</p>
<div class="glance">
<div><h4>B</h4><p>Blood.</p></div>
<div><h4>C</h4><p>Cisterns.</p></div>
<div><h4>B</h4><p>Brain.</p></div>
<div><h4>V</h4><p>Ventricles.</p></div>
<div><h4>B</h4><p>Bone.</p></div>
<div><h4>Windows</h4><p>Brain, bone, subdural.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT is available at JDWNRH and regional referral hospitals with teleradiology support — clinicians often make the first read at night; send images for formal reporting and discuss neurosurgical findings early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Systematic reading reduces missed critical findings ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Monro–Kellie: fixed skull volume — mass lesions raise ICP and cause herniation.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mnemonics vary; principles constant.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications: head injury criteria, focal deficit, thunderclap headache, GCS drop.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hyperdense: blood, calcification, contrast. Hypodense: infarct, oedema, CSF, fat, air.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Non-contrast CT; CTA for stroke/SAH; contrast CT/MRI for masses.</li><li>Radiologist report.</li></ul>
` },

{ id: "staging", title: "CT head tool", html: `
<p>Tick findings: the tool suggests urgent actions.</p>
<div class="calc" data-calc="ctheadcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Act on critical findings: neurosurgery, stroke team.</li><li>Reverse anticoagulation for haemorrhage.</li><li>Raised ICP measures.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("vitamin_k")}; ${dr("mannitol")}; ${dr("levetiracetam")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: minimise radiation (PECARN).</li><li>Older/anticoagulated: low threshold to scan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isodense subdural", "Look for effaced sulci, shift"],["Normal CT, sudden headache &gt; 6 h", "LP for xanthochromia/CTA"],["Temporal fracture, lucid interval", "Extradural — urgent neurosurgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed diagnosis; radiation exposure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat CT if deterioration.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CT head", [F.s("Blood → Cisterns → Brain → Ventricles → Bone"), F.a, F.d("Critical finding?"), F.b([["Yes", F.e("Neurosurgery/stroke team")], ["No", F.e("Radiologist report, clinical correlation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only brain window", "Missed fracture/subdural", "Use all windows"],["Normal early stroke CT reassures", "Missed infarct", "Clinical + CTA"],["Missing isodense subdural", "Delayed surgery", "Check symmetry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lens-shaped bleed?", "Extradural.")}
${qa("Intern/MO", "Crescent crossing sutures?", "Subdural.")}
${qa("Specialist", "ASPECTS max?", "10.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LITFL. CT head interpretation (via search summary). <a href="https://litfl.com/ct-head-interpretation/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-2">Radiopaedia. Blood Can Be Very Bad mnemonic (via search summary). <a href="https://radiopaedia.org/articles/21630" target="_blank" rel="noopener">Radiopaedia</a></li>
<li id="ref-3">Structured template improves CT brain interpretation in trauma (PubMed 28882376) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28882376/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mnemonic, windows, hyperdense blood, early stroke CT, template", "<span class='warn'>Search summary</span>", "LITFL/Radiopaedia/SAEM"],["Haematoma shapes, ischaemic signs, ASPECTS", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ctheadcalc"]], "qc")}
` }
]
});
