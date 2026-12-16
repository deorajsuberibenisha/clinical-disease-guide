/* Approach to night sweats — NEW (batch N-119, 16 Dec 2026).
   Related: tb-adult, hiv-adult, leukaemia-lymphoma, menopause-adult, hyperhidrosis, thyroid-adult, fever-approach, weightloss-adult.
   Sources read: Mold JW, Holtzclaw BJ, McCarthy L. Night sweats: a systematic review of the literature. J Am Board Fam Med 2012;25:878–93
   (abstract via Europe PMC: prevalence 10% of older primary-care patients to 60% of obstetric inpatients; life expectancy of primary-care patients
   with night sweats not reduced; many suggested causes poorly supported; algorithms not evidence-based; alpha-blockers may reduce SSRI-related
   sweats; thalidomide/thioridazine in terminal cancer). Bhutan STG 2024 — night sweats listed among TB symptoms. Merck splenomegaly (lymphoma,
   infection) and hirsutism pages (weight loss/fever = occult cancer) for cause groups. Marked: cause list, red flags and test sequence (expert;
   B-symptom definition from lymphoma staging), menopause vasomotor symptoms (see menopause chapter). */
registerPage({
id: "night-sweats-approach",
title: "Approach to night sweats",
subtitle: "Waking drenched in sweat is common and usually harmless — menopause, warm bedding, drugs, reflux, anxiety or alcohol. But with fever, weight loss, cough or lumps it can mean tuberculosis, HIV or lymphoma, which matter most in Bhutan and South Asia. Ask the right questions and test selectively.",
age: "Adults (also adolescents)", specs: ["medicine", "id", "onc"],
keywords: ["night sweats", "nocturnal sweating", "drenching sweats", "B symptoms", "sweating at night", "TB symptoms", "lymphoma symptoms", "hot flushes night", "sleep hyperhidrosis"],
related: ["tb-adult", "hiv-adult", "leukaemia-lymphoma", "menopause-adult", "hyperhidrosis", "thyroid-adult", "fever-approach", "weightloss-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Night sweats are common — 10% of older primary-care patients up to 60% of obstetric inpatients — and in primary care they did not reduce life expectancy; the symptom alone is non-specific (systematic review).${r(1)} Bhutan STG lists night sweats among TB symptoms.${r(2)} Look for <b>red flags: fever, weight loss, cough > 2 weeks, lymph nodes, HIV risk</b> ${LB.exp()}.</p>
<div class="glance">
<div><h4>Usually</h4><p>Benign.</p></div>
<div><h4>Menopause</h4><p>Commonest in women.</p></div>
<div><h4>Bhutan first</h4><p>Think TB.</p></div>
<div><h4>Also</h4><p>HIV, lymphoma.</p></div>
<div><h4>Drugs</h4><p>SSRIs, steroids.</p></div>
<div><h4>Red flag</h4><p>Weight loss, fever.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With TB still common, anyone with night sweats plus cough ≥ 2 weeks, fever or weight loss should have sputum GeneXpert and chest X-ray (STG TB symptom list) ${r(2)}. HIV testing is free and confidential ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [
["Physiological/environment", "Warm room/bedding, alcohol, spicy food, exercise late " + LB.exp()],
["Hormonal", "Menopause, pregnancy, hyperthyroidism, hypoglycaemia (insulin/sulfonylurea), phaeochromocytoma " + LB.exp()],
["Drugs", "Antidepressants (SSRIs), antipyretics, steroids, opioid/alcohol withdrawal (review: SSRIs)"],
["Infection", "TB, HIV, endocarditis, abscess, brucellosis, malaria " + LB.exp()],
["Malignancy", "Lymphoma (B symptoms), leukaemia, solid tumours " + LB.exp()],
["Other", "GERD, obstructive sleep apnoea, anxiety, idiopathic hyperhidrosis " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanisms", html: `<p>Hypothalamic thermoregulatory set-point changes (cytokines in infection and cancer, oestrogen withdrawal), sympathetic surges (hypoglycaemia, withdrawal, apnoea) and drugs (serotonergic) trigger sweating ${LB.exp()}. The review found most proposed mechanisms poorly studied.${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Routine tests for isolated night sweats", "Algorithm-based panel", "Algorithms not evidence-based (review)", "Targeted tests by red flags " + LB.exp()],
["Drug treatment", "Alpha-blockers for SSRI sweats (review)", "Change antidepressant", "Either " + LB.exp()]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Drenching (changing clothes/bedding) vs mild; how often; duration (expert).</li>
<li>Fever, weight loss > 10%, cough, lumps (B symptoms), HIV risk, travel, TB contact (expert).</li>
<li>Menstrual status, hot flushes; palpitations, tremor; snoring/apnoea; reflux; drugs and alcohol (expert).</li>
<li>Examine: temperature, weight, lymph nodes, spleen, chest, thyroid, heart murmurs (expert).</li>
</ul>
` },

{ id: "ddx", title: "Patterns", html: `
${tbl(["Pattern", "Think of"], [
["Cough ≥ 2 weeks, weight loss", "Tuberculosis (STG)"],
["Lymph nodes, itch, weight loss", "Lymphoma"],
["Woman 45–55, hot flushes", "Menopause"],
["Started a new SSRI", "Drug-induced (review)"],
["Snoring, daytime sleepiness", "Obstructive sleep apnoea"],
["Diabetic on insulin, nightmares", "Nocturnal hypoglycaemia"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["CBC, ESR/CRP", "Red flags " + LB.exp()],
["Sputum GeneXpert, chest X-ray", "TB symptoms (STG)"],
["HIV test", "Any risk or unexplained " + LB.exp()],
["TSH", "Palpitations, tremor " + LB.exp()],
["Blood cultures, echo", "Fever + murmur " + LB.exp()],
["LDH, imaging, node biopsy", "Lymphadenopathy " + LB.exp()],
["Glucose diary", "On insulin/sulfonylurea " + LB.exp()]])}` },

{ id: "staging", title: "Night sweats triage tool", html: `
<p>Tick what applies: the tool flags urgency and suggests tests (STG TB symptoms; review; expert red flags).</p>
<div class="calc" data-calc="sweatchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause (TB, HIV, lymphoma, thyroid, menopause) ${LB.exp()}.</li>
<li>No red flags: cooler room, light bedding, avoid alcohol/late spicy meals; review in 4–6 weeks ${LB.exp()}.</li>
<li>SSRI-related: change antidepressant or consider an alpha-blocker (review).${r(1)}</li>
<li>Menopause: see menopause chapter (HRT, non-hormonal options) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No specific drug for night sweats; avoid empirical TB treatment without testing ${LB.exp()}. Alpha-blockers may help SSRI-related sweats (review).${r(1)}</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy/postpartum", "Very common, usually physiological (review prevalence)"],
["People with HIV", "TB, lymphoma, MAC " + LB.exp()],
["Children", "Often normal (warm room); TB if weight loss " + LB.exp()],
["Older adults", "Malignancy, TB, drugs " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Monk with 3 weeks of cough and sweats", "Sputum GeneXpert, chest X-ray"],
["Young man, sweats, painless neck node", "Excision biopsy — lymphoma"],
["Woman on sertraline with new sweats", "Drug effect — adjust"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Note"], [
["Missed TB/lymphoma", "Delayed diagnosis " + LB.exp()],
["Sleep disruption, fatigue", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>If initial assessment is reassuring, review in 4–6 weeks or sooner if weight loss, fever or new lumps appear ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Night sweats", [F.s("History, weight, nodes"), F.a, F.d("Red flags?"), F.a, F.b([["Yes", F.e("TB tests, HIV, CBC, imaging")], ["No", F.e("Environment, drugs, menopause; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring weight", "TB/lymphoma missed", "Weigh every time"],
["Full panel for everyone", "Low yield (review)", "Target by red flags"],
["Not asking about SSRIs", "Easy cause missed", "Drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name three serious causes.", "TB, HIV, lymphoma.")}
${qa("Intern/MO", "First tests in Bhutan with cough?", "Sputum GeneXpert and chest X-ray (STG).")}
${qa("Specialist", "Do night sweats alone predict mortality?", "No — not in primary care (review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mold JW, Holtzclaw BJ, McCarthy L. Night sweats: a systematic review of the literature. J Am Board Fam Med 2012;25(6):878–93. <a href="https://doi.org/10.3122/jabfm.2012.06.120033" target="_blank" rel="noopener">doi:10.3122/jabfm.2012.06.120033</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — tuberculosis symptoms.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Mold 2012 review", "<span class='warn'>Abstract read</span>", "Prevalence, prognosis"],
["Bhutan STG", "<span class='pass'>Read directly</span>", "TB symptoms"],
["Calculator", "<span class='pass'>Tested</span>", "sweatchk"]], "qc")}` }
]
});
