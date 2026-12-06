/* Balanitis, posthitis and balanoposthitis. NEW disease (batch N-64, 6 Dec 2026).
   Sources read: Merck Manual Professional, Balanitis, Posthitis, and Balanoposthitis (Patrick J. Shenot, full review Dec 2025, updated Sept
   2026: poor hygiene; infectious (candida, STIs, scabies) and noninfectious (BXO, contact dermatitis, fixed drug eruption, lichen planus,
   psoriasis, reactive arthritis, seborrhoeic dermatitis) causes; diabetes and phimosis predispose; chronic → BXO, phimosis, paraphimosis,
   cancer; pain, irritation, subpreputial discharge 2–3 days after sex; test for candida and infections; fasting glucose and HbA1c; hygiene,
   specific treatment, saline subpreputial irrigation, circumcision if phimosis persists). MedlinePlus 000862 Balanitis (harsh soaps,
   uncontrolled diabetes; antibiotics, steroid creams, antifungal creams). Children: see phimosis-child page. NEML 2025. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "balanitis",
title: "Balanitis & Balanoposthitis",
subtitle: "A sore, red glans and foreskin, often with discharge — usually candida or poor hygiene, frequently a clue to undiagnosed diabetes. Gentle washing, treating the cause and checking glucose cure most.",
age: "Uncircumcised boys and men", specs: ["uro", "derm", "id", "medicine"],
keywords: ["balanitis", "balanoposthitis", "posthitis", "red glans", "candidal balanitis", "penile rash", "foreskin infection", "balanitis diabetes", "BXO"],
related: ["phimosis-child", "lichen-sclerosus", "sti-adult", "dm-adult", "fungal-skin"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Balanitis is inflammation of the glans, posthitis of the foreskin, and balanoposthitis of both; poor hygiene, diabetes and phimosis predispose ${r(1)}.</p>
<div class="glance"><div><h4>Symptoms</h4><p>Redness, pain, irritation, foul subpreputial discharge ${r(1, 2)}.</p></div><div><h4>Check</h4><p>Candida, STIs, fasting glucose and HbA1c ${r(1)}.</p></div><div><h4>Treat</h4><p>Hygiene, saline irrigation under the foreskin, treat the cause ${r(1)}.</p></div><div><h4>Recurrent</h4><p>Circumcision if phimosis persists ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>${D("clotrimazole", "Clotrimazole")} is on the NEML only as vaginal tablets; ${D("fluconazole", "fluconazole")} 100 mg tablets are listed for oral treatment of candida. Always check blood glucose — balanitis is a common first sign of diabetes.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Causes", html: `${tbl(["Group", "Examples"], [["Infectious", "Candida (commonest), gonorrhoea, chlamydia, herpes, syphilis, trichomonas, scabies, molluscum " + r(1)], ["Noninfectious", "Balanitis xerotica obliterans (lichen sclerosus), contact dermatitis (latex, harsh soaps), fixed drug eruption, psoriasis, lichen planus, reactive arthritis, seborrhoeic dermatitis " + r(1, 2)], ["Predisposing", "Poor hygiene, diabetes, phimosis " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Balanoposthitis", [F.s("Trapped secretions under the foreskin + glucose"), F.a, F.e("Candida / anaerobes → inflammation")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree: treat the cause (antifungal, antibiotic or steroid cream as appropriate) with hygiene ${r(1, 2)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Symptoms", "Pain, irritation, discharge, often 2–3 days after sex " + r(1)], ["Signs", "Red glans/foreskin, superficial ulcers, phimosis, inguinal nodes " + r(1)], ["Reactive arthritis", "Shallow painless ulcers (balanitis circinata) " + r(1)]])}<h3>The typical patient</h3><p>A 48-year-old man has itchy red patches on the glans with white discharge. Random glucose is 15 mmol/L. Candidal balanitis revealing diabetes: gentle saline washing, oral fluconazole, start diabetes care ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Genital herpes", "Grouped painful vesicles"], ["Syphilis", "Painless ulcer (chancre)"], ["Penile cancer", "Persistent ulcer or mass in older men"], ["Lichen sclerosus (BXO)", "White, scarred glans and tight foreskin"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Swab for candida and STIs ${r(1)}.</li><li>Fasting glucose and HbA1c ${r(1)}.</li><li>Biopsy if persistent or atypical ${r(2)}.</li></ul>` },
{ id: "staging", title: "Treatment helper", html: `<div class="calc" data-calc="balanitisrx"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Hygiene: retract and wash with water daily; avoid harsh soaps; rinse well ${r(1, 2)}.</li><li>Daily saline irrigation under the foreskin if needed ${r(1)}.</li><li>Candida: antifungal cream (clotrimazole 1%) or oral ${D("fluconazole", "fluconazole")} 150 mg single dose ${LB.exp("DOSE: STANDARD PRACTICE")}.</li><li>Bacterial or STI: treat as in the STI page; treat partners ${r(2)}.</li><li>Dermatoses: steroid cream ${r(2)}.</li><li>Persistent phimosis after inflammation settles: circumcision ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("fluconazole", "Fluconazole"), "100 mg tablet"], [D("clotrimazole", "Clotrimazole"), "Vaginal tablet only (no cream)"], [D("hydrocortisone", "Hydrocortisone"), "1% cream"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Boys: see the phimosis page; avoid forcible retraction.</li><li>Diabetes: recurrent balanitis — improve glucose control ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Recurrent balanitis, tight white scarred foreskin", "Lichen sclerosus: potent steroid; urology"], ["Discharge after new partner", "STI tests and treatment"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Phimosis, paraphimosis, BXO, penile cancer with chronic disease ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review if not settled in 1–2 weeks; biopsy persistent lesions ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Red glans", [F.s("Hygiene + glucose + swabs"), F.a, F.b([["Candida", F.ok("Antifungal")], ["STI", F.e("STI treatment, partners")], ["Dermatosis", F.ok("Steroid cream")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Not checking glucose", "Always test"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Two conditions that predispose to balanoposthitis?", "Diabetes mellitus and phimosis.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Shenot PJ. Balanitis, Posthitis, and Balanoposthitis. Merck Manual Professional Version, full review December 2025 (updated September 2026). <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/balanitis-posthitis-and-balanoposthitis" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Balanitis (article 000862). <a href="https://medlineplus.gov/ency/article/000862.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Fluconazole 150 mg, clotrimazole cream", "<span class='unv'>Standard practice — not stated in the two sources</span>"]], "qc")}` }
]
});
})();
