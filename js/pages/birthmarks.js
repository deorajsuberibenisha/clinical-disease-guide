/* Birthmarks: Mongolian spots, salmon patch, port-wine stain, congenital melanocytic naevi, café-au-lait — NEW (batch N-112, 14 Dec 2026).
   Related: infantile-haemangioma, neurocutaneous-syndromes, child-abuse, neural-tube-defects, neolocal-child, melanoma-adult.
   Sources read: AAFP 2008 (Am Fam Physician 77(1):56) Newborn skin: Part II. Birthmarks (naevus simplex 33% of newborns — stork bite,
   salmon patch; port-wine stains near the eye → glaucoma testing, Sturge–Weber; large congenital melanocytic naevi → surgeon, follow for
   recurrence; melanoma 0.5–0.7% in studies of mostly large lesions; satellite naevi increase risk; midline lumbosacral lesions — ≥ 2 the
   strongest predictor of spinal dysraphism; dermal melanocytosis can be mistaken for CMN). Merck Manual Professional, Capillary malformations
   (port-wine stains; laser). Search summaries (NHS, Better Health): Mongolian spots fade by ~4 years; >3–4 spots occasionally linked to
   rare disease. Marked: café-au-lait threshold for NF1, documentation to prevent abuse misdiagnosis, Bhutan context (expert/local). No image used. */
