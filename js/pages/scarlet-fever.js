/* Scarlet fever — NEW (batch N-118, 16 Dec 2026).
   Related: tonsillopharyngitis, urti-child, rhd-child, agn-child, rash-approach, kawasaki-child, measles-child.
   Sources read: Merck Manual Professional, Streptococcal infections (Nov 2025): scarlet fever = GAS strains with erythrogenic toxin, usually after
   pharyngitis, sometimes skin; close contact (schools); diffuse blanching flush best on abdomen/lateral chest, Pastia lines, circumoral pallor,
   1–2 mm papules (sandpaper), desquamation after fever, rash 2–5 days; > 5 y with delayed diagnosis; recent rises (England highest in ~50 years);
   mortality < 1% treated; treatment — penicillin preferred, no clinical GAS penicillin resistance; benzathine penicillin 600,000 U IM < 27 kg,
   1.2 million U ≥ 27 kg; penicillin V 250 mg (< 27 kg) / 500 mg every 8–12 h × 10 days; amoxicillin 500 mg (max 1 g) once or twice daily × 10 days;
   antibiotics prevent suppurative complications, otitis, rheumatic fever. Bhutan STG 2024: acute bacterial pharyngitis — amoxicillin adult 500 mg
   TDS, child 15 mg/kg TDS for 7–10 days; paracetamol/ibuprofen; ARF criteria include recent scarlet fever; benzathine penicillin 6 lakh (< 30 kg)
   / 12 lakh (≥ 30 kg). Marked: school exclusion 24 h (UK practice), strawberry tongue timing, local data. */
