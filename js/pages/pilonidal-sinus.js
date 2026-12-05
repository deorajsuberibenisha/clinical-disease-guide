/* Pilonidal disease (pilonidal abscess and sinus) — adolescents and adults. NEW page (batch N-19, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Pilonidal disease' (last updated Jan 2025: acute abscess or chronic draining sinus in
   the sacrococcygeal area; young hirsute males, also females; one or several midline or near-midline pits/sinuses that may form a cavity containing hair;
   usually asymptomatic; infected = painful abscess; draining abscess = pilonidal sinus, intermittent drainage; acute abscess → incision and drainage;
   chronic sinuses persist and must be extirpated by excision + primary closure or open technique (cystotomy, marsupialisation); minimally invasive
   endoscopic/video-assisted techniques need special equipment; antibiotics typically not needed, individual basis; larger cysts may need rotation flap).
   Merck cites ASCRS Clinical Practice Guideline for pilonidal disease (Johnson EK et al., Dis Colon Rectum 2019; DOI verified on Crossref) — guideline
   itself not opened; statements beyond Merck text marked LB.exp. Bhutan STG 2024: no pilonidal section (grep). NEML 2025: lignocaine 2% (± adrenaline),
   paracetamol, ibuprofen, cloxacillin, metronidazole listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pilonidal-sinus",
title: "Pilonidal Sinus and Abscess",
subtitle: "Painful lump or discharging pits in the natal cleft of a young adult: drain the abscess (off the midline), excise chronic sinuses — antibiotics rarely needed",
age: "Adolescent, Adult", specs: ["surg", "derm"],
keywords: ["pilonidal sinus", "pilonidal cyst", "pilonidal abscess", "pilonidal disease", "natal cleft abscess", "sacrococcygeal sinus", "jeep driver's disease", "hair sinus", "marsupialisation", "Limberg flap", "Karydakis", "cleft lift", "midline pits"],
related: ["perianal-abscess", "ssti-adult", "wounds", "haemorrhoids-adult", "anorectal-child", "obesity-adult", "adolescent-health"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pilonidal disease is an abscess or chronic draining sinus in the natal cleft over the sacrum and coccyx, usually with hair inside. It mainly affects young, hairy men, but also women ${r(1)}.</p>
<div class="glance">
<div><h4>Look for</h4><p>Midline pits in the natal cleft ± painful swelling or discharge ${r(1)}.</p></div>
<div><h4>Abscess</h4><p>Incision and drainage ${r(1)}.</p></div>
<div><h4>Chronic sinus</h4><p>Excision — primary closure, open healing or flap ${r(1)}.</p></div>
<div><h4>Antibiotics</h4><p>Not routinely; only case by case (cellulitis, immunosuppression) ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No pilonidal section in the STG 2024. Abscess drainage under local anaesthetic (lignocaine 2%, on NEML ${r(2)}) can be done at district hospitals with a surgeon or GDMO trained in minor surgery; refer recurrent or complex disease to a general surgeon ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Forms", html: `
${tbl(["Form", "Features " + r(1)], [
["Asymptomatic pits", "Found incidentally; no treatment needed " + LB.exp("NO-TREATMENT ADVICE FROM ASCRS, NOT READ")],
["Acute abscess", "Painful, red, fluctuant swelling beside the cleft; fever possible"],
["Chronic sinus", "Intermittent discharge from pits or a lateral opening after the abscess drains"],
["Recurrent / complex", "Multiple tracts, failed operations; may need flap reconstruction"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("How it forms", [F.s("Loose hairs and friction in a deep natal cleft"), F.a, F.s("Hair drilled into skin → midline pit"), F.a, F.s("Foreign-body reaction → cavity (cyst)"), F.a, F.s("Infection → abscess"), F.a, F.e("Drains → chronic sinus; recurs if tracts remain")])} <p>${r(1)} ${LB.exp("ACQUIRED-HAIR THEORY NOT IN MERCK TEXT")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Closure after excision", "Primary closure vs open healing vs flap — surgeon's choice; larger defects need rotation flap " + r(1)],
["Midline vs off-midline closure", "Off-midline (flap/cleft-lift) closure favoured to reduce recurrence " + LB.exp("ASCRS DETAIL NOT READ")],
["Antibiotics", "Typically not needed with surgery; individual basis " + r(1)],
["Minimally invasive (endoscopic)", "Some success; needs equipment and expertise " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Teenager or young adult, often hairy, sometimes overweight or sitting for long periods ${r(1)} ${LB.exp("RISK FACTORS BEYOND HIRSUTISM")}.</li>
<li>One or several midline pits in the natal cleft, often with hairs ${r(1)}.</li>
<li>Abscess: painful swelling just to one side of the cleft, redness, fluctuation ${r(1)}.</li>
<li>Sinus: recurrent discharge of pus or blood-stained fluid ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 22-year-old taxi driver has 3 days of a very painful swelling at the top of the buttock cleft; he cannot sit. There are two midline pits with hairs and a 3 cm fluctuant swelling to the left. → Pilonidal abscess: incision and drainage under local anaesthetic, off the midline; plan excision if a sinus persists ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Perianal abscess / fistula", "Opening near the anus; track to anal canal " + P("perianal-abscess", "Perianal abscess")],
["Furuncle / carbuncle", "Hair-follicle infection anywhere, no midline pits " + P("ssti-adult", "SSTI")],
["Hidradenitis suppurativa", "Multiple nodules in axilla/groin/buttocks " + LB.exp("NOT IN SOURCE")],
["Sacral dermoid / sacrococcygeal teratoma (child)", "Present from birth " + LB.exp("NOT IN SOURCE")],
["Crohn disease, TB, actinomycosis", "Atypical, multiple sinuses " + P("crohns-adult", "Crohn disease")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Diagnosis is clinical ${r(1)}.</li>
<li>Check glucose if recurrent infection; pus culture if spreading cellulitis or recurrent ${LB.exp("NOT IN SOURCE")}.</li>
<li>Imaging only for atypical or complex disease ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Pilonidal plan", html: `<div class="calc" data-calc="pilonidalplan"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Acute abscess ${r(1)}</h3>
<ul>
<li>Incision and drainage under local anaesthetic; incise off the midline ${LB.exp("OFF-MIDLINE DETAIL")}; remove hair and debris; pack or leave open; analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}).</li>
<li>Antibiotics only if spreading cellulitis, systemic illness or immunosuppression — e.g. ${dr("cloxacillin")} ± ${dr("metronidazole")} ${LB.exp("CHOICE NOT IN SOURCE")}.</li>
</ul>
<h3>Chronic sinus ${r(1)}</h3>
<ul>
<li>Excision of all sinus tracts with primary closure, or open technique (cystotomy, marsupialisation).</li>
<li>Large defects: rotation flap (off-midline closure).</li>
<li>Endoscopic/video-assisted methods where available.</li>
</ul>
<h3>Prevention of recurrence</h3>
<ul><li>Keep the cleft clean and dry; hair removal (shaving, cream or laser) around the cleft ${LB.exp("ASCRS DETAIL NOT READ")}; weight loss; avoid prolonged sitting.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Lignocaine", "Local anaesthetic for drainage", "Lignocaine 2% ± adrenaline listed " + r(2)],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain", "Listed"],
[dr("cloxacillin"), "Only if cellulitis/systemic signs " + LB.exp("NOT IN SOURCE"), "Listed"],
[dr("metronidazole"), "Anaerobic cover if needed " + LB.exp("NOT IN SOURCE"), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> peak onset after puberty ${LB.exp("NOT IN SOURCE")} ${P("adolescent-health", "Adolescent health")}.</li>
<li><b>Women:</b> less common but same management ${r(1)}.</li>
<li><b>Diabetes / obesity:</b> slower healing; control glucose, weight ${LB.exp("NOT IN SOURCE")} ${P("obesity-adult", "Obesity")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Third recurrence after open excisions", "Refer for flap or cleft-lift reconstruction " + r(1)],
["Wound still open at 3 months", "Check for retained hair/tracts, infection, Crohn; surgical review " + LB.exp("NOT IN SOURCE")],
["Abscess in a soldier/driver who must return to work", "Drain now; plan elective excision when inflammation settles " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Recurrence (more if tracts are left), chronic non-healing wound, wound infection, cellulitis; rare squamous cell carcinoma in very long-standing sinus ${LB.exp("NOT IN SOURCE")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Wound review and dressing until healed; hair control; return if discharge recurs ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Natal cleft problem", [F.d("Painful fluctuant swelling?"), F.a, F.b([["Yes", F.s("Incision and drainage (local anaesthetic)")], ["No — pits only", F.s("Hygiene, hair removal; no surgery")], ["Discharging sinus", F.s("Elective excision")]]), F.a, F.d("Large/recurrent?"), F.a, F.b([["Yes", F.s("Flap / off-midline closure")], ["No", F.s("Primary closure or open healing")]]), F.a, F.e("Wound care + prevention")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics alone for an abscess", "Pus persists", "Drain " + r(1)],
["Leaving lateral tracts", "Recurrence", "Excise all tracts " + r(1)],
["Missing a perianal fistula", "Wrong operation", "Check where the opening leads " + P("perianal-abscess", "Perianal abscess")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Treatment of an acute pilonidal abscess?", "Incision and drainage.")}
${qa("Intern/MO", "Are antibiotics routinely needed after pilonidal surgery?", "No — only case by case.")}
${qa("Registrar", "Options for chronic pilonidal sinus?", "Excision with primary closure, open technique (cystotomy/marsupialisation), flap for large defects, endoscopic methods.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pilonidal disease. Last updated Jan 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/pilonidal-disease" target="_blank" rel="noopener">merckmanuals.com</a> (cites Johnson EK et al. ASCRS clinical practice guidelines for the management of pilonidal disease. Dis Colon Rectum. 2019;62(2):146-157. <a href="https://doi.org/10.1097/DCR.0000000000001237" target="_blank" rel="noopener">doi:10.1097/DCR.0000000000001237</a>)</li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck pilonidal disease", "<span class='pass'>Read</span>", "Jan 2025"], ["ASCRS 2019 guideline", "<span class='unv'>Not read</span>", "DOI verified; cited via Merck"], ["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"], ["Antibiotic choice", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
