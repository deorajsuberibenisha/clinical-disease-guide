/* Rhinosinusitis (acute, recurrent, chronic; invasive fungal) — adults, with child notes. NEW page (batch N-27, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Sinusitis' (full review/last updated Jun 2025: acute <4 wk, recurrent ≥4 episodes/yr,
   chronic >12 wk; mostly viral; bacterial suspected if ≥10 d, severe (fever ≥39 °C, severe pain) 3–4 d, or 'double sickening'; co-amoxiclav 875 mg
   q12h first line (child 25 mg/kg q12h), 2 g q12h (child 45 mg/kg q12h) if resistance risk (<2 or >65 y, antibiotics in past month, hospital in past
   5 d, immunocompromised); penicillin allergy doxycycline or levofloxacin/moxifloxacin; 5–7 d adults without risk, 7–10 d with risk, children 10–14 d;
   change drug if no better in 3–5 d; macrolides, co-trimoxazole and cephalosporin monotherapy no longer recommended; topical decongestant max 3–5 d;
   avoid systemic decongestants; nasal steroid takes ≥15 d, limited benefit; CT only for complications/chronic; chronic: 4–6 wk antibiotics, CRSwNP short
   oral steroid then doxycycline; immunoglobulins in recurrent; mucormycosis — control diabetes/ketoacidosis, debridement, IV amphotericin B).
   NICE NG79 (Oct 2017) Recommendations read: ≤10 d no antibiotic, usual course 2–3 wk; ≥10 d without improvement — high-dose nasal steroid 14 d
   (mometasone 200 mcg bd or fluticasone 110 mcg bd, ≥12 y, off-label) and no or back-up antibiotic (use if not better in 7 d); immediate antibiotic if
   systemically very unwell/high risk; refer for sepsis, orbital or intracranial signs; adult phenoxymethylpenicillin 500 mg qds 5 d, co-amoxiclav
   500/125 mg tds 5 d (unwell/high risk or second choice), doxycycline 200 mg then 100 mg od (5 d total), clarithromycin 500 mg bd 5 d, erythromycin in
   pregnancy; child doses by age band.
   Bhutan IMNCI 2024 fever module: sinusitis = facial tenderness on percussion + foul nasal discharge. NEML 2025: amoxicillin, amoxicillin-clavulanate
   500/125, fluticasone nasal 27.5 mcg (till DH), budesonide nasal 50 mcg. Moxifloxacin, oxymetazoline not checked in NEML — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "rhinosinusitis-adult",
title: "Sinusitis (Rhinosinusitis) — Acute and Chronic",
subtitle: "Most acute sinusitis is viral and settles in 2–3 weeks without antibiotics; treat when it lasts ≥10 days without improvement, is severe, or 'double sickens' — and act fast on eye swelling, severe headache or black nasal crusts in a diabetic",
age: "Adults (child notes)", specs: ["ent", "medicine", "id"],
keywords: ["sinusitis", "rhinosinusitis", "acute sinusitis", "chronic sinusitis", "chronic rhinosinusitis", "nasal polyps", "facial pain", "purulent nasal discharge", "double sickening", "maxillary sinusitis", "frontal sinusitis", "orbital cellulitis", "mucormycosis", "black fungus", "nasal steroid spray", "co-amoxiclav sinusitis"],
related: ["urti-adult", "urti-child", "allergic-rhinitis", "adenoid-snoring-child", "brain-abscess", "meningitis-adult", "toothache", "redeye-adult", "dm-adult", "amr-stewardship", "headache-adult", "epistaxis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sinusitis is inflammation of the paranasal sinuses, almost always with rhinitis. In the community it is <b>almost always viral</b>; only a small share becomes bacterial ${r(1)}.</p>
<div class="glance">
<div><h4>Classify</h4><p>Acute &lt;4 wk; recurrent ≥4 episodes/yr; chronic &gt;12 wk ${r(1)}.</p></div>
<div><h4>Antibiotic when</h4><p>≥10 days without improvement, severe (fever ≥39 °C, severe pain) for 3–4 days, or worsening after initial improvement ${r(1)} — NICE: ≤10 days no antibiotic ${r(2)}.</p></div>
<div><h4>Drug</h4><p>NICE: phenoxymethylpenicillin; co-amoxiclav if very unwell or high risk ${r(2)}. Merck/IDSA: co-amoxiclav first ${r(1)}.</p></div>
<div><h4>Emergency</h4><p>Eye swelling, proptosis, double vision, reduced vision, severe frontal headache, meningism, focal signs → hospital ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IMNCI lists sinusitis among causes of fever: facial tenderness on percussion and foul nasal discharge ${r(3)}. NEML stocks amoxicillin, amoxicillin–clavulanate 500/125 mg and fluticasone/budesonide nasal sprays (fluticasone till DH) ${r(4)}. Smoke from wood stoves and dust are common irritants ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Key facts " + r(1)], [
["Acute (community)", "Viral (rhinovirus, influenza, parainfluenza); secondary bacterial: pneumococcus, H. influenzae, Moraxella, streptococci, staphylococci; occasionally a maxillary tooth abscess"],
["Hospital-acquired", "S. aureus, Klebsiella, Pseudomonas, Proteus, Enterobacter — NG tubes, nasal packing, long ICU stays"],
["Chronic (&gt;12 wk)", "Multifactorial: allergy, polyps, smoke, pollution, mucociliary dysfunction, biofilm; polymicrobial; sometimes dental"],
["Allergic fungal", "Thick viscid mucus, polyps; allergic response to Aspergillus, not invasion"],
["Invasive fungal", "Mucor/Aspergillus in uncontrolled diabetes, neutropenia, haematological cancer, advanced HIV, steroids — can kill"]
])}
<p><b>Risk factors:</b> allergic rhinitis, nasal polyps, nasal tubes/packing, immunodeficiency (low IgA/IgG/IgM), diabetes, HIV, cystic fibrosis, ciliary dyskinesia, smoking and second-hand smoke, air pollution, occupational dust ${r(1)} ${P("allergic-rhinitis", "Allergic rhinitis")}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Why a cold becomes sinusitis", [F.s("Viral URI → swollen mucosa blocks sinus ostium"), F.a, F.s("Oxygen absorbed → negative pressure (pain)"), F.a, F.s("Transudate fills sinus → medium for bacteria"), F.a, F.e("Leukocytes, positive pressure, oedematous mucosa; spread → orbit, cavernous sinus, brain")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "NICE NG79 " + r(2), "Merck / IDSA " + r(1)], [
["First antibiotic", "Phenoxymethylpenicillin 500 mg qds", "Co-amoxiclav (pneumococcal/H. influenzae resistance)"],
["Course length", "5 days for all", "Adults 5–7 d (7–10 d with resistance risk); children 10–14 d"],
["Penicillin allergy", "Doxycycline or clarithromycin (erythromycin in pregnancy)", "Doxycycline or respiratory fluoroquinolone; macrolides not recommended (resistance)"],
["Nasal steroid", "High-dose for 14 d if ≥10 d of symptoms", "Takes ≥15 d to act; limited benefit"],
["Back-up prescription", "Yes — use if not better in 7 days", "Watchful waiting; start if criteria met"]
])}
<p>This guide uses amoxicillin-based treatment because amoxicillin and amoxicillin–clavulanate are on the Bhutan NEML; phenoxymethylpenicillin availability not checked ${LB.exp("LOCAL CHOICE")}.</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
<ul>
<li>Purulent nasal discharge, nasal blockage, facial pain/pressure, reduced smell, halitosis, night cough ${r(1)}.</li>
<li><b>Maxillary:</b> cheek pain, toothache, frontal headache. <b>Frontal:</b> forehead pain. <b>Ethmoid:</b> pain between/behind eyes, tearing, periorbital cellulitis. <b>Sphenoid:</b> poorly localised frontal/occipital pain ${r(1)}.</li>
<li>Fever and chills suggest spread beyond the sinuses ${r(1)}.</li>
<li>Red flags: periorbital swelling/redness, proptosis, ophthalmoplegia, reduced vision, confusion, severe headache ${r(1)} ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 34-year-old teacher had a cold 12 days ago; she felt better on day 5 but now has fever 38.6 °C, left cheek pain and thick green discharge. → 'Double sickening' — acute bacterial sinusitis likely; amoxicillin–clavulanate, saline, analgesia, review if not better in 3–5 days ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Viral URI / common cold", "&lt;10 days, improving " + P("urti-adult", "URTI")],
["Allergic rhinitis", "Itch, sneezing, clear discharge, seasonal " + P("allergic-rhinitis", "Allergic rhinitis")],
["Dental abscess", "Tooth pain, tender tooth — check upper molars " + r(2) + " " + P("toothache", "Toothache")],
["Migraine / tension headache", "Facial pain without purulent discharge " + P("headache-adult", "Headache")],
["Nasal foreign body (child)", "Unilateral foul discharge " + r(1)],
["Sinonasal tumour", "Unilateral blockage, bleeding, facial swelling, reduced vision " + r(1)],
["Invasive fungal sinusitis", "Diabetic/immunocompromised, black necrotic nasal tissue, cranial nerve signs " + r(1)]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li><b>Acute:</b> clinical diagnosis — no imaging or swabs ${r(1)} ${r(2)}.</li>
<li><b>CT</b> (contrast) if orbital/intracranial complications suspected; CT in chronic or refractory disease, polyps ${r(1)}.</li>
<li>Nasal swab culture is misleading (commensals); culture by endoscopy only after treatment failure or in immunocompromise ${r(1)}.</li>
<li><b>Recurrent/chronic:</b> allergen-specific IgE; serum IgG, IgA, IgM; consider cystic fibrosis or ciliary dyskinesia ${r(1)}.</li>
<li><b>Diabetic with black crusts:</b> urgent biopsy for histology and culture; glucose, ketones ${r(1)} ${P("dka-adult", "DKA")}.</li>
</ul>
` },

{ id: "staging", title: "Antibiotic decision and dose", html: `<div class="calc" data-calc="sinuscheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Self-care for everyone ${r(1)} ${r(2)}</h3>
<ul>
<li>Explain the usual course: 2–3 weeks; antibiotics make little difference in most ${r(2)}.</li>
<li>Paracetamol or ibuprofen; steam inhalation, warm compresses, hot drinks; saline irrigation if able ${r(1)}.</li>
<li>Topical decongestant (oxymetazoline) for at most 3–5 days to avoid rebound; avoid oral decongestants ${r(1)}.</li>
<li>Second-generation antihistamine (${dr("cetirizine")}) may help if allergic ${r(1)}.</li>
</ul>
<h3>Symptoms ≥10 days without improvement ${r(2)}</h3>
<ul><li>Consider high-dose nasal steroid 14 days (≥12 y): mometasone 200 mcg twice daily or fluticasone 110 mcg twice daily (off-label) ${r(2)}.</li><li>No antibiotic or a back-up prescription; or immediate antibiotic if criteria met (calculator) ${r(1)} ${r(2)}.</li></ul>
<h3>Antibiotics</h3>
<ul>
<li>Adult: ${dr("coamoxiclav")} 875/125 mg twice daily (Merck) ${r(1)} or 500/125 mg three times daily (NICE) ${r(2)}, 5 days (5–7 d Merck).</li>
<li>Resistance risk (age &gt;65, antibiotic last month, recent hospital, immunocompromised): high-dose amoxicillin component 2 g twice daily, 7–10 d ${r(1)}.</li>
<li>Penicillin allergy: ${dr("doxycycline")} 200 mg day 1 then 100 mg daily (5 d total) ${r(1)} ${r(2)}; ${dr("clarithromycin")} 500 mg twice daily (NICE) ${r(2)}; ${dr("levofloxacin")} (Merck) ${r(1)}.</li>
<li>No improvement after 2–3 days (NICE) or 3–5 days (Merck) on first choice → switch to co-amoxiclav / second line; reassess diagnosis (dental, complications) ${r(1)} ${r(2)}.</li>
</ul>
<h3>Chronic rhinosinusitis ${r(1)}</h3>
<ul><li>Daily nasal steroid + saline irrigation; treat allergy; stop smoking.</li><li>Exacerbations: antibiotics 4–6 weeks guided by endoscopic culture.</li><li>With polyps: short oral steroid course (1–3 wk) then doxycycline 3 wk may be considered.</li><li>Refractory: ENT for endoscopic sinus surgery.</li></ul>
<h3>Complications — refer same day ${r(1)} ${r(2)}</h3>
<ul><li>Orbital cellulitis, cavernous sinus thrombosis, meningitis, brain abscess: IV antibiotics, contrast CT, ENT ± ophthalmology/neurosurgery ${P("brain-abscess", "Brain abscess")} ${P("meningitis-adult", "Meningitis")}.</li><li>Mucormycosis: correct ketoacidosis, urgent surgical debridement, IV amphotericin B ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Adult dose", "Child", "Source"], [
[dr("coamoxiclav"), "875/125 mg 12-hourly or 500/125 mg 8-hourly, 5–7 d", "25 mg/kg 12-hourly (amoxicillin component), 10–14 d (Merck); NICE age-band suspension 5 d", r(1) + " " + r(2)],
["High-dose co-amoxiclav", "2 g 12-hourly (amoxicillin component)", "45 mg/kg 12-hourly", r(1)],
[dr("amoxicillin"), "Plain amoxicillin not listed as first line by either source " + LB.exp("NOT IN SOURCE"), "—", "—"],
["Phenoxymethylpenicillin", "500 mg 6-hourly, 5 d", "62.5 mg (1–11 mo), 125 mg (1–5 y), 250 mg (6–11 y), 500 mg (12–17 y) 6-hourly", r(2)],
[dr("doxycycline"), "200 mg day 1, then 100 mg daily (5 d total)", "Not under 12 y", r(1) + " " + r(2)],
[dr("clarithromycin"), "500 mg 12-hourly, 5 d", "7.5 mg/kg (&lt;8 kg) to 250 mg 12-hourly by weight", r(2)],
["Mometasone" + " nasal", "200 mcg twice daily, 14 d (high dose)", "≥12 y", r(2)],
["Fluticasone" + " nasal", "110 mcg twice daily, 14 d (high dose)", "≥12 y", r(2)],
["Oxymetazoline nasal", "8–12-hourly, max 3–5 d", "—", r(1)]
])}
<p class="small">NEML: amoxicillin, amoxicillin–clavulanate 500/125 mg, fluticasone 27.5 mcg nasal (till DH), budesonide 50 mcg nasal ${r(4)}. Mometasone, phenoxymethylpenicillin, oxymetazoline: NEML status not checked ${LB.exp("NEML")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> hard to tell from a cold; suspect bacterial if purulent discharge &gt;10 days with tiredness and cough; fever uncommon; exclude a nasal foreign body; avoid CT unless orbital/intracranial signs ${r(1)} ${P("urti-child", "URTI child")}. Periorbital swelling in a child = urgent assessment for orbital cellulitis ${r(1)}.</li>
<li><b>Pregnancy:</b> penicillins; erythromycin if true penicillin allergy; no doxycycline ${r(2)}.</li>
<li><b>Diabetes, neutropenia, HIV, steroids:</b> low threshold for ENT review — invasive fungal sinusitis ${r(1)} ${P("dm-adult", "Diabetes")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient demands antibiotics on day 4", "Explain viral course 2–3 wk; self-care; back-up prescription for use if not better by day 7–10 " + r(2)],
["Uncontrolled diabetic with facial numbness and black nasal crust", "Mucormycosis until proved otherwise: DKA treatment, urgent ENT debridement, amphotericin B, refer " + r(1)],
["Swollen red eyelid with sinusitis", "Check vision, eye movements, proptosis; IV antibiotics, CT, ENT/eye referral " + r(1) + " " + P("redeye-adult", "Red eye")],
["Repeated sinusitis every few months", "Allergy testing, immunoglobulins, smoke exposure, dental source, ENT endoscopy " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Preseptal, periorbital and orbital cellulitis; cavernous sinus thrombosis; epidural or brain abscess; meningitis; subdural empyema; rebound rhinitis from decongestant overuse; invasive fungal disease in the immunocompromised ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Return if worse rapidly, not better after 3 weeks (no antibiotic) or after 2–3 days of antibiotic, or systemically unwell ${r(2)}.</li><li>Chronic: ENT review; check adherence to nasal steroid and technique ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Facial pain + purulent nasal discharge", [F.d("Red flags? (eye, CNS, sepsis, diabetic with necrosis)"), F.a, F.b([["Yes", F.e("Hospital: IV antibiotics, CT, ENT")], ["No", F.d("Duration and severity")]]), F.a, F.b([["≤10 d, mild", F.s("Self-care; no antibiotic")], ["≥10 d / severe / double sickening", F.s("Nasal steroid ± antibiotic (immediate or back-up)")]]), F.a, F.e("No better 3–5 d on antibiotic → change; consider dental cause or complication")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics for every 'sinus' cold", "No benefit, side effects, resistance", "Use the 10-day / severe / double-sickening rule " + r(1) + " " + P("amr-stewardship", "AMR")],
["Decongestant spray for weeks", "Rhinitis medicamentosa", "Max 3–5 days " + r(1)],
["Swabbing the nose", "Grows commensals", "Clinical diagnosis " + r(1)],
["Missing mucormycosis", "Rapidly fatal", "Look inside the nose of every diabetic with facial pain " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Three features that justify antibiotics in acute sinusitis?", "Symptoms ≥10 days without improvement; severe symptoms (fever ≥39 °C, severe pain) for 3–4 days; worsening after initial improvement.")}
${qa("Intern/MO", "Maximum duration for topical decongestants?", "3–5 days — longer causes rebound congestion.")}
${qa("Registrar", "Who needs high-dose co-amoxiclav?", "Age <2 or >65, antibiotics in the past month, hospitalised in past 5 days, immunocompromised.")}
${qa("Specialist", "Management of rhino-orbital mucormycosis?", "Reverse ketoacidosis/immunosuppression, urgent surgical debridement, IV amphotericin B; posaconazole or isavuconazole for step-down/refractory.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Sinusitis. Last updated Jun 2025. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/nose-and-paranasal-sinus-disorders/sinusitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Sinusitis (acute): antimicrobial prescribing (NG79), 2017. <a href="https://www.nice.org.uk/guidance/ng79/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. IMNCI 2024, Module 3 — differential diagnosis of fever (sinusitis).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">Chow AW, et al. Executive summary: IDSA clinical practice guideline for acute bacterial rhinosinusitis in children and adults. Clin Infect Dis. 2012;54(8):1041–5. doi:<a href="https://doi.org/10.1093/cid/cir1043" target="_blank" rel="noopener">10.1093/cid/cir1043</a> (cited via Merck; not read directly)</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck sinusitis", "<span class='pass'>Read</span>", "Jun 2025"], ["NICE NG79", "<span class='pass'>Read</span>", "2017 recommendations"], ["Adult antibiotic doses", "<span class='pass'>Two sources</span>", "Merck + NICE (regimens differ — shown both)"], ["Child doses", "<span class='pass'>Two sources</span>", "Merck mg/kg, NICE age bands"], ["Nasal steroid dose", "<span class='unv'>One source</span>", "NICE only"], ["Bhutan STG chapter on sinusitis", "<span class='unv'>Not found</span>", "IMNCI fever table only"], ["IDSA 2012", "<span class='unv'>Not read</span>", "Cited via Merck"]], "qc")}` }
]
});
})();
