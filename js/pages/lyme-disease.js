/* Lyme disease. NEW disease (batch N-55, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025: doxycycline 100 mg capsule, amoxicillin, ceftriaxone. Merck Manual
   Professional, Lyme disease (Jan 2025, updated Sept 2026: Borrelia burgdorferi (US), B. afzelii, B. garinii (Europe and Asia);
   Ixodes scapularis, pacificus, ricinus, persulcatus (Asia); US, Europe, former USSR, China, Japan; transmission usually needs
   > 36 hours of attachment; erythema migrans in ≥ 75%, 3–32 days after bite, expanding, often central clearing, fades in 3–4 weeks
   untreated; multiple lesions = dissemination; nearly half untreated get secondary lesions; flu-like illness; neurological ~15%
   (lymphocytic meningitis, cranial neuritis esp. facial palsy which may be bilateral, radiculoneuropathy); cardiac ~8% (fluctuating
   AV block); arthritis ~60% of untreated within months, knees, chronic in ~10%; acrodermatitis chronica atrophicans; early disease
   diagnosed clinically; ELISA confirmed by second EIA or Western blot; seroconversion may take > 4 weeks; PCR of CSF or joint fluid;
   treatment table (IDSA/AAN/ACR 2020): early — doxycycline 100 mg BID 10 days, amoxicillin 500 mg TID 14 days, cefuroxime 500 mg
   BID 14 days, azithromycin 500 mg daily 7 days; facial palsy doxycycline 14–21 days; meningitis ceftriaxone 2 g IV daily 14–21 days
   or doxycycline 100–200 mg BID; carditis ceftriaxone 2 g daily (oral if PR < 300 ms, first-degree block) 14–21 days; arthritis oral
   28 days; pregnancy amoxicillin 500 mg TID 14 days; doxycycline avoided under 8 years; prophylaxis single doxycycline 200 mg only if
   I. scapularis attached ≥ 36 h, within 72 h of removal, area with ≥ 20% infected ticks; tick removal by gentle traction; PTLDS — more
   antibiotics do not help). CDC Lyme clinical care (Aug 2026: most recover with 2–4 weeks of antibiotics; some have prolonged
   fatigue/aches) and CDC erythema migrans treatment (Mar 2026: adults doxycycline 100 mg BID 10–14 days, amoxicillin 500 mg TID 14
   days, cefuroxime 500 mg BID 14 days; children doxycycline 4.4 mg/kg/day in 2 doses (max 100 mg/dose) 10–14 days, amoxicillin
   50 mg/kg/day in 3 doses (max 500 mg/dose) 14 days, cefuroxime 30 mg/kg/day in 2 doses (max 500 mg/dose) 14 days). */
