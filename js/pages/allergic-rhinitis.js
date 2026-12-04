/* Allergic rhinitis — adults and children. NEW page (batch N-10, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Allergic Rhinitis (Fernandez, full review Sept 2026); Dykewicz MS et al. Rhinitis 2020:
   a practice parameter update, J Allergy Clin Immunol 2020;146:721–767 (abstract via Europe PMC); DailyMed labels: fluticasone furoate nasal
   (Flonase Sensimist) and cetirizine 10 mg tablets; Bhutan NEML 2025 (fluticasone furoate nasal spray added 2025 to PHC, cetirizine 10 mg to PHC,
   oxymetazoline 0.05% nasal drops; budesonide nasal removed). Bhutan STG 2024 has no rhinitis section. */
registerPage({
id: "allergic-rhinitis",
title: "Allergic Rhinitis",
subtitle: "Sneezing, itchy runny nose and blocked nose from house dust mite, pollen or animals. A daily steroid nasal spray is the best single treatment for persistent symptoms; antihistamine tablets for mild or occasional ones. Look for asthma in every patient",
age: "All ages", specs: ["ent", "resp", "paeds"],
keywords: ["allergic rhinitis", "hay fever", "seasonal rhinitis", "perennial rhinitis", "sneezing", "runny nose", "blocked nose", "nasal congestion", "itchy eyes", "allergic conjunctivitis", "house dust mite", "pollen allergy", "nasal steroid spray", "fluticasone nasal", "cetirizine", "allergic shiners", "rhinitis medicamentosa", "ARIA"],
related: ["asthma-adult", "asthma-child", "eczema", "urti-adult", "redeye-adult", "otitis-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Allergic rhinitis is the nose's over-reaction to harmless airborne particles. It is common, spoils sleep and school or work, and travels with asthma and eczema — treating the nose well often makes asthma easier to control.</p>
<div class="glance">
<div><h4>Recognise</h4><p>Two or more of: sneezing, clear runny nose, blocked nose, itchy nose — for over an hour on most days; often itchy watery eyes.</p></div>
<div><h4>Classify</h4><p><b>Intermittent</b> (under 4 days a week or under 4 weeks) or <b>persistent</b>; <b>mild</b> or <b>moderate–severe</b> (affects sleep, daily life, work/school, or troublesome).</p></div>
<div><h4>Mild/intermittent</h4><p>${dr("cetirizine")} 10 mg once daily when needed (children by age) + saline rinses.</p></div>
<div><h4>Persistent or moderate–severe</h4><p>${dr("fluticasone_nasal")} spray <b>every day</b> — the most effective single drug (Merck, Rhinitis 2020).</p></div>
<div><h4>Decongestant drops</h4><p>${dr("oxymetazoline")} for <b>3–5 days at most</b> — longer causes rebound blockage.</p></div>
<div><h4>Never</h4><p>Depot steroid injections ("allergy injection" of triamcinolone) — risks outweigh benefit (Rhinitis 2020).</p></div>
</div>
${box("bt", "Bhutan note", `<p>House dust mite, mould in damp winter homes, smoke from wood stoves (bukhari), and spring pollen in the valleys are common triggers. Bhutan STG 2024 has no rhinitis section. NEML 2025 added <b>fluticasone furoate nasal spray 27.5 µg/spray to PHC level</b> (replacing budesonide nasal spray) and has <b>cetirizine 10 mg tablets</b> to PHC (no syrup) and <b>oxymetazoline 0.05% nasal drops</b>. Montelukast and loratadine are not listed. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Pattern", "Typical trigger"], [
["Seasonal", "Spring/summer bursts; itch and sneezing prominent", "Tree, grass, weed pollen"],
["Perennial", "All year; blockage prominent, less itch (Merck)", "House dust mite, cockroach, pets, mould"],
["Occupational", "Better on days off", "Flour, latex, animals, wood dust"],
["Non-allergic rhinitis (mimic)", "No itch; triggered by cold air, smells, spicy food", "Vasomotor; drugs (beta-blockers, NSAIDs, decongestant overuse)"]])}
<p>ARIA severity classes as in Merck${r(1)} and Rhinitis 2020.${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("The allergic nose", [F.s("Sensitisation: allergen meets nasal lining → IgE made, coats mast cells"), F.a, F.s("Re-exposure: allergen bridges IgE → mast cells release histamine"), F.a, F.e("Early phase (minutes): itch, sneezing, watery discharge"), F.a, F.e("Late phase (4–8 h): eosinophils → blockage, ongoing inflammation"), F.a, F.s("Same process in the eyes (conjunctivitis), sinuses and lower airway (asthma)")])}
<p>Antihistamines block the early itch and sneeze; steroid sprays calm both phases, which is why they work better for blockage.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Rhinitis 2020 (US)", "This guide"], [
["First line, persistent", "Intranasal steroid", "Intranasal steroid preferred monotherapy", "Fluticasone furoate spray (NEML)"],
["Combination", "Steroid + nasal antihistamine sprays", "Additive benefit of INCS + intranasal antihistamine", "Steroid spray + oral cetirizine (no antihistamine spray on NEML)"],
["Montelukast", "Use cautiously — boxed warning for mood and sleep effects", "Only if others fail or are not tolerated", "Not on NEML; not recommended routinely"],
["Decongestant spray", "Not beyond 3–5 days", "Up to 4 weeks only alongside a steroid spray in limited cases", "3–5 days"],
["Depot steroid injection", "—", "Not recommended", "Never"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sneezing bouts, clear watery discharge, blocked nose (mouth breathing, snoring), itchy nose, palate and ears.</li><li>Eyes: itch, redness, watering (allergic conjunctivitis).</li><li>Cough from post-nasal drip; poor sleep, tiredness, poor school performance.</li><li>Signs: pale or bluish, swollen inferior turbinates; transverse nasal crease from the "allergic salute"; dark circles under the eyes ("allergic shiners"); mouth breathing.</li></ul>
${box("amber", "Red flags — not simple allergy", `<p>One-sided blockage, bleeding, blood-stained discharge, loss of smell with pain, facial swelling, a one-sided mass, or cranial nerve signs — examine and refer (nasal tumour, polyp, foreign body in a child). Neck nodes in an adult with one-sided symptoms: consider nasopharyngeal cancer.</p>`)}
<h3>The typical patient</h3>
<p>Dechen, 9, from Thimphu, sneezes every morning, breathes through her mouth at night and rubs her nose. Worse when the blankets are shaken out; she also wheezes after running. Swollen pale turbinates and a nasal crease. <b>Persistent moderate allergic rhinitis with probable asthma.</b> She starts fluticasone furoate 1 spray each nostril once daily, cetirizine 5 mg twice daily for 2 weeks, mattress covering and hot washing of bedding, and an asthma review. At 6 weeks she sleeps well and her wheeze is less frequent.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Common cold", "Lasts 7–10 days, sore throat, fever, coloured discharge late"],
["Acute or chronic rhinosinusitis", "Facial pain, purulent discharge, loss of smell, over 12 weeks = chronic"],
["Nasal polyps", "Persistent blockage, loss of smell; adult; aspirin sensitivity"],
["Adenoid enlargement (child)", "Snoring, mouth breathing, no itch"],
["Foreign body (child)", "One-sided, foul discharge"],
["Rhinitis medicamentosa", "Decongestant spray used for weeks"],
["Nasopharyngeal or sinonasal tumour", "One-sided, bleeding, nodes, cranial nerve signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually none — diagnosis is clinical (Merck).</li><li>Skin-prick or specific IgE testing only if not improving on treatment, or to plan avoidance/immunotherapy (specialist).</li><li>Nasal smear eosinophils: specific but rarely used (Merck).</li><li>Check for asthma: history, peak flow or spirometry.</li><li>Nasal endoscopy/CT only for red flags or suspected chronic rhinosinusitis.</li></ul>
` },

{ id: "staging", title: "Severity and treatment step", html: `
<p>Classify the rhinitis and get an age-correct plan with NEML drugs.</p>
<div class="calc" data-calc="rhinitisstep"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. For everyone</h3>
<ul><li>Explain the condition and that treatment controls, not cures.</li><li><b>Saline nasal rinses</b> (½ teaspoon salt + a pinch of baking soda in 250 mL boiled cooled water) once or twice daily (Merck).</li><li>Avoidance: encase mattress and pillows, wash bedding weekly in hot water, remove soft toys and carpets from the bedroom, damp-dust, ventilate and reduce damp; keep pets out of the bedroom; avoid tobacco and stove smoke (Merck).</li></ul>
<h3>2. Mild intermittent</h3>
<ul><li>Oral non-sedating antihistamine when needed: cetirizine (adult 10 mg once daily).</li></ul>
<h3>3. Persistent or moderate–severe</h3>
<ul><li><b>Daily fluticasone furoate spray</b>: adults/12+ 2 sprays each nostril once daily for the first week, then 1–2; children 2–11 y 1 spray each nostril once daily (label).</li><li>Add cetirizine for itch, sneeze or eye symptoms.</li><li>Severe blockage at the start: oxymetazoline drops for up to 3–5 days to let the steroid spray reach the lining.</li></ul>
<h3>4. Not controlled after 2–4 weeks</h3>
<ul><li>Check technique and daily use; check for asthma, polyps, sinusitis, septal deviation.</li><li>Short oral prednisolone course (e.g., 5 days) only for severe disabling symptoms, by a doctor. ${LB.exp()}</li><li>Refer to ENT or allergy: immunotherapy (sublingual or injection) for selected patients with proven allergy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Adult / 12 y+", "Child", "Notes"], [
[dr("fluticasone_nasal"), "2 sprays each nostril once daily × 1 week, then 1–2 sprays", "2–11 y: 1 spray each nostril once daily; under 2 y: not", "27.5 µg/spray; daily use"],
[dr("cetirizine"), "10 mg once daily", "2–5 y 2.5 mg twice daily; 6–11 y 5 mg twice daily", "Halve dose if eGFR under 30"],
[dr("oxymetazoline"), "0.05% 2–3 drops each nostril up to twice daily", "Paediatric strength and age limits on the label; avoid in infants", "Maximum 3–5 days"]])}
<p>Fluticasone and cetirizine doses: product labels (DailyMed) and existing drug cards; decongestant limit: Merck 2026.${r(1, 3)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Children</b>", "Fluticasone from 2 years at 1 spray each side; check height yearly on long use; cetirizine tablets can be halved (no syrup on NEML)"],
["<b>Pregnancy</b>", "Saline and intranasal steroid first; cetirizine acceptable; avoid oral decongestants in the first trimester (Rhinitis 2020)"],
["<b>Asthma</b>", "Treat both; uncontrolled rhinitis worsens asthma control"],
["<b>Older adults</b>", "Avoid sedating antihistamines (falls); consider non-allergic causes and drugs"],
["<b>Athletes / drivers</b>", "Non-sedating antihistamines; avoid chlorphenamine/promethazine"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient has used decongestant spray daily for 6 months", "Rhinitis medicamentosa: stop, start steroid spray, warn of 1–2 weeks of blockage"],
["Asks for the 'allergy injection' every year", "Explain depot steroid risks (adrenal suppression, fat atrophy) — not recommended"],
["Spray causes nosebleeds", "Teach to aim away from the septum; petroleum jelly; pause briefly"],
["Child snores and mouth-breathes despite treatment", "Consider adenoid enlargement — ENT"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Poor sleep, daytime tiredness, learning problems.</li><li>Worse asthma; sinusitis; otitis media with effusion in children (Merck).</li><li>Nasal polyps (chronic rhinosinusitis).</li><li>Dental and facial changes from long mouth breathing in children.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review at 2–4 weeks after starting a steroid spray.</li><li>Seasonal: start the spray 1–2 weeks before the expected season.</li><li>Step down to the lowest dose that controls symptoms; review asthma at each visit.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Pollen grains", src: "images/pollen-sem.jpg", mod: "Scanning electron micrograph (colourised)", ctx: "Common airborne pollens", loc: "Pollen from sunflower, morning glory, hollyhock, lily, primrose and castor bean", find: "Grains of different sizes and surface patterns", interp: "Pollens like these trigger seasonal allergic rhinitis; size and season decide who reacts and when", by: "Dartmouth Electron Microscope Facility, Dartmouth College", page: "https://commons.wikimedia.org/wiki/File:Misc_pollen_colorized.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Runny, itchy, blocked nose", [F.d("Red flags: one-sided, bleeding, mass, nerve signs?"), F.a, F.b([["Yes", F.e("Examine and refer ENT")], ["No", F.d("Persistent or moderate–severe?")]]), F.a, F.b([["No", F.ok("Cetirizine when needed + saline + avoidance")], ["Yes", F.s("Daily fluticasone spray ± cetirizine")]]), F.a, F.d("Controlled at 2–4 weeks?"), F.a, F.b([["Yes", F.ok("Step down to lowest dose")], ["No", F.e("Check technique, asthma, polyps → ENT/allergy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Using steroid spray only when blocked", "Works only with regular use", "Every day; benefit builds over days"],
["Long decongestant use", "Rebound blockage", "3–5 days maximum"],
["Sedating antihistamine for a schoolchild", "Poor learning, drowsiness", "Cetirizine"],
["Depot steroid injection", "Adrenal suppression, atrophy", "Avoid"],
["Ignoring asthma", "Uncontrolled airway disease", "Ask about wheeze/cough in every patient"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is allergic rhinitis classified?", "Intermittent (under 4 days a week or under 4 consecutive weeks) or persistent; mild or moderate–severe by impact on sleep, daily life, work/school (Merck).")}
${qa("Student", "What is the most effective single treatment for persistent symptoms?", "A daily intranasal corticosteroid (Merck; Rhinitis 2020).")}
${qa("Intern/MO", "Fluticasone furoate dose for a 7-year-old?", "1 spray (27.5 µg) in each nostril once daily, adult-supervised.")}
${qa("Intern/MO", "Why limit oxymetazoline?", "Use over 3–5 days causes rebound congestion (rhinitis medicamentosa).")}
${qa("Specialist", "When is allergen immunotherapy considered?", "Moderate–severe allergic rhinitis with proven sensitisation not controlled by drugs and avoidance (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fernandez J. Allergic rhinitis. Merck Manual Professional Version. Full review September 2026. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/allergic-autoimmune-and-other-hypersensitivity-disorders/allergic-rhinitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Dykewicz MS, Wallace DV, Amrol DJ, et al. Rhinitis 2020: a practice parameter update. J Allergy Clin Immunol. 2020;146(4):721–767. <a href="https://doi.org/10.1016/j.jaci.2020.07.007" target="_blank" rel="noopener">doi:10.1016/j.jaci.2020.07.007</a></li>
<li id="ref-3">US National Library of Medicine. DailyMed: Flonase Sensimist (fluticasone furoate) nasal spray label; cetirizine hydrochloride 10 mg tablets label. Accessed 4 Dec 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Classification, treatment, avoidance, decongestant limit"],
["Rhinitis 2020 practice parameter", "<span class='pass'>Abstract read</span>", "INCS preferred, montelukast last, no depot steroids; DOI verified on Europe PMC"],
["Two-source doses", "<span class='pass'>Checked</span>", "Fluticasone: label + NEML strength; cetirizine: label + existing card (NEMF/RCUK)"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No rhinitis section exists"],
["Oral prednisolone course", "<span class='unv'>Expert opinion</span>", "Marked"],
["Image", "<span class='pass'>Checked</span>", "Public domain"],
["Calculator", "<span class='pass'>Tested</span>", "rhinitisstep"]], "qc")}` }
]
});
