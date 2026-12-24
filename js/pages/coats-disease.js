/* Coats disease — NEW (batch N-306, 22 Dec 2026). Related: retinoblastoma, retinal-detachment, squint-amblyopia, glaucoma, persistent-fetal-vasculature, low-vision, cataract, uveitis, newborn-examination, sudden-vision-loss. Sources (search summaries): EyeWiki Coats disease; AAO EyeNet characteristics and management; Shields classification 2001 (150 cases; stages 1–5); 2025 expert consensus (agreement on Shields classification; stage 3–4 management contested); global collaborative study unilateral Coats (PubMed 39613161 — 84.7% male); laser preferred, cryotherapy for significant SRF; anti-VEGF role evolving, cryo + anti-VEGF ↑ TRD, laser + anti-VEGF protective. Surgery/enucleation details recalled, marked. Calculator: coatscalc. */
registerPage({
id: "coats-disease",
title: "Coats disease",
subtitle: "An idiopathic retinal vascular disorder: telangiectatic, leaky retinal vessels cause intraretinal and subretinal exudation and exudative retinal detachment. Typical patient (via search summary): unilateral, about 85% male, onset usually before age 15. Presents with leukocoria, strabismus or reduced vision. Must be distinguished from retinoblastoma: calcification on ultrasound or CT suggests retinoblastoma. Shields staging (2001; endorsed by 2025 expert consensus; via search summary): 1: telangiectasia; 2: plus exudation (2A extrafoveal, 2B foveal); 3: plus exudative detachment (3A subtotal, 3B total); 4: plus glaucoma; 5: end-stage; Treatment (via search summary): Observe mild cases; Laser photoablation of telangiectasia (preferred); cryotherapy when subretinal fluid prevents laser; Anti-VEGF reduces exudation; its role is still being defined. Laser plus anti-VEGF appeared protective, but cryotherapy plus anti-VEGF raised the risk of tractional detachment; Recalled: vitreoretinal surgery for advanced detachment; enucleation for a blind, painful eye; Amblyopia therapy and lifelong follow-up (recurrence);",
age: "Children (mostly boys < 15 years)", specs: ["eye","paeds"],
keywords: ["Coats disease","retinal telangiectasia exudation","leukocoria boy unilateral","exudative retinal detachment child","Shields classification Coats","retinoblastoma differential calcification","laser photoablation telangiectasia","cryotherapy retina child","anti-VEGF Coats","strabismus leukocoria referral","neovascular glaucoma child","amblyopia Coats"],
related: ["retinoblastoma","retinal-detachment","squint-amblyopia","glaucoma","persistent-fetal-vasculature","low-vision","cataract","uveitis","newborn-examination","sudden-vision-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A boy with a white pupil reflex, new squint or reduced vision in one eye needs urgent ophthalmology — retinoblastoma must be excluded (calcification favours retinoblastoma), and yellow exudates with telangiectatic vessels suggest Coats disease, which is staged by Shields and treated with laser (or cryotherapy), sometimes with anti-VEGF, plus amblyopia care and lifelong follow-up.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Boys, unilateral.</p></div>
<div><h4>Sign</h4><p>Leukocoria.</p></div>
<div><h4>Exclude</h4><p>Retinoblastoma.</p></div>
<div><h4>Stage</h4><p>Shields 1–5.</p></div>
<div><h4>Treat</h4><p>Laser/cryo.</p></div>
<div><h4>Follow</h4><p>Lifelong.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any child with leukocoria must be referred same-week to JDWNRH ophthalmology to exclude retinoblastoma; laser is available but advanced cases may need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, sight-threatening ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Breakdown of blood–retinal barrier in telangiectatic vessels (somatic factors suspected).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of stages 3–4; anti-VEGF role.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Leukocoria/xanthocoria, strabismus, reduced vision, exudates.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Retinoblastoma, PFV, ROP, toxocariasis, FEVR.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dilated fundus, ultrasound, fluorescein angiography, OCT; CT/MRI if retinoblastoma doubt (avoid CT radiation where possible).</li></ul>
` },

{ id: "staging", title: "Coats tool", html: `
<p>Tick findings: the tool stages and suggests treatment.</p>
<div class="calc" data-calc="coatscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Ablation of telangiectasia; anti-VEGF adjunct; surgery for detachment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anti-VEGF (intravitreal, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: amblyopia risk.</li><li>Adult-onset Coats: milder.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Leukocoria + calcification on US", "Retinoblastoma pathway"],["Total exudative RD, age 3", "Specialist — drainage/laser/cryo"],["Blind painful eye", "Enucleation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Total RD, glaucoma, phthisis, amblyopia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular retinal review lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with leukocoria", [F.s("Urgent ophthalmology + ultrasound"), F.a, F.d("Calcification/tumour?"), F.b([["Yes", F.e("Retinoblastoma pathway")], ["No", F.e("Coats? stage + laser/cryo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delayed referral of leukocoria", "Missed retinoblastoma", "Urgent"],["Treating squint only", "Missed retina", "Dilated exam"],["Stopping follow-up", "Recurrence", "Lifelong"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Young boy, unilateral.")}
${qa("Intern/MO", "Main differential?", "Retinoblastoma.")}
${qa("Specialist", "Classification?", "Shields stages 1–5.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Coats disease (via search summary). <a href="https://eyewiki.aao.org/Coats_Disease" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">AAO EyeNet. Coats disease management (via search summary). <a href="https://aao.org/eyenet/article/characteristics-management-of-coats-disease" target="_blank" rel="noopener">AAO</a></li>
<li id="ref-3">Unilateral Coats global study (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39613161/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, treatment", "<span class='warn'>Search summary</span>", "AAO/consensus"],["Surgery details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "coatscalc"]], "qc")}
` }
]
});
