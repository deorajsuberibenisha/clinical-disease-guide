/* Fish or meat bone stuck in the throat — NEW (batch N-130, 16 Dec 2026). Related: ent-foreignbody, deep-neck-infection, caustic-ingestion, oesophageal-cancer-adult. Sources (search summaries): Brazilian review (SciELO — radiology role controversial; visible removable bone with resolved symptoms needs no imaging), PMC5554813 (24 adult cases — symptom site does not correlate; negative exam does not exclude), Thieme 2018 review (< 40 years within 24 h without findings — discharge without imaging may be safe; > 40 years — urgent non-contrast CT), PMC8121746 Taiwanese series (CT high sensitivity; lateral neck X-ray still useful after failed primary management; 81.6% relieved by primary management; endoscopy for persistent symptoms or positive CT), BET 2000 (lateral neck X-rays not indicated), World J Emerg Surg 2025 fish bone translocation review. Marked: sites, rice/bread advice, Bhutan context (expert/local). No image used. */
registerPage({
id: "fish-bone-throat",
title: "Fish or meat bone stuck in the throat",
subtitle: "Bones from fish, chicken or pork commonly stick in the tonsil or tongue base and can usually be seen and removed. A bone that cannot be seen, especially in someone over 40 or with dentures, may be in the oesophagus — get a CT, because bones can perforate and migrate.",
age: "All ages", specs: ["ent","emerg"],
keywords: ["fish bone","bone stuck in throat","foreign body throat","fishbone impaction","chicken bone swallowed","oesophageal foreign body","tonsil fish bone"],
related: ["ent-foreignbody","deep-neck-infection","caustic-ingestion","oesophageal-cancer-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most bones lodge in the tonsil or tongue base; symptoms are a poor guide to site and a normal exam does not exclude a bone (reviews).${r(1)} &lt; 40 years within 24 h without findings may go home without imaging; &gt; 40 years → urgent <b>CT</b>; endoscopy for persistent symptoms or positive CT (reviews).${r(1)}</p>
<div class="glance">
<div><h4>Look</h4><p>Tonsil, tongue base.</p></div>
<div><h4>Seen</h4><p>Remove.</p></div>
<div><h4>Not seen, ≥ 40</h4><p>CT.</p></div>
<div><h4>Drooling</h4><p>Oesophagus.</p></div>
<div><h4>Fever</h4><p>Perforation.</p></div>
<div><h4>No</h4><p>Swallowing rice.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Fish (dried and river fish) and bone-in pork and chicken are common in Bhutanese meals ${LB.loc()}. Flexible laryngoscopy and CT are at regional referral hospitals and JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Where bones lodge", html: `
${tbl(["Site", "Note"], [["Tonsil, tongue base, vallecula", "Most common " + LB.exp()],["Piriform fossa", "Laryngoscopy"],["Oesophagus", "CT, endoscopy"]])}
` },

{ id: "patho", title: "Risks", html: `
<p>Sharp bones perforate the oesophagus and can migrate into the neck or mediastinum (2025 review).</p>
` },

{ id: "conflicts", title: "Plain X-ray", html: `
${tbl(["Point", "View A", "View B", "This guide"], [["Lateral neck X-ray", "Not indicated (BET 2000)", "Useful after failed primary management (Taiwan series)", "Prefer CT when imaging needed"]])}
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Pricking pain on swallowing, localised discomfort, odynophagia; drooling if oesophageal (reviews; drooling expert).</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Flag", "Meaning"], [["Fever, neck swelling, crepitus", "Perforation, abscess"],["Chest pain, haematemesis", "Oesophageal perforation/aorto-oesophageal fistula"],["Cannot swallow saliva", "Oesophageal impaction"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Imaging", html: `
${tbl(["Test", "Note"], [["Direct/indirect laryngoscopy", "First"],["Non-contrast CT neck", "Standard imaging (reviews)"],["Endoscopy", "Positive CT or persistent symptoms"]])}
` },

{ id: "staging", title: "Fish bone tool", html: `
<p>Enter age and timing and tick findings: the tool decides on imaging and referral (reviews).</p>
<div class="calc" data-calc="fishbone"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove visible bones with forceps under good light (reviews).</li><li>Persistent symptoms: CT; endoscopy (reviews).</li><li>Perforation: IV antibiotics (${dr("ceftriaxone")} + ${dr("metronidazole")}), surgery ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Analgesia (${dr("paracetamol")}); antibiotics only for perforation/infection ${LB.exp()}.</p>
` },

{ id: "populations", title: "Children and older adults", html: `
<p>Children: coins and toys more common (see ent-foreignbody); older adults with dentures cannot feel bones ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Bone visible in left tonsil", "Remove; discharge"],
["55-year-old, nothing seen, pain on swallowing", "CT"],
["Fever and neck swelling 3 days later", "CT, antibiotics, ENT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, mediastinitis, deep neck abscess, migration (reviews).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return if pain persists beyond 24–48 h, fever or swallowing difficulty ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bone in throat", [F.s("Look and remove"), F.a, F.d("Seen and resolved?"), F.a, F.b([["Yes", F.e("Home")], ["No", F.e("CT (≥ 40 or persistent)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Swallowing rice to push it down", "Deeper injury", "Avoid"],
["Trusting a normal X-ray", "Missed bone", "CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Tonsil / tongue base.")}
${qa("Intern/MO", "Imaging of choice?", "Non-contrast CT (reviews).")}
${qa("Specialist", "Who can go home without imaging?", "< 40, < 24 h, no findings (2018 review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fish bone reviews: PMC5554813; PMC8121746; Thieme 2018 (10.1055/s-0038-1673631); SciELO Int Arch Otorhinolaryngol; World J Emerg Surg 2025 (s13017-025-00611-9) — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Imaging rules"],
["Bhutan context", "<span class='warn'>Local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fishbone"]], "qc")}
` }
]
});
