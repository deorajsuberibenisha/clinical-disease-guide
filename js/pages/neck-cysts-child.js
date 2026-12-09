/* Thyroglossal duct cyst and branchial cleft cyst (congenital neck cysts). NEW disease (batch N-86, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). Merck Manual Professional, Neck mass (Mar 2025, updated Sept 2026: commonest
   congenital — thyroglossal duct, branchial cleft, dermoid/sebaceous cysts; branchial cleft cyst — lateral, usually over
   sternocleidomastoid, often with sinus or fistula; thyroglossal — midline, non-tender, usually childhood/adolescence, sometimes
   later; ultrasound in children, CT in adults; chronic mass in young suggests cyst; non-midline mass in older patients with risk
   factors is cancer until proven otherwise; red flags — hard fixed, > 1.5 cm, skin ulceration, new mass in older patient,
   oropharyngeal lesion, persistent hoarseness or dysphagia; acute tender mass — lymphadenitis or infected cyst).
   Shaaban H et al. OTO Open 2026 (PMC13640523; TGDC commonest congenital neck lesion, up to 75% of midline neck masses in children;
   infection, abscess, fistula, malignant change; Sistrunk = cyst + central hyoid + tract to foramen caecum, gold standard;
   modified Sistrunk in 937 children: recurrence 4%, infection 6%). Park JE. J Korean Soc Radiol 2026 (PMC13266095; TGDC from
   incomplete involution of thyroglossal duct, midline/paramedian within strap muscles; second branchial cleft cysts commonest —
   anterior border of SCM, lateral to carotid space; first near parotid/ear canal; third/fourth rare, lower lateral neck).
   Thimsen V et al. Virchows Arch 2025 (PMC12213929; 484 thyroglossal duct cyst carcinomas — 94.2% papillary; 99.1% survival;
   Sistrunk primary operation). */
