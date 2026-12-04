/* Chikungunya — all ages. NEW page (batch N-15, 4 Dec 2026, session f75a768b).
   Sources read directly: WHO fact sheet — Chikungunya (read 4 Dec 2026: CHIKV alphavirus; Aedes aegypti/albopictus day-biting, also dengue/Zika
   vectors; incubation 4–8 days (2–12); abrupt fever with severe, often debilitating joint pain lasting days to months/years; joint swelling, myalgia,
   headache, nausea, fatigue, rash; overlaps with dengue and Zika; rare eye, heart, neurological complications; severe disease in newborns (perinatal)
   and elderly with comorbidities; RT-PCR in first week, antibodies after; no antiviral; paracetamol for fever/pain until dengue ruled out because
   NSAIDs increase bleeding risk; fluids, rest; two vaccines approved in some countries, not widely available; mosquito-bite avoidance; >110
   countries); Brito CAA, et al. Update on the treatment of musculoskeletal manifestations in chikungunya fever: a guideline. Rev Soc Bras Med Trop
   2020;53:e20190517, PMC7405653 (phases acute ≤14 days, post-acute 15–90 days, chronic >3 months; >half develop chronic joint symptoms in
   epidemics; post-acute non-inflammatory pain → NSAID 10 days, continue up to 4 weeks then taper, or analgesics ± opioid; inflammatory
   (arthritis/tenosynovitis) after day 14 → prednisone 0.5 mg/kg/day (max 40 mg) for 4 weeks then reduce by a quarter weekly (total 8 weeks),
   avoid abrupt stop; neuropathic component treated specifically; chronic inflammatory → hydroxychloroquine for less severe, methotrexate for >5
   joints/moderate–severe, review at 8 weeks, continue 6 months if responding, rheumatology if MTX fails); Bhutan National Guideline on Clinical
   Management of Dengue (lists chikungunya among differentials to test). Bhutan outbreak history was not verified in sources read — not stated.
   Covers remaining-list item 'Chikungunya'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "chikungunya",
title: "Chikungunya",
subtitle: "Sudden high fever with severe, crippling joint pain after a mosquito season: test and treat as dengue until dengue is excluded (paracetamol, no NSAIDs early), then manage the joint pain by phase — some patients have arthritis for months",
age: "All ages", specs: ["id", "medicine", "rheum", "paeds"],
keywords: ["chikungunya", "CHIKV", "Aedes", "fever joint pain", "polyarthralgia", "post-chikungunya arthritis", "chronic chikungunya arthritis", "arbovirus", "dengue differential", "mosquito-borne", "rash fever arthralgia", "hydroxychloroquine chikungunya", "methotrexate chikungunya"],
related: ["dengue-adult", "dengue-child", "malaria-adult", "scrub-adult", "afi-adult", "fever-approach", "ra-adult", "reactive-arthritis"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chikungunya is an Aedes-borne virus causing abrupt fever and severe joint pain. It looks like dengue early on, and many patients have lingering arthritis for months ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Abrupt fever + severe symmetric joint pain (hands, wrists, ankles), rash, myalgia; 4–8 days after a bite ${r(1)}.</p></div>
<div><h4>First days</h4><p>Treat as possible dengue: ${dr("paracetamol")}, fluids, rest; <b>no NSAIDs until dengue is ruled out</b> ${r(1)} ${P("dengue-adult", "Dengue")}.</p></div>
<div><h4>Test</h4><p>RT-PCR in week 1; IgM after; test for dengue, malaria and scrub typhus too ${r(1)} ${r(3)}.</p></div>
<div><h4>Weeks–months</h4><p>Post-acute (15–90 d): NSAID or short prednisolone for inflammatory arthritis; chronic (&gt;3 mo): hydroxychloroquine or methotrexate ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's dengue guideline lists chikungunya among the conditions to exclude in febrile illness ${r(3)}. The same day-biting Aedes mosquitoes spread dengue in the southern districts — prevention is identical ${r(1)} ${LB.loc()}. Hydroxychloroquine, methotrexate and prednisolone are on the NEML ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Phases", html: `
${tbl(["Phase", "Time", "Features"], [
["Acute", "Days 1–14", "High fever (up to ~7 days), intense polyarthralgia/arthritis, rash, myalgia " + r(2)],
["Post-acute", "Day 15–90", "Persisting arthralgia, arthritis, tenosynovitis " + r(2)],
["Chronic", "&gt;3 months", "Persistent joint disease in many patients after epidemics; inflammatory or mechanical patterns " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Chikungunya", [F.s("Aedes bite → viraemia (week 1)"), F.a, F.s("Virus and immune response in joints, tendons, muscles"), F.a, F.e("Acute arthritis → sometimes chronic inflammatory arthritis")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "WHO", "Brazil 2020 guideline", "This guide"], [
["NSAIDs", "Avoid until dengue ruled out", "Used in post-acute non-inflammatory pain", "Paracetamol first; NSAIDs only after dengue excluded and after acute phase " + r(1) + " " + r(2)],
["Steroids", "—", "Only after day 14, for inflammatory arthritis", "Same " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Abrupt high fever; severe, often symmetric pain in hands, wrists, ankles, knees; patient bent over or unable to walk ${r(1)} ${r(2)}.</li>
<li>Joint swelling, tenosynovitis, rash, headache, nausea, fatigue ${r(1)}.</li>
<li>Rare: eye (uveitis), heart (myocarditis), neurological complications; severe disease in newborns and elderly with comorbidities ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 45-year-old woman from Phuentsholing has 2 days of high fever and such painful wrists and ankles she cannot get out of bed; maculopapular rash. Platelets normal; dengue NS1 negative, chikungunya RT-PCR positive. <b>Acute chikungunya</b>: paracetamol, fluids, rest; review joints at 2 weeks — NSAID or short steroid if arthritis persists ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Dengue", "Leucopenia, rising haematocrit, low platelets, bleeding, plasma leak " + P("dengue-adult", "Dengue")],
["Malaria", "Travel/endemic exposure, blood film/RDT " + P("malaria-adult", "Malaria")],
["Scrub typhus", "Eschar, nodes " + P("scrub-adult", "Scrub typhus")],
["Rheumatoid arthritis", "Chronic chikungunya arthritis can mimic RA " + P("ra-adult", "RA") + " " + LB.exp("STANDARD")],
["Reactive arthritis, rheumatic fever", "Preceding infection " + P("reactive-arthritis", "Reactive arthritis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Chikungunya RT-PCR in the first week; IgM/IgG after the first week (detectable ~2 months) ${r(1)}.</li>
<li>Dengue NS1/IgM, FBC (platelets, haematocrit), malaria test, scrub typhus test ${r(1)} ${r(3)}.</li>
<li>Chronic phase: ESR/CRP; RF/anti-CCP if RA-like ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Chikungunya phase helper", html: `<div class="calc" data-calc="chikphase"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Acute (≤14 days) ${r(1)}</h3>
<ul><li>${dr("paracetamol")}, fluids, rest; avoid NSAIDs and aspirin until dengue is excluded; no antiviral exists; admit newborns, elderly with comorbidities and anyone with warning signs.</li></ul>
<h3>Post-acute (15–90 days) ${r(2)}</h3>
<ul>
<li>Non-inflammatory pain: NSAID (e.g. ${dr("ibuprofen")}) for 10 days, continue up to 4 weeks if helpful, then taper; or analgesics ± weak opioid.</li>
<li>Inflammatory (arthritis/tenosynovitis): ${dr("prednisolone")} 0.5 mg/kg/day (max 40 mg) for 4 weeks, then reduce by a quarter weekly (8 weeks total); never stop abruptly.</li>
<li>Neuropathic pain: specific treatment ${P("neuropathy-adult", "Neuropathy")}.</li>
</ul>
<h3>Chronic (&gt;3 months) ${r(2)}</h3>
<ul>
<li>Inflammatory, less severe: ${dr("hydroxychloroquine")}; moderate–severe or &gt;5 joints: ${dr("methotrexate")}; review at 8 weeks; continue 6 months if responding; rheumatology if methotrexate fails.</li>
<li>Physiotherapy throughout ${LB.exp("STANDARD")}.</li>
</ul>
<h3>Prevention ${r(1)}</h3>
<ul><li>Remove standing water, repellents, long sleeves, bed nets for day sleepers; patients should avoid mosquito bites during the first week (to protect others).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("paracetamol"), "Acute fever/pain " + r(1), "Listed"],
[dr("ibuprofen"), "Post-acute pain, after dengue excluded " + r(2), "Listed"],
[dr("prednisolone"), "0.5 mg/kg (max 40 mg) post-acute inflammatory " + r(2), "Listed"],
[dr("hydroxychloroquine"), "Chronic, less severe " + r(2), "200 mg"],
[dr("methotrexate"), "Chronic, &gt;5 joints " + r(2), "2.5 mg"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Newborns:</b> perinatal infection can be severe — admit ${r(1)}.</li><li><b>Elderly with comorbidities:</b> higher risk of severe disease ${r(1)}.</li><li><b>Pregnancy:</b> avoid methotrexate; paracetamol for symptoms ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Fever + joint pain, no tests available", "Manage as dengue (paracetamol, fluids, warning signs) " + r(1)],
["Arthritis at 6 weeks", "Prednisolone 0.5 mg/kg (max 40 mg) 4 weeks then taper " + r(2)],
["Arthritis at 6 months", "Hydroxychloroquine or methotrexate; rheumatology " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Chronic arthritis, depression, rare myocarditis, encephalitis, uveitis; severe neonatal disease ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 2 weeks and 3 months for persisting joint disease ${r(2)}.</li><li>Most recover fully; immunity is likely lifelong ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Fever + severe joint pain", [F.s("Test dengue, chikungunya, malaria, scrub typhus"), F.a, F.e("Days 1–14: paracetamol, fluids, no NSAIDs until dengue excluded"), F.a, F.d("Joint symptoms after day 14?"), F.a, F.b([["15–90 days", F.s("NSAID or prednisolone (inflammatory)")], ["&gt;3 months", F.s("Hydroxychloroquine / methotrexate")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["NSAIDs on day 2 of fever", "Bleeding if it is dengue", "Paracetamol until dengue excluded " + r(1)],
["Steroids in the acute phase", "No benefit, rebound", "Only after day 14 for inflammatory disease " + r(2)],
["Stopping prednisolone abruptly", "Rebound arthritis", "Taper over 4 weeks " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Why avoid NSAIDs early?", "Dengue may coexist or be the real diagnosis — NSAIDs increase bleeding risk.")}
${qa("Intern/MO", "Best test in the first week?", "RT-PCR for chikungunya virus.")}
${qa("Registrar", "Post-acute inflammatory arthritis treatment?", "Prednisolone 0.5 mg/kg/day (max 40 mg) for 4 weeks, then taper by a quarter weekly.")}
${qa("Specialist", "Chronic inflammatory chikungunya arthritis drugs?", "Hydroxychloroquine for milder disease; methotrexate for >5 joints or moderate–severe.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Chikungunya — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/chikungunya" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Brito CAA, et al. Update on the treatment of musculoskeletal manifestations in chikungunya fever: a guideline. Rev Soc Bras Med Trop 2020;53:e20190517. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7405653/" target="_blank" rel="noopener">PMC7405653</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Guideline on Clinical Management of Dengue in Bhutan (differential diagnosis section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO fact sheet", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Brazil 2020 guideline", "<span class='pass'>Read</span>", "PMC"], ["WHO 2025 arboviral guideline", "<span class='unv'>Abstract only</span>", "Full text not read"]], "qc")}` }
]
});
})();
