/* Foreign body aspiration (airway foreign body) — NEW (batch N-200, 22 Dec 2026). Related: ent-foreignbody, swallowed-foreign-body, croup-child, asthma-child, pneumonia-child, chronic-wet-cough-child, arrest-adult, epiglottitis, bronchiectasis-adult, aspiration-pneumonia. Sources (search summaries): Paediatric FBA reviews and series (PMC7526158; PMC7903518; PMC9716988; PubMed 16034756; PMC11329447; PMC4575674; StatPearls NBK531480; WIMJ Sharma; PubMed 29226187 emergency rigid bronchoscopy; PMC3136687): normal CXR in 35–40%; translucent objects often undetected; bronchoscopy mandatory if choking witnessed even if exam/CXR normal; 45.2% with positive history but normal exam/imaging had FB; doubtful history yield 9.5%; rigid bronchoscopy method of choice with possible failures; no universal standard of care; negative bronchoscopy especially radiolucent organic FB; choking history, wheeze, diminished air entry, respiratory distress increase yield (&lt; 5 years, 2024). Age peak 1–3, nuts commonest, expiratory/decubitus films, CT virtual bronchoscopy, BLS choking algorithm, button battery urgency, prevention (no nuts under 5) recalled, marked. Calculator: fbacheck. */
registerPage({
id: "foreign-body-aspiration",
title: "Foreign body aspiration (airway foreign body)",
subtitle: "Inhaled foreign bodies mainly affect children aged 1–3 years, typically with nuts, seeds, beans, toy parts or button batteries. Adults affected are usually older people or those with impaired swallowing, intoxication or dental procedures. A witnessed choking episode followed by cough, wheeze or stridor is the most important clue, even if symptoms then settle. Unilateral wheeze, reduced air entry or recurrent pneumonia in the same lobe suggests a retained object. Chest X-ray is normal in 35–40% because most organic objects are radiolucent. Look for obstructive hyperinflation (inspiratory/expiratory or decubitus films), atelectasis or consolidation. A positive history mandates rigid bronchoscopy under general anaesthesia, the diagnostic and therapeutic standard, even when examination and X-ray are normal. In complete obstruction use basic life support choking algorithms (back blows and chest thrusts in infants, abdominal thrusts in older children and adults).",
age: "Children 1–3 years mainly; older adults", specs: ["paeds","ent","emerg","resp"],
keywords: ["foreign body aspiration","inhaled foreign body","choking child","peanut aspiration","rigid bronchoscopy","unilateral wheeze","obstructive hyperinflation","back blows chest thrusts","Heimlich manoeuvre","airway obstruction child","recurrent pneumonia same lobe","radiolucent foreign body"],
related: ["ent-foreignbody","croup-child","asthma-child","pneumonia-child","chronic-wet-cough-child","arrest-adult","epiglottitis","bronchiectasis-adult","aspiration-pneumonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CXR normal in 35–40%;${r(1,2)} witnessed choking → bronchoscopy even if exam and CXR normal;${r(3)} rigid bronchoscopy is the method of choice.${r(4)}</p>
<div class="glance">
<div><h4>Age</h4><p>1–3 years.</p></div>
<div><h4>Clue</h4><p>Choking episode.</p></div>
<div><h4>Signs</h4><p>Unilateral wheeze.</p></div>
<div><h4>CXR</h4><p>Often normal.</p></div>
<div><h4>Do</h4><p>Rigid bronchoscopy.</p></div>
<div><h4>Prevent</h4><p>No nuts &lt; 5.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Common objects are peanuts, beans, maize and doma (areca) pieces; rigid bronchoscopy is available at JDWNRH ENT/anaesthesia — refer urgently with oxygen, keeping the child calm in a position of comfort ${LB.loc()}. Teach families not to give whole nuts or hard foods to under-5s ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Important cause of accidental death in young children ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Objects usually lodge in the right main bronchus (adults/older children); ball-valve effect causes hyperinflation; organic matter causes inflammation and granulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Flexible vs rigid bronchoscopy for diagnosis; CT in doubtful cases.${r(4,5)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden choking/cough, then wheeze, stridor, unilateral reduced breath sounds; delayed: chronic cough, recurrent pneumonia, haemoptysis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma, croup, bronchiolitis, pneumonia, oesophageal foreign body, anaphylaxis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR (inspiratory/expiratory or lateral decubitus); radio-opaque objects visible.</li><li>CT/virtual bronchoscopy in uncertain stable cases.</li><li>Rigid bronchoscopy for diagnosis and removal.</li></ul>
` },

{ id: "staging", title: "FBA check", html: `
<p>Tick findings: the tool advises on bronchoscopy.</p>
<div class="calc" data-calc="fbacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complete obstruction: BLS choking algorithm; CPR if unconscious.</li><li>Partial obstruction, coughing: encourage cough, do not blind finger sweep, oxygen, urgent transfer.</li><li>Rigid bronchoscopy under GA by experienced team.${r(4)}</li><li>Post-removal: antibiotics/steroids if inflammation; repeat bronchoscopy if fragments.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("dexamethasone")}; ${dr("coamoxiclav")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: often missed; flexible bronchoscopy may suffice.</li><li>Button battery: emergency removal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Choked on peanut, now well, CXR normal", "Bronchoscopy"],["Recurrent right lower lobe pneumonia in toddler", "Consider retained FB"],["Silent, cyanosed child", "Back blows/chest thrusts, then CPR"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Asphyxia, pneumonia, bronchiectasis, pneumothorax, granulation tissue.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after removal; prevention advice.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Choking history", [F.s("Assess airway"), F.a, F.d("Complete obstruction?"), F.b([["Yes", F.e("BLS choking manoeuvres")], ["No", F.e("CXR; rigid bronchoscopy if history positive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal CXR reassures", "Missed FB", "History decides"],["Treating as asthma", "Delay", "Unilateral signs"],["Blind finger sweep", "Pushes object deeper", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest age?", "1–3 years.")}
${qa("Intern/MO", "Is a normal CXR reassuring?", "No — 35–40% are normal.")}
${qa("Specialist", "Definitive procedure?", "Rigid bronchoscopy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric foreign body aspiration review (PMC7526158) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7526158" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. Foreign body aspiration (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK531480" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">FBA history and bronchoscopy (PubMed 16034756) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16034756/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-4">FBA rigid bronchoscopy review (PMC9716988) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9716988" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-5">Emergency rigid bronchoscopy in children (PubMed 29226187) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29226187/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Normal CXR rate, history-driven bronchoscopy, rigid standard", "<span class='warn'>Search summary</span>", "Reviews/series"],["BLS manoeuvres, objects", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fbacheck"]], "qc")}
` }
]
});
