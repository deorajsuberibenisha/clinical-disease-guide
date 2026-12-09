/* Morphoea (localised scleroderma). NEW disease (batch N-90, 9 Dec 2026). Related: scleroderma-ctd, lichen-sclerosus.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: methotrexate 2.5 mg, prednisolone 5/20 mg, hydroxychloroquine 200 mg, tacrolimus 0.1% ointment listed. Merck SLE (mycophenolate teratogenic).
   DermNet, Morphoea (read directly 9 Dec 2026: localised scleroderma, increased collagen; unlike systemic sclerosis no internal organ
   fibrosis; incidence 1–3 per 100,000 children; 3× commoner in females; often begins in childhood; HLA associations; up to 40% with severe
   forms have personal/family autoimmune disease; triggers incl. trauma, radiotherapy, friction; subtypes limited (≤ 2 sites, oval 1–20 cm),
   linear (commonest in children, Blaschko lines, en coup de sabre, Parry-Romberg), generalised (≥ 3 sites; spares digits and nipples),
   mixed; active = red/purple border; later dyspigmentation and atrophy; deep involvement = severe; extracutaneous: joint, Raynaud, eye
   (episcleritis, anterior uveitis), rarely brain in craniofacial; treatment: mild — topical steroid, tacrolimus, calcipotriol, imiquimod,
   phototherapy (UVA1, nbUVB, PUVA); severe/deep/paediatric linear — methotrexate ± systemic corticosteroid, or mycophenolate, for at least
   2–4 years; physiotherapy; most forms inactive in 3–5 years; relapse especially childhood-onset; 4–5 years treatment may be needed).
   Hernandez et al. 2024, Pediatr Rheumatol Online J, PMC11337887 (scoping review, read via Europe PMC: LoSCAT/mLoSSI/LoSDI are the
   most used validated activity and damage measures; MRI, ultrasound, thermography and photographs used to assess outcomes). */