registerPage({
id: "birthmarks",
title: "Birthmarks (Mongolian spots, salmon patches, port-wine stains, moles)",
subtitle: "Almost every Bhutanese baby has a blue-grey Mongolian spot, and a third of all babies have a pink 'stork bite'. These are harmless. The skill is recognising the few birthmarks that signal a problem — a port-wine stain near the eye, a large hairy mole, many café-au-lait patches or a mark over the lower spine.",
age: "Newborns and children", specs: ["derm", "paeds", "neo"],
keywords: ["birthmark", "Mongolian spot", "congenital dermal melanocytosis", "salmon patch", "stork bite", "naevus simplex", "port-wine stain", "capillary malformation", "Sturge-Weber", "congenital melanocytic naevus", "giant hairy naevus", "café-au-lait", "lumbosacral birthmark"],
related: ["infantile-haemangioma", "neurocutaneous-syndromes", "child-abuse", "neural-tube-defects", "neolocal-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Naevus simplex affects <b>33%</b> of newborns and is harmless (AAFP).${r(1)} Port-wine stains <b>near the eye</b> need glaucoma testing (Sturge–Weber) (AAFP).${r(1)} <b>Large</b> congenital melanocytic naevi → surgeon and follow-up (AAFP). <b>Midline lumbosacral</b> marks → look for spinal dysraphism (AAFP).${r(1)} Document Mongolian spots so they are not mistaken for bruises ${LB.exp()}.</p>
<div class="glance">
<div><h4>Mongolian</h4><p>Harmless.</p></div>
<div><h4>Salmon</h4><p>Fades.</p></div>
<div><h4>Port-wine</h4><p>Eye check.</p></div>
<div><h4>Big mole</h4><p>Refer.</p></div>
<div><h4>≥ 6 café</h4><p>NF1?</p></div>
<div><h4>Lower spine</h4><p>Image.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Congenital dermal melanocytosis (Mongolian spots) is present in most Bhutanese newborns ${LB.loc()}. Record them at the newborn check in the MCH handbook so health workers and police do not mistake them for abuse bruises later ${LB.loc()}. Laser treatment for port-wine stains is not available in Bhutan — refer abroad if needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Birthmark", "Look", "Course"], [
["Dermal melanocytosis (Mongolian spot)", "Blue-grey flat, sacrum/buttocks/back", "Fades in childhood (search summary)"],
["Naevus simplex (salmon patch)", "Pink flat, eyelids, forehead, nape", "Face fades by ~2 y (AAFP)"],
["Port-wine stain", "Red-purple, flat, one side, permanent", "Darkens, thickens (AAFP)"],
["Infantile haemangioma", "Appears in weeks, grows, involutes", "See infantile-haemangioma"],
["Congenital melanocytic naevus", "Brown/black, may be hairy", "Grows with child (AAFP)"],
["Café-au-lait macule", "Light brown, flat", "Permanent " + LB.exp()]])}
` },

{ id: "patho", title: "Origin", html: `
${tbl(["Type", "Origin"], [
["Mongolian spot", "Dermal melanocytes delayed in migration " + LB.exp()],
["Salmon patch", "Dermal telangiectasia (AAFP)"],
["Port-wine stain", "Capillary malformation (Merck)"],
["CMN", "Melanocyte proliferation in utero " + LB.exp()]])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Small CMN", "Prophylactic excision", "Observe", "Observe (low risk; AAFP)"],
["Port-wine laser timing", "Adulthood", "Infancy", "Early, where available " + LB.exp()]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Colour, size (measure), site, number, texture, satellites ${LB.exp()}.</li>
<li>V1 facial port-wine stain: eye pressure, seizures, development (AAFP) ${r(1)}.</li>
<li>Lumbosacral: dimple above natal cleft, hair tuft, lipoma, haemangioma (AAFP).</li>
<li>Café-au-lait: count; axillary/inguinal freckles.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bruise (abuse)", "Changes colour over days, tender; Mongolian spot does not (see child-abuse)"],
["Haemangioma", "Raised, appears after birth"],
["Neurofibromatosis", "≥ 6 café-au-lait > 5 mm (see neurocutaneous-syndromes)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Ophthalmology (IOP)", "Port-wine stain near eye (AAFP)"],
["MRI brain", "Sturge–Weber suspicion " + LB.exp()],
["Spinal ultrasound (< 4 months) / MRI", "Midline lumbosacral marks (AAFP)"],
["MRI brain/spine", "Large CMN with many satellites " + LB.exp()]])}
` },

{ id: "staging", title: "Birthmark tool", html: `
<p>Choose the appearance and tick features: the tool says what it is and whether to act (AAFP 2008).</p>
<div class="calc" data-calc="birthmark"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Mongolian spots, salmon patches: reassure; document (AAFP; expert).</li>
<li>Port-wine stain: pulsed-dye laser; eye and neurological screening for facial V1 (AAFP; Merck).</li>
<li>CMN: photograph, measure; large → dermatology/plastic surgery; any change → biopsy (AAFP).</li>
<li>Café-au-lait ≥ 6: NF1 assessment ${LB.exp()}.</li>
<li>Midline lumbosacral: spinal imaging (AAFP).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>None for most birthmarks. Haemangioma: ${dr("propranolol")} (see infantile-haemangioma). Sun protection for naevi ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Asian/Bhutanese babies", "Mongolian spots very common " + LB.loc()],
["Children in child-protection assessments", "Check newborn records for documented spots"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Crèche worker reports 'bruises' on toddler's buttocks", "Unchanged blue-grey patches since birth — Mongolian spots"],
["Port-wine stain over forehead and upper eyelid", "Ophthalmology, neurology"],
["Hairy mole covering half the back", "Dermatology/plastics; MRI if satellites"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Mark", "Risk"], [
["Facial port-wine", "Glaucoma, Sturge–Weber (AAFP)"],
["Large CMN", "Melanoma 0.5–0.7% (AAFP)"],
["Lumbosacral marks", "Tethered cord (AAFP)"],
["Mongolian spots", "Misdiagnosis as abuse " + LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>CMN: yearly photos; port-wine near eye: regular eye pressure checks ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Birthmark", [F.s("Identify type"), F.a, F.d("Facial V1 port-wine, large CMN, ≥ 6 café-au-lait, lumbosacral midline?"), F.a, F.b([["Yes", F.e("Investigate / refer")], ["No", F.e("Reassure, document")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling Mongolian spots bruises", "False abuse allegation", "Document at birth"],
["Missing eye check in facial port-wine", "Glaucoma blindness", "Refer"],
["Ignoring sacral dimple + hair tuft", "Tethered cord", "Image"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How common is naevus simplex?", "33% of newborns (AAFP).")}
${qa("Intern/MO", "Port-wine stain near the eye — action?", "Glaucoma testing (AAFP).")}
${qa("Specialist", "Strongest predictor of spinal dysraphism?", "Two or more midline lumbosacral lesions (AAFP).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Family Physician 2008;77(1):56–60. Newborn skin: Part II. Birthmarks. <a href="https://www.aafp.org/afp/2008/0101/p56" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">Merck Manual Professional Version. Capillary malformations; NHS / Better Health birthmark pages (via search summary). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/capillary-malformations" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AAFP 2008 birthmarks", "<span class='pass'>Read directly</span>", "Types, risks"],
["Merck capillary malformations", "<span class='pass'>Read directly</span>", "Port-wine"],
["Mongolian spot course", "<span class='warn'>Search summary</span>", "NHS"],
["NF1 threshold, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "birthmark"]], "qc")}` }
]
});
