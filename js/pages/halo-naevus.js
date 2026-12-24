/* Halo naevus (Sutton naevus) — NEW (batch N-339, 22 Dec 2026). Related: melanocytic-naevi, vitiligo, skin-cancer, uveal-melanoma, naevus-of-ota, becker-naevus, idiopathic-guttate-hypomelanosis, progressive-macular-hypomelanosis, birthmarks, sebaceous-hyperplasia. Sources (search summaries): DermNet NZ halo naevus; PCDS halo naevus (syn. Sutton naevus) guidance; Patient.info (no treatment besides explanation; excision if doubt); Medscape halo nevus (average onset ~15; half multiple; vitiligo association; family history); PMC8009706 (dermoscopy globular/homogeneous); Frontiers Immunol 2026 mini-review; Croatian 2010 review (solitary without vitiligo history higher risk; older adult new halo → melanoma suspicion; central fade over years). Sun protection, eye exam, repigmentation recalled, marked. Calculator: halocalc. */
registerPage({
id: "halo-naevus",
title: "Halo naevus (Sutton naevus)",
subtitle: "A mole surrounded by a depigmented ring caused by an immune response; commonest in children and young adults, with average onset around age 15 (via search summary). Via search summary: About half of patients have several halo naevi; Associated with vitiligo, especially with a family history; The central naevus fades over years; A new solitary halo lesion in an older adult raises suspicion of a regressing melanoma; excise if in doubt; Dermoscopy typically shows a globular or homogeneous pattern; Typical halo naevi need no treatment; Recalled: Sun protection for the depigmented skin; Examine the whole skin and eyes (uveitis is rare); The halo may repigment;",
age: "Children and adolescents (typical); adults need careful assessment", specs: ["derm","paeds"],
keywords: ["halo naevus","halo nevus","Sutton naevus","white ring around mole","depigmented halo","vitiligo association mole","regressing melanoma halo","dermoscopy halo naevus","multiple halo naevi child","mole disappearing","older adult new halo","excision biopsy mole"],
related: ["melanocytic-naevi","vitiligo","skin-cancer","uveal-melanoma","naevus-of-ota","becker-naevus","idiopathic-guttate-hypomelanosis","progressive-macular-hypomelanosis","birthmarks","sebaceous-hyperplasia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A symmetrical mole with an even white ring in a child or teenager is a halo naevus: reassure (the mole often fades away over years), protect the pale skin from sun, look for vitiligo, and examine dermoscopically — but in an adult, especially a new solitary lesion or an irregular, asymmetric or off-centre halo, excise to exclude regressing melanoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Mole + white ring.</p></div>
<div><h4>Who</h4><p>Teenagers.</p></div>
<div><h4>Link</h4><p>Vitiligo.</p></div>
<div><h4>Course</h4><p>Mole fades.</p></div>
<div><h4>Red flag</h4><p>Older adult.</p></div>
<div><h4>Doubt</h4><p>Excise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, halo naevi in children may be confused with vitiligo or leprosy; reassurance and sun protection at altitude are key ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% of children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CD8 T-cell attack on naevus cells and surrounding melanocytes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to excise.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Central naevus, symmetrical halo, often on back.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Regressing melanoma, vitiligo, halo around other lesions.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy; full skin exam; excision if atypical.</li></ul>
` },

{ id: "staging", title: "Halo naevus tool", html: `
<p>Enter details: the tool flags melanoma risk.</p>
<div class="calc" data-calc="halocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; sunscreen; excise if atypical.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sunscreen; none specific.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults over 40: lower threshold for excision.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Irregular central mole", "Excise"],["Several halos + vitiligo patches", "Vitiligo care"],["Halo, age 55", "Excision biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vitiligo development; missed melanoma if misjudged.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Photograph; review if change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mole with white ring", [F.s("Age, symmetry, dermoscopy"), F.a, F.d("Typical in young person?"), F.b([["Yes", F.e("Reassure; sunscreen")], ["No", F.e("Excision biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excising all in kids", "Unneeded scars", "Reassure typical"],["Reassuring adults", "Missed melanoma", "Excise atypical"],["No sunscreen", "Burns", "Protect halo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Other name?", "Sutton naevus.")}
${qa("Intern/MO", "Association?", "Vitiligo.")}
${qa("Specialist", "Concern in older adult?", "Regressing melanoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet halo naevus (via search summary). <a href="https://pro.dermnetnz.org/topics/halo-naevus" target="_blank" rel="noopener">DermNet</a></li>
<li id="ref-2">PCDS halo naevus (via search summary). <a href="https://www.pcds.org.uk/clinical-guidance/halo-naevus-syn-sutton-naevus" target="_blank" rel="noopener">PCDS</a></li>
<li id="ref-3">Patient.info halo naevus (via search summary). <a href="https://patient.info/doctor/halo-naevus" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, melanoma risk", "<span class='warn'>Search summary</span>", "Reviews"],["Sun, eye", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "halocalc"]], "qc")}
` }
]
});
