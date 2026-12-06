/* Gynaecomastia. NEW disease (batch N-64, 6 Dec 2026).
   Sources read: Merck Manual Professional, Gynecomastia (Masaya Jimbo, full review Feb 2025: glandular hypertrophy vs pseudogynecomastia (fat);
   physiologic in infancy and puberty, pubertal resolves within 6 months–2 years; old age; androgen ↓ / oestrogen ↑ mechanisms; causes table —
   CKD, cirrhosis, drugs (spironolactone, anabolic steroids, antiandrogens), feminising adrenal tumour, hyperthyroidism, hypogonadism, hCG
   tumours, testicular tumours, refeeding, idiopathic; history, exam with thumb–forefinger, rim > 0.5 cm, red flags (eccentric/hard/fixed/
   discharge, hypogonadism, hyperthyroidism, testicular mass, recent painful onset in adult), mammography/ultrasound if uncertain;
   usually no treatment; tamoxifen 10 mg twice daily for troublesome pain; surgery after 12 months). MedlinePlus 003165 Breast enlargement in
   males (newborn galactorrhoea lasting weeks–months, rarely to 1 year; distress in young men). NEML 2025. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "gynaecomastia",
title: "Gynaecomastia (Male Breast Enlargement)",
subtitle: "Firm, rubbery glandular tissue under the nipple in boys and men — usually normal in puberty or caused by medicines, liver or kidney disease. Feel for a rim of gland (not fat), check the testes, and refer any hard, eccentric or fixed lump.",
age: "Newborns, adolescents, older men", specs: ["endo", "surg", "paeds", "medicine"],
keywords: ["gynaecomastia", "gynecomastia", "male breast enlargement", "man boobs", "breast lump in boy", "pubertal gynaecomastia", "spironolactone breast", "pseudogynaecomastia", "male breast cancer"],
related: ["sex-chromosome-disorders", "testicular-cancer", "cirrhosis-adult", "ckd-adult", "thyroid-adult", "obesity-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gynaecomastia is hypertrophy of male breast glandular tissue; it must be told apart from pseudogynaecomastia (fat only) ${r(1)}.</p>
<div class="glance"><div><h4>Normal</h4><p>Infancy and puberty: bilateral, smooth, firm, tender; pubertal type resolves in 6 months–2 years ${r(1)}.</p></div><div><h4>Common causes</h4><p>Persistent pubertal, idiopathic, medicines (spironolactone, anabolic steroids, antiandrogens) ${r(1)}.</p></div><div><h4>Red flags</h4><p>Hard, eccentric, fixed lump, nipple discharge, testicular mass, new painful onset in an adult ${r(1)}.</p></div><div><h4>Treat</h4><p>Usually none; stop the drug; surgery after 12 months if distressing ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Ask about alcohol (cirrhosis), ${D("spironolactone", "spironolactone")} and body-building supplements. Tamoxifen is not on the NEML 2025 — refer troublesome pain to a surgeon or endocrinologist.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Causes", html: `${tbl(["Cause", "Clue (Merck)"], [
["Physiologic (newborn, puberty, old age)", "Bilateral, symmetric, under the areola " + r(1)],
["Medicines", "Spironolactone, anabolic steroids, antiandrogens — stop and review " + r(1)],
["Cirrhosis", "Alcohol, ascites, spider naevi " + r(1)],
["Chronic kidney disease", "Raised creatinine " + r(1)],
["Hyperthyroidism", "Tremor, weight loss, goitre " + r(1)],
["Hypogonadism", "Small testes, low libido; check LH, FSH, testosterone " + r(1)],
["Testicular or hCG-secreting tumours", "Testicular mass; scrotal ultrasound " + r(1)],
["Refeeding after undernutrition", r(1)]
])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Gynaecomastia", [F.s("Less androgen effect or more oestrogen effect"), F.a, F.e("Stromal and ductal growth under the areola")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree; Merck mentions tamoxifen 10 mg twice daily for troublesome pain, which is not available on the Bhutan NEML ${r(1, 3)}.</p>` },
{ id: "presentation", title: "Examination", html: `${tbl(["Finding", "Meaning"], [["Rim of tissue > 0.5 cm around the nipple, consistency like the nipple", "True gynaecomastia " + r(1)], ["No resistance until fingers meet at the nipple", "Pseudogynaecomastia (fat) " + r(1)], ["Eccentric, hard, fixed, dimpling, discharge, axillary nodes", "Possible breast cancer " + r(1)]])}<h3>The typical patient</h3><p>A 14-year-old boy is embarrassed by tender swelling under both nipples. Testes and pubertal development are normal. Reassure that pubertal gynaecomastia usually goes within 6 months to 2 years and review ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Pseudogynaecomastia", "Obesity; soft fat without a glandular rim " + r(1)], ["Male breast cancer", "Unilateral hard eccentric lump " + r(1)], ["Breast abscess", "Red, hot, fever"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Often none in puberty with normal examination ${r(1)}.</li><li>Targeted tests: creatinine, liver tests, thyroid function, LH, FSH, testosterone; hCG; scrotal ultrasound if testicular mass ${r(1)}.</li><li>Mammography or ultrasound if a true mass is uncertain ${r(1)}.</li></ul>` },
{ id: "staging", title: "Work-up helper", html: `<div class="calc" data-calc="gynaeplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Usually none — it often resolves, or goes after stopping the causative medicine (except perhaps anabolic steroids) ${r(1)}.</li><li>Treat underlying disease ${r(1)}.</li><li>Very troublesome pain: tamoxifen 10 mg twice daily is sometimes tried (not always effective; not on NEML) ${r(1)}.</li><li>After 12 months medical therapy rarely works; surgery (liposuction or excision) if appearance is unacceptable ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>Causative: ${D("spironolactone", "spironolactone")}, ${D("bicalutamide", "bicalutamide")}, anabolic steroids ${r(1)}.</li><li>Tamoxifen — not on NEML 2025.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Newborns: breast buds with milky discharge for weeks to months ${r(2)}.</li><li>Adolescents: psychological distress — reassure and follow up ${r(2)}.</li><li>Tall boys with small testes: think Klinefelter syndrome.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Man with cirrhosis on spironolactone", "Expected cause; discuss alternatives"], ["Hard lump beside the nipple in a 60-year-old", "Mammography/ultrasound, biopsy"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Distress; missed tumours if red flags ignored.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Idiopathic: re-examine in 6 months ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Male breast swelling", [F.d("Glandular rim?"), F.a, F.b([["No", F.ok("Fat — weight advice")], ["Yes", F.d("Red flags?")]]), F.a, F.b([["Yes", F.e("Imaging, tests, refer")], ["No", F.ok("Puberty/drug/idiopathic — review 6 months")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Skipping the testicular exam", "Always examine the testes"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "How long does pubertal gynaecomastia last?", "Usually resolves within 6 months to 2 years.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Jimbo M. Gynecomastia. Merck Manual Professional Version, full review February 2025. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/male-reproductive-endocrinology-and-related-disorders/gynecomastia" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Breast enlargement in males (article 003165). <a href="https://medlineplus.gov/ency/article/003165.htm" target="_blank" rel="noopener">medlineplus.gov</a></li><li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Tamoxifen dose", "<span class='pass'>Merck (single source); not on NEML</span>"]], "qc")}` }
]
});
})();
