/* Polyarteritis nodosa — NEW (batch N-188, 22 Dec 2026). Related: vasculitis-adult, anca-associated-vasculitis, cryoglobulinaemic-vasculitis, hepatitis-adult, neuropathy-adult, mesenteric-ischaemia, htn-adult, leg-ulcer-approach, epididymo-orchitis, autoantibody-testing. Sources (search summaries): Chung SA, et al. 2021 ACR/Vasculitis Foundation guideline for management of PAN (Arthritis Rheumatol/Arthritis Care Res 2021; PubMed 34235889; McMaster; The Rheumatologist part 4): 16 recommendations + 1 ungraded statement, mostly conditional; excludes HBV-associated PAN and cutaneous PAN; early treatment of severe disease with cyclophosphamide + glucocorticoids, minimise long-term exposure; after remission on CYC transition to non-GC immunosuppressant (azathioprine/methotrexate) rather than continuing CYC; imaging and tissue biopsy support diagnosis; test for DADA2 (TNF inhibitors). HBV-PAN antivirals + short GC + plasma exchange, CT/catheter angiography microaneurysms, biopsy of nerve/muscle/skin, non-severe GC alone or GC + AZA/MTX, 18 months therapy, prognosis FFS recalled, marked. Calculator: pancheck. */
registerPage({
id: "polyarteritis-nodosa",
title: "Polyarteritis nodosa",
subtitle: "Polyarteritis nodosa (PAN) is a necrotising vasculitis of medium-sized arteries, ANCA-negative and without glomerulonephritis. It presents with fever, weight loss, myalgia, mononeuritis multiplex (wrist or foot drop), livedo, nodules and ulcers, testicular pain, abdominal angina or bowel infarction, renal infarction with new hypertension, and microaneurysms on angiography. Hepatitis B–associated PAN is treated with antivirals plus short steroids and plasma exchange. The 2021 ACR/Vasculitis Foundation guideline (idiopathic systemic PAN) recommends cyclophosphamide plus glucocorticoids for severe disease, then switching to a less toxic agent once in remission. Screen for ADA2 deficiency in young or familial cases.",
age: "Adults 40–60 (children rarely; DADA2 in young)", specs: ["rheum","medicine","neph"],
keywords: ["polyarteritis nodosa","PAN","medium vessel vasculitis","mononeuritis multiplex","renal microaneurysms","hepatitis B vasculitis","livedo reticularis","testicular pain vasculitis","mesenteric vasculitis","DADA2","cutaneous PAN","ACR vasculitis foundation 2021"],
related: ["vasculitis-adult","anca-associated-vasculitis","cryoglobulinaemic-vasculitis","hepatitis-adult","neuropathy-adult","mesenteric-ischaemia","htn-adult","leg-ulcer-approach","autoantibody-testing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe PAN: cyclophosphamide + glucocorticoids, then switch to azathioprine/methotrexate in remission;${r(1)} HBV-PAN and cutaneous PAN managed differently;${r(1)} confirm by biopsy or angiography.${r(2)}</p>
<div class="glance">
<div><h4>Vessel</h4><p>Medium arteries.</p></div>
<div><h4>ANCA</h4><p>Negative.</p></div>
<div><h4>Nerve</h4><p>Mononeuritis.</p></div>
<div><h4>Kidney</h4><p>Infarcts, HTN.</p></div>
<div><h4>Test</h4><p>HBV, angiogram.</p></div>
<div><h4>Treat</h4><p>CYC + GC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hepatitis B is endemic — test HBsAg and HBV DNA in every suspected PAN; HBV-PAN needs antivirals, and steroids alone can flare hepatitis ${LB.loc()}. CT angiography and nerve/skin biopsy are available via JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (2–9/million); HBV-related cases have fallen with vaccination ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transmural necrotising inflammation of medium arteries → aneurysms, thrombosis, infarction; immune complexes in HBV-PAN; ADA2 loss in DADA2.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of maintenance agent and duration; TNF inhibitors first-line in DADA2.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, weight loss, myalgia; mononeuritis multiplex; livedo, nodules, ulcers, digital gangrene; orchitis; abdominal pain, GI bleeding/perforation; new hypertension, renal infarcts; MI, stroke (DADA2).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ANCA vasculitis (GN, ANCA+), cryoglobulinaemia, SLE, endocarditis, cholesterol emboli, segmental arterial mediolysis, fibromuscular dysplasia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP/ESR, FBC, creatinine, urinalysis (no active sediment), ANCA (negative), HBV/HCV/HIV serology, cryoglobulins.</li><li>CT/MR or catheter angiography (renal/mesenteric microaneurysms).${r(2)}</li><li>Biopsy of affected skin, nerve/muscle; nerve conduction studies; ADA2 activity if young.</li></ul>
` },

{ id: "staging", title: "PAN tool", html: `
<p>Tick features: the tool supports suspicion and treatment choice.</p>
<div class="calc" data-calc="pancheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Severe (nerve, GI, renal, cardiac): IV methylprednisolone then prednisolone + cyclophosphamide.${r(1)}</li><li>Remission: switch to azathioprine or methotrexate (total ~18 months).${r(1)}</li><li>Non-severe: glucocorticoids ± azathioprine/methotrexate.</li><li>HBV-PAN: antiviral (entecavir/tenofovir) + short glucocorticoid ± plasma exchange.</li><li>DADA2: TNF inhibitor; avoid anticoagulation-related bleeding issues.</li><li>BP control, PJP prophylaxis with CYC, bone protection.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("cyclophosphamide")}; ${dr("azathioprine")}; ${dr("methotrexate")}; ${dr("cotrimoxazole")}; entecavir/tenofovir (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/young adults with stroke + livedo: DADA2.</li><li>Cutaneous PAN: limited — NSAIDs, colchicine, low-dose steroids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Foot drop, livedo, weight loss, ANCA negative", "Nerve/skin biopsy, angiography, HBV tests"],["Acute abdomen in PAN", "CT angiography; surgery for perforation/infarction"],["HBsAg positive with vasculitis", "Antivirals; avoid prolonged steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel infarction/perforation, renal failure, hypertension, stroke, MI, neuropathy disability, treatment toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical activity, CRP, BP, creatinine; relapse in ~25% (idiopathic).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Systemic illness + mononeuritis / livedo / abdominal pain", [F.s("ANCA, HBV, angiography, biopsy"), F.a, F.d("PAN confirmed?"), F.b([["HBV-related", F.e("Antivirals + short GC ± PLEX")], ["Idiopathic severe", F.e("CYC + GC → AZA/MTX")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No HBV test before steroids", "Hepatitis flare", "HBsAg first"],["Assuming ANCA vasculitis", "Wrong label", "PAN is ANCA-negative, no GN"],["Long-term cyclophosphamide", "Toxicity", "Switch after remission"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vessel size?", "Medium arteries.")}
${qa("Intern/MO", "Infection to test?", "Hepatitis B.")}
${qa("Specialist", "Severe idiopathic PAN induction?", "Cyclophosphamide + glucocorticoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chung SA, et al. 2021 ACR/VF guideline for management of PAN (PubMed 34235889) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34235889/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">The Rheumatologist. Vasculitis guidelines in focus — PAN (via search summary). <a href="https://www.the-rheumatologist.org/article/vasculitis-guidelines-in-focus-part-4-polyarteritis-nodosa/4" target="_blank" rel="noopener">The Rheumatologist</a></li>
<li id="ref-3">McMaster Experts. ACR/VF PAN guideline record (via search summary). <a href="https://experts.mcmaster.ca/scholarly-works/1992491" target="_blank" rel="noopener">McMaster</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CYC + GC, transition, scope exclusions", "<span class='warn'>Search summary</span>", "ACR/VF 2021"],["HBV-PAN, DADA2, duration", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pancheck"]], "qc")}
` }
]
});
