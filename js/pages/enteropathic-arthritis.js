/* Enteropathic arthritis (IBD-associated spondyloarthritis) — NEW (batch N-326, 22 Dec 2026). Related: spondyloarthritis-adult, crohns-adult, uc-adult, ibd-child, uveitis, erythema-nodosum, pyoderma-gangrenosum, lbp-adult, knee-pain-adult, diffuse-idiopathic-skeletal-hyperostosis. Sources (search summaries): ECCO guideline on extraintestinal manifestations (peripheral and axial arthropathies belong to SpA; distinguish arthralgia; peripheral commoner in colonic CD and women; HLA-B27 unreliable; peripheral good prognosis; axial follows AS course); Orchard type 1/2 classification and type 3 (PMC9524814; PMC4331233); 2025 systematic review (PMC12542012 — csDMARDs modest peripheral benefit, no axial/gut efficacy); immunomodulators ineffective for axial. NSAID caution, anti-TNF choice, local injection, newer agents recalled, marked. Calculator: entarthcalc. */
registerPage({
id: "enteropathic-arthritis",
title: "Enteropathic arthritis (IBD-associated spondyloarthritis)",
subtitle: "Peripheral and axial arthritis linked to Crohn's disease and ulcerative colitis, part of the spondyloarthritis family; must be distinguished from the more common arthralgia (via search summary; ECCO). Classification (via search summary): Type 1: pauciarticular, large joints, follows IBD flares, self-limiting; Type 2: polyarticular (≥ 5 small joints), independent of IBD activity; Axial: sacroiliitis or spondylitis, independent of IBD; HLA-B27 less useful than in AS; Treatment (via search summary): conventional DMARDs (sulfasalazine, methotrexate) give modest benefit for peripheral disease but none for axial disease. Recalled: treat the IBD for type 1; short-course NSAIDs with caution (may flare IBD); local steroid injection; physiotherapy. Anti-TNF monoclonals (infliximab, adalimumab) treat both gut and joints (etanercept does not treat IBD); IL-23 or JAK inhibitors as options.",
age: "Adults with IBD (any age)", specs: ["rheum","gi"],
keywords: ["enteropathic arthritis","IBD associated arthritis","Crohn disease arthritis","ulcerative colitis joint pain","type 1 type 2 peripheral arthritis","sacroiliitis IBD","spondyloarthritis inflammatory bowel","NSAID flare IBD","anti-TNF gut and joints","sulfasalazine peripheral arthritis","ECCO extraintestinal manifestations","arthralgia vs arthritis IBD"],
related: ["spondyloarthritis-adult","crohns-adult","uc-adult","ibd-child","uveitis","erythema-nodosum","pyoderma-gangrenosum","lbp-adult","knee-pain-adult","diffuse-idiopathic-skeletal-hyperostosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Joint swelling or inflammatory back pain in someone with Crohn's or colitis may be enteropathic arthritis — distinguish true arthritis from arthralgia, classify as type 1 (few large joints, with flares), type 2 (many small joints) or axial, treat the bowel for type 1, use local steroid and physiotherapy, limit NSAIDs, add sulfasalazine for peripheral disease, and choose an anti-TNF monoclonal (not etanercept) for axial or refractory disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Type 1</h4><p>Large joints, flares.</p></div>
<div><h4>Type 2</h4><p>Small joints.</p></div>
<div><h4>Axial</h4><p>Independent.</p></div>
<div><h4>Caution</h4><p>NSAIDs.</p></div>
<div><h4>Peripheral</h4><p>Sulfasalazine.</p></div>
<div><h4>Axial</h4><p>Anti-TNF mAb.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, sulfasalazine and azathioprine are available; infliximab requires specialist approval and may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Arthritis in ~10–20% of IBD patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gut-joint axis: shared immune pathways (IL-23/IL-17, TNF).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Orchard vs ASAS classification.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Swollen knees/ankles, dactylitis, enthesitis, inflammatory back pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Arthralgia from steroid withdrawal, osteonecrosis, septic arthritis, drug-induced lupus (anti-TNF), gout.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP, joint aspirate, X-ray/MRI SIJ, HLA-B27 (limited), faecal calprotectin.</li></ul>
` },

{ id: "staging", title: "Enteropathic arthritis tool", html: `
<p>Enter details: the tool classifies and suggests a plan.</p>
<div class="calc" data-calc="entarthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Joint and bowel together.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sulfasalazine")}; ${dr("mesalazine")} (gut); ${dr("infliximab")}; ${dr("methylprednisolone")} (injection).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: ibd-child team.</li><li>Pregnancy: sulfasalazine with folic acid; anti-TNF often continued.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Knee effusion during colitis flare", "Treat flare; aspirate/inject"],["Inflammatory back pain, IBD quiet", "MRI SIJ; anti-TNF mAb"],["Joint pain after stopping steroids", "Steroid withdrawal arthralgia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic arthritis, spinal fusion, uveitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Joint GI-rheumatology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Joint symptoms in IBD", [F.s("Arthritis vs arthralgia"), F.a, F.d("Axial?"), F.b([["Yes", F.e("Physio, anti-TNF mAb")], ["No", F.e("Type 1: treat IBD; Type 2: sulfasalazine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term NSAIDs", "IBD flare", "Short course"],["Etanercept for IBD-SpA", "Gut not treated", "Infliximab/adalimumab"],["Relying on HLA-B27", "Unreliable", "Imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Type 1 pattern?", "Few large joints with flares.")}
${qa("Intern/MO", "Drug caution?", "NSAIDs.")}
${qa("Specialist", "Biologic avoiding?", "Etanercept.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IBD enteropathic arthritis review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9524814/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">IBD-SpA systematic review 2025 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12542012/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Enteropathic arthritis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4331233/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, csDMARD", "<span class='warn'>Search summary</span>", "ECCO/reviews"],["NSAID, biologics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "entarthcalc"]], "qc")}
` }
]
});
