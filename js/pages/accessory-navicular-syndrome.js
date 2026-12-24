/* Accessory navicular syndrome — NEW (batch N-344, 22 Dec 2026). Related: posterior-tibial-tendon-dysfunction, foot-pain-approach, kohler-disease, calcaneal-apophysitis, sinus-tarsi-syndrome, leg-pain-child, limping-child, stress-fractures, foot-fractures, hallux-valgus. Sources (search summaries): Effectiveness of nonoperative treatment of symptomatic AN in paediatric patients (PubMed 31413673 — initial nonoperative; efficacy not established); systematic review (PMC10731211 — low conservative success; simple excision vs modified Kidner; minor complications; planovalgus → revision); Accessory navicular in children 2023 (PubMed 38130606 — Kidner may be unnecessary with soft flatfoot in type II); PubMed 24660174; Korean triple-C + Kidner series (PMC4267443); HSS. Types, signs, oblique X-ray, cast duration recalled, marked. Calculator: accnavcalc. */
registerPage({
id: "accessory-navicular-syndrome",
title: "Accessory navicular syndrome",
subtitle: "A painful accessory ossicle at the medial navicular, within the tibialis posterior tendon, typically in adolescents after activity or minor trauma and often with flexible flatfoot (via search summary). Via search summary: Initial treatment is non-operative (footwear, orthosis, boot or cast, NSAIDs), though its efficacy is not established; Surgery: simple excision or modified Kidner procedure; Planovalgus increases revision risk; Severe flatfoot may need osteotomies; Recalled: Bony medial prominence rubbed by shoes; pain on resisted inversion; Type II (synchondrosis) most often symptomatic; X-ray with external oblique view; Below-knee walking cast or boot for 4–6 weeks;",
age: "Adolescents (girls > boys) and young adults", specs: ["ortho","paeds"],
keywords: ["accessory navicular","os naviculare","medial midfoot pain","tibialis posterior insertion","flexible flatfoot teen","shoe rub medial foot","Kidner procedure","walking cast foot","type II accessory navicular","oblique foot X-ray","ossicle foot pain","adolescent foot pain"],
related: ["posterior-tibial-tendon-dysfunction","foot-pain-approach","kohler-disease","calcaneal-apophysitis","sinus-tarsi-syndrome","leg-pain-child","limping-child","stress-fractures","foot-fractures","hallux-valgus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tender bony bump on the inner midfoot in a teenager, rubbed by shoes and painful after sport — often with a flexible flat foot — is a symptomatic accessory navicular: confirm on an oblique X-ray, use soft or wider shoes, a medial arch orthosis and NSAIDs, immobilise in a walking boot or cast for 4–6 weeks if it flares, and refer for excision (simple or Kidner) if pain persists after about 6 months.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bump</h4><p>Medial midfoot.</p></div>
<div><h4>Who</h4><p>Teens.</p></div>
<div><h4>X-ray</h4><p>Oblique view.</p></div>
<div><h4>Flare</h4><p>Boot 4–6 weeks.</p></div>
<div><h4>Persistent</h4><p>Excision.</p></div>
<div><h4>Flatfoot</h4><p>Revision risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, tight school shoes press on the bump — a wider shoe or cut-out padding often settles symptoms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in ~4–14%; few symptomatic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Micromotion at synchondrosis under tibialis posterior traction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Excision vs Kidner.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Medial prominence, tenderness, pain on resisted inversion/heel raise.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PTTD, navicular stress fracture, Kohler disease (younger), tarsal coalition.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray with oblique views; MRI if stress fracture suspected.</li></ul>
` },

{ id: "staging", title: "Accessory navicular tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="accnavcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative then surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes with dorsal midfoot pain: navicular stress fracture (MRI).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rigid flatfoot", "Tarsal coalition — CT"],["Dorsal 'N-spot' pain, runner", "Navicular stress fracture"],["Severe planovalgus", "Osteotomy considered"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pain, PTT dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Medial midfoot bump pain", [F.s("Oblique X-ray"), F.a, F.d("Pain > 6 months despite care?"), F.b([["No", F.e("Shoes, orthosis, boot")], ["Yes", F.e("Excision / Kidner")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing oblique view", "Not seen", "Order it"],["Ignoring stress fracture", "Non-union", "MRI if dorsal pain"],["Tight shoes", "Persistence", "Wider shoes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tendon involved?", "Tibialis posterior.")}
${qa("Intern/MO", "X-ray view?", "External oblique.")}
${qa("Specialist", "Surgery?", "Excision or Kidner.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nonoperative treatment AN children (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31413673/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AN systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10731211/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Accessory navicular in children 2023 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38130606/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Types, cast", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "accnavcalc"]], "qc")}
` }
]
});
