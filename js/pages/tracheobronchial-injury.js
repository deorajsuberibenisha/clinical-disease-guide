/* Tracheobronchial injury — NEW (batch N-380, 22 Dec 2026). Related: thoracic-trauma, pneumothorax-adult, penetrating-neck-injury, traumatic-aortic-injury, difficult-airway, tracheostomy-care, oesophageal-perforation, trauma-adult, laryngotracheal-stenosis, upper-airway-obstruction-adult. Sources (search summaries): Tracheobronchial injury reviews (ERS Review 2022 doi 10.1183/16000617.0126-2021; PMC7656380, PMC6435900, PMC4104740 — persistent pneumothorax despite drain, CT then bronchoscopy, delayed presentation with ET cuff, early repair, selective conservative care); persistent air leak review (JTD). Blunt vs penetrating sites, signs, fallen lung, airway strategy, conservative criteria, late stenosis recalled, marked. Calculator: tbicalc. */
registerPage({
id: "tracheobronchial-injury",
title: "Tracheobronchial injury",
subtitle: "Reviews (via search summary): persistent pneumothorax or massive air leak despite a chest drain strongly suggests airway injury; pneumomediastinum, subcutaneous emphysema and pneumothorax are typical; diagnosis by high suspicion, CT and then bronchoscopy (gold standard); delayed presentation when an endotracheal tube cuff covers the tear; early surgical repair is indicated, conservative management in selected (small, post-intubation) injuries; persistent leak in airway injury needs airway-directed evaluation. Recalled: blunt (most within 2.5 cm of carina, right main bronchus) or penetrating (cervical trachea); iatrogenic after intubation/tracheostomy; signs — dyspnoea, haemoptysis, stridor, hoarseness, extensive surgical emphysema, \"fallen lung sign\" (lung collapses away from hilum); airway — intubate over a bronchoscope, place tube beyond tear, avoid blind intubation that may complete a partial tear; lung isolation; small (< 2 cm, membranous, stable, no leak progression) may be managed conservatively; late presentation — bronchial stenosis, atelectasis;",
age: "Adults and children after chest/neck trauma or intubation", specs: ["surg","emerg","resp"],
keywords: ["tracheobronchial injury","tracheal injury","bronchial rupture","airway injury trauma","persistent air leak chest drain","fallen lung sign","surgical emphysema trauma","pneumomediastinum trauma","post-intubation tracheal tear","bronchoscopy trauma"],
related: ["thoracic-trauma","pneumothorax-adult","penetrating-neck-injury","traumatic-aortic-injury","difficult-airway","tracheostomy-care","oesophageal-perforation","trauma-adult","laryngotracheal-stenosis","upper-airway-obstruction-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tear of the trachea or a main bronchus after chest or neck trauma or a difficult intubation shows as rapidly spreading surgical emphysema, air in the mediastinum and a pneumothorax that keeps leaking or will not re-expand despite a chest drain; secure the airway carefully (ideally over a bronchoscope, with the tube beyond the tear), confirm with bronchoscopy, and refer for early surgical repair — small stable tears may heal without surgery.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Leak despite drain.</p></div>
<div><h4>Signs</h4><p>Emphysema, haemoptysis.</p></div>
<div><h4>CT</h4><p>Pneumomediastinum.</p></div>
<div><h4>Confirm</h4><p>Bronchoscopy.</p></div>
<div><h4>Airway</h4><p>Tube past tear.</p></div>
<div><h4>Treat</h4><p>Early repair.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bronchoscopy and thoracic surgery are available only at the national referral hospital; if a chest drain bubbles continuously with a non-expanding lung, add a second drain, avoid high-pressure ventilation and refer urgently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (under 1% of trauma) but often fatal before hospital; diagnosis often delayed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sudden airway compression against closed glottis, shear at carina, or direct penetration cause tears; air escapes into mediastinum/pleura.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria for conservative management.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dyspnoea, haemoptysis, hoarseness, stridor.</li><li>Extensive subcutaneous emphysema, pneumomediastinum (Hamman crunch).</li><li>Persistent large air leak, non-expanding lung.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Simple pneumothorax, oesophageal perforation, alveolar rupture (Macklin effect), laryngeal fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR/CT: pneumomediastinum, fallen lung sign, tube malposition.</li><li>Flexible bronchoscopy (diagnostic).</li><li>Exclude oesophageal injury (contrast study/endoscopy).</li></ul>
` },

{ id: "staging", title: "Airway tool", html: `
<p>Enter findings: the tool suggests the next step.</p>
<div class="calc" data-calc="tbicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway: awake/fibreoptic intubation, tube distal to tear; lung isolation.${r(1,2)}</li><li>Chest drains (may need two); low airway pressures.</li><li>Early operative repair (thoracotomy/cervical approach).</li><li>Selected small stable tears: conservative with monitoring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics if mediastinitis risk; analgesia; ${dr("ketamine")} for airway management when appropriate.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: compliant chest — injury without rib fractures.</li><li>Post-intubation: often posterior membranous tears.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Massive air leak, can't ventilate", "Lung isolation, theatre"],["Leak after difficult intubation", "Bronchoscopy, tube beyond tear"],["Atelectasis weeks after crash", "Bronchoscopy — missed bronchial rupture"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tension pneumothorax, mediastinitis, stenosis, lung collapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bronchoscopy for stenosis if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest drain with persistent leak", [F.s("CT, bronchoscopy"), F.a, F.d("Airway tear?"), F.b([["Yes", F.e("Secure airway past tear; repair")], ["No", F.e("Manage as parenchymal leak")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blind intubation", "Completes tear", "Fibreoptic guidance"],["High PEEP/pressures", "More leak", "Protective settings"],["Attributing leak to drain", "Missed injury", "Bronchoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Persistent air leak despite chest drain.")}
${qa("Intern/MO", "Diagnostic test?", "Bronchoscopy.")}
${qa("Specialist", "Radiological sign of bronchial transection?", "Fallen lung sign.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tracheobronchial injury, ERS Review 2022 (via search summary). <a href="https://publications.ersnet.org/content/errev/31/163/210126" target="_blank" rel="noopener">ERS</a></li>
<li id="ref-2">Tracheobronchial injury review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7656380/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, bronchoscopy, repair", "<span class='warn'>Search summary</span>", "Reviews"],["Site, airway strategy, conservative criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbicalc"]], "qc")}
` }
]
});
