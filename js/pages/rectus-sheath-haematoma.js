/* Rectus sheath haematoma — NEW (batch N-272, 22 Dec 2026). Related: doac-management, warfarin-inr-management, heparin-therapy, acute-abdomen-adult, abdominal-mass-adult, major-haemorrhage, abdominal-wall-pain, bleeding-adult, abdominal-compartment-syndrome, ventral-hernia-adult. Sources: no search run for this topic this batch — content recalled from Berná JD, et al. CT classification of rectus sheath haematoma (Abdom Imaging 1996), Cherry WB and Mueller PS. Rectus sheath hematoma review (Medicine 2006), Hatjipetrou A, et al. systematic review (Int J Surg 2015), anticoagulant reversal (ESC/ASH guidance), marked. Calculator: rshcalc. */
registerPage({
id: "rectus-sheath-haematoma",
title: "Rectus sheath haematoma",
subtitle: "Bleeding into the rectus sheath from rupture of the inferior or superior epigastric arteries or veins, or a tear in the rectus muscle. Uncommon, but increasingly seen with anticoagulation. It often mimics an acute abdomen or abdominal mass. Risk factors: anticoagulants (warfarin, DOACs, heparins, especially enoxaparin injected into the abdomen), antiplatelet drugs, older age, female sex, coughing (COPD, pneumonia, COVID-19), vomiting, straining, trauma, abdominal surgery or laparoscopic port sites, pregnancy, haemodialysis, CKD. Features: sudden abdominal pain and a tender, non-pulsatile mass in the abdominal wall, usually below the umbilicus and on one side. The mass does not cross the midline and remains palpable when the abdomen is tensed (Fothergill's sign). Bruising may appear later (Cullen or flank). Nausea, fever; hypotension and anaemia in large bleeds. Grading (Berná classification on CT): Type I: intramuscular, unilateral, small. Conservative; Type II: within muscle and between muscle and fascia, may be bilateral, no prevesical space. Usually conservative, often admitted; Type III: extends into the prevesical or peritoneal space, often with haemodynamic compromise. Needs admission, transfusion; higher mortality; Investigations: FBC (Hb), coagulation (INR, aPTT; anti-Xa if relevant), renal function, group and save. Ultrasound for initial screening; contrast CT abdomen (CT angiography if active extravasation) is the test of choice. Management: Most cases are conservative: rest, analgesia (paracetamol; avoid NSAIDs), ice, treat cough; Hold anticoagulants and antiplatelets; reverse if large or unstable (vitamin K plus prothrombin complex concentrate for warfarin; idarucizumab for dabigatran; andexanet or PCC for factor Xa inhibitors; protamine for heparin); transfuse; Active bleeding or instability: interventional radiology embolisation of the epigastric artery (first-line invasive option), or surgical evacuation and ligation; Restart anticoagulation when stable (usually after several days to weeks), balancing thrombosis risk; review the indication and dose; Complications: abdominal compartment syndrome, hypovolaemic shock, infection of the haematoma, AKI; Prevention: inject enoxaparin away from the umbilicus with correct technique; renal dose adjustment.",
age: "Adults (mostly older, on anticoagulation)", specs: ["surg","emerg","medicine"],
keywords: ["rectus sheath haematoma","abdominal wall haematoma anticoagulation","enoxaparin injection haematoma","inferior epigastric artery bleed","Fothergill sign","Berna classification CT","abdominal wall mass sudden pain","anticoagulant reversal bleeding","epigastric artery embolisation","cough induced rectus haematoma","DOAC bleeding abdominal","abdominal compartment syndrome haematoma"],
related: ["doac-management","warfarin-inr-management","heparin-therapy","acute-abdomen-adult","abdominal-mass-adult","major-haemorrhage","abdominal-wall-pain","bleeding-adult","abdominal-compartment-syndrome","ventral-hernia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden abdominal pain with a tender wall mass that stays palpable on tensing (Fothergill sign) in an anticoagulated or coughing patient = rectus sheath haematoma; confirm with CT (Berná type I–III), hold/reverse anticoagulants, analgesia and transfusion as needed; embolise the epigastric artery if actively bleeding or unstable; most settle conservatively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Anticoagulated.</p></div>
<div><h4>Sign</h4><p>Fothergill.</p></div>
<div><h4>Test</h4><p>CT.</p></div>
<div><h4>Grade</h4><p>Berná I–III.</p></div>
<div><h4>Bleeding</h4><p>Embolise.</p></div>
<div><h4>Most</h4><p>Conservative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With increasing warfarin use for AF and valve disease in Bhutan, think of rectus sheath haematoma in anticoagulated patients with sudden abdominal pain; check INR, Hb, and use CT at referral hospitals; vitamin K and FFP are available, PCC may be limited ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mimic of acute abdomen ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Epigastric vessel rupture; below the arcuate line no posterior sheath — blood can spread to prevesical space.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of anticoagulation restart.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, wall mass, bruising, shock in large bleeds.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acute abdomen, hernia, tumour, abscess, AAA rupture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hb, coagulation, CT (± angiography).</li></ul>
` },

{ id: "staging", title: "RSH severity tool", html: `
<p>Enter values: the tool grades severity and suggests management.</p>
<div class="calc" data-calc="rshcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative, reversal, embolisation, surgery.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_k")} + PCC (warfarin); ${dr("tranexamic_acid")} (selected); ${dr("paracetamol")}; avoid NSAIDs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: rare; ultrasound/MRI.</li><li>Dialysis: heparin exposure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mechanical valve, large RSH", "Reverse cautiously, early restart with haematology/cardiology"],["Type III with hypotension", "Resuscitate, CTA, embolise"],["Small type I on DOAC", "Hold 1–2 doses, analgesia, observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shock, compartment syndrome, AKI, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb monitoring; restart anticoagulation plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abdominal wall mass + pain on anticoagulant", [F.s("Hb, coag, CT"), F.a, F.d("Unstable / active bleed?"), F.b([["Yes", F.e("Reverse, transfuse, embolise")], ["No", F.e("Hold anticoagulant, analgesia, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Laparotomy for acute abdomen", "Unnecessary surgery", "CT first"],["NSAIDs for pain", "More bleeding", "Paracetamol"],["Never restarting anticoagulation", "Stroke/VTE", "Planned restart"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Fothergill sign?", "Mass stays palpable when abdominal muscles tensed.")}
${qa("Intern/MO", "Test of choice?", "CT abdomen.")}
${qa("Specialist", "Invasive first-line for active bleed?", "Epigastric artery embolisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Berná JD, et al. Rectus sheath hematoma: CT classification (1996) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/8661592/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Cherry WB, Mueller PS. Rectus sheath hematoma review (Medicine 2006) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/16862049/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Hatjipetrou A, et al. Rectus sheath hematoma systematic review (2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/25638734/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, classification, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "rshcalc"]], "qc")}
` }
]
});