registerPage({
id: "morphoea",
title: "Morphoea (Localised Scleroderma)",
subtitle: "Patches or bands of skin that become thick, hard and shiny, sometimes with a lilac edge while active. It affects the skin and sometimes the tissue beneath, but — unlike systemic sclerosis — not the internal organs. Mild patches need creams; deep or linear types, especially in children, need early specialist treatment to protect growth, joints and the face.",
age: "Children and adults; linear type mostly children", specs: ["derm", "rheum", "paeds"],
keywords: ["morphoea", "morphea", "localised scleroderma", "localized scleroderma", "linear scleroderma", "en coup de sabre", "Parry-Romberg", "hard skin patch", "plaque morphea", "generalised morphoea"],
related: ["scleroderma-ctd", "lichen-sclerosus", "sle-adult", "lichen-planus"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm, shiny, thickened patch or band of skin, often with a purple-lilac edge when active, with no Raynaud-plus-organ picture = morphoea (DermNet).${r(1)} It does not affect internal organs like systemic sclerosis does. Severity depends on type (limited, linear, generalised) and depth (skin only vs fat, fascia, muscle, bone).</p>
<div class="glance">
<div><h4>Who</h4><p>Females 3×; often begins in childhood.</p></div>
<div><h4>Commonest</h4><p>Adults: plaque. Children: linear.</p></div>
<div><h4>Active sign</h4><p>Red/purple border, spreading.</p></div>
<div><h4>Not</h4><p>Systemic sclerosis (no organ fibrosis).</p></div>
<div><h4>Severe</h4><p>Deep, linear in child, face.</p></div>
<div><h4>Course</h4><p>Inactive in 3–5 years; may relapse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML lists methotrexate 2.5 mg, prednisolone 5 and 20 mg, hydroxychloroquine 200 mg and tacrolimus 0.1% ointment. Phototherapy is limited. A child with a linear band on a limb or the face should be referred early to a dermatologist or paediatric rheumatologist — delayed treatment can leave a shorter limb, a stiff joint or a facial dent.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Subtype", "Features (DermNet)"], [
["Limited plaque", "Oval patches 1–20 cm on ≤ 2 body sites; commonest in adults"],
["Linear", "Bands along lines on limbs, trunk or head; commonest in children; usually one side"],
["Craniofacial linear (en coup de sabre)", "Band on forehead/scalp; may involve fat, bone, rarely brain"],
["Parry-Romberg (hemifacial atrophy)", "Loss of fat, muscle, bone on one side of face"],
["Generalised", "≥ 3 body sites; spares fingers and nipples"],
["Mixed", "More than one type; commonly linear limb + trunk plaques"]])}
<p>Incidence 1–3 per 100,000 children; three times commoner in females (DermNet).</p>
` },

{ id: "patho", title: "What happens", html: `
<p>Inflammation is followed by excess collagen in the skin and sometimes deeper tissues (DermNet). Genetic tendency (HLA types), local mosaicism in linear disease and triggers such as trauma, radiotherapy or friction are described (DermNet). Up to 40% of people with severe forms have a personal or family history of autoimmune disease (DermNet).</p>
${F.chart("Morphoea", [F.s("Trigger + susceptibility"), F.a, F.e("Active inflammation: red/lilac edge"), F.a, F.e("Collagen: hard, shiny skin"), F.a, F.b([["Burnt out", F.e("Pigment change, atrophy")], ["Deep", F.e("Fat/muscle/bone loss, joint contracture")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "DermNet", "Hernandez 2024 review", "This guide"], [
["Measuring activity", "Clinical: border colour, new lesions", "Validated tools (LoSCAT, mLoSSI, LoSDI) most used in studies", "Use photos and measurements; LoSCAT in specialist care"],
["Imaging", "Not routine for plaque disease", "MRI, ultrasound used for outcomes", "MRI for deep or craniofacial disease (specialist)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Red or purple (lilac) patch, becomes firm and white-ivory centre", "DermNet"],
["Shiny skin, loss of hair and sweating in the patch", "DermNet (atrophy)"],
["Later: brown pigmentation or pale patch, thinning", "DermNet"],
["Deep: dents, puckered 'orange peel' skin, limb shortening", "DermNet"],
["Joint pain, Raynaud's", "DermNet (extracutaneous)"],
["Eye dryness, irritation, blurred vision", "DermNet"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Systemic sclerosis", "Raynaud's, finger skin tightening, organ involvement — see scleroderma-ctd"],
["Lichen sclerosus", "White, thin, crinkled skin, often genital"],
["Eosinophilic fasciitis", "Overlaps with adult pansclerotic morphoea (DermNet)"],
["Atrophoderma of Pasini and Pierini", "Rare limited form (DermNet)"],
["Scar / keloid", "History of injury"],
["Vitiligo", "White but not hard"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Clinical diagnosis + photographs", "Baseline and monitoring"],
["Skin biopsy", "If uncertain"],
["Check for Raynaud's, finger changes", "Exclude systemic sclerosis"],
["Eye examination", "Craniofacial disease, eye symptoms (DermNet)"],
["MRI/ultrasound", "Deep or craniofacial disease (Hernandez 2024)"],
["Baseline bloods before methotrexate", "FBC, liver and kidney function"]])}
` },

{ id: "staging", title: "Severity and treatment helper", html: `
<p>Choose the pattern, depth and age; the tool gives the treatment level (DermNet).</p>
<div class="calc" data-calc="morphplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Mild (limited, superficial)</b>: topical corticosteroid, tacrolimus ointment, calcipotriol, imiquimod; phototherapy (UVA1, narrowband UVB, PUVA) where available (DermNet).${r(1)}</li>
<li><b>Moderate (generalised superficial, adult linear)</b>: topical therapy plus phototherapy; systemic therapy if not settling (DermNet).</li>
<li><b>Severe (deep, paediatric linear, face)</b>: methotrexate ± systemic corticosteroid (oral or IV pulses), or mycophenolate ± corticosteroid; usually for at least 2–4 years (DermNet).</li>
<li>Second line: add hydroxychloroquine or phototherapy (DermNet).</li>
<li>Physiotherapy for joints — with care during active disease (DermNet).</li>
<li>Moisturise and treat itch (DermNet).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Role", "Source"], [
["Topical corticosteroid", "Mild disease", "DermNet"],
["Tacrolimus ointment, calcipotriol", "Mild disease", "DermNet"],
["Methotrexate", "Severe/deep/paediatric linear; years of treatment", "DermNet; dose by specialist"],
["Systemic corticosteroid (" + dr("prednisolone") + " or IV pulses)", "With methotrexate in active severe disease", "DermNet"],
["Mycophenolate mofetil", "Alternative to methotrexate", "DermNet"],
["Hydroxychloroquine", "Add-on second line", "DermNet"]])}
<p class="small">Doses are set by the specialist; the sources read do not give morphoea-specific doses.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children with linear disease", "Severe; early systemic therapy (DermNet); check limb length, joints"],
["Face/scalp involvement", "Eye check; neurology if headache or seizures (DermNet)"],
["Pregnancy", "Mycophenolate is teratogenic (Merck SLE page) — specialist plan before conception"],
["Adults with generalised disease", "Overlap with eosinophilic fasciitis (DermNet)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child, 8 years, hard band down one leg, knee stiffening", "Severe — refer; methotrexate ± steroid; physiotherapy"],
["Woman, 40, two oval patches on trunk, lilac border", "Limited — potent topical steroid; review"],
["Old brown patch, soft, no spreading", "Inactive — no anti-inflammatory treatment; reassure"],
["Forehead groove, new headaches", "Craniofacial — MRI, neurology, eye exam"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Joint contracture, limb length difference", "DermNet (deep/linear)"],
["Facial asymmetry", "Craniofacial linear (DermNet)"],
["Eye inflammation (episcleritis, uveitis)", "DermNet"],
["Seizures, focal brain lesions", "Rare, craniofacial (DermNet)"],
["Pigment change, atrophy", "DermNet"],
["Relapse", "Especially childhood onset (DermNet)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Photograph and measure lesions at each visit. Monitor blood tests on methotrexate. Most forms become inactive within 3–5 years, but relapse can occur, especially when disease began in childhood; long courses (4–5 years) may be needed (DermNet).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Plaque morphoea on the back", src: "images/morphoea-back.jpg", mod: "Clinical photograph", ctx: "16-year-old", loc: "Back", find: "Irregular, merging pinkish-brown patches with soft scalloped edges on pale skin", interp: "Plaques of morphoea; colour and spread help judge activity", by: "Leith C Jones (Wikimedia Commons, MercMorphea.JPG)", page: "https://commons.wikimedia.org/wiki/File:MercMorphea.JPG", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hard skin patch", [F.d("Raynaud's, finger tightening, organ symptoms?"), F.a, F.b([["Yes", F.e("Systemic sclerosis work-up")], ["No", F.d("Deep, linear in child, or face?")]]), F.a, F.b([["Yes", F.e("Specialist: methotrexate ± steroid")], ["No", F.ok("Topicals ± phototherapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it 'scleroderma' and frightening the family", "Morphoea does not affect organs", "Explain the difference (DermNet)"],
["Treating a child's linear band with creams only", "Growth and joint damage", "Early systemic therapy (DermNet)"],
["Stopping methotrexate too early", "Relapse", "2–4+ years (DermNet)"],
["Missing eye involvement", "Uveitis can be silent", "Eye check in face disease"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key difference from systemic sclerosis?", "No internal organ fibrosis in morphoea (DermNet).")}
${qa("Intern/MO", "Commonest subtype in children?", "Linear morphoea (DermNet).")}
${qa("Specialist", "First-line systemic treatment for severe paediatric linear morphoea?", "Methotrexate ± systemic corticosteroid, for at least 2–4 years (DermNet).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet. Morphoea. <a href="https://dermnetnz.org/topics/morphoea" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-2">Hernandez A, Zapata Leiva L, Mutka M, et al. Endpoints and outcomes for localized scleroderma/morphea: a scoping literature review. Pediatr Rheumatol Online J 2024. <a href="https://europepmc.org/article/PMC/PMC11337887" target="_blank" rel="noopener">PMC11337887</a></li>
<li id="ref-3">Merck Manual Professional. Systemic lupus erythematosus (mycophenolate in pregnancy). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/systemic-lupus-erythematosus-sle" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML methotrexate, prednisolone, hydroxychloroquine, tacrolimus"],
["DermNet, Hernandez 2024", "<span class='pass'>Read directly</span>", ""],
["Treatment ladder", "<span class='unv'>1 source</span>", "DermNet"],
["Calculator", "<span class='pass'>Tested</span>", "morphplan"]], "qc")}` }
]
});
