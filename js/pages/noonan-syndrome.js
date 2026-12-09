/* Noonan syndrome. NEW disease (batch N-94, 9 Dec 2026). Related: chd-child, sex-chromosome-disorders, growth-monitoring, undescended-testis-child, haemophilia-vwd, neurocutaneous-syndromes.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: growth hormone not checked — specialist.
   MedlinePlus Genetics, Noonan syndrome (read directly 9 Dec 2026: mildly unusual facial features, short stature (50–70%), heart defects,
   bleeding problems, skeletal malformations; short/webbed neck, low posterior hairline; normal birth size, growth slows; scoliosis; most have
   congenital heart disease — pulmonary valve stenosis commonest, some hypertrophic cardiomyopathy; bruising, nosebleeds, prolonged bleeding
   after injury/surgery; delayed puberty (boys at 13–14); most males cryptorchidism (may affect fertility); most normal intelligence, some
   learning needs; vision/hearing problems; infant feeding problems improving by 1–2 years; lymphoedema; ~8-fold cancer/leukaemia risk;
   RASopathy; 1 in 1000–2500; PTPN11 ~half, SOS1 10–15%, RAF1 and RIT1 ~5% each, unknown 15–20%; autosomal dominant).
   NHS, Noonan syndrome (read directly: no cure; tests — genetic blood test, ECG, echocardiogram, clotting tests, eye and hearing tests;
   treatments — heart medicines/surgery, medicine to help clotting, growth hormone for short height, hearing aids, glasses, speech therapy;
   cardiologist, haematologist, endocrinologist, paediatrician; feeding problems in babies; mild learning disability possible). */