registerPage({
id: "lyme-disease",
title: "Lyme Disease",
subtitle: "A tick-borne spirochaete infection of the temperate forests of North America, Europe and northern Asia. It usually begins as a slowly widening red ring (erythema migrans) at a tick bite, and if untreated can spread to the nerves, heart and joints. It is rare or unreported in South Asia — so in Bhutan think of it mainly in travellers — and 10–14 days of doxycycline cures early disease.",
age: "All ages; travellers and forest workers in endemic regions", specs: ["medicine", "derm", "neuro"],
keywords: ["lyme disease", "lyme borreliosis", "borrelia burgdorferi", "erythema migrans", "bullseye rash", "tick bite", "ixodes", "lyme carditis", "lyme arthritis", "neuroborreliosis", "bilateral facial palsy", "acrodermatitis chronica atrophicans", "doxycycline tick prophylaxis"],
related: ["bells-palsy-adult", "reactive-arthritis", "rash-approach", "scrub-adult", "insect-stings", "fever-approach"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Erythema migrans is diagnosed by eye — antibodies are often negative in the first weeks, so treat the rash, don't test it (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Where</h4><p>US, Europe, former USSR, China, Japan (Merck).</p></div>
<div><h4>Tick</h4><p>Ixodes; usually needs &gt; 36 h attached (Merck).</p></div>
<div><h4>Rash</h4><p>Erythema migrans in ≥ 75%, 3–32 days after bite (Merck).</p></div>
<div><h4>Spread</h4><p>Nerves ~15%, heart ~8%, joints ~60% untreated (Merck).</p></div>
<div><h4>Treat</h4><p>${dr("doxycycline")} 100 mg twice daily × 10–14 days (CDC).</p></div>
<div><h4>Child</h4><p>Amoxicillin 50 mg/kg/day in 3 doses × 14 days (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and none of the sources read mention Lyme disease in South Asia. In Bhutan, a fever with rash after a tick or mite bite is far more likely to be <b>scrub typhus</b> (eschar) — treat that first. Consider Lyme in travellers returning from North America, Europe or northern Asia. Doxycycline, amoxicillin and ceftriaxone are on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Organism", "Borrelia burgdorferi (US); B. afzelii, B. garinii (Europe, Asia)"],
["Vector", "Ixodes ticks — I. ricinus in Europe, I. persulcatus in Asia"],
["Reservoir", "Small rodents; deer host adult ticks"],
["Season", "Summer and early autumn"],
["Who", "Children and young adults in wooded areas"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Lyme disease", [F.s("Ixodes bite > 36 h"), F.a, F.e("Erythema migrans (3–32 days)"), F.a, F.e("Blood spread: multiple rings, meningitis, facial palsy, AV block"), F.a, F.e("Months later: arthritis; years: ACA, neuropathy")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck (IDSA 2020)", "CDC", "This guide"], [
["Doxycycline for EM", "10 days", "10–14 days", "10–14 days"],
["Children's doses", "Not given", "Given by weight", "CDC"],
["Doxycycline under 8 y", "Avoided", "Listed for children", "Amoxicillin first under 8"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features (Merck)"], [
["Early localised", "Expanding red ring at bite, often central clearing; thigh, buttock, axilla"],
["Early disseminated", "Multiple smaller rings; fever, aches, headache, stiff neck"],
["Neurological (~15%)", "Lymphocytic meningitis, facial palsy (can be both sides), radiculoneuropathy"],
["Cardiac (~8%)", "Fluctuating AV block — first-degree to complete"],
["Late", "Arthritis of large joints (knee), swelling &gt; pain; ACA; polyneuropathy"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Scrub typhus", "Eschar, fever — common in Bhutan"],
["Cellulitis", "Hot, tender, rapid spread"],
["Insect bite reaction", "Within hours, itchy"],
["Tinea corporis", "Scaly edge"],
["Bell palsy", "Bilateral palsy in an endemic traveller → Lyme"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["None for typical EM", "Clinical diagnosis"],
["ELISA then EIA/Western blot", "Two steps; may be negative before 4 weeks"],
["IgG alone", "Past exposure only"],
["ECG", "AV block if palpitations, syncope, breathlessness"],
["CSF", "Lymphocytes; PCR"],
["Joint fluid PCR", "Lyme arthritis"]])}
` },

{ id: "staging", title: "Lyme treatment helper", html: `
<p>Choose the manifestation, enter age and weight, and tick pregnancy or allergy; the tool gives the CDC (rash) or Merck/IDSA regimen.</p>
<div class="calc" data-calc="lymeplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Erythema migrans</b>: ${dr("doxycycline")} 100 mg twice daily 10–14 days, or ${dr("amoxicillin")} 500 mg three times daily 14 days, or cefuroxime 500 mg twice daily 14 days (CDC).${r(3)}</li>
<li>Children: doxycycline 4.4 mg/kg/day in 2 doses; amoxicillin 50 mg/kg/day in 3 doses; cefuroxime 30 mg/kg/day in 2 doses (CDC).</li>
<li><b>Meningitis</b>: ${dr("ceftriaxone")} 2 g IV daily 14–21 days (or oral doxycycline) (Merck).</li>
<li><b>Carditis</b>: ceftriaxone 2 g daily; oral if mild (PR &lt; 300 ms); temporary pacing for complete block (Merck).</li>
<li><b>Arthritis</b>: oral antibiotic 28 days (Merck).</li>
<li>Pregnancy: amoxicillin 500 mg three times daily 14 days (Merck).</li>
<li>Persistent fatigue after treatment: more antibiotics do not help (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Adult", "Child (CDC, EM)", "Notes"], [
[dr("doxycycline"), "100 mg BID × 10–14 d", "4.4 mg/kg/day ÷ 2 (max 100 mg/dose)", "NEML; Merck avoids &lt; 8 y"],
[dr("amoxicillin"), "500 mg TID × 14 d", "50 mg/kg/day ÷ 3 (max 500 mg/dose)", "NEML; pregnancy"],
["Cefuroxime axetil", "500 mg BID × 14 d", "30 mg/kg/day ÷ 2 (max 500 mg/dose)", "Check NEML"],
[dr("ceftriaxone"), "2 g IV daily × 14–21 d", "—", "Meningitis, severe carditis"],
["Azithromycin", "500 mg daily × 7 d", "—", "Less effective; if others not possible (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Amoxicillin; no treatment if seropositive without symptoms (Merck)"],
["Children &lt; 8", "Amoxicillin or cefuroxime (Merck avoids doxycycline)"],
["Travellers", "Ask about tick exposure in endemic regions"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Traveller back from Europe with expanding ring on thigh", "Treat as EM — no test needed"],
["Bilateral facial palsy after forest trip abroad", "Lyme serology, CSF; doxycycline or ceftriaxone"],
["Tick removed after 12 hours", "No prophylaxis (needs ≥ 36 h attachment) (Merck)"],
["Fatigue months after treatment", "PTLDS — no further antibiotics (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Complete heart block", "Temporary pacing"],
["Chronic knee arthritis", "~10%; synovectomy in some"],
["Neuroborreliosis", "Meningitis, cranial and peripheral neuritis"],
["Post-treatment Lyme syndrome", "Fatigue, aches, poor concentration"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Most recover fully with 2–4 weeks of antibiotics (CDC). A new ring after treatment is usually a new infection (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Erythema migrans", src: "images/lyme-bullseye.jpg", mod: "Clinical photograph", ctx: "Lyme disease", loc: "Upper arm", find: "A large red ring with a paler middle and a red centre — a 'bull's-eye' pattern", interp: "Erythema migrans at the tick-bite site: treat on sight; serology is often negative this early (Merck)", by: "CDC / James Gathany (PHIL 9874)", page: "https://commons.wikimedia.org/wiki/File:Bullseye_rash_linked_to_Lyme_disease.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Expanding red ring after tick exposure", [F.d("Endemic area exposure?"), F.a, F.b([["Yes", F.e("Treat EM — doxycycline/amoxicillin")], ["No", F.e("Think scrub typhus, cellulitis, tinea")]]), F.a, F.d("Nerve, heart or joint signs?"), F.a, F.b([["Yes", F.e("ECG, CSF; IV ceftriaxone if severe")], ["No", F.ok("Oral 10–14 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for serology with EM", "Early tests negative", "Treat clinically"],
["Missing scrub typhus in Bhutan", "Far commoner locally", "Look for eschar"],
["Long antibiotics for PTLDS", "No benefit (Merck)", "Reassure, support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic skin sign?", "Erythema migrans (Merck).")}
${qa("Intern/MO", "Adult EM treatment?", "Doxycycline 100 mg twice daily for 10–14 days (CDC).")}
${qa("Specialist", "When is single-dose doxycycline prophylaxis offered?", "I. scapularis attached ≥ 36 h, within 72 h, high-prevalence area (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. National Essential Medicines List 2025 (no STG section).</li>
<li id="ref-2">Merck Manual Professional. Lyme disease. Jan 2025, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/spirochetes/lyme-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical care of Lyme disease (Aug 2026) and Erythema migrans treatment (Mar 2026). <a href="https://www.cdc.gov/lyme/hcp/clinical-care/erythema-migrans-rash.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "2025/2026"],
["CDC", "<span class='pass'>Read directly</span>", "2026"],
["Adult EM doses", "<span class='pass'>2 sources</span>", "CDC + Merck"],
["Child doses", "<span class='unv'>1 source</span>", "CDC"],
["Calculator", "<span class='pass'>Tested</span>", "lymeplan"]], "qc")}` }
]
});
