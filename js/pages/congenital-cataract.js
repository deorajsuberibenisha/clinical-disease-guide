/* Congenital and infantile cataract — NEW (batch N-374, 22 Dec 2026). Related: cataract, retinoblastoma, rubella, inborn-errors-metabolism, down-child, squint-amblyopia, newborn-examination, congenital-cmv, torch-screen-interpretation, glaucoma. Sources (search summaries): RCOphth College News 2022 (critical windows ~6–8 weeks unilateral, 8–12 weeks bilateral; glaucoma trade-off); PubMed 40582417 (2025 — age at surgery, 5-year acuity); AAO EyeNet Infant Aphakia Treatment Study; PMC3310432, PMC10591921 reviews; Medscape congenital cataract. Screening schedule, causes, work-up, follow-up recalled, marked. Calculator: ccatcalc. */
registerPage({
id: "congenital-cataract",
title: "Congenital and infantile cataract",
subtitle: "Dense unilateral cataract has a critical window of about 6–8 weeks and bilateral about 8–12 weeks for surgery to avoid deprivation amblyopia (UK RCOphth source); earlier surgery lowers amblyopia but raises glaucoma risk; 2025 registry — unilateral surgery before 2 months gave better 5-year acuity; Infant Aphakia Treatment Study — contact lens and IOL give similar acuity after unilateral surgery < 7 months but IOL needs more reoperations (via search summary). Recalled: commonest treatable cause of childhood blindness; red reflex test at birth and 6–8 weeks; absent/white reflex — urgent ophthalmology (also exclude retinoblastoma); causes — idiopathic, genetic (autosomal dominant), TORCH (rubella), galactosaemia, Down syndrome, hypocalcaemia; bilateral → TORCH, galactose, calcium, karyotype if dysmorphic; lifelong follow-up: glasses/contact lenses, patching, glaucoma checks;",
age: "Newborns and infants", specs: ["eye","neo","paeds"],
keywords: ["congenital cataract","infantile cataract","white pupil baby","leukocoria","absent red reflex","red reflex test newborn","paediatric cataract surgery","aphakia contact lens","deprivation amblyopia","congenital rubella cataract","galactosaemia cataract"],
related: ["cataract","retinoblastoma","rubella","inborn-errors-metabolism","down-child","squint-amblyopia","newborn-examination","congenital-cmv","torch-screen-interpretation","glaucoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A white pupil, a missing or unequal red reflex, a wobbling eye or a baby who does not fix and follow by 6–8 weeks may have a cataract — a treatable cause of lifelong blindness if missed; check the red reflex at birth and at the 6–8-week check, refer any abnormality urgently (also to exclude retinoblastoma), because dense cataracts need surgery within about the first 6–8 weeks (one eye) or 8–12 weeks (both eyes), followed by years of contact lenses or glasses, patching and glaucoma checks.${r(1,2)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Red reflex.</p></div>
<div><h4>When</h4><p>Birth, 6–8 wk.</p></div>
<div><h4>Abnormal</h4><p>Urgent referral.</p></div>
<div><h4>Unilateral</h4><p>Surgery ~6–8 wk.</p></div>
<div><h4>Bilateral</h4><p>~8–12 wk.</p></div>
<div><h4>After</h4><p>Lenses, patching.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, paediatric cataract surgery is done at JDWNRH; health workers should check the red reflex at birth and at the 6-week immunisation visit, and refer any white pupil the same week ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 2–4 per 10,000 births; responsible for a large share of treatable childhood blindness (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lens opacity blocks a clear image during the critical period of visual development → deprivation amblyopia and nystagmus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact timing windows and IOL versus contact lens in infants.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Leukocoria, absent/asymmetric red reflex.</li><li>Poor fixation, nystagmus (late sign in bilateral), squint.</li><li>Associated features: dysmorphism, deafness, heart defects (rubella).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Retinoblastoma, retinopathy of prematurity, persistent fetal vasculature, Coats disease, coloboma, corneal opacity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ophthalmology: slit lamp, dilated fundus, B-scan if no view.</li><li>Bilateral: TORCH serology, urine reducing substances/galactose screen, calcium, glucose; karyotype if dysmorphic; family exam.</li></ul>
` },

{ id: "staging", title: "Cataract tool", html: `
<p>Enter details: the tool gives urgency and work-up.</p>
<div class="calc" data-calc="ccatcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dense/visually significant: lensectomy with posterior capsulotomy and anterior vitrectomy in the critical window.${r(1,2)}</li><li>Optical correction: contact lens or glasses (aphakia) or IOL in older infants.</li><li>Patching for amblyopia (unilateral).</li><li>Partial/small cataracts: observe, dilating drops, glasses.</li><li>Lifelong glaucoma surveillance.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Post-operative topical steroid and antibiotic drops (specialist); ${dr("atropine")} drops in selected cases.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Congenital rubella: deafness, heart disease; prevent with MR vaccination.</li><li>Galactosaemia: cataract can reverse with lactose-free diet.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Absent red reflex in one eye at 6 weeks", "Urgent referral — this week"],["Bilateral cataract, jaundice, poor feeding", "Galactosaemia — stop milk, urine test"],["Parents miss contact lens follow-up", "Support, outreach — vision depends on it"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Amblyopia, nystagmus, glaucoma (aphakic), visual axis opacification, retinal detachment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent in first year (refraction, lens changes), then lifelong eye pressure checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn red reflex", [F.s("Check at birth and 6–8 weeks"), F.a, F.d("Abnormal or white?"), F.b([["Yes", F.e("Urgent ophthalmology")], ["No", F.e("Routine checks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not doing red reflex", "Missed cataract", "Every newborn"],["'Wait and see' a white pupil", "Amblyopia, missed retinoblastoma", "Urgent referral"],["Surgery without optical rehab", "Poor vision", "Lenses + patching"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening test?", "Red reflex.")}
${qa("Intern/MO", "Serious differential of white pupil?", "Retinoblastoma.")}
${qa("Specialist", "IATS finding?", "Contact lens ≈ IOL acuity, more reoperations with IOL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOphth College News 2022, paediatric cataract (via search summary). <a href="https://www.rcophth.ac.uk/wp-content/uploads/2023/01/College-News-July-2022-FOCUS.pdf" target="_blank" rel="noopener">RCOphth</a></li>
<li id="ref-2">Infant aphakia: putting study results into practice, AAO (via search summary). <a href="https://aao.org/eyenet/article/infant-aphakia-putting-study-results-into-practice" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Timing windows, IATS", "<span class='warn'>Search summary</span>", "RCOphth, AAO"],["Screening, causes, work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccatcalc"]], "qc")}
` }
]
});
