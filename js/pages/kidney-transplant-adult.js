/* Kidney transplant follow-up — adults. NEW page (batch N-20, 4 Dec 2026, session local_93502731).
   Sources read directly 4 Dec 2026: Merck Manual Professional, Kidney Transplantation (last updated Sept 2026): indication end-stage kidney failure;
   contraindications; donors; induction (ATG, alemtuzumab, basiliximab); calcineurin inhibitor (ciclosporin, tacrolimus) titrated to trough levels + antimetabolite
   (mycophenolate or azathioprine) + glucocorticoid taper; early surgical complications (bleeding, vascular thrombosis, ureteric leak/obstruction); rejection
   5–15% in year 1 — hyperacute (minutes–hours, fever, anuria), accelerated (days), acute (days–weeks: fever, rising creatinine, hypertension, weight gain,
   graft swelling/tenderness, urinary sediment), chronic (months–years: proteinuria, nephrotic); biopsy; pulse steroids/ALG; chronic allograft nephropathy
   (≥3 months; CNI toxicity, diabetic/hypertensive nephropathy, BK virus; most late graft loss); cancer 2–4× (lymphoma 30×, skin cancer); CMV commonest
   opportunistic infection; BK nephropathy; EBV → PTLD; influenza and COVID-19 higher mortality.
   Bhutan: STG 2024 has no transplant section; NEML 2025 tacrolimus 1 mg, ciclosporin 25/50/100 mg, mycophenolate mofetil 250/500 mg. Drug-interaction
   examples and sick-day rules = LB.exp. Transplant surgery for Bhutanese patients is mostly done abroad = LB.loc. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "kidney-transplant-adult",
title: "Kidney Transplant Follow-up — Adults",
subtitle: "Most care after a transplant happens far from the transplant centre: keep immunosuppressant levels right, catch rejection and infection early, check every new drug for interactions, and screen for cancer",
age: "Adult", specs: ["neph", "medicine"],
keywords: ["kidney transplant", "renal transplant", "transplant rejection", "tacrolimus", "ciclosporin", "cyclosporine", "mycophenolate", "immunosuppression", "trough level", "CMV", "BK virus", "PTLD", "chronic allograft nephropathy", "calcineurin inhibitor toxicity"],
related: ["ckd-adult", "dialysis-adult", "aki-adult", "htn-adult", "dm-adult", "sepsis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A transplant patient with a fever or a rising creatinine needs the same day's attention. Immunosuppression hides signs of infection, and acute rejection is often silent until the creatinine moves.</p>
<div class="glance">
<div><h4>Drugs</h4><p>Calcineurin inhibitor (tacrolimus or ciclosporin) to a trough level + mycophenolate/azathioprine + steroid ${r(1)}.</p></div>
<div><h4>Rejection</h4><p>5–15% in year 1: fever, rising creatinine, hypertension, weight gain, tender graft ${r(1)}.</p></div>
<div><h4>Infection</h4><p>CMV commonest; BK virus damages the graft; EBV → lymphoma ${r(1)}.</p></div>
<div><h4>Cancer</h4><p>2–4 times more common; skin cancer and lymphoma ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no transplant section. Most Bhutanese recipients have surgery abroad and return for long-term care. Tacrolimus 1 mg, ciclosporin and mycophenolate are on the NEML 2025, so keep the transplant centre's dosing letter and trough targets in the file. ${LB.loc()}</p>`)}
<div class="calc" data-calc="txcheck"></div>
` },
{ id: "overview", title: "Transplant in brief", html: `${tbl(["Feature", "Detail"], [["Indication", "End-stage kidney failure " + r(1)], ["Donors", "Deceased (brain death or circulatory death) or living " + r(1)], ["Immunosuppression", "Induction at surgery; then CNI + antimetabolite + tapering steroid " + r(1)], ["Late graft loss", "Mostly chronic allograft nephropathy " + r(1)]])}` },
{ id: "patho", title: "Why problems happen", html: `${F.chart("Transplanted kidney", [F.d("Immune system recognises donor tissue"), F.a, F.b([["Too little suppression", F.e("Rejection")], ["Too much / long-term", F.e("Infection (CMV, BK, EBV), cancer, CNI toxicity")]]), F.a, F.s("Balance with trough levels and close follow-up")])}` },
{ id: "conflicts", title: "Points of practice", html: `${tbl(["Topic", "Merck", "This guide"], [["Rising creatinine", "Biopsy if diagnosis unclear (rejection vs CNI toxicity vs BK)", "Call the transplant centre the same day; check trough level and urine " + LB.exp()], ["New drugs", "—", "Check every new drug for interactions with tacrolimus/ciclosporin " + LB.exp()]])}` },
{ id: "presentation", title: "Rejection types", html: `${tbl(["Type", "Timing", "Features"], [["Hyperacute", "Minutes–hours", "Fever, anuria (HLA incompatibility) " + r(1)], ["Accelerated", "Days", "Fever, oliguria, swollen tender graft " + r(1)], ["Acute", "Days–weeks", "Fever, rising creatinine, hypertension, weight gain, graft tenderness; protein, lymphocytes, tubular cells in urine " + r(1)], ["Chronic", "Months–years", "Proteinuria ± hypertension, nephrotic syndrome " + r(1)]])}
<h3>The typical patient</h3><p>A 38-year-old woman had a living-donor transplant in India 8 months ago. She comes to Gelephu hospital with fever and a creatinine of 2.1 mg/dL, up from 1.2. Look for infection, check the tacrolimus trough and urine, and phone the transplant centre the same day: this could be acute rejection, infection or drug toxicity ${r(1)} ${LB.exp()}.</p>` },
{ id: "ddx", title: "Rising creatinine after transplant", html: `${tbl(["Cause", "Clue"], [["Acute rejection", "Fever, tender graft, hypertension " + r(1)], ["Calcineurin inhibitor toxicity", "High trough level; new interacting drug " + r(1)], ["BK polyomavirus nephropathy", "Progressive graft dysfunction " + r(1)], ["Ureteric obstruction/leak", "Early; ultrasound " + r(1)], ["Dehydration, infection, NSAIDs", "History " + LB.exp()]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Creatinine, electrolytes, full blood count, urine microscopy and protein ${r(1)}.</li><li>Tacrolimus or ciclosporin trough level ${r(1)}.</li><li>Graft ultrasound with Doppler ${LB.exp()}.</li><li>Graft biopsy at the transplant centre when unclear ${r(1)}.</li><li>CMV, BK, EBV testing as the centre advises ${r(1)}.</li></ul>` },
{ id: "staging", title: "Time after transplant", html: `${tbl(["Period", "Main risks"], [["First weeks", "Surgical: bleeding, thrombosis, ureteric leak/obstruction " + r(1)], ["First year", "Acute rejection (5–15%), CMV " + r(1)], ["Years", "Chronic allograft nephropathy, cancer, cardiovascular disease " + r(1)]])}` },
{ id: "manage", title: "Management", html: `<ul><li>Continue immunosuppression exactly as the centre prescribed; never stop it for minor illness ${LB.exp()}.</li><li>Rejection: pulse glucocorticoids or antilymphocyte globulin at the centre ${r(1)}.</li><li>Control blood pressure, diabetes and lipids ${LB.exp()}.</li><li>Inactivated vaccines (influenza yearly); avoid live vaccines ${LB.exp()}.</li><li>Skin checks and sun protection; cancer screening ${r(1)}.</li></ul>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("tacrolimus", "Tacrolimus")}, ${D("mycophenolic-acid", "mycophenolate")}, prednisolone (NEML: tacrolimus 1 mg, ciclosporin, mycophenolate mofetil).</li><li>Interactions: azoles and macrolides can raise, and rifampicin lower, calcineurin inhibitor levels — check before prescribing ${LB.exp()}.</li><li>Avoid NSAIDs ${LB.exp()}.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy</b>: plan with the transplant centre; mycophenolate is teratogenic ${LB.exp()}.</li><li><b>Diabetes</b> after transplant is common with tacrolimus and steroids ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Fever 39 °C, 3 months after transplant", "Admit; cultures; consider CMV; contact centre"], ["Needs treatment for TB", "Rifampicin lowers CNI levels — plan with the transplant team"], ["Fungal infection needing fluconazole", "Raises tacrolimus — check level"], ["Painless skin nodule", "Biopsy — skin cancer is common"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Rejection; chronic allograft nephropathy ${r(1)}.</li><li>CMV, BK, EBV, influenza and COVID-19 with higher mortality ${r(1)}.</li><li>Cancer 2–4×; lymphoma 30×; skin cancer ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Creatinine and trough levels as often as the centre directs ${r(1)}.</li><li>Annual skin examination ${LB.exp()}.</li><li>Keep the centre's contact and dosing letter in the file.</li></ul>` },
{ id: "images", title: "Images", html: `` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Transplant patient unwell", [F.d("Fever or creatinine up?"), F.a, F.b([["Yes", F.e("Same-day: cultures, trough level, urine, ultrasound; call centre")], ["No", F.ok("Routine review: BP, glucose, levels, skin")]])])}` },
{ id: "pearls", title: "Pearls", html: `${tbl(["Mistake", "Better"], [["Starting clarithromycin or fluconazole without checking", "Check interactions and levels"], ["Stopping immunosuppression for a cold", "Continue; seek advice"], ["Ignoring a small creatinine rise", "Act early — rejection is often silent"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Most common opportunistic infection after transplant?", "Cytomegalovirus.")}${qa("Intern/MO", "Features of acute rejection?", "Fever, rising creatinine, hypertension, weight gain, tender graft.")}${qa("Specialist", "Main causes of chronic allograft nephropathy?", "Calcineurin inhibitor toxicity, diabetic or hypertensive nephropathy, BK virus.")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Kidney Transplantation, last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/transplantation/kidney-transplantation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result", "Note"], [["Rejection, complications", "<span class='pass'>Checked</span>", "Merck Sept 2026"], ["NEML", "<span class='pass'>Checked</span>", "Tacrolimus, ciclosporin, mycophenolate"], ["Interactions, vaccines, sick-day advice", "Expert guidance", "Marked"]], "qc")}` }
]
});
})();
