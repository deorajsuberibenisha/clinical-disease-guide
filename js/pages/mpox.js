/* Mpox (monkeypox) — adults, children and pregnancy.
   NEW page (batch N-42, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Mpox (Apr 2023, updated Sept 2026: orthopoxvirus; clade I (Central Africa,
   more severe) and clade II (West Africa; 2022 global outbreak clade IIb); transmission by close skin/sexual contact, respiratory particles,
   fomites, needle-stick, vertical, animals; incubation 1–2 weeks (up to 3); prodrome fever, headache, myalgia, back pain, LYMPHADENOPATHY
   (unlike smallpox); lesions macule → papule → deep vesicle/pustule → umbilication → crust over 2–4 weeks; genital/perianal/oral lesions,
   proctitis; infectious until crusts fall off; PCR of lesion material; supportive care; tecovirimat, cidofovir, brincidofovir, VIG for severe
   disease or high-risk patients — efficacy unproven; trifluridine for eye involvement; MVA-BN vaccine 2 doses 4 weeks apart; PEP within
   4 days (up to 14 days)). WHO fact sheet Mpox (26 Aug 2024): clades Ia/Ib/IIa/IIb, clade Ib beyond Africa since 2024; incubation 1–21 days;
   rash 2–4 weeks; higher risk — children, pregnancy, uncontrolled HIV; complications — bacterial skin infection, pneumonia, corneal infection
   (sight loss), encephalitis, myocarditis, sepsis; differential chickenpox, measles, scabies, herpes, syphilis, drug eruptions; PCR of lesion
   swab, blood not recommended; offer HIV test; isolation until lesions heal; condoms 12 weeks after recovery; contacts monitored 21 days;
   health workers — gloves, gown, eye protection, respirator; start/continue ART. Bhutan: HIV guideline 2024 mentions monkeypox only in passing;
   no STG section (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "mpox",
title: "Mpox (Monkeypox)",
subtitle: "A pustular rash that crusts over 2–4 weeks, with swollen glands — swab a lesion for PCR, isolate until the last crust falls, test for HIV, and vaccinate close contacts within 4 days",
age: "Child + adult", specs: ["medicine", "paeds", "derm", "id"],
keywords: ["mpox", "monkeypox", "monkey pox", "orthopoxvirus", "clade I", "clade Ib", "clade IIb", "pustular rash", "umbilicated pustules", "genital ulcers", "proctitis", "lymphadenopathy rash", "tecovirimat", "MVA-BN vaccine", "Jynneos", "post-exposure vaccination", "smallpox vaccine", "isolation until crusts fall", "PCR lesion swab"],
related: ["chickenpox-child", "measles-child", "sti-adult", "hiv-adult", "hiv-child", "scabies-adult", "ssti-adult", "fever-approach"],
updated: "5 Dec 2026", review: "Jun 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Fever, headache, back pain and <b>swollen lymph nodes</b>, then firm deep vesicles/pustules that umbilicate and crust — often genital, perianal or oral; may be the only sign ${r(1)} ${r(2)}.</p></div>
<div><h4>Test</h4><p>PCR on lesion swab, fluid or crust (not blood). Offer HIV test; also test for syphilis, herpes and VZV ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Most recover in 2–4 weeks with supportive care: pain control, skin care, fluids. Antivirals (tecovirimat) only for severe disease or high-risk patients ${r(1)} ${r(2)}.</p></div>
<div><h4>Protect</h4><p>Isolate until every crust has fallen off and new skin has formed; contacts watch for 21 days; MVA-BN vaccine within 4 days of exposure (up to 14) ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has its own mpox guideline (2nd edition, September 2024): <a href="#/bt/mpox">read the full chapter</a>. There is no STG section; the 2024 HIV guideline mentions it only in passing ${r(3)}. Report any suspected case to the district health officer and the national surveillance unit at once ${LB.exp("BHUTAN MPOX NOTIFICATION ROUTE")}. PCR is done at the national reference laboratory ${LB.exp("RCDC / NATIONAL LAB MPOX PCR")}. Tecovirimat and MVA-BN are not on the NEML ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mpox is caused by an orthopoxvirus related to smallpox. There are two clades: <b>clade I</b> (Ia, Ib — Central and East Africa, generally more severe) and <b>clade II</b> (IIa, IIb). The 2022 global outbreak was clade IIb, spread mainly through sexual networks; clade Ib has been detected outside Africa since August 2024 ${r(1)} ${r(2)}.</p>
${tbl(["Feature", "Detail"], [
["Spread", "Close skin-to-skin or sexual contact, mouth-to-mouth, respiratory particles at close range, contaminated linen/objects, needle injuries, mother to fetus, infected animals " + r(2)],
["Incubation", "1–21 days (usually 1–2 weeks) " + r(1) + " " + r(2)],
["Infectious period", "From symptom onset until all crusts have fallen off and a fresh layer of skin has formed " + r(2)],
["Secondary attack rate", "About 3% overall, but up to 50% within households in some settings " + r(1)],
["Higher risk of severe disease", "Children, pregnancy, uncontrolled HIV and other immunosuppression " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The virus enters through broken skin, mucosa or the respiratory tract, replicates locally and in regional nodes, then spreads in the blood to skin and other organs. Lymph-node enlargement is a host response and is a helpful clue: smallpox did not cause it ${r(1)}. In advanced HIV, poor T-cell control allows large necrotic lesions, persistent viraemia and multi-organ disease ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Tecovirimat", "Used for severe disease or high-risk groups; randomised trials have not shown faster lesion healing in mild disease — its benefit is unproven " + r(1) + " " + r(2)],
["Isolation at home vs facility", "WHO: home isolation is acceptable when the patient can be separated and cared for safely; admit severe or high-risk cases " + r(2)],
["Vaccination after exposure", "PEP ideally within 4 days of exposure; can still be given up to 14 days if no symptoms " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Prodrome (0–5 days):</b> fever, intense headache, back pain, muscle aches, low energy and <b>lymphadenopathy</b> (neck, axillae, groin) ${r(1)} ${r(2)}.</li>
<li><b>Rash:</b> macules → papules → firm, deep vesicles → pustules that umbilicate → crusts. Lesions are often painful and at the same stage in one area. Typical sites: face, palms and soles, mouth, genitals, perianal skin ${r(1)}.</li>
<li><b>2022-type presentation (clade IIb):</b> few lesions, often only genital or perianal; rectal pain and bleeding from proctitis; sore throat; rash may come before or without fever ${r(1)}.</li>
<li><b>Eye:</b> conjunctivitis, keratitis — risk of scarring and sight loss ${r(2)}.</li>
<li>Illness usually lasts <b>2–4 weeks</b> ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "How it differs"], [
["Chickenpox", "Lesions superficial and at <b>different stages</b> together, centripetal (trunk), itchy; no marked lymphadenopathy " + P("chickenpox-child", "Chickenpox")],
["Measles", "Maculopapular, not vesicular; cough, coryza, conjunctivitis, Koplik spots " + P("measles-child", "Measles")],
["Herpes simplex", "Grouped small vesicles on a red base, recurrent " + P("sti-adult", "STI")],
["Primary/secondary syphilis", "Painless chancre; palms/soles rash not vesicular — do syphilis serology in every case " + r(2)],
["Scabies, impetigo, drug eruptions, molluscum", "Itch/burrows; honey crusts; drug history; small pearly papules " + r(2) + " " + P("scabies-adult", "Scabies")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>PCR</b> on lesion material: vigorous swab of the lesion surface or exudate, roof of a vesicle or a crust. Two lesions if possible. Blood PCR is not recommended routinely ${r(2)}.</li>
<li>Clade typing is done in reference laboratories for surveillance ${r(2)}.</li>
<li><b>HIV test</b> for every patient; syphilis serology; swabs for herpes/VZV and gonorrhoea/chlamydia when genital or rectal lesions ${r(2)} ${P("hiv-adult", "HIV")}.</li>
<li>Severe or hospitalised: FBC, renal and liver tests, CD4 count if HIV-positive; chest X-ray if breathless ${r(1)}.</li>
<li>Package samples as infectious material (triple packaging) and inform the laboratory in advance ${LB.exp("SAMPLE TRANSPORT CATEGORY")}.</li>
</ul>
` },

{ id: "staging", title: "Mpox suspect case and triage helper", html: `<div class="calc" data-calc="mpoxcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Everyone</h4>
<ul>
<li><b>Isolation</b> until all crusts have fallen off and new skin has formed. Separate room and bathroom if possible; cover lesions; mask when others are near; no shared linen, towels or utensils ${r(2)}.</li>
<li><b>Pain:</b> paracetamol, ibuprofen; for proctitis, sitz baths, stool softeners and topical lidocaine; for oral lesions, salt-water rinses and lidocaine gel. Opioids for severe pain ${r(1)}.</li>
<li><b>Skin:</b> keep lesions clean and dry; do not scratch or burst; treat bacterial superinfection with antibiotics ${r(2)}.</li>
<li><b>Fluids and nutrition</b> — oral ulcers and fever cause dehydration, especially in children ${r(2)}.</li>
<li><b>Sexual health:</b> no sex while lesions persist; use condoms for 12 weeks after recovery ${r(2)}.</li>
</ul>
<h4>Severe disease or high risk</h4>
<ul>
<li>Admit: inability to eat or drink, extensive or confluent lesions, eye involvement, severe proctitis, breathlessness, confusion, sepsis, or high-risk groups ${r(1)} ${r(2)}.</li>
<li>Antivirals: tecovirimat (first choice where available); cidofovir, brincidofovir, vaccinia immune globulin as alternatives — specialist decision; efficacy unproven ${r(1)}.</li>
<li>Eye lesions: ophthalmology review; topical trifluridine ${r(1)}.</li>
<li>HIV: continue ART; start ART promptly (within 7 days) if newly diagnosed ${r(2)} ${P("hiv-adult", "HIV adult")}.</li>
</ul>
<h4>Contacts and health workers</h4>
<ul>
<li>Contacts: monitor temperature and skin for 21 days; no need to isolate if well ${r(2)}.</li>
<li>Post-exposure vaccine (MVA-BN): ideally within 4 days; up to 14 days if no symptoms ${r(1)}.</li>
<li>Health workers: gloves, gown, eye protection and a respirator (N95/FFP2); care with linen to avoid shaking particles into the air ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("paracetamol") + ", " + dr("ibuprofen"), "Fever and pain " + r(1)],
[dr("lignocaine_gel"), "Painful oral, genital or anal lesions " + r(1)],
[dr("morphine"), "Severe pain (proctitis) " + r(1)],
[dr("cefalexin") + " / " + dr("coamoxiclav"), "Bacterial skin superinfection (choose by local pattern) " + r(2)],
["Tecovirimat", "Severe disease or high-risk groups; specialist access " + r(1)],
["MVA-BN vaccine", "2 doses 4 weeks apart (pre- or post-exposure) " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> higher risk of severe disease and dehydration; ask about household and caregiver contacts; consider safeguarding if genital lesions appear without household exposure ${r(2)}.</li>
<li><b>Pregnancy:</b> risk of miscarriage, stillbirth and congenital infection; refer to specialist care ${r(2)}.</li>
<li><b>HIV with low CD4:</b> necrotic and extensive lesions, prolonged illness and higher mortality; early antivirals and ART ${r(2)} ${P("hiv-adult", "HIV")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Single painful perianal ulcer in a young man", "Mpox PCR plus syphilis, HSV, gonorrhoea/chlamydia, HIV — co-infection is common " + r(2)],
["Child with vesicles at one stage and big neck nodes", "Think mpox before chickenpox; swab for both " + r(1)],
["Patient asks to return to work", "Only when all crusts have fallen off and skin has healed " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Bacterial skin infection, pneumonia, corneal infection with sight loss, encephalitis, myocarditis, proctitis with severe pain, dehydration and sepsis. Scarring may follow. Death is more likely in young children, pregnancy and advanced HIV; clade I has historically been more lethal than clade II ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review weekly (or by phone) until crusts are gone; earlier if new eye symptoms, breathlessness or inability to drink ${r(2)}.</li><li>Complete HIV and STI testing results; arrange partner notification ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Rash with fever or swollen nodes", [F.s("Deep vesicles/pustules, umbilication, genital/oral lesions, contact history"), F.a, F.d("Suspect mpox?"), F.a, F.s("Isolate · PPE · lesion swab PCR · HIV/syphilis tests · notify"), F.a, F.b([["Mild, low risk", F.s("Home isolation, pain/skin care")], ["Severe or high risk", F.s("Admit; specialist antiviral; eye review")]]), F.a, F.e("Contacts: 21-day watch; vaccine ≤ 4 days")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it chickenpox without checking lymph nodes", "Missed case and onward spread", "Nodes + same-stage deep lesions = think mpox " + r(1)],
["Testing blood instead of lesion material", "False negative", "Swab the lesion " + r(2)],
["Ending isolation when fever settles", "Still infectious", "Isolate until crusts fall off " + r(2)],
["Not testing for HIV and syphilis", "Co-infection missed", "Test every patient " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which sign helps separate mpox from chickenpox and smallpox?", "Lymphadenopathy, with deep lesions at the same stage.")}
${qa("Intern/MO", "Best diagnostic sample?", "PCR of lesion swab, vesicle fluid or crust.")}
${qa("Registrar", "When can a patient stop isolating?", "When all crusts have fallen off and new skin has formed.")}
${qa("Specialist", "Window for post-exposure vaccination?", "Within 4 days ideally; up to 14 days if still asymptomatic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Mpox (monkeypox). Apr 2023 (updated Sept 2026). <a href="https://www.merckmanuals.com/professional/infectious-diseases/pox-viruses/mpox-monkeypox" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">World Health Organization. Mpox fact sheet. 26 Aug 2024. <a href="https://www.who.int/news-room/fact-sheets/detail/mpox" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Guidelines on Treatment and Management of HIV &amp; AIDS. Thimphu, 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck mpox", "<span class='pass'>Read</span>", "Updated Sept 2026"], ["WHO fact sheet", "<span class='pass'>Read</span>", "Aug 2024"], ["Bhutan STG", "<span class='unv'>No section</span>", "Notification route and PCR site marked unverified"]], "qc")}` }
]
});
})();
