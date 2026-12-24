/* Lymphadenopathy in children: approach — NEW (batch N-354, 22 Dec 2026). Related: tb-lymphadenitis, cat-scratch-disease, kawasaki-child, infectious-mononucleosis, acute-lymphoblastic-leukaemia, hodgkin-lymphoma, lymphnode-adult, neck-lump-adult, hiv-child, petechial-rash-child. Sources (search summaries): AMBOSS Cervical lymphadenopathy in children (> 1 cm definition; red flags > 2 cm/rapid, hard/fixed/matted, generalised, > 4 weeks, age ≥ 8; biopsy > 4 weeks unresponsive or red flags; excision when lymphoma suspected); Pediatrics in Review 2008 evaluation and management of lymphadenopathy (supraclavicular up to 75% malignancy; excision gold standard); AAFP FPIN 2008 (> 2 cm malignancy concern; > 3 cm bacterial); Akron Children's pathway; Arch Dis Child Educ Pract (limited evidence; arbitrary 4 weeks). Bacterial adenitis treatment, differential, no steroids before film recalled, marked. Calculator: lnchildcalc. */
registerPage({
id: "lymphadenopathy-child",
title: "Lymphadenopathy in children: approach",
subtitle: "Palpable nodes are common in children, and most are reactive to viral infection (via search summary). Red flags (via search summary): Supraclavicular node (malignancy in up to 75%); Larger than 2 cm or rapidly growing; Hard, fixed or matted; Generalised; Lasting more than 4 weeks; B symptoms; Age 8 or older; Biopsy (excision preferred): for unclear cause after more than 4 weeks despite antibiotics, or for red flags. Recalled: Bacterial adenitis: acute, tender, unilateral, over 3 cm — co-amoxiclav; Also consider TB, cat scratch disease, Kawasaki disease, EBV; FBC and film before steroids (they mask leukaemia or lymphoma);",
age: "Children and adolescents", specs: ["paeds","id","onc"],
keywords: ["lymphadenopathy child","cervical lymphadenitis","supraclavicular node","reactive lymph nodes","node biopsy indications","bacterial adenitis","tuberculous lymphadenitis","cat scratch disease","Kawasaki","EBV glandular fever","lymphoma child","B symptoms"],
related: ["tb-lymphadenitis","cat-scratch-disease","kawasaki-child","infectious-mononucleosis","acute-lymphoblastic-leukaemia","hodgkin-lymphoma","lymphnode-adult","neck-lump-adult","hiv-child","petechial-rash-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most enlarged nodes in children are reactive to viral infections and settle within weeks: treat acute tender unilateral neck swelling as bacterial adenitis (co-amoxiclav), think of EBV, TB, cat scratch and Kawasaki disease, but get an FBC and blood film and refer for imaging and excision biopsy if a node is supraclavicular, larger than 2 cm and growing, hard, fixed or matted, generalised, persists beyond 4 weeks, or comes with fever, night sweats or weight loss — and never give steroids before a diagnosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Usual</h4><p>Reactive.</p></div>
<div><h4>Red flag</h4><p>Supraclavicular.</p></div>
<div><h4>Size</h4><p>&gt;2 cm growing.</p></div>
<div><h4>Time</h4><p>&gt;4 weeks.</p></div>
<div><h4>Test</h4><p>FBC, film.</p></div>
<div><h4>Avoid</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, tuberculous lymphadenitis is common — FNAC with GeneXpert is a practical early test for persistent neck nodes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Palpable small nodes are normal in children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reactive hyperplasia, infection, infiltration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size and duration thresholds.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Location, size, tenderness, consistency, systemic symptoms, hepatosplenomegaly.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reactive, bacterial, TB/NTM, EBV/CMV, cat scratch, Kawasaki, leukaemia, lymphoma, HIV.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, CRP, EBV serology, TB tests, HIV; ultrasound; chest X-ray; biopsy.</li></ul>
` },

{ id: "staging", title: "Lymph node tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="lnchildcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe, treat infection, or biopsy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("coamoxiclav")} for bacterial adenitis; ${dr("azithromycin")} for severe cat scratch disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants under 3 months with nodes: more concern.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mediastinal mass on CXR", "Urgent oncology; airway risk"],["Fever > 5 days, conjunctivitis", "Kawasaki"],["Violaceous painless node, toddler", "Non-tuberculous mycobacteria"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Abscess, sinus formation, delayed cancer diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 2–4 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Enlarged node in child", [F.s("Red flags?"), F.a, F.d("Any red flag?"), F.b([["Yes", F.e("FBC, film, CXR, biopsy")], ["No", F.e("Observe 2–4 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids before diagnosis", "Masks lymphoma", "Avoid"],["Repeated antibiotics", "Delay", "Biopsy if persistent"],["Ignoring supraclavicular", "Missed cancer", "Always investigate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Reactive viral.")}
${qa("Intern/MO", "Highest-risk site?", "Supraclavicular.")}
${qa("Specialist", "Preferred biopsy?", "Excision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Evaluation of lymphadenopathy in children (via search summary). <a href="https://renaissance.stonybrookmedicine.edu/sites/default/files/evalluation%20and%20management%20of%20lymphadenopathy%20in%20children%202008.pdf" target="_blank" rel="noopener">Pediatr Rev</a></li>
<li id="ref-2">AAFP FPIN lymphadenopathy (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2008/1101/p1097.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Lymph node biopsy in children (via search summary). <a href="https://ep.bmj.com/node/140272" target="_blank" rel="noopener">BMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red flags, biopsy", "<span class='warn'>Search summary</span>", "Reviews"],["Infections, steroids", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lnchildcalc"]], "qc")}
` }
]
});
