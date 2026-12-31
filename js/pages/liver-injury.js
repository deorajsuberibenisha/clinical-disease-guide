/* Liver injury (hepatic trauma) — NEW (batch N-379, 22 Dec 2026). Related: abdominal-trauma, splenic-injury, trauma-adult, trauma-child, shock-adult, transfusion-adult, abdominal-compartment-syndrome, rib-fractures, diaphragmatic-injury, pancreatic-fluid-collections. Sources (search summaries): Liver trauma WSES 2020 guidelines (Coccolini et al., WJES 15:24; PMC7106618 — NOM, prerequisites, paediatrics); WSES 2016 liver guideline (PMC5057434 — angioembolisation, complications, late bleeding, ultrasound for biloma); 'push, pack, Pringle and plug' review (PMC8278654). Signs, imaging, damage control, biliary management, activity recalled, marked. Calculator: livcalc. */
registerPage({
id: "liver-injury",
title: "Liver injury (hepatic trauma)",
subtitle: "WSES 2020 liver trauma guideline (via search summary): non-operative management (NOM) is recommended for haemodynamically stable minor, moderate and severe injuries without other injuries needing surgery; NOM is optimal in children; NOM requires continuous monitoring, angiography/angioembolisation, blood products and transfer pathways; angioembolisation (2016) reduces transfusion and surgery and can be repeated; common complications — bleeding, abdominal compartment syndrome, infection, biliary complications (bile leak, biloma, biliary fistula), liver necrosis; most late bleeding managed non-operatively; ultrasound useful for bile leak/biloma in grade IV–V central injuries. Recalled: second commonest solid organ injury (commonest in penetrating); right upper quadrant pain, right lower rib fractures, shock; FAST in unstable, contrast CT in stable (grade, active extravasation); unstable — laparotomy with damage control: Pringle manoeuvre, perihepatic packing, ligation, re-look at 24–48 h (\"push, pack, Pringle, plug\"); ERCP/stent for bile leak, percutaneous drainage of biloma; avoid contact sport for weeks–months;",
age: "Children and adults", specs: ["surg","emerg"],
keywords: ["liver injury","liver trauma","hepatic trauma","liver laceration","hepatic laceration","perihepatic packing","Pringle manoeuvre","bile leak after trauma","biloma","AAST liver grade"],
related: ["abdominal-trauma","splenic-injury","trauma-adult","trauma-child","shock-adult","transfusion-adult","abdominal-compartment-syndrome","rib-fractures","diaphragmatic-injury","pancreatic-fluid-collections"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The liver is commonly injured in blunt and penetrating abdominal trauma — suspect it with right upper abdominal pain, right lower rib fractures or shock; stable patients (most, including severe injuries and nearly all children) are managed without surgery in a monitored bed with CT, angioembolisation for active bleeding and watchfulness for bile leaks, while unstable patients need damage-control surgery with packing and the Pringle manoeuvre.${r(1,2)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>RUQ, right ribs.</p></div>
<div><h4>Unstable</h4><p>FAST, laparotomy.</p></div>
<div><h4>Stable</h4><p>CT, NOM.</p></div>
<div><h4>Bleeding</h4><p>Embolisation.</p></div>
<div><h4>Later</h4><p>Bile leak, biloma.</p></div>
<div><h4>Surgery</h4><p>Pack, Pringle.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, NOM is only safe where CT, blood and an operating surgeon are available at all times; at district level resuscitate, give tranexamic acid and transfer early; packing and transfer is a valid damage-control option ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>NOM succeeds in over 80–90% of selected stable patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Large, fixed, friable organ; lacerations bleed from hepatic veins/portal branches; bile duct injury causes leak.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine angioembolisation for contrast blush in stable patients.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>RUQ pain, tenderness, right shoulder pain.</li><li>Shock, distension; jaundice/fever later (biliary complications).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Splenic, renal, duodenal or pancreatic injury; diaphragmatic injury; rib fractures alone.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FAST (unstable); contrast CT (stable) with arterial phase.</li><li>FBC, crossmatch, coagulation, LFT, lactate.</li><li>Serial Hb; HIDA/MRCP/ERCP for bile leak.</li></ul>
` },

{ id: "staging", title: "Liver tool", html: `
<p>Enter findings: the tool suggests the pathway.</p>
<div class="calc" data-calc="livcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ATLS resuscitation, balanced transfusion, tranexamic acid.${r(1,2)}</li><li>Stable: NOM with monitoring, serial Hb and exam.</li><li>Active extravasation: angioembolisation.</li><li>Unstable: laparotomy — packing, Pringle, damage control, re-look.</li><li>Bile leak: ERCP stent; biloma: percutaneous drain.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; analgesia; antibiotics for infected biloma.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: NOM almost always.</li><li>Anticoagulated/elderly: reverse; higher failure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stable grade IV with blush", "Angioembolisation, ICU monitoring"],["Fever and RUQ collection day 7", "Biloma/abscess — drain"],["Unstable after angioembolisation", "Laparotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rebleeding, bile leak, biloma, abscess, haemobilia, compartment syndrome, necrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Activity restriction by grade; imaging only if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected liver injury", [F.s("Resuscitate"), F.a, F.d("Stable?"), F.b([["Yes", F.e("CT; NOM ± embolisation")], ["No", F.e("Laparotomy, packing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["CT in unstable patient", "Death", "Theatre"],["Attempting definitive resection in shock", "Exsanguination", "Damage control"],["Missing bile leak", "Sepsis", "Watch LFT, fever"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Imaging if stable?", "Contrast CT.")}
${qa("Intern/MO", "Management of stable patients?", "Non-operative management.")}
${qa("Specialist", "Damage-control steps?", "Packing, Pringle, ligation, re-look.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Liver trauma: WSES 2020 guidelines (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7106618/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WSES liver trauma 2016 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5057434/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NOM, AE, complications", "<span class='warn'>Search summary</span>", "WSES"],["Damage control, biliary", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "livcalc"]], "qc")}
` }
]
});