registerPage({
id: "scarlet-fever",
title: "Scarlet fever (scarlatina)",
subtitle: "A group A streptococcal throat (or skin) infection with a toxin rash: fever, sore throat, a red 'sandpaper' rash that blanches, a strawberry tongue and later peeling. It mostly affects children aged 5–15 years. Ten days of penicillin or amoxicillin treats it and prevents rheumatic fever.",
age: "Children (all ages possible)", specs: ["paeds", "id", "derm"],
keywords: ["scarlet fever", "scarlatina", "strep throat rash", "sandpaper rash", "strawberry tongue", "Pastia lines", "group A streptococcus", "GAS", "Streptococcus pyogenes", "erythrogenic toxin", "iGAS"],
related: ["tonsillopharyngitis", "urti-child", "rhd-child", "agn-child", "rash-approach", "kawasaki-child", "measles-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Scarlet fever follows streptococcal pharyngitis (sometimes skin infection) with a toxin-producing strain: a diffuse blanching flush with fine sandpaper papules, Pastia lines in skin folds and circumoral pallor, peeling after the fever (Merck).${r(1)} Treat with <b>penicillin for 10 days</b> (or a single IM ${dr("benzathine_pen")}) — antibiotics shorten illness in young children and prevent abscess, otitis media and rheumatic fever (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Age</h4><p>5–15 years.</p></div>
<div><h4>Rash</h4><p>Sandpaper, blanches.</p></div>
<div><h4>Face</h4><p>Pale round mouth.</p></div>
<div><h4>Tongue</h4><p>Strawberry.</p></div>
<div><h4>Treat</h4><p>Penicillin 10 days.</p></div>
<div><h4>Prevents</h4><p>Rheumatic fever.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG treats bacterial pharyngitis with ${dr("amoxicillin")} 500 mg TDS (child 15 mg/kg TDS) for 7–10 days and lists recent scarlet fever as evidence of streptococcal infection in rheumatic fever ${r(2)}. Rheumatic heart disease is still seen in Bhutanese children and young adults, so complete courses matter ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Cause and epidemiology", html: `
${tbl(["Point", "Detail"], [
["Organism", "Group A β-haemolytic Streptococcus with erythrogenic (pyrogenic) toxin (Merck)"],
["Source", "Pharynx usually; skin/wounds less often (Merck)"],
["Spread", "Droplets, close contact — schools, day care (Merck)"],
["Age", "Mostly > 5 years (Merck)"],
["Trend", "Outbreaks in UK, Europe, China in recent years (Merck)"]])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Streptococcal pyrogenic exotoxins act as superantigens and cause the diffuse erythema; the same strains can cause invasive disease (iGAS) and post-streptococcal sequelae (rheumatic fever, glomerulonephritis) (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Antibiotic", "Penicillin V / benzathine (Merck)", "Amoxicillin (STG, Merck alternative)", "Either; 10 days oral"],
["Course length", "10 days (Merck)", "7–10 days (STG)", "10 days for rheumatic fever prevention"],
["School return", "24 h after antibiotics (UK practice)", "No formal rule", LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fever, sore throat, tonsillar exudate, tender anterior cervical nodes, headache, vomiting ${LB.exp()}.</li>
<li>Rash 12–48 h later: diffuse pink-red, blanching, fine 1–2 mm papules (sandpaper), best on abdomen/lateral chest; Pastia lines in skin folds; circumoral pallor (Merck).</li>
<li>White then red strawberry tongue ${LB.exp()}.</li>
<li>Rash lasts 2–5 days; desquamation of hands, feet and skin after fever (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Kawasaki disease", "≥ 5 days fever, conjunctivitis, lips, extremities; < 5 y"],
["Measles", "Cough, coryza, conjunctivitis, Koplik spots"],
["Viral exanthem", "No exudative tonsillitis, test negative"],
["Toxic shock syndrome", "Shock, multi-organ involvement"],
["Drug rash", "Recent drug, eosinophilia"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [
["Throat swab culture / rapid antigen test", "Confirms GAS " + LB.exp()],
["ASO titre", "Retrospective; for sequelae (STG ARF criteria)"],
["Urine dipstick at 2–3 weeks", "If oedema/dark urine — glomerulonephritis " + LB.exp()]])}` },

{ id: "staging", title: "Scarlet fever dosing tool", html: `
<p>Enter weight and choose the regimen: the tool gives the dose (Merck; Bhutan STG).</p>
<div class="calc" data-calc="scarletrx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Antibiotic for 10 days (oral) or single IM benzathine penicillin (Merck).</li>
<li>${dr("paracetamol")} or ${dr("ibuprofen")}, fluids, salt-water gargles (STG).</li>
<li>Keep off school until 24 h of antibiotics ${LB.exp()}; hand and respiratory hygiene.</li>
<li>Safety-net for invasive GAS: worsening, limb pain/swelling, breathlessness, drowsiness ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Source"], [
["Penicillin V", "250 mg (< 27 kg) or 500 mg every 8–12 h × 10 days", "Merck"],
[dr("amoxicillin"), "Child 15 mg/kg TDS (STG) or 50 mg/kg once daily (max 1 g) × 10 days (Merck)", "STG; Merck"],
[dr("benzathine_pen"), "Under 30 kg 600,000 U; 30 kg and over 1.2 million U; IM once", "STG weight bands, given for rheumatic fever; Merck uses 27 kg"],
[dr("azithromycin"), "Penicillin allergy — 12 mg/kg (max 500 mg) × 5 days", LB.exp() + "; macrolide resistance (Merck)"],
[dr("cefalexin"), "Non-severe penicillin allergy", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children with varicella", "Higher iGAS risk " + LB.exp()],
["Adults", "Less common; same treatment (Merck)"],
["Close contacts", "Observe; no routine prophylaxis " + LB.exp()],
["Previous rheumatic fever", "Continue secondary prophylaxis (STG)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Peeling hands two weeks later", "Normal desquamation — reassure"],
["Puffy eyes and cola urine at 2 weeks", "Post-streptococcal glomerulonephritis (see AGN)"],
["Joint pain and fever at 3 weeks", "Rheumatic fever work-up (see RHD)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Peritonsillar abscess, otitis, sinusitis", "Merck"],
["Rheumatic fever", "Merck; STG"],
["Glomerulonephritis", "Merck"],
["Invasive GAS, toxic shock", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Finish the full course even when better; return for joint pain, chest pain, oedema or dark urine over the next 1–5 weeks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sore throat + sandpaper rash", [F.s("Examine: tonsils, tongue, folds"), F.a, F.d("Shock or very unwell?"), F.a, F.b([["Yes", F.e("Sepsis/iGAS — hospital")], ["No", F.e("Penicillin/amoxicillin 10 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["5-day course", "Rheumatic fever risk", "10 days (Merck)"],
["Calling it viral rash", "Missed GAS", "Look for Pastia lines, pallor"],
["Missing Kawasaki", "Coronary aneurysm", "Count fever days"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Describe the rash.", "Blanching, sandpaper papules, Pastia lines, circumoral pallor (Merck).")}
${qa("Intern/MO", "Benzathine dose for 20 kg child?", "600,000 units IM once (Merck).")}
${qa("Specialist", "Why treat a self-limiting illness?", "Prevent suppurative complications and rheumatic fever (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Streptococcal infections — scarlet fever and treatment (Nov 2025). <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-positive-cocci/streptococcal-infections" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — acute bacterial pharyngitis; acute rheumatic fever.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck streptococcal infections", "<span class='pass'>Read directly</span>", "Rash, doses"],
["Bhutan STG pharyngitis/ARF", "<span class='pass'>Read directly</span>", "Amoxicillin, benzathine"],
["Calculator", "<span class='pass'>Tested</span>", "scarletrx"]], "qc")}` }
]
});
