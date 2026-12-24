/* Organ donation and living kidney donors — NEW (batch N-136, 16 Dec 2026). Related: kidney-transplant-adult, ckd-adult, brain-death, resuscitation-decisions, htn-adult. Sources (search summaries): KDIGO 2017 Clinical Practice Guideline on the evaluation and care of living kidney donors (Transplantation 2017; PubMed 28742762; GRADE; voluntary donation without undue pressure; individual benefit/risk; eGFR by creatinine + cystatin C or repeated; diabetes history, glucose/HbA1c; ESKD risk predictors age, race, sex, eGFR, albuminuria, BMI, hypertension, diabetes), CJASN 2020 review. Merck Brain death (determination before deceased donation). Marked: numeric thresholds, Indian law, Bhutan practice (expert/summary/local). No image used. */
registerPage({
id: "organ-donation",
title: "Organ donation and living kidney donors",
subtitle: "Most Bhutanese patients with kidney failure who get a transplant receive a kidney from a living relative, usually at a hospital in India. Donors must be healthy, fully informed and free from pressure or payment, with careful checks of kidney function, blood pressure and diabetes risk and lifelong follow-up.",
age: "Adults", specs: ["neph","medicine"],
keywords: ["organ donation","living kidney donor","kidney donor evaluation","KDIGO donor","transplant donor","deceased donation"],
related: ["kidney-transplant-adult","ckd-adult","brain-death","resuscitation-decisions","htn-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Living donation must be <b>voluntary without undue pressure</b>; assess each donor's lifetime risk using age, eGFR, albuminuria, BMI, blood pressure and diabetes (KDIGO).${r(1)} Deceased donation depends on brain-death determination and a legal framework (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Voluntary</h4><p>No pressure.</p></div>
<div><h4>Kidney</h4><p>eGFR, ACR.</p></div>
<div><h4>Metabolic</h4><p>BP, glucose.</p></div>
<div><h4>Weight</h4><p>BMI.</p></div>
<div><h4>Lifelong</h4><p>Follow-up.</p></div>
<div><h4>Law</h4><p>Relatives.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Kidney transplants for Bhutanese patients are mostly done abroad, chiefly in India, with living-related donors; the government supports treatment referral ${LB.loc()}. Deceased organ donation is not established in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Note"], [["Living related", "Most common for Bhutanese patients " + LB.loc()],["Deceased (brain death)", "Needs legal framework (Merck)"]])}
` },

{ id: "patho", title: "Donor risk", html: `
<p>Small increase in lifetime kidney failure risk; depends on predictors (KDIGO).</p>
` },

{ id: "conflicts", title: "Thresholds", html: `
<p>Numeric cut-offs vary; KDIGO uses individual risk ${r(1)}.</p>
` },

{ id: "presentation", title: "Donor evaluation (KDIGO)", html: `
<ul><li>Voluntariness, kidney function, albuminuria, BP, glucose, BMI, infections, stones, family history.</li></ul>
` },

{ id: "ddx", title: "Usual exclusions", html: `
${tbl(["Feature", "Note"], [["Diabetes", LB.exp()],["Low eGFR, albuminuria", LB.exp()],["Uncontrolled hypertension", LB.exp()],["Coercion, payment", "KDIGO"]])}
` },

{ id: "invest", title: "Tests (KDIGO)", html: `
<p>eGFR (creatinine + cystatin C), ACR, fasting glucose/HbA1c, BP, imaging, viral screen.</p>
` },

{ id: "staging", title: "Donor screen tool", html: `
<p>Enter donor data: the tool flags concerns (KDIGO; thresholds expert).</p>
<div class="calc" data-calc="donorcheck"></div>
` },

{ id: "manage", title: "After donation", html: `
<ul><li>Yearly BP, eGFR, ACR ${LB.exp()}.</li><li>Avoid NSAIDs; healthy weight ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Avoid ${dr("ibuprofen")}/${dr("diclofenac")} long term after donation ${LB.exp()}.</p>
` },

{ id: "populations", title: "Recipients", html: `
<p>See kidney-transplant-adult.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Mother, 55, BP 150/95, wants to donate", "Specialist risk assessment"],
["Unrelated 'donor' offered for money", "Stop — illegal"]])}
` },

{ id: "complications", title: "Donor risks", html: `
<p>Surgery, hypertension, small kidney failure risk (KDIGO).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong donor follow-up (KDIGO).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Potential living donor", [F.s("Voluntary?"), F.a, F.e("Kidney, BP, glucose, BMI"), F.a, F.e("Specialist approval")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Skipping consent checks", "Coercion", "Independent assessment"],
["No follow-up after donation", "Missed hypertension", "Yearly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core ethical requirement?", "Voluntary donation (KDIGO).")}
${qa("Intern/MO", "Kidney function test?", "eGFR (creatinine + cystatin C) (KDIGO).")}
${qa("Specialist", "Risk predictors?", "Age, eGFR, albuminuria, BMI, BP, diabetes (KDIGO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2017 Clinical Practice Guideline on the Evaluation and Care of Living Kidney Donors (PubMed 28742762) via search summary. <a href="https://kdigo.org/guidelines/living-kidney-donor/" target="_blank" rel="noopener">kdigo.org</a></li>
<li id="ref-2">Merck Manual Professional Version. Brain death/death by neurologic criteria.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["KDIGO", "<span class='warn'>Search summary</span>", "Principles"],
["Thresholds, law", "<span class='warn'>Expert/local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "donorcheck"]], "qc")}
` }
]
});
