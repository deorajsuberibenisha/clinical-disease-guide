/* Haemothorax — NEW (batch N-370, 22 Dec 2026). Related: thoracic-trauma, trauma-adult, pneumothorax-adult, pleural-procedures, pleural-effusion-adult, chest-xray-interpretation, transfusion-adult, rib-fractures, thoracic-endometriosis-syndrome, doac-management. Sources (search summaries): Trauma reviews PMC6389558, PMC7310264, PMC7790482 (ATLS 28–32 Fr; Inaba 2012; EAST small-bore conditional); BestBets "Does size matter? Chest drains in haemothorax"; Scand J Trauma 2020 small vs large bore for delayed haemothorax. Massive haemothorax thresholds, thoracotomy, VATS timing, causes, haematocrit criterion recalled, marked. Calculator: htxcalc. */
registerPage({
id: "haemothorax",
title: "Haemothorax",
subtitle: "ATLS now recommends 28–32 Fr chest drains (down from 36–40); 28–32 vs 36–40 Fr showed no difference in output, complications or retained haemothorax (Inaba 2012); trials found small percutaneous 14 Fr catheters drain as well as ≥ 28 Fr in stable patients (EAST conditional support with ultrasound guidance); no consensus on size (via search summary). Recalled: massive haemothorax = > 1,500 mL immediately or > 200 mL/h for 2–4 h → thoracotomy; retained haemothorax → VATS within 3–7 days; causes — trauma, iatrogenic (line, biopsy, drain), malignancy, anticoagulation, ruptured aortic aneurysm, catamenial; diagnosis — ultrasound eFAST, CXR (erect), CT; pleural fluid haematocrit > 50% of blood haematocrit;",
age: "All ages (mostly trauma)", specs: ["surg","emerg","resp"],
keywords: ["haemothorax","hemothorax","blood in pleural space","massive haemothorax","chest drain trauma","retained haemothorax","VATS haemothorax","pleural fluid haematocrit","tube thoracostomy","eFAST chest"],
related: ["thoracic-trauma","trauma-adult","pneumothorax-adult","pleural-procedures","pleural-effusion-adult","chest-xray-interpretation","transfusion-adult","rib-fractures","thoracic-endometriosis-syndrome","doac-management"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Blood in the pleural space, usually from chest trauma, shows as dullness and reduced breath sounds with shock and breathlessness; confirm with bedside ultrasound or chest X-ray, resuscitate with blood, and insert a chest drain (28–32 Fr in unstable trauma, smaller catheters can work in stable patients) — more than 1,500 mL immediately or more than 200 mL per hour for several hours needs thoracotomy, and clotted retained blood needs early VATS to prevent empyema and trapped lung.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Dull, shock.</p></div>
<div><h4>Confirm</h4><p>US / CXR.</p></div>
<div><h4>Drain</h4><p>28–32 Fr.</p></div>
<div><h4>Massive</h4><p>&gt; 1.5 L → theatre.</p></div>
<div><h4>Ongoing</h4><p>&gt; 200 mL/h.</p></div>
<div><h4>Retained</h4><p>Early VATS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, road traffic crashes and falls from heights cause most haemothoraces; district hospitals can insert chest drains and transfuse while arranging transfer to JDWNRH or a regional referral hospital for thoracotomy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in many patients with major chest trauma; non-traumatic causes are less common (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bleeding from intercostal/internal mammary arteries, lung parenchyma, great vessels or heart; each hemithorax holds &gt; 2–3 L.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Small-bore versus large-bore drains.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chest pain, breathlessness, tachycardia, hypotension.</li><li>Dullness to percussion, reduced breath sounds, tracheal shift if massive.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tension pneumothorax, pleural effusion, lung contusion, diaphragmatic rupture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>eFAST ultrasound; erect CXR (supine film shows only haziness); CT chest.</li><li>FBC, crossmatch, coagulation; pleural fluid haematocrit &gt; 50% of blood confirms (non-trauma).</li></ul>
` },

{ id: "staging", title: "Haemothorax tool", html: `
<p>Enter drain output: the tool advises on surgery.</p>
<div class="calc" data-calc="htxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ABCDE, oxygen, two large IV lines, blood products, tranexamic acid in trauma (within 3 h).${r(1,2)}</li><li>Chest drain in the safe triangle; record initial and hourly output.</li><li>Thoracotomy: &gt; 1,500 mL initially, &gt; 200 mL/h for 2–4 h, or persistent instability.</li><li>Retained haemothorax (&gt; 300–500 mL on CT): VATS within 3–7 days; intrapleural fibrinolytics in selected cases.</li><li>Antibiotic prophylaxis for trauma drains (e.g. first-generation cephalosporin) per local guide.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("cefazolin")} prophylaxis; analgesia ${dr("morphine")}, ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>On anticoagulants: reverse (see DOAC/warfarin guidance).</li><li>Children: smaller drains; same principles.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["1.8 L blood on drain insertion", "Thoracotomy"],["Stable, 300 mL, then 50 mL/h", "Observe, repeat imaging"],["Day 5 CXR shows persistent opacity", "CT; VATS if retained clot"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shock, empyema, fibrothorax/trapped lung, re-expansion oedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CXR before and after drain removal; review at 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest trauma + dull hemithorax", [F.s("eFAST/CXR; resuscitate"), F.a, F.s("Chest drain"), F.a, F.d("> 1.5 L or > 200 mL/h?"), F.b([["Yes", F.e("Thoracotomy")], ["No", F.e("Monitor; VATS if retained")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on supine CXR", "Missed volume", "Ultrasound/CT"],["Clamping drain to 'stop bleeding'", "Hidden bleeding, tension", "Never clamp"],["Delaying VATS for retained clot", "Empyema, trapped lung", "Operate within a week"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Volume defining massive haemothorax?", "> 1,500 mL.")}
${qa("Intern/MO", "ATLS drain size?", "28–32 Fr.")}
${qa("Specialist", "Treatment of retained haemothorax?", "Early VATS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chest drain size in traumatic haemothorax review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7310264/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">BestBets — Chest drains in haemothorax (via search summary). <a href="https://www.bestbets.org/?p=5929" target="_blank" rel="noopener">BestBets</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drain size evidence", "<span class='warn'>Search summary</span>", "Reviews, ATLS"],["Thoracotomy thresholds, VATS", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "htxcalc"]], "qc")}
` }
]
});
