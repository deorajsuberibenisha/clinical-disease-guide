/* Waldenström macroglobulinaemia (lymphoplasmacytic lymphoma with IgM paraprotein). NEW disease (batch N-93, 9 Dec 2026). Related: myeloma-adult, leukaemia-lymphoma, amyloidosis, retinal-vein-occlusion.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: specialist chemotherapy not checked — referral.
   Merck Manual Professional, Macroglobulinemia (read directly 9 Dec 2026: malignant B cells produce IgM M-protein; males more often;
   median age 70; second commonest malignant monoclonal gammopathy after myeloma; MYD88 hallmark (absent in myeloma); manifestations —
   bleeding, recurrent infections, generalised adenopathy, anaemia, neuropathy, hepatosplenomegaly, purpura; most asymptomatic; hyperviscosity
   less common — fatigue, weakness, skin and mucosal bleeding, visual disturbance, headache, neuropathy, neurological change; 'sausage-link'
   retinal veins, retinal haemorrhage, papilloedema late; ~10% IgM are cryoglobulins; amyloidosis 5%; IgM can be cold agglutinin;
   diagnosis — CBC, SPEP/immunofixation, bone marrow, MYD88/CXCR4, sometimes node biopsy; cryoglobulins, RF, cold agglutinins, coagulation,
   Coombs; rouleaux; serum viscosity > 4.0 mPa·s with hyperviscosity; treatment — plasma exchange for hyperviscosity or before rituximab
   when IgM high; bendamustine + rituximab; bortezomib/carfilzomib, IMiDs, BTK inhibitors; median survival 7–10 years; age > 60, anaemia,
   cryoglobulinaemia predict shorter survival; often no treatment needed for many years). Second source: none read (1 source). */