registerPage({
id: "neck-cysts-child",
title: "Thyroglossal Duct and Branchial Cleft Cysts",
subtitle: "The two commonest lumps children are born with in the neck. A thyroglossal cyst sits in the middle of the neck; a branchial cyst sits at the side, along the front edge of the big neck muscle. Both are harmless until they get infected, so they are removed by planned surgery — the thyroglossal operation (Sistrunk) also removes the middle of the hyoid bone to stop it coming back.",
age: "Children and young adults (sometimes found later)", specs: ["paeds", "ent", "surg"],
keywords: ["thyroglossal duct cyst", "thyroglossal cyst", "branchial cleft cyst", "branchial cyst", "branchial sinus", "branchial fistula", "midline neck lump child", "lateral neck lump", "Sistrunk operation", "congenital neck mass", "neck lump child"],
related: ["goitre", "thyroid-cancer", "deep-neck-infection", "lymphnode-adult", "lumps-lipoma-cyst"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A painless midline lump in a child is most often a thyroglossal duct cyst — up to 75% of midline neck masses in children (Shaaban 2026).${r(2)} A lump at the front edge of the sternocleidomastoid is usually a second branchial cleft cyst (Park 2026).${r(3)} In an older adult, a new lateral neck lump is cancer until proven otherwise (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Midline</h4><p>Thyroglossal cyst (Merck).</p></div>
<div><h4>Side</h4><p>Branchial cyst over SCM; may have sinus (Merck).</p></div>
<div><h4>Scan</h4><p>Ultrasound in children, CT in adults (Merck).</p></div>
<div><h4>Infection</h4><p>Treat first; operate when settled.</p></div>
<div><h4>Operation</h4><p>Sistrunk — recurrence 4% (Shaaban 2026).</p></div>
<div><h4>Cancer</h4><p>Rare; usually papillary (Thimsen 2025).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Ultrasound is available at most district hospitals and confirms a cyst and a normal thyroid before surgery. Elective excision is done by ENT/paediatric surgeons at referral hospitals. Infection and abscess are recognised complications; surgical excision is the definitive treatment (Shaaban 2026).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Cyst", "Origin and site"], [
["Thyroglossal duct", "Remnant of the thyroid's descent tract; midline/paramedian (Park 2026)"],
["Branchial — 2nd", "Commonest; anterior border of SCM (Park 2026)"],
["Branchial — 1st", "Near parotid / ear canal (Park 2026)"],
["Branchial — 3rd/4th", "Rare; lower lateral neck (Park 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Congenital neck cyst", [F.s("Embryonic tract fails to close"), F.a, F.e("Fluid-filled cyst ± sinus"), F.a, F.b([["Infection", F.e("Abscess, fistula")], ["Rare", F.e("Carcinoma in TGDC")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Imaging", "Ultrasound in children, CT in adults (Merck)", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Cyst", "Features"], [
["Thyroglossal", "Midline, non-tender; childhood or adolescence, sometimes later (Merck)"],
["Branchial", "Lateral, over SCM, often with sinus or fistula (Merck)"],
["Infected cyst", "Acute tender mass (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Reactive lymph node", "New, after infection (Merck)"],
["Dermoid cyst", "Midline, may contain fat (Park 2026)"],
["Ectopic thyroid", "Check normal thyroid on ultrasound"],
["Lymphoma / metastatic cancer", "Hard, fixed, &gt; 1.5 cm, older patient (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Neck ultrasound", "Children first-line (Merck); shows cyst and thyroid"],
["CT neck", "Adults (Merck)"],
["Sinogram", "Branchial sinus/fistula tract (Park 2026)"],
["Fine-needle aspiration", "Adults or suspicious features"]])}
` },

{ id: "staging", title: "Neck lump triage", html: `
<p>Choose the site and tick the features; the tool suggests the likely cyst and urgency (Merck).</p>
<div class="calc" data-calc="necklump"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Infected: antibiotics; drain only if abscess; excise once settled.</li>
<li><b>Thyroglossal</b>: Sistrunk operation — cyst, central hyoid and tract (Shaaban 2026).${r(2)}</li>
<li><b>Branchial</b>: complete excision of cyst and any sinus tract (Park 2026).</li>
<li>Adult with lateral lump: exclude cancer first (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Antibiotics for infected cyst", "Before definitive surgery", "Doses not in sources read"],
[dr("paracetamol"), "Pain", "Weight-based"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Ultrasound, avoid radiation (Merck)"],
["Adults &gt; 40 with lateral lump", "Cancer until proven otherwise (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-year-old, painless midline neck lump", "Ultrasound; refer for Sistrunk"],
["Teenager, red painful lump at side of neck after a cold", "Infected branchial cyst — antibiotics, excise later"],
["55-year-old smoker, new lateral 'cyst'", "Cancer until proven otherwise (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Infection, abscess, fistula", "Shaaban 2026"],
["Recurrence after Sistrunk", "4% (Shaaban 2026)"],
["Carcinoma in TGDC", "Rare; mostly papillary; survival 99% (Thimsen 2025)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Wound review; return if lump or discharge recurs.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Thyroglossal duct cyst", src: "images/thyroglossal-cyst.jpg", mod: "Clinical photograph", ctx: "Thyroglossal duct cyst", loc: "Anterior neck, below the chin", find: "A smooth rounded swelling in the upper midline of the neck", interp: "Midline, non-tender neck cyst in a young person: thyroglossal duct cyst (Merck)", by: "Klaus D. Peter, Gummersbach", page: "https://commons.wikimedia.org/wiki/File:Thyreoglossal_duct_cyst.jpg", lic: "CC BY 3.0 DE" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with neck lump", [F.d("Midline or lateral?"), F.a, F.b([["Midline", F.e("Ultrasound — thyroglossal; Sistrunk")], ["Lateral over SCM", F.e("Ultrasound — branchial; excision")]]), F.a, F.d("Red flags (hard, fixed, > 1.5 cm)?"), F.a, F.e("Urgent ENT / biopsy")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Simple cyst removal without hyoid", "Recurrence", "Sistrunk"],
["Calling an adult lateral lump a cyst", "Missed cancer", "Merck red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest congenital midline neck mass?", "Thyroglossal duct cyst (Park 2026).")}
${qa("Intern/MO", "Commonest branchial cyst and site?", "Second; anterior border of sternocleidomastoid (Park 2026).")}
${qa("Specialist", "What does Sistrunk remove?", "Cyst, central hyoid and tract to foramen caecum (Shaaban 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Neck mass. Mar 2025, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/approach-to-the-patient-with-nasal-and-pharyngeal-symptoms/neck-mass" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Shaaban H, et al. Outcomes of modified Sistrunk procedure for pediatric thyroglossal duct cyst. OTO Open 2026. PMC13640523. <a href="https://europepmc.org/article/PMC/PMC13640523" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Park JE. Imaging strategies for pediatric neck lesions. J Korean Soc Radiol 2026. PMC13266095. <a href="https://europepmc.org/article/PMC/PMC13266095" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-4">Thimsen V, et al. Thyroglossal duct cyst carcinomas. Virchows Arch 2025. PMC12213929. <a href="https://europepmc.org/article/PMC/PMC12213929" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, Europe PMC reviews", "<span class='pass'>Read directly</span>", "2025–26"],
["Antibiotic doses", "<span class='unv'>Not read</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "necklump"]], "qc")}` }
]
});