registerPage({
id: "noonan-syndrome",
title: "Noonan Syndrome",
subtitle: "A fairly common genetic condition that affects how a child looks, grows and how the heart forms. Children often have a broad or webbed neck, wide-set eyes, short stature and a narrowed heart valve (pulmonary stenosis). Some bruise or bleed easily, boys often have undescended testes, and babies may feed poorly. Most children have normal intelligence and live full lives with the right checks and treatment.",
age: "Present from birth; any age at diagnosis", specs: ["paeds", "cardio", "endo"],
keywords: ["Noonan syndrome", "webbed neck", "pulmonary valve stenosis", "short stature syndrome", "PTPN11", "RASopathy", "male Turner", "cryptorchidism syndrome", "hypertrophic cardiomyopathy child"],
related: ["chd-child", "sex-chromosome-disorders", "growth-monitoring", "undescended-testis-child", "haemophilia-vwd"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with typical facial features, webbed or short neck, short stature and pulmonary valve stenosis = think Noonan syndrome; confirm with a genetic test (PTPN11 in about half) (MedlinePlus).${r(1)} Check the heart (ECG, echo), clotting (before any surgery), eyes and hearing (NHS).${r(2)} Unlike Turner syndrome, it affects boys and girls.</p>
<div class="glance">
<div><h4>Frequency</h4><p>1 in 1000–2500.</p></div>
<div><h4>Heart</h4><p>Pulmonary stenosis; HCM.</p></div>
<div><h4>Growth</h4><p>Short in 50–70%.</p></div>
<div><h4>Blood</h4><p>Bruising, bleeding.</p></div>
<div><h4>Boys</h4><p>Undescended testes.</p></div>
<div><h4>Gene</h4><p>PTPN11 ~½.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Echocardiography and clotting tests are the most important baseline checks; genetic testing and growth hormone need referral. Remember the bleeding risk before circumcision, tooth extraction or any surgery (MedlinePlus; NHS).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (MedlinePlus)"], [
["Inheritance", "Autosomal dominant"],
["Genes", "PTPN11 ~50%, SOS1 10–15%, RAF1 ~5%, RIT1 ~5%; unknown 15–20%"],
["Pathway", "RAS/MAPK — one of the 'RASopathies' (with NF1, Costello, CFC)"],
["Cancer", "About 8-fold higher risk of leukaemia and other cancers in children"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Noonan", [F.s("Gene variant in RAS/MAPK pathway"), F.a, F.e("Altered cell growth signalling"), F.a, F.b([["Heart", F.e("Pulmonary stenosis, HCM")], ["Growth", F.e("Short stature, delayed puberty")], ["Blood, lymph", F.e("Bleeding, lymphoedema")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>MedlinePlus and NHS agree. Specific growth hormone dosing is a specialist decision and is not given here.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Wide-set eyes, low-set ears, short or webbed neck, low hairline", "MedlinePlus"],
["Short stature — normal at birth, growth slows", "MedlinePlus"],
["Heart murmur — pulmonary stenosis; hypertrophic cardiomyopathy", "MedlinePlus"],
["Easy bruising, nosebleeds, prolonged bleeding", "MedlinePlus; NHS"],
["Chest shape change, scoliosis", "MedlinePlus; NHS"],
["Undescended testes; delayed puberty", "MedlinePlus"],
["Feeding problems in infancy", "MedlinePlus; NHS"],
["Puffy hands and feet (lymphoedema)", "MedlinePlus; NHS"],
["Vision and hearing problems; learning needs in some", "MedlinePlus; NHS"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Turner syndrome", "Girls only; 45,X karyotype — see sex-chromosome-disorders"],
["Neurofibromatosis type 1", "Café-au-lait spots — see neurocutaneous-syndromes"],
["Other RASopathies (Costello, CFC)", "Genetic panel (MedlinePlus)"],
["Isolated pulmonary stenosis", "No other features — see chd-child"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (NHS)"], [
["Genetic blood test", "Confirms; test parents"],
["ECG and echocardiogram", "Heart defects"],
["Clotting tests", "Bleeding disorder"],
["Eye and hearing tests", "Common problems"],
["Growth chart", "Short stature (MedlinePlus)"]])}
` },

{ id: "staging", title: "Noonan check helper", html: `
<p>Tick features; the tool lists baseline checks (MedlinePlus; NHS).</p>
<div class="calc" data-calc="noonancheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>No cure; treat each problem; regular check-ups (NHS).${r(2)}</li>
<li>Heart: medicines or surgery — cardiologist (NHS).</li>
<li>Bleeding: medicine to help clotting — haematologist (NHS).</li>
<li>Short stature: growth hormone therapy — endocrinologist (NHS).</li>
<li>Hearing aids, glasses, speech and language therapy (NHS).</li>
<li>Undescended testes — surgical referral (MedlinePlus: fertility).</li>
<li>Learning support at school when needed (NHS).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Growth hormone", "Short stature", "NHS (specialist)"],
["Clotting medicines", "Bleeding problems", "NHS (haematologist)"],
["Heart medicines", "Cardiomyopathy, valve disease", "NHS (cardiologist)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Feeding problems; usually better by 1–2 years (MedlinePlus)"],
["Teenage boys", "Puberty delayed to 13–14 (MedlinePlus)"],
["Women", "Most normal puberty and fertility; rarely heavy bleeding in periods/childbirth (MedlinePlus)"],
["Parents", "50% risk to each child if a parent is affected (autosomal dominant)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Infant with murmur, webbed neck, poor feeding", "Echo; genetic test; feeding support"],
["Boy with short stature and undescended testes", "Consider Noonan; echo, clotting"],
["Child with Noonan needing tooth extraction", "Clotting tests first (NHS)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Heart failure from cardiomyopathy or valve disease", "MedlinePlus; NHS"],
["Bleeding after injury or surgery", "MedlinePlus"],
["Leukaemia and other cancers", "MedlinePlus (8-fold)"],
["Infertility in males", "MedlinePlus"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular reviews of growth, heart, hearing, vision and development by a paediatric team (NHS).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Girl with Noonan syndrome", src: "images/noonan-girl.jpg", mod: "Clinical photograph, front and back", ctx: "12-year-old with Noonan syndrome", loc: "Neck, chest, spine", find: "Short webbed neck, chest wall shape change; from behind, a curved spine with rib asymmetry", interp: "Webbed neck and scoliosis — typical Noonan features (MedlinePlus)", by: "Soultanis KC et al. (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Girl_with_Noonan_syndrome.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected Noonan", [F.s("Genetic test"), F.a, F.s("Echo + ECG; clotting; eyes; hearing"), F.a, F.b([["Heart disease", F.e("Cardiology")], ["Short stature", F.e("Endocrinology")], ["Bleeding", F.e("Haematology")]]), F.a, F.ok("Regular paediatric review")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Surgery without clotting check", "Bleeding", "Test first (NHS)"],
["Calling a short boy with webbed neck 'Turner'", "Turner is female", "Think Noonan"],
["Missing cardiomyopathy", "Heart failure", "Echo (NHS)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest heart defect?", "Pulmonary valve stenosis (MedlinePlus).")}
${qa("Intern/MO", "Commonest gene?", "PTPN11, about half (MedlinePlus).")}
${qa("Specialist", "Test before surgery?", "Clotting tests (NHS).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Noonan syndrome. <a href="https://medlineplus.gov/genetics/condition/noonan-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-2">NHS. Noonan syndrome. <a href="https://www.nhs.uk/conditions/noonan-syndrome/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["MedlinePlus + NHS", "<span class='pass'>Read directly</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "noonancheck"]], "qc")}` }
]
});
