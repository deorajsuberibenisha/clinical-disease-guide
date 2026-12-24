/* Papular urticaria (insect bite hypersensitivity) — NEW (batch N-360, 22 Dec 2026). Related: urticaria, bed-bugs, scabies-adult, insect-stings, eczema, ssti-child, chickenpox-child, pediculosis, centipede-spider-bites, delusional-infestation. Sources (search summaries): Hernandez RG & Cohen BA. Insect bite-induced hypersensitivity and the SCRATCH principles (Pediatrics 2006; PubMed 16751615); DermNet NZ Papular urticaria (immune reaction; children outgrow with desensitisation over months-years; self-limiting; new bites reactivate; oral antihistamines, antiseptic; repellents; treat pets); Australasian College of Dermatologists (lowest effective repellent dose in children); Curr Allergy Asthma Rep (s11882-003-0089-3 — hyposensitisation with repeated exposure). Topical steroids, family pattern, impetigo, differential recalled, marked. Calculator: pucalc. */
registerPage({
id: "papular-urticaria",
title: "Papular urticaria (insect bite hypersensitivity)",
subtitle: "Recurrent crops of itchy papules or wheals, often with a central punctum, in clusters on exposed limbs. Most common in children aged 2–10, from flea, mosquito, bedbug or mite bites (via search summary). Course: children usually outgrow it as they become desensitised over months to years; new bites can reactivate old lesions. Treatment: antihistamines; antiseptic for scratched lesions; repellents (lowest effective dose in children); treat pets and household for fleas. Recalled: Short courses of mild-to-moderate topical steroid; Only the sensitised child reacts, not the family, which causes parental disbelief; Look for secondary impetigo; Differential: scabies (burrows, family itch), chickenpox, urticaria;",
age: "Children (2–10 years mostly)", specs: ["derm","paeds"],
keywords: ["papular urticaria","insect bite hypersensitivity","flea bites child","mosquito bite reaction","bed bug bites","itchy papules children","central punctum","SCRATCH principles","antihistamine itch","insect repellent child","secondary impetigo","desensitisation"],
related: ["urticaria","bed-bugs","scabies-adult","insect-stings","eczema","ssti-child","chickenpox-child","pediculosis","centipede-spider-bites","delusional-infestation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent crops of very itchy firm bumps, often with a tiny central bite mark, clustered on a child's arms, legs or waist — while other family members are unaffected — are usually papular urticaria, a hypersensitivity to flea, mosquito or bedbug bites: explain that the child is reacting more than others and will usually outgrow it, treat itch with antihistamines and short courses of topical steroid, prevent infection of scratched spots, and stop new bites by treating pets and bedding and using child-appropriate repellents.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children 2–10.</p></div>
<div><h4>Cause</h4><p>Bite allergy.</p></div>
<div><h4>Clue</h4><p>Central punctum.</p></div>
<div><h4>Family</h4><p>Often unaffected.</p></div>
<div><h4>Treat</h4><p>Antihistamine, steroid.</p></div>
<div><h4>Prevent</h4><p>Pets, bedding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dogs, cats and livestock near homes carry fleas, and mosquitoes are common in the south — treating animals and using bed nets is the key to prevention ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in tropical regions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Type I and IV hypersensitivity to arthropod salivary antigens.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of topical steroids.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Grouped papules/vesicles, excoriations, post-inflammatory pigmentation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Scabies, chickenpox, urticaria, eczema, impetigo.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; look for fleas/bedbugs at home.</li></ul>
` },

{ id: "staging", title: "Papular urticaria tool", html: `
<p>Enter features: the tool suggests diagnosis and plan.</p>
<div class="calc" data-calc="pucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptom relief and prevention.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cetirizine")}; ${dr("mupirocin")} for infected spots.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: lower repellent concentrations, nets.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parents doubt bites", "Explain sensitisation"],["Burrows, family itch", "Scabies — treat all"],["Crusted golden lesions", "Impetigo — antibiotic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Impetigo, pigmentation, sleep loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy papules in child", [F.s("Distribution, family, burrows"), F.a, F.d("Burrows or family itch?"), F.b([["Yes", F.e("Scabies")], ["No", F.e("Papular urticaria — antihistamine, prevent bites")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated scabies treatment", "Unnecessary", "Check features"],["Ignoring pets", "Ongoing bites", "Treat animals"],["Long potent steroid", "Side effects", "Short mild courses"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical age?", "2–10 years.")}
${qa("Intern/MO", "Why only one child?", "Individual hypersensitivity.")}
${qa("Specialist", "Natural history?", "Outgrown with desensitisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Insect bite-induced hypersensitivity (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16751615/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">DermNet papular urticaria (via search summary). <a href="https://dermnetnz.org/topics/papular-urticaria" target="_blank" rel="noopener">DermNet</a></li>
<li id="ref-3">ACD papular urticaria (via search summary). <a href="https://dermcoll.edu.au/?p=34671" target="_blank" rel="noopener">ACD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Natural history, prevention", "<span class='warn'>Search summary</span>", "DermNet"],["Steroids, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pucalc"]], "qc")}
` }
]
});
