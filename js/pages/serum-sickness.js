/* Serum sickness — NEW (batch N-154, 22 Dec 2026, session fac334e4). Sources (search summaries): RCH Melbourne clinical guideline (key features rash, fever, polyarthritis; triggers antivenom, equine/rabbit ATG, monoclonals e.g. rituximab, insect stings, rabies/tetanus antiserum; SSLRs more common in children, commonest triggers cefaclor and amoxicillin; true serum sickness 1–2 weeks after first exposure, SSLR 5–10 days; rash starts in flexures, lesions persist for days; fever > 38.5 in true serum sickness; facial/hand/foot oedema; remove cause); RCH parent handout (7–14 days after antiserum; itchy urticarial rash, joint pain, nodes, fever; self-limiting; faster if previous horse antivenom); Empendium (type III immune complexes; causes incl. equine antitoxins, ASV, rabies antitoxin, ATG, chimeric monoclonals, streptokinase; start 7–14 days); Ryan, Downes, Isbister 2015 (after snake antivenom 5–14 days; responds to corticosteroids — e.g. prednisone 50 mg × 5 days); PMC11272001 (ASV serum sickness 5–14 days, no proven treatment); Maharana 2018 J Commun Dis (serum sickness after ERIG). Bhutan STG: no section. Marked: prednisolone dosing (expert/case-based). */
registerPage({
id: "serum-sickness",
title: "Serum Sickness and Serum Sickness-Like Reactions",
subtitle: "One to two weeks after anti-snake venom, equine rabies immunoglobulin or a course of amoxicillin, the patient returns with fever, an itchy rash and painful joints. It is an immune reaction, not a new infection or a failed treatment, and it settles with antihistamines, painkillers and sometimes a short course of prednisolone.",
age: "All ages", specs: ["medicine","paeds","derm"],
keywords: ["serum sickness","serum sickness-like reaction","SSLR","antivenom reaction","ASV delayed reaction","ERIG reaction","rabies immunoglobulin reaction","rash fever arthralgia","type III hypersensitivity","cefaclor amoxicillin rash child"],
related: ["snakebite-adult","rabies-adult","urticaria","anaphylaxis-adult","scorpion-sting","insect-stings"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of it with <b>rash + fever + joint pain 5–14 days</b> after antivenom, equine rabies immunoglobulin, other antisera, monoclonal antibodies or (in children) antibiotics such as amoxicillin or cefaclor.${r(1,2,3)} It is self-limiting: stop the trigger, give antihistamines and analgesia, and use a short course of prednisolone for severe cases.${r(1,4)}</p>
<div class="glance">
<div><h4>When</h4><p>5–14 days after exposure.</p></div>
<div><h4>Triad</h4><p>Rash, fever, arthralgia.</p></div>
<div><h4>Triggers</h4><p>ASV, ERIG, amoxicillin.</p></div>
<div><h4>Rash</h4><p>Urticarial, lasts days.</p></div>
<div><h4>Treat</h4><p>Antihistamine, NSAID.</p></div>
<div><h4>Severe</h4><p>Short prednisolone course.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Anti-snake venom and equine rabies immunoglobulin are widely used in Bhutan; warn patients at discharge that fever, rash or joint pain in the next 2 weeks may be a reaction and to return rather than seek another antibiotic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Two types", html: `
${tbl(["", "Serum sickness", "Serum sickness-like reaction"], [["Cause", "Foreign proteins (antivenom, antisera, monoclonals)", "Drugs (amoxicillin, cefaclor), infections"],["Mechanism", "Immune complexes (type III)", "Unclear, no immune complexes"],["Onset", "1–2 weeks", "5–10 days"],["Fever", "> 38.5 °C", "Low or absent"]])}
<p>${r(1,3)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Antibodies form against the foreign protein and deposit as immune complexes in skin, joints and kidneys; previous exposure shortens the onset.${r(2,3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Steroids", "Respond well (case series) vs no proven treatment", "Severe cases only " + LB.exp()],["Re-use of antivenom", "Needed for life-threatening envenoming despite risk", "Give if indicated; premedication per protocol"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Itchy urticarial or morbilliform rash starting in flexures, persisting days.${r(1)}</li><li>Fever, arthralgia/arthritis (child may limp or refuse to walk), swollen nodes, oedema of face/hands/feet.${r(1,2)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Acute urticaria", "Wheals move within 24 h, no fever/arthritis"],["Erythema multiforme", "Target lesions, mucosa"],["SJS/TEN", "Painful blisters, mucosal erosions — emergency"],["Septic arthritis", "Single hot joint"],["Viral exanthem, Kawasaki", "Context, conjunctivitis"]])}
<p>${r(5)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Usually clinical; CBC, CRP, urinalysis (proteinuria/haematuria), low complement in true serum sickness ${LB.exp()}.${r(6)}</p>
` },

{ id: "staging", title: "Serum sickness tool", html: `
<p>Enter days since exposure and tick features: the tool estimates likelihood and treatment.</p>
<div class="calc" data-calc="serumsick"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Stop the trigger drug; record as allergy.${r(1)}</li><li>${dr("cetirizine")} for itch; ${dr("paracetamol")} or ${dr("ibuprofen")} for fever and joints.${r(2)}</li><li>Severe (high fever, marked arthritis, kidney involvement): ${dr("prednisolone")} e.g. 0.5–1 mg/kg/day (max ~50 mg) for 5–7 days ${LB.exp()}.${r(4)}</li><li>Exclude SJS/TEN and sepsis.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("cetirizine"), "Itch"],[dr("ibuprofen"), "Joint pain"],[dr("prednisolone"), "Severe"],[dr("asv"), "Common trigger"],[dr("erig"), "Common trigger"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: SSLR after amoxicillin/cefaclor is common; the antibiotic should be avoided in future ${LB.exp()}.${r(1)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Day 9 after snakebite with ASV: fever, hives, knee pain", "Serum sickness — antihistamine, NSAID ± prednisolone"],["Child on amoxicillin day 7, rash, limping", "SSLR — stop amoxicillin, symptomatic care"],["Rash with mouth ulcers and blisters", "Not serum sickness — think SJS, refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rarely kidney involvement, neuropathy, vasculitis ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Resolves in 1–2 weeks; review if not settling ${LB.exp()}.${r(2)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash + fever + joints", [F.s("Antiserum/drug 5–14 days ago?"), F.a, F.b([["Yes", F.e("Stop trigger, antihistamine, NSAID")], ["Mucosal blisters", F.e("SJS — refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it a new infection", "More antibiotics, more reactions", "Ask about antivenom/drugs"],["Missing SJS", "Life-threatening", "Check mucosa"],["Not documenting allergy", "Repeat exposure", "Record"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hypersensitivity type?", "Type III (immune complexes).")}
${qa("Intern/MO", "Typical onset after antivenom?", "5–14 days.")}
${qa("Specialist", "Common SSLR drugs in children?", "Cefaclor and amoxicillin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal Children's Hospital Melbourne: Serum sickness and SSLRs clinical guideline — summary.</li>
<li id="ref-2">RCH parent handout: Serum sickness — summary.</li>
<li id="ref-3">Empendium (McMaster textbook): Serum sickness — summary.</li>
<li id="ref-4">Ryan NM, Downes MA, Isbister GK. Serum sickness after Australian snake antivenom, 2015 — abstract.</li>
<li id="ref-5">RCH guideline differential table — summary.</li>
<li id="ref-6">ASV serum sickness case report (PMC11272001) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "RCH, case series"],["Steroid dose", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "serumsick"]], "qc")}
` }
]
});
