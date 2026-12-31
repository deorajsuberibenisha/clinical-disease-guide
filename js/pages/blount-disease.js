/* Blount disease (tibia vara) — NEW (batch N-420, 22 Dec 2026). Related: gait-variants-child, rickets-child, obesity-child, vitamin-d-deficiency, limping-child, achondroplasia, oa-adult, knee-pain-adult, fractures-child, flat-feet. Sources (search summaries): PMC7325337, PMC8303124, PMC8758907 (Langenskiöld, LaMont, age groups, recurrence); HSS Blount's disease (bracing up to 1 year, guided growth, osteotomy); PMC7000423; PubMed 15855377; Guided growth for tibia vara (PubMed 27741108); Children 2021 8:566 deformity reconstruction; PMC5072935 (infantile guided growth stage ≤ 2, 33% recurrence; obesity title). Pathophysiology, risks, physiological bowing distinction, Drennan angle thresholds, clinical signs, rickets work-up, KAFO, physeal bar, OA recalled (16° threshold not verified in search), marked. Calculator: blcalc2. */
registerPage({
id: "blount-disease",
title: "Blount disease (tibia vara)",
subtitle: "Reviews (via search summary): Langenskiöld six-stage radiographic classification — higher stages need more surgery and recur more, though stage II–III may recur; LaMont classification; Thompson and Carter age groups — infantile (≤ 3 years), juvenile (4–10), adolescent (≥ 11 before maturity), cut-offs vary; bracing first-line for infantile/adolescent disease, up to a year; surgery for failed bracing, late diagnosis or marked deformity; guided growth (tension-band hemiepiphysiodesis) usual surgical approach in growing children — predictable, well tolerated; infantile series — effective for stage ≤ 2 (33% recurrence, retreatable), caution in stage ≥ 3; tibial osteotomy when guided growth fails or near maturity; obesity linked to rising infantile Blount; adolescent growth spurt with rapid weight gain worsens varus via pressure inhibition of medial physis. Recalled: progressive varus from disordered medial proximal tibial physis growth; risk — obesity, early walking, African/Caribbean ancestry, (vitamin D deficiency differential); differentiate from physiological bowing (symmetric, improves by 2 years, MDA < 10°) — metaphyseal-diaphyseal (Drennan) angle > 16° strongly suggests Blount, 10–16° indeterminate — follow-up; unilateral or asymmetric bowing, worsening after age 2, lateral thrust in stance, internal tibial torsion, leg length discrepancy; adolescents — knee pain, often unilateral, obese; check rickets (vitamin D, calcium, phosphate, ALP), skeletal dysplasia; KAFO bracing in infantile (stage ≤ 2, < 3 years); weight management; complications — medial physeal bar (stage V–VI) needing bar resection/elevation, gait problems, early medial knee osteoarthritis.",
age: "Toddlers and adolescents", specs: ["ortho","paeds"],
keywords: ["blount disease","tibia vara","bow legs worsening toddler","infantile tibia vara","adolescent tibia vara","genu varum pathological","drennan angle","langenskiold classification"],
related: ["gait-variants-child","rickets-child","obesity-child","vitamin-d-deficiency","limping-child","achondroplasia","oa-adult","knee-pain-adult","fractures-child","flat-feet"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bow legs that are getting worse after age 2, are asymmetric, or show a sideways knee lurch when walking — especially in a heavy early walker or an obese adolescent with knee pain — may be Blount disease rather than normal toddler bowing; take standing leg X-rays (metaphyseal-diaphyseal angle over about 16° and medial tibial beaking), exclude rickets, brace young children with early disease, and refer for guided growth or osteotomy when bracing fails, stage is advanced or the child is older; weight management helps.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Worsening varus.</p></div>
<div><h4>Angle</h4><p>MDA &gt; 16°.</p></div>
<div><h4>Exclude</h4><p>Rickets.</p></div>
<div><h4>Young</h4><p>Brace.</p></div>
<div><h4>Surgery</h4><p>Guided growth.</p></div>
<div><h4>Risk</h4><p>Obesity.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check vitamin D, calcium, phosphate and ALP in any child with progressive bow legs (rickets is common) and treat with ${dr("cholecalciferol")}; persistent or asymmetric bowing with X-ray changes needs paediatric orthopaedic review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; rising with childhood obesity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Excess compressive load on the medial proximal tibial physis inhibits growth (Hueter–Volkmann), producing progressive varus, internal torsion and eventually a medial physeal bar.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age cut-offs; guided growth in stage ≥ 3.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Progressive, often asymmetric varus; lateral thrust.</li><li>Internal tibial torsion; palpable medial metaphyseal beak.</li><li>Adolescents: medial knee pain, unilateral, obese.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Physiological bowing", "Symmetric, improves by 2–3 y, MDA &lt; 10°"],["Rickets", "Wide physes, high ALP, low vitamin D"],["Skeletal dysplasia", "Short stature, family history"],["Post-traumatic/infective physeal arrest", "History, unilateral"],["Focal fibrocartilaginous dysplasia", "Unilateral, cortical lesion"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Standing long-leg X-ray; MDA, Langenskiöld stage.</li><li>Vitamin D, calcium, phosphate, ALP.</li><li>MRI/CT for physeal bar (late).</li></ul>
` },

{ id: "staging", title: "Blount tool", html: `
<p>Enter age and MDA: the tool suggests management.</p>
<div class="calc" data-calc="blcalc2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiological range: observe with serial measurements.${r(1,2)}</li><li>Infantile stage ≤ 2 under ~3 y: KAFO brace.</li><li>Failed brace/stage ≤ 2–3 with growth: guided growth.</li><li>Advanced stage or near maturity: osteotomy ± bar resection.</li><li>Weight management.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat coexisting vitamin D deficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: obesity care, knee pain management.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MDA 12° in 2-year-old", "Indeterminate — repeat in 3–6 months"],["Recurrence after guided growth", "Repeat procedure or osteotomy"],["Bar on MRI", "Bar resection, osteotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, physeal bar, leg length discrepancy, early knee OA.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months during treatment until maturity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bow legs in child", [F.s("Exam, X-ray, rickets bloods"), F.a, F.d("Progressive/asymmetric, MDA &gt; 16°?"), F.b([["Yes", F.e("Blount: brace or surgery by age/stage")], ["No", F.e("Physiological: reassure, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassuring worsening bowing after 2 y", "Late, harder surgery", "X-ray"],["Missing rickets", "Untreated deficiency", "Bloods"],["Bracing advanced stage", "Failure", "Stage first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal bowing resolves by?", "About 2–3 years.")}
${qa("Intern/MO", "X-ray angle?", "Metaphyseal-diaphyseal (Drennan) angle.")}
${qa("Specialist", "Usual surgery in growing child?", "Guided growth (hemiepiphysiodesis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Guided growth for tibia vara (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27741108/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Deformity reconstruction surgery for Blount's disease (via search summary). <a href="https://dx.doi.org/10.3390/children8070566" target="_blank" rel="noopener">Children</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, age groups, bracing, guided growth", "<span class='warn'>Search summary</span>", "Reviews/series"],["MDA thresholds, rickets, bar", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "blcalc2"]], "qc")}
` }
]
});
