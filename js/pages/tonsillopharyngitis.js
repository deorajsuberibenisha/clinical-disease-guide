/* Tonsillopharyngitis (sore throat, tonsillitis, pharyngitis, strep throat) — viral vs group A streptococcus, Centor/McIsaac, antibiotics,
   rheumatic fever prevention, tonsillectomy criteria. Children and adults.
   NEW page (batch N-72, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Tonsillopharyngitis (Cheng; Full Review Jun 2026): acute infection of
   pharynx/tonsils; sore throat, odynophagia, cervical nodes, fever; usually viral (adenovirus, rhinovirus, influenza, coronavirus, RSV;
   occasionally EBV, HSV, CMV, HIV); ~30% bacterial — GABHS commonest, also S. aureus, pneumococcus, Mycoplasma, Chlamydia; rare pertussis,
   Fusobacterium, diphtheria, syphilis, gonorrhoea; GABHS 15–30% of sore throats in children, 5–15% adults; peak 5–15 y, uncommon < 3 y and
   older adults; GABHS triggers post-streptococcal GN and rheumatic fever; odynophagia often referred to ears; young children refuse food;
   fever, malaise, headache, GI upset, halitosis, muffled voice; red swollen tonsils, exudate, tender nodes; fever, adenopathy, palatal
   petechiae, exudate more with GABHS but overlap; scarlatiniform rash; GABHS resolves in ~7 days with or without antibiotics; untreated →
   peritonsillar abscess/cellulitis, rheumatic fever, GN; rhinorrhoea and cough → viral; mononucleosis — posterior/generalised nodes,
   hepatosplenomegaly, fatigue > 1 week, palatal petechiae, thick exudate; diphtheria — grey membrane that bleeds; rapid antigen test
   specific not sensitive → culture reference; test all children (many authorities); modified Centor (adults: fever history, exudates,
   no cough, tender anterior nodes) — 0–1 no test; 2 test; 3–4 test or treat empirically; ASO/anti-DNase B if ARF/GN suspected; supportive
   — analgesia, hydration, rest, NSAIDs; single dexamethasone 10 mg IM may shorten symptoms; topical analgesics (benzocaine —
   methaemoglobinaemia); penicillin V 250 mg BD × 10 days (< 27 kg), 500 mg BD × 10 days (> 27 kg); amoxicillin effective and palatable;
   benzathine penicillin 1.2 million units IM single dose (600,000 units ≤ 27 kg) if adherence a concern; macrolide/1st-gen
   cephalosporin/clindamycin if allergic; hydrogen peroxide 1:1 gargle; start presumptively and stop if culture negative; no routine test
   of cure; tonsillectomy for recurrent GABHS (> 6/year, > 4/year × 2 y, > 3/year × 3 y), severe persistent infection, OSA, recurrent
   peritonsillar abscess, suspected cancer; bleeding < 2% (first 24 h or ~day 7); airway obstruction risk in < 2 y with severe OSA,
   obesity, neurological, craniofacial; adult complications ~20%; tonsillotomy may be preferable.
   Bhutan STG 2024 14.7 acute viral pharyngitis — slight fever, red throat without spots, often normal; no antibiotics; salt-water gargle
   2–3×/day; paracetamol or ibuprofen; review 2–3 days; suspect bacterial if not improving; 14.8 acute bacterial pharyngitis
   (streptococcus) — ill, dehydrated, high fever, enlarged cervical nodes, pus on tonsils; gargles, paracetamol/ibuprofen TDS; amoxicillin
   adult 500 mg TDS, child 15 mg/kg TDS for 7–10 days; review 2–3 days; peritonsillar abscess/deep neck infection → refer; recurrent
   tonsillitis (≥ 7 in 1 y, 5/y × 2 y, 3/y × 3 y) → refer for tonsillectomy. Rheumatic fever as delayed sequel (STG RHD section). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tonsillopharyngitis",
title: "Sore Throat — Tonsillitis and Pharyngitis (Strep Throat)",
subtitle: "Most sore throats are viral and need gargles and paracetamol only; fever, pus on the tonsils, tender front neck nodes and no cough point to streptococcus — treat with a full 10-day course to prevent rheumatic heart disease",
age: "Children and adults", specs: ["ent", "paeds", "id", "medicine"],
keywords: ["sore throat", "tonsillitis", "pharyngitis", "tonsillopharyngitis", "strep throat", "group A streptococcus", "GABHS", "Centor score", "McIsaac score", "rapid antigen test", "throat swab", "penicillin V", "benzathine penicillin sore throat", "amoxicillin tonsillitis", "scarlet fever", "recurrent tonsillitis", "tonsillectomy criteria", "rheumatic fever prevention", "exudative tonsillitis", "throat infection"],
related: ["peritonsillar-abscess", "deep-neck-infection", "rhd-child", "rhd-adult", "agn-child", "infectious-mononucleosis", "diphtheria", "oropharyngeal-cancer", "adenoid-snoring-child", "osa-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Usually viral</h4><p>Cough, runny nose, hoarseness → viral: gargles, paracetamol/ibuprofen, no antibiotic ${r(1)} ${r(2)}.</p></div>
<div><h4>Strep clues</h4><p>Fever, tonsillar exudate, tender anterior nodes, no cough; age 5–15 ${r(1)}.</p></div>
<div><h4>Treat strep</h4><p>Amoxicillin (STG) or penicillin V for 10 days, or one IM benzathine penicillin ${r(1)} ${r(2)}.</p></div>
<div><h4>Refer</h4><p>Trismus, drooling, stridor, unilateral bulge, neck swelling; grey membrane; recurrent tonsillitis ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 14.7–14.8: viral sore throat — salt-water gargle (1 teaspoon in a glass of warm water) 2–3 times a day, ${dr("paracetamol")} or ${dr("ibuprofen")}, review in 2–3 days; bacterial (ill, high fever, nodes, pus on tonsils) — ${dr("amoxicillin")} adult 500 mg TDS, child 15 mg/kg TDS for 7–10 days ${r(2)}. Rheumatic heart disease remains a problem in Bhutan, so treating strep throat fully matters ${P("rhd-child", "RHD")}. Rapid strep tests and throat cultures are rarely available — decisions are usually clinical (Centor) ${LB.loc()}. Diphtheria still occurs in the region: look for a grey membrane ${P("diphtheria", "Diphtheria")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Feature", "Viral", "Group A streptococcus"], [
["Share", "~70%", "15–30% children, 5–15% adults " + r(1)],
["Age", "Any", "5–15 years; rare < 3 " + r(1)],
["Cough, coryza", "Common", "Usually absent " + r(1)],
["Exudate, fever, tender nodes, palatal petechiae", "Possible", "More common " + r(1)],
["Rash", "—", "Scarlet fever (sandpaper rash) " + r(1)],
["Course", "Self-limiting", "~7 days with or without antibiotics; antibiotics prevent ARF " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Viruses and bacteria infect the pharyngeal mucosa and tonsillar lymphoid tissue. Group A β-haemolytic streptococcus can trigger cross-reactive immune responses that cause acute rheumatic fever (2–4 weeks later) and post-streptococcal glomerulonephritis, and can spread locally to the peritonsillar and deep neck spaces ${r(1)} ${P("agn-child", "Post-strep GN")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotic and duration", "STG: amoxicillin 7–10 days; Merck: penicillin V 10 days (amoxicillin effective) " + r(2) + " " + r(1)],
["Testing children", "Many authorities test all children; Centor used for adults " + r(1)],
["Recurrent tonsillitis threshold", "Merck: > 6/yr, > 4/yr × 2, > 3/yr × 3; STG: ≥ 7 in 1 yr, 5/yr × 2, 3/yr × 3 " + r(1) + " " + r(2)],
["Steroid", "Single dexamethasone may shorten symptoms; some avoid " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Painful swallowing, often with ear pain; young children refuse food ${r(1)}.</li>
<li>Fever, malaise, headache, abdominal pain/vomiting, bad breath, muffled voice ${r(1)}.</li>
<li>Red swollen tonsils ± exudate; tender anterior cervical nodes ${r(1)}.</li>
<li>Viral: slight fever, red or normal-looking throat, cough/cold symptoms ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Trismus, uvula pushed aside, hot potato voice", "Peritonsillar abscess " + P("peritonsillar-abscess", "Peritonsillar abscess")],
["Neck swelling, stiffness, drooling, stridor", "Deep neck infection / epiglottitis " + P("deep-neck-infection", "Deep neck infection")],
["Posterior/general nodes, big spleen, fatigue > 1 week", "Infectious mononucleosis — avoid amoxicillin rash " + P("infectious-mononucleosis", "Glandular fever")],
["Grey adherent membrane that bleeds", "Diphtheria " + P("diphtheria", "Diphtheria")],
["Vesicles/ulcers", "Herpangina, HSV " + LB.exp("HERPANGINA")],
["Persistent unilateral sore throat in adult", "Cancer " + P("oropharyngeal-cancer", "Oropharyngeal cancer")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical score (modified Centor/McIsaac) ${r(1)}.</li>
<li>Rapid antigen test — specific but not sensitive; throat culture is the reference ${r(1)}.</li>
<li>ASO / anti-DNase B only if rheumatic fever or GN suspected ${r(1)}.</li>
<li>Monospot/CBC if mononucleosis suspected ${P("infectious-mononucleosis", "Mononucleosis")}.</li>
</ul>
` },

{ id: "staging", title: "Centor / McIsaac sore throat score", html: `<div class="calc" data-calc="centor"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>All:</b> fluids, rest, ${dr("paracetamol")} or ${dr("ibuprofen")}; warm salt-water gargles ${r(1)} ${r(2)}.</li>
<li><b>Viral:</b> no antibiotics; review in 2–3 days if not better ${r(2)}.</li>
<li><b>Strep (likely/proven):</b> ${dr("amoxicillin")} adult 500 mg TDS, child 15 mg/kg TDS for 7–10 days (STG) — or penicillin V 250 mg BD (&lt; 27 kg) / 500 mg BD (&gt; 27 kg) for 10 days; or ${dr("benzathine_pen")} 1.2 million units IM once (600,000 units under 30 kg) if adherence is doubtful ${r(1)} ${r(2)}.</li>
<li>Penicillin allergy: macrolide (${dr("azithromycin")}), first-generation cephalosporin (${dr("cefalexin")}), or clindamycin ${r(1)}.</li>
<li>Optional single dose of ${dr("dexamethasone")} for severe pain ${r(1)}.</li>
<li><b>Refer:</b> peritonsillar abscess, deep neck infection, recurrent tonsillitis for tonsillectomy, airway compromise ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose"], [
[dr("amoxicillin"), "Adult 500 mg TDS; child 15 mg/kg TDS × 7–10 days (STG) " + r(2)],
["Penicillin V", "250 mg BD (< 27 kg), 500 mg BD (> 27 kg) × 10 days " + r(1)],
[dr("benzathine_pen"), "1.2 MU IM once (600,000 U under 30 kg; STG weight bands, given for rheumatic fever; Merck uses 27 kg) " + r(2) + " " + r(1)],
[dr("azithromycin") + " / " + dr("cefalexin"), "Penicillin allergy " + r(1) + " " + LB.exp("MACROLIDE DOSE")],
[dr("dexamethasone"), "10 mg IM once (adult) — optional " + r(1)],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain, fever " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children 5–15:</b> highest strep risk; test or treat on clinical grounds; complete the course ${r(1)}.</li>
<li><b>Under 3:</b> strep rare; usually viral ${r(1)}.</li>
<li><b>Previous rheumatic fever/RHD:</b> on secondary prophylaxis; treat sore throats promptly ${P("rhd-child", "RHD")}.</li>
<li><b>Adults:</b> tonsillectomy complications ~20% ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-year-old: fever, exudate, tender nodes, no cough", "Centor high — amoxicillin 10 days " + r(1) + " " + r(2)],
["Adult with cough, runny nose, red throat", "Viral — gargles, analgesia " + r(1)],
["Teen given amoxicillin, now widespread rash, big spleen", "Mononucleosis " + P("infectious-mononucleosis", "Glandular fever")],
["Remote village family unlikely to finish 10 days", "Single benzathine penicillin IM " + r(1)],
["8 tonsillitis episodes this year", "Refer for tonsillectomy " + r(1) + " " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Peritonsillar abscess, deep neck infection ${r(1)} ${r(2)}.</li>
<li>Acute rheumatic fever and glomerulonephritis after GABHS ${r(1)}.</li>
<li>Tonsillectomy bleeding &lt; 2% (first 24 h or around day 7); airway problems in high-risk children ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review in 2–3 days if not improving ${r(2)}.</li>
<li>No routine test of cure; culture if repeated recurrences or spread in household ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sore throat", [F.s("Airway, drooling, trismus, neck swelling?"), F.a, F.d("Red flags?"), F.a, F.b([["Yes", F.s("Refer: abscess / epiglottitis / deep neck")], ["No", F.s("Centor/McIsaac score")]]), F.a, F.d("Score ≥ 3 (or positive test)?"), F.a, F.b([["Yes", F.s("Amoxicillin/penicillin 10 days")], ["No", F.s("Symptomatic; review 2–3 days")]]), F.a, F.e("Recurrent → tonsillectomy referral")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics for every sore throat", "Resistance, side effects", "Use Centor " + r(1)],
["3-day course for strep", "Rheumatic fever not prevented", "10 days or benzathine " + r(1)],
["Amoxicillin in mononucleosis", "Rash", "Look for EBV features " + r(1)],
["Missing a membrane", "Diphtheria", "Look carefully " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Four modified Centor criteria?", "Fever, tonsillar exudate, absent cough, tender anterior cervical nodes.")}
${qa("Intern/MO", "STG amoxicillin dose for a child with strep throat?", "15 mg/kg TDS for 7–10 days.")}
${qa("Registrar", "Single-dose alternative when adherence is poor?", "Benzathine penicillin 1.2 MU IM (600,000 U under 30 kg).")}
${qa("Specialist", "Merck criteria for tonsillectomy?", "> 6 episodes/yr, > 4/yr for 2 yr, > 3/yr for 3 yr; also OSA, recurrent quinsy, suspected cancer.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Tonsillopharyngitis. Cheng AG. Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/tonsillopharyngitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 14.7 Acute viral pharyngitis; 14.8 Acute bacterial pharyngitis.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck tonsillopharyngitis", "<span class='pass'>Read</span>", "Jun 2026"],
["Bhutan STG 14.7–14.8", "<span class='pass'>Read</span>", "Amoxicillin"],
["McIsaac age points, macrolide dose", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
