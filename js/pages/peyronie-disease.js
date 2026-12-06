/* Peyronie disease. NEW disease (batch N-64, 6 Dec 2026).
   Sources read: Merck Manual Professional, Peyronie Disease (Patrick J. Shenot, full review Dec 2025, updated Sept 2026: fibrosis of cavernous
   sheaths; deviated, sometimes painful erection; similar to Dupuytren, possibly trauma during intercourse; may prevent penetration; clinical
   diagnosis, ultrasound of erect penis; may resolve over months; mild without dysfunction needs no treatment; verapamil or high-potency
   glucocorticoid injections; collagenase for curvature > 30° with palpable plaque, 1–4 cycles ~6 weeks apart, 2 injections each, plus
   remodelling; oral vitamin E / potassium para-aminobenzoate unproven; oral steroids ineffective; traction; plication (shortens);
   grafting; prosthesis). MedlinePlus 001278 Curvature of the penis (men ≥ 40; after prostate surgery/radiation; Dupuytren link). */
(function () {
registerPage({
id: "peyronie-disease",
title: "Peyronie Disease (Penile Curvature)",
subtitle: "A scar (plaque) in the penis that bends the erection and can make it painful or prevent intercourse. Mild cases settle or need nothing; injections, traction or surgery are for curvature that interferes with sex.",
age: "Men over 40", specs: ["uro", "surg"],
keywords: ["Peyronie disease", "Peyronie's disease", "penile curvature", "bent penis", "penile plaque", "painful erection", "collagenase penis", "penile plication"],
related: ["ed-adult", "dupuytren-contracture", "bph-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fibrosis of the penile sheaths causing a deviated, sometimes painful erection ${r(1)}.</p>
<div class="glance"><div><h4>Who</h4><p>Men over 40; after penile injury or prostate treatment ${r(2)}.</p></div><div><h4>Diagnose</h4><p>History and examination; ultrasound of the erect penis ${r(1)}.</p></div><div><h4>Mild</h4><p>No sexual problem → no treatment; may improve over months ${r(1)}.</p></div><div><h4>Treatment</h4><p>Plaque injections, traction, plication or grafting ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Specialist treatment (injections, surgery) is available only through urology at JDWNRH. Reassure men that it is not cancer and is not sexually transmitted.</p>${LB.loc()}`)}` },
{ id: "overview", title: "The condition", html: `${tbl(["Feature", "Detail"], [["Cause", "Unknown; resembles Dupuytren contracture; past trauma, possibly during intercourse " + r(1, 2)], ["Risk", "Age ≥ 40; prostate surgery or radiation; Dupuytren contracture " + r(2)], ["Effects", "Curved erection, pain, difficult penetration, reduced rigidity distally " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Peyronie", [F.s("Injury / fibrosis of the tunica"), F.a, F.e("Plaque shortens one side → curvature towards it")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Treatment", "Merck"], [["Oral vitamin E, potassium para-aminobenzoate", "Not proven effective " + r(1)], ["Oral glucocorticoids", "Not effective " + r(1)], ["Radiation", "May reduce pain but often worsens damage " + r(1)]])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Curvature", "Towards the side of the plaque " + r(1)], ["Pain", "With erection, occasionally " + r(1)], ["Plaque", "Palpable firm area"], ["Function", "Penetration difficult; distal softening " + r(1)]])}<h3>The typical patient</h3><p>A 55-year-old man notices a painful bend in his erection after a minor injury during intercourse. A firm plaque is felt. If intercourse is still possible, reassure and review; refer to urology if the curvature stops intercourse ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Congenital curvature", "Since puberty, no plaque"], ["Penile fracture", "Sudden snap, swelling, bruising — emergency"], ["Penile cancer", "Ulcer or mass on the glans"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical; ultrasound of the erect penis to document fibrosis ${r(1)}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="peyroniecheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Mild, no sexual dysfunction: no treatment ${r(1)}.</li><li>Plaque injections: verapamil or high-potency glucocorticoid ${r(1)}.</li><li>Curvature > 30° with palpable plaque: collagenase, 1–4 cycles about 6 weeks apart (2 injections each) with home remodelling ${r(1)}.</li><li>External traction, often with injections ${r(1)}.</li><li>Surgery: plication (straightens, mild shortening), plaque excision with graft, or prosthesis ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>Intralesional verapamil, steroids, collagenase — specialist only.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>After prostate cancer surgery or radiotherapy ${r(2)}.</li><li>Men with erectile dysfunction — treat both (see ED page).</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Curvature preventing intercourse for 1 year", "Urology: collagenase or plication"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Erectile dysfunction, shortening, relationship distress.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review in 6–12 months; stable curvature before surgery ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Penile curvature", [F.d("Interferes with intercourse?"), F.a, F.b([["No", F.ok("Reassure, review")], ["Yes", F.e("Urology: injections/traction/surgery")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Prescribing vitamin E", "Not proven — avoid false hope"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Specialist", "Indication for collagenase injection?", "Curvature > 30° with a palpable plaque.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Shenot PJ. Peyronie Disease. Merck Manual Professional Version, full review December 2025 (updated September 2026). <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/peyronie-disease" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Curvature of the penis (article 001278). <a href="https://medlineplus.gov/ency/article/001278.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Review interval", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
