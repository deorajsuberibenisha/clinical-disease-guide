/* Hereditary haemorrhagic telangiectasia (HHT, Osler-Weber-Rendu). NEW disease (batch N-89, 9 Dec 2026). Related: epistaxis-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: tranexamic acid 250 mg tablet and injection; ferrous salts.
   Merck Manual Professional, Hereditary hemorrhagic telangiectasia (Aug 2026, read this session: autosomal dominant vascular
   malformations; telangiectases on face, lips, oral/nasal mucosa, fingertips; recurrent nosebleeds and GI bleeding; arteriovenous
   malformations in lungs, brain, liver; Curaçao criteria — spontaneous recurrent epistaxis, multiple telangiectases at typical sites,
   visceral AVMs, first-degree relative with HHT: definite ≥ 3, possible 2; treatment — iron, transfusion, tranexamic acid,
   bevacizumab for severe bleeding, local treatment of nasal telangiectases; screen for pulmonary and brain AVMs (at puberty/end of
   adolescence); use air filters on IV lines because pulmonary AVMs allow paradoxical air emboli). Image: Fred HL & van Dijk HA,
   Images of Memorable Cases (Connexions). Second independent source not obtained — marked 1 source. */
registerPage({
id: "hht",
title: "Hereditary Haemorrhagic Telangiectasia (HHT)",
subtitle: "A family (inherited) condition in which small blood vessels are fragile and form tiny red spots (telangiectases) on the lips, tongue, face and fingertips and inside the nose and gut. Repeated nosebleeds from childhood and iron-deficiency anaemia are typical. Larger abnormal vessels in the lungs, brain or liver can cause strokes, brain abscess or heart strain, so people with HHT should be screened for them.",
age: "Children and adults (family history)", specs: ["medicine", "ent", "gi"],
keywords: ["hereditary haemorrhagic telangiectasia", "HHT", "Osler-Weber-Rendu", "telangiectasia lips", "recurrent epistaxis family", "pulmonary arteriovenous malformation", "Curacao criteria", "bevacizumab epistaxis", "iron deficiency nosebleeds"],
related: ["epistaxis-adult", "anaemia-adult", "bleeding-adult", "stroke-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent nosebleeds + telangiectases on lips, tongue or fingers + a relative with the same = HHT (Curaçao: ≥ 3 criteria definite, 2 possible) (Merck).${r(1)} Screen for lung and brain AVMs, treat anaemia, and put air filters on IV lines.</p>
<div class="glance">
<div><h4>Inheritance</h4><p>Autosomal dominant (Merck).</p></div>
<div><h4>Signs</h4><p>Nosebleeds, red spots on lips/tongue.</p></div>
<div><h4>Diagnosis</h4><p>Curaçao ≥ 3 = definite (Merck).</p></div>
<div><h4>Hidden</h4><p>Lung, brain, liver AVMs (Merck).</p></div>
<div><h4>Treat</h4><p>Iron, tranexamic acid, bevacizumab.</p></div>
<div><h4>IV lines</h4><p>Use air filters (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has tranexamic acid and oral iron. Contrast echocardiography or CT for lung AVMs is at the national referral hospital. Ask every patient with repeated nosebleeds and anaemia about red spots on the lips and fingers and about family members with nosebleeds.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Curaçao criterion (Merck)", "Detail"], [
["1. Epistaxis", "Spontaneous, recurrent"],
["2. Telangiectases", "Multiple, typical sites — lips, mouth, fingers, nose"],
["3. Visceral lesions", "GI telangiectases; lung, brain, liver, spinal AVMs"],
["4. Family history", "First-degree relative with HHT"],
["Interpretation", "≥ 3 definite; 2 possible"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("HHT", [F.s("Gene variant (autosomal dominant)"), F.a, F.e("Fragile vessels, telangiectases, AVMs"), F.a, F.b([["Bleeding", F.e("Nose, gut → anaemia")], ["Lung AVM", F.e("Paradoxical emboli → stroke, abscess")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Screening age", "Puberty / end of adolescence", "Same; specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Recurrent epistaxis", "Merck"],
["Telangiectases lips, tongue, fingers", "Merck"],
["Iron deficiency anaemia, GI bleeding", "Merck"],
["Stroke or brain abscess", "Lung AVM (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Simple anterior epistaxis", "No telangiectases, no family history"],
["Bleeding disorder", "Clotting tests, bruising"],
["CREST/systemic sclerosis telangiectasia", "Skin thickening, Raynaud"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Full blood count, ferritin", "Anaemia"],
["Screen for pulmonary AVM", "Contrast echo / CT (Merck)"],
["Brain MRI", "Brain AVM screen (Merck)"],
["Genetic testing", "Where available"]])}
` },

{ id: "staging", title: "Curaçao criteria", html: `
<p>Tick the criteria; the tool classifies HHT (Merck).</p>
<div class="calc" data-calc="hhtcrit"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Iron replacement; transfusion if needed (Merck).${r(1)}</li>
<li>Tranexamic acid for bleeding (Merck).</li>
<li>Local ENT treatment of nasal telangiectases; bevacizumab for severe bleeding (Merck).</li>
<li>Screen and treat lung AVMs (embolisation) and brain AVMs (Merck).</li>
<li>Air filters on IV lines (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use (Merck)", "Notes"], [
["Iron", "Anaemia", "NEML"],
["Tranexamic acid", "Bleeding", "NEML"],
["Bevacizumab", "Severe bleeding", "Specialist; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children of affected parent", "Screen (Merck)"],
["Pregnancy", "Specialist care (AVM risk)"],
["Anyone with IV access", "Air filter (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, weekly nosebleeds, Hb 7, red dots on lips; mother same", "Definite HHT — iron, tranexamic acid, AVM screen"],
["HHT patient with brain abscess", "Look for pulmonary AVM (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Iron deficiency anaemia", "Merck"],
["Stroke, brain abscess (paradoxical emboli)", "Merck"],
["Brain haemorrhage", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular haemoglobin and iron; specialist AVM surveillance (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Lip telangiectases in HHT", src: "images/hht-lips.jpg", mod: "Clinical photograph", ctx: "Hereditary haemorrhagic telangiectasia", loc: "Lower lip", find: "Multiple small red-purple spots scattered over the lower lip", interp: "Multiple telangiectases at typical sites are one Curaçao criterion (Merck)", by: "Herbert L. Fred, MD and Hendrik A. van Dijk", page: "https://commons.wikimedia.org/wiki/File:Case_115.jpg", lic: "CC BY (Connexions)" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent nosebleeds + anaemia", [F.e("Look for telangiectases; ask family"), F.a, F.d("Curaçao ≥ 3?"), F.a, F.b([["Yes / 2", F.e("Iron, tranexamic acid, AVM screening")], ["No", F.ok("Other epistaxis causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating only the nose", "Missed lung/brain AVM", "Screen (Merck)"],
["IV line without filter", "Paradoxical air embolism", "Air filter (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal dominant (Merck).")}
${qa("Intern/MO", "Curaçao definite?", "≥ 3 of 4 criteria (Merck).")}
${qa("Specialist", "Why air filters on IV lines?", "Pulmonary AVMs allow paradoxical emboli (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hereditary hemorrhagic telangiectasia. Aug 2026. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/bleeding-due-to-abnormal-blood-vessels" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Aug 2026"],
["Second source", "<span class='unv'>1 source</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "hhtcrit"]], "qc")}` }
]
});
