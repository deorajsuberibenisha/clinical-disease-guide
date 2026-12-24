/* Idiopathic orbital inflammation (orbital pseudotumour) — NEW (batch N-329, 22 Dec 2026). Related: orbital-cellulitis, thyroid-eye-disease, igg4-related-disease, sarcoidosis, anca-associated-vasculitis, non-hodgkin-lymphoma, diplopia-approach, scleritis, sjogren-syndrome, eye-pain-approach. Sources (search summaries): Orbital pseudotumor: distinct diagnostic features and management (PMC2848795 — diagnosis of exclusion; imaging ill-defined enhancing mass; systemic steroids; exquisite steroid sensitivity); idiopathic sclerosing orbital inflammation series (PubMed 16966618 — 31 patients; poor radiotherapy response); Sydney biopsy cohort (13/24 sclerosing; 15% needed ≥ 2 drugs); PMC6071347 (IHC and bloods to exclude specific inflammation/lymphoma; IgG4 reclassification); StatPearls NBK551576; Curr Treat Options Neurol 2024. Presentation, steroid-sparing agents, exclusions, biopsy before steroids recalled, marked. Calculator: ioicalc. */
registerPage({
id: "idiopathic-orbital-inflammation",
title: "Idiopathic orbital inflammation (orbital pseudotumour)",
subtitle: "Non-specific inflammation of the orbit (dacryoadenitis, myositis, diffuse or apical) (via search summary). It is a diagnosis of exclusion. Recalled presentation: acute painful proptosis, swelling, red eye, painful or restricted eye movements, diplopia; usually unilateral. Diagnosis (via search summary): Imaging shows an enhancing mass with ill-defined borders; Biopsy (often lacrimal gland) with immunohistochemistry and blood tests excludes IgG4-RD, sarcoidosis, GPA, Sjögren and lymphoma; some cases are reclassified as IgG4-related; Treatment (via search summary): Systemic corticosteroids first line, usually with a dramatic response; The sclerosing subtype responds poorly and often needs several drugs; radiotherapy response is poor; Recalled: steroid-sparing agents (methotrexate, rituximab); exclude orbital cellulitis and thyroid eye disease first; biopsy before steroids where feasible (steroids mask lymphoma).",
age: "Adults (40s); children occasionally", specs: ["eye","rheum"],
keywords: ["idiopathic orbital inflammation","orbital pseudotumour","painful proptosis","dacryoadenitis","orbital myositis","painful eye movements diplopia","IgG4 related orbital disease","orbital lymphoma mimic","lacrimal gland biopsy","corticosteroid response orbit","sclerosing orbital inflammation","rituximab methotrexate orbit"],
related: ["orbital-cellulitis","thyroid-eye-disease","igg4-related-disease","sarcoidosis","anca-associated-vasculitis","non-hodgkin-lymphoma","diplopia-approach","scleritis","sjogren-syndrome","eye-pain-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute painful proptosis, lid swelling and painful, restricted eye movements without fever or sinus disease may be idiopathic orbital inflammation — image the orbit, exclude cellulitis, thyroid eye disease, IgG4-related disease, sarcoidosis, vasculitis and lymphoma (biopsy accessible lesions, ideally before steroids), then treat with systemic corticosteroids, adding steroid-sparing drugs for relapsing or sclerosing disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Painful proptosis.</p></div>
<div><h4>Type</h4><p>Lacrimal, muscle.</p></div>
<div><h4>Exclude</h4><p>Cellulitis, TED.</p></div>
<div><h4>Mimics</h4><p>IgG4, lymphoma.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Sclerosing</h4><p>Poor response.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, orbital imaging (CT/MRI) is at JDWNRH; ophthalmology can biopsy the lacrimal gland; exclude infection before steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Third commonest orbital disease after TED and lymphoproliferative disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Polymorphous lymphocytic infiltrate ± fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biopsy all vs steroid trial first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, proptosis, chemosis, ptosis, diplopia, visual loss (apical).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Orbital cellulitis, TED, lymphoma, IgG4-RD, GPA, sarcoidosis, metastasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI/CT orbits, FBC, CRP, TFTs/TRAb, IgG4, ANCA, ACE, biopsy.</li></ul>
` },

{ id: "staging", title: "Orbital inflammation tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="ioicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude, biopsy, steroids, steroid-sparing.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methotrexate")}; rituximab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: bilateral more common; exclude infection.</li><li>Apical disease: urgent (optic nerve).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, sinusitis, proptosis", "Orbital cellulitis — antibiotics"],["Relapse on steroid taper", "Biopsy; steroid-sparing agent"],["Raised IgG4 on biopsy", "IgG4-related disease pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Visual loss, chronic diplopia, fibrosis, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology every few weeks during taper.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful proptosis", [F.s("Imaging; exclude infection/TED"), F.a, F.d("Accessible lesion?"), F.b([["Yes", F.e("Biopsy → steroids")], ["No", F.e("Steroid trial; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids before biopsy", "Masks lymphoma", "Biopsy first if possible"],["Missing cellulitis", "Sight/life threat", "Exclude infection"],["Ignoring relapse", "Fibrosis", "Steroid-sparing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnosis type?", "Exclusion.")}
${qa("Intern/MO", "First-line treatment?", "Systemic steroids.")}
${qa("Specialist", "Poor-response subtype?", "Sclerosing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Orbital pseudotumor features and management (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2848795/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Idiopathic sclerosing orbital inflammation (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16966618/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Orbital inflammation review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6071347/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, steroids, sclerosing", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, agents", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ioicalc"]], "qc")}
` }
]
});
