/* Progressive macular hypomelanosis — NEW (batch N-338, 22 Dec 2026). Related: vitiligo, fungal-skin, pityriasis-alba, idiopathic-guttate-hypomelanosis, leprosy, acne-rosacea, hyperpigmentation-approach, becker-naevus, lichen-striatus, eczema. Sources (search summaries): Ulster/2020 review (C. acnes found in lesional but not peri-lesional skin; type III subsp. elongatum; causality unproven); PMC7772758; PubMed 32603510; DermNet NZ (red follicular fluorescence; relapse; isotretinoin single case); RCT BPO/clindamycin + UVA vs fluticasone + UVA; BPO + NB-UVB; lymecycline + 5% BPO; PCDS guidance (often unresponsive). Misdiagnosis and natural history recalled, marked. Calculator: pmhcalc. */
registerPage({
id: "progressive-macular-hypomelanosis",
title: "Progressive macular hypomelanosis",
subtitle: "Ill-defined, non-scaly, hypopigmented macules on the trunk in young adults, often in darker skin (via search summary). Via search summary: Linked to Cutibacterium acnes, with red follicular fluorescence under a Wood's lamp; the link is unproven; Treatment evidence is inconclusive: benzoyl peroxide/clindamycin with UVA beat steroid with UVA; benzoyl peroxide plus NB-UVB, or lymecycline plus benzoyl peroxide, have been reported; Some guidance says it is often unresponsive; Relapse is common; Recalled: Often misdiagnosed as tinea versicolor (KOH-negative, no scale) or vitiligo; May fade spontaneously after years;",
age: "Adolescents and young adults", specs: ["derm"],
keywords: ["progressive macular hypomelanosis","white patches back","hypopigmented macules trunk","Cutibacterium acnes","red fluorescence Wood's lamp","benzoyl peroxide clindamycin","narrowband UVB hypopigmentation","tinea versicolor mimic","non-scaly hypopigmentation","vitiligo differential","young adult white spots","lymecycline"],
related: ["vitiligo","fungal-skin","pityriasis-alba","idiopathic-guttate-hypomelanosis","leprosy","acne-rosacea","hyperpigmentation-approach","becker-naevus","lichen-striatus","eczema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pale, poorly defined, non-scaly patches merging on the back and abdomen of a teenager or young adult — with a negative fungal scraping and no sensory loss — suggest progressive macular hypomelanosis: Wood's lamp may show red dots of fluorescence; try benzoyl peroxide with clindamycin plus sunlight/phototherapy, and explain that response is variable and relapse common.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Pale trunk patches.</p></div>
<div><h4>Scale</h4><p>None.</p></div>
<div><h4>Wood's</h4><p>Red fluorescence.</p></div>
<div><h4>Exclude</h4><p>Tinea, leprosy.</p></div>
<div><h4>Treat</h4><p>BPO/clinda + UV.</p></div>
<div><h4>Course</h4><p>Relapse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PMH is often treated repeatedly as tinea versicolor — check for scale and do KOH before more antifungals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, under-recognised (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Possible C. acnes factor reducing melanogenesis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment response.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic hypopigmented macules on back, chest, abdomen.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tinea versicolor, vitiligo, leprosy, pityriasis alba, PIH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Wood's lamp; KOH scraping; sensation.</li></ul>
` },

{ id: "staging", title: "Hypopigmentation tool", html: `
<p>Enter details: the tool helps sort causes.</p>
<div class="calc" data-calc="pmhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibacterial + UV; reassure.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Benzoyl peroxide 5% + clindamycin 1% gel; ${dr("tetracycline")}-class oral (lymecycline/doxycycline) in some reports.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Darker skin: more noticeable, cosmetic distress.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["KOH positive", "Tinea versicolor"],["Numb patch", "Leprosy"],["Depigmented, periorificial", "Vitiligo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic only.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 8–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pale non-scaly trunk patches", [F.s("KOH, sensation, Wood's"), F.a, F.d("Red fluorescence/negative KOH?"), F.b([["Yes", F.e("PMH — BPO/clinda + UV")], ["No", F.e("Other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antifungals", "No benefit", "KOH"],["Labelled vitiligo", "Anxiety", "Hypo not de-pigmented"],["Missing leprosy", "Delay", "Sensation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Site?", "Trunk.")}
${qa("Intern/MO", "Wood's lamp?", "Red follicular fluorescence.")}
${qa("Specialist", "Implicated organism?", "Cutibacterium acnes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">C. acnes and PMH review (via search summary). <a href="https://pure.ulster.ac.uk/en/publications/is-cutibacterium-previously-propionibacterium-acnes-a-potential-p/" target="_blank" rel="noopener">Ulster</a></li>
<li id="ref-2">DermNet PMH (via search summary). <a href="https://dermnetnz.org/topics/progressive-macular-hypomelanosis" target="_blank" rel="noopener">DermNet</a></li>
<li id="ref-3">PCDS PMH guidance (via search summary). <a href="https://www.pcds.org.uk/clinical-guidance/progressive-macular-hypomelanosis" target="_blank" rel="noopener">PCDS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Mimics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pmhcalc"]], "qc")}
` }
]
});