registerPage({
id: "waldenstrom-macroglobulinaemia",
title: "Waldenström Macroglobulinaemia",
subtitle: "A slow-growing blood cancer of older adults in which abnormal B cells fill the bone marrow and make large amounts of an antibody called IgM. Many people have no symptoms for years. Others get anaemia, tiredness, swollen glands, numb feet or — when the blood becomes thick — blurred vision, headache and bleeding gums, which is an emergency needing plasma exchange.",
age: "Older adults; median age 70", specs: ["onc", "medicine"],
keywords: ["Waldenstrom macroglobulinaemia", "Waldenström macroglobulinemia", "IgM paraprotein", "lymphoplasmacytic lymphoma", "hyperviscosity syndrome", "MYD88", "plasma exchange", "sausage retinal veins", "IgM monoclonal gammopathy"],
related: ["myeloma-adult", "leukaemia-lymphoma", "amyloidosis", "retinal-vein-occlusion"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An older adult with an IgM paraprotein, anaemia, and lymphoplasmacytic cells in the bone marrow (MYD88 mutation) = Waldenström macroglobulinaemia (Merck).${r(1)} Many need no treatment for years. Hyperviscosity — blurred vision, headache, mucosal bleeding, 'sausage-link' retinal veins — needs urgent plasma exchange.</p>
<div class="glance">
<div><h4>Who</h4><p>Median age 70; men more.</p></div>
<div><h4>Protein</h4><p>IgM monoclonal.</p></div>
<div><h4>Marker</h4><p>MYD88 (not in myeloma).</p></div>
<div><h4>Emergency</h4><p>Hyperviscosity → plasma exchange.</p></div>
<div><h4>Treat</h4><p>Bendamustine + rituximab.</p></div>
<div><h4>Survival</h4><p>Median 7–10 years.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Diagnosis and chemotherapy need specialist referral. Local teams can recognise hyperviscosity early — visual blurring, headache, nosebleeds or gum bleeding in an older patient with a paraprotein (Merck) — and arrange urgent transfer for plasma exchange.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Cell", "Malignant B cells (lymphoplasmacytic) making IgM"],
["Age, sex", "Median 70; males more often"],
["Rank", "Second commonest malignant monoclonal gammopathy after myeloma"],
["Genetics", "MYD88 hallmark; CXCR4 in some"],
["IgM effects", "Hyperviscosity, cryoglobulin (~10%), cold agglutinin, amyloidosis (5%)"],
["Course", "Indolent; median survival 7–10 years"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Waldenström", [F.s("Clonal B cells in marrow, nodes, spleen"), F.a, F.e("Large IgM pentamers in blood"), F.a, F.b([["Thick blood", F.e("Hyperviscosity: eyes, brain, bleeding")], ["Antibody activity", F.e("Neuropathy, cold agglutinins, cryoglobulins")]]), F.a, F.e("Marrow crowding → anaemia")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
<p>Only one source was read (Merck). Treatment choice between chemo-immunotherapy and BTK inhibitors varies by centre and availability; this guide does not rank them.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["No symptoms — found on protein electrophoresis", "Merck"],
["Tiredness, anaemia", "Merck"],
["Swollen glands, big liver and spleen", "Merck"],
["Numbness or tingling (peripheral neuropathy)", "Merck"],
["Nose/gum bleeding, purpura", "Merck"],
["Blurred vision, headache, confusion (hyperviscosity)", "Merck"],
["Recurrent infections", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Multiple myeloma", "IgG/IgA usually; bone lesions; MYD88 absent (Merck) — see myeloma-adult"],
["IgM MGUS", "Small IgM, no marrow infiltrate or symptoms"],
["Chronic lymphocytic leukaemia / other lymphoma", "Can make small IgM (Merck)"],
["Amyloidosis", "Can coexist (5%) — see amyloidosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["FBC, film", "Anaemia; rouleaux"],
["Serum protein electrophoresis + immunofixation", "IgM M-protein"],
["Bone marrow aspirate and biopsy", "Lymphoplasmacytic infiltrate"],
["MYD88, CXCR4 mutation", "Diagnosis, treatment choice"],
["Serum viscosity", "> 4.0 mPa·s with hyperviscosity"],
["Fundoscopy", "Sausage-link veins, haemorrhages"],
["Cryoglobulins, cold agglutinins, Coombs, coagulation", "Complications"],
["CT", "Nodes, spleen"]])}
` },

{ id: "staging", title: "Waldenström helper", html: `
<p>Tick findings; the tool flags hyperviscosity and whether treatment is needed (Merck).</p>
<div class="calc" data-calc="wmplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Hyperviscosity</b>: plasma exchange first — it lowers IgM quickly (Merck).${r(1)}</li>
<li><b>No symptoms</b>: often no treatment for many years; monitor (Merck).</li>
<li><b>Symptomatic</b>: bendamustine + rituximab; other options proteasome inhibitors, immunomodulators, BTK inhibitors (Merck).</li>
<li>Plasma exchange before rituximab when IgM is high (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Bendamustine + rituximab", "First-line chemo-immunotherapy", "Merck"],
["BTK inhibitors (e.g. ibrutinib, zanubrutinib)", "Option", "Merck"],
["Bortezomib, carfilzomib; thalidomide, lenalidomide", "Options", "Merck"],
["Plasma exchange (procedure)", "Hyperviscosity; before rituximab if IgM high", "Merck"]])}
<p class="small">Specialist haematology only; doses not given.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Over 60, anaemic, cryoglobulins", "Shorter survival (Merck)"],
["Cold-sensitive symptoms", "Check cryoglobulins and cold agglutinins (Merck)"],
["Neuropathy", "IgM antibody activity (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man, 72, nosebleeds, blurred vision, IgM paraprotein", "Fundoscopy, viscosity, IgM — plasma exchange"],
["Incidental small IgM, normal blood count", "Marrow? monitor — may be MGUS"],
["Anaemia with positive Coombs in WM", "Cold agglutinin (Merck) — haematology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Hyperviscosity syndrome", "Merck"],
["Bleeding", "Merck"],
["Infections", "Merck"],
["Neuropathy", "Merck"],
["Cryoglobulinaemia, amyloidosis", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular blood counts and IgM levels; review symptoms of hyperviscosity at each visit (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Rouleaux on a blood film", src: "images/rouleaux-smear.jpg", mod: "Peripheral blood smear, light microscopy", ctx: "Paraprotein (myeloma shown)", loc: "Blood film", find: "Many red cells stacked in short chains like piles of coins", interp: "Rouleaux reflect high paraprotein levels; seen in Waldenström and myeloma (Merck)", by: "Gabriel Caponetti (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Rouleaux.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("IgM paraprotein", [F.d("Hyperviscosity symptoms?"), F.a, F.b([["Yes", F.e("Plasma exchange now")], ["No", F.s("Bone marrow + MYD88")]]), F.a, F.d("Symptoms / cytopenia?"), F.a, F.b([["Yes", F.e("Chemo-immunotherapy")], ["No", F.ok("Watch and wait")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing hyperviscosity", "Blindness, stroke", "Fundoscopy (Merck)"],
["Treating every IgM", "Toxicity without benefit", "Many need no treatment (Merck)"],
["Rituximab with very high IgM", "Merck advises exchange first", "Plasma exchange first (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which immunoglobulin?", "IgM (Merck).")}
${qa("Intern/MO", "Fundus sign of hyperviscosity?", "Sausage-link retinal veins (Merck).")}
${qa("Specialist", "Mutation that separates WM from myeloma?", "MYD88 (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Macroglobulinemia. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/plasma-cell-disorders/macroglobulinemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", ""],
["Second source", "<span class='unv'>1 source</span>", "Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "wmplan"]], "qc")}` }
]
});
