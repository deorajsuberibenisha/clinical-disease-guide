/* Mumps. NEW disease (batch N-48, 6 Dec 2026).
   Sources read directly: Bhutan STG 2024 §8.5.7 Mumps (paramyxovirus; droplet, contact, fomites; incubation 2–3 weeks; fever, headache,
   fatigue, anorexia, body ache, painful swelling at angle of jaw; parotid swelling uni- or bilateral; orchitis; meningitis,
   encephalitis, deafness; oral swab RT-PCR, antibody tests; symptomatic treatment, antibiotic for secondary infection; isolation; avoid
   contact for at least 5 days; MMR). WHO immunization data portal, Bhutan schedule read 26 Nov 2026 (MMR at 9 months listed).
   CDC Pink Book ch. 15 Mumps (May 2024: incubation 16–18 days, range 12–25; infectious 2 days before to 5 days after parotitis;
   15–24% asymptomatic pre-vaccine; orchitis ~30% unvaccinated / 6% vaccinated post-pubertal males; oophoritis 7%; mastitis 30%
   pre-vaccine; meningitis up to 10%; hearing loss up to 4%; pancreatitis up to 4%; ≤ 1% post-vaccine; RT-PCR buccal; IgM best 3–10 days;
   negative tests do not exclude; MMR 78% one dose, 88% two doses; third dose in outbreaks; pregnancy and severe immunosuppression
   contraindications). CDC clinical overview (Jan 2025: isolate 5 days after parotitis onset). Merck Manual Professional Mumps (Oct 2026:
   20–30% asymptomatic; contralateral parotid 70%; orchitis usually unilateral, fertility usually preserved; supportive care; steroids
   not shown to help orchitis; post-exposure vaccine does not protect; immune globulin not helpful; MMR 72%/86%; table of non-mumps
   causes of parotid swelling). */
registerPage({
id: "mumps",
title: "Mumps",
subtitle: "A contagious viral infection that makes the parotid glands in front of the ears swell and hurt. Usually mild and self-limiting, but it can cause testicular inflammation after puberty, meningitis, pancreatitis and deafness. There is no specific antiviral — care is supportive with 5 days' isolation. MMR vaccine prevents it.",
age: "Children, adolescents and young adults; any unvaccinated person", specs: ["paeds", "medicine", "ent"],
keywords: ["mumps", "parotitis", "parotid swelling", "swollen jaw", "swelling below the ear", "mumps orchitis", "orchitis", "paramyxovirus", "MMR vaccine", "mumps meningitis", "mumps deafness", "mumps isolation", "infectious parotitis"],
related: ["measles-child", "epididymo-orchitis", "meningitis-child", "hearing-loss", "salivary-gland-disorders", "fever-approach"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Mumps is a viral infection spread by droplets, direct contact and objects (Bhutan STG). Its hallmark is painful swelling of one or both parotid glands (STG; CDC).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Incubation</h4><p>16–18 days (range 12–25) (CDC; Merck); STG: 2–3 weeks.</p></div>
<div><h4>Infectious</h4><p>2 days before to 5 days after the swelling starts (CDC).</p></div>
<div><h4>Silent</h4><p>15–30% have no symptoms (CDC; Merck).</p></div>
<div><h4>Main complications</h4><p>Orchitis about 30% of unvaccinated men; meningitis up to 10% (CDC).</p></div>
<div><h4>Treat</h4><p>Supportive: pain relief, fluids, soft food; isolate 5 days.</p></div>
<div><h4>Prevent</h4><p>MMR: 2 doses about 88% effective (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 §8.5.7 covers mumps: symptomatic treatment, antibiotics only for secondary infection, isolation, and avoiding contact for at least 5 days. The WHO immunization data portal lists <b>MMR at 9 months</b> in Bhutan's schedule. Confirm with an oral swab RT-PCR or antibody tests where available (STG). <b>Paracetamol</b> and <b>ibuprofen</b> are on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Mumps virus is a paramyxovirus (STG). Before vaccination it was a common childhood illness. Mumps is now milder and less common in vaccinated people, but outbreaks still occur in close-contact groups such as schools, hostels and colleges, because protection can wane (CDC; Merck).${r(2)}${r(3)}</p>
${tbl(["Phase", "What happens"], [
["Prodrome", "Fever, headache, tiredness, poor appetite, body ache (STG); earache may come first (CDC)"],
["Parotitis", "Swelling at the angle of the jaw, peaks about day 2, lasts 5–7 days (Merck); the other side follows in about 70% of one-sided cases (Merck)"],
["Recovery", "Most recover fully with supportive care"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Mumps", [F.s("Droplets / contact"), F.a, F.e("Virus multiplies in the upper airway and nodes"), F.a, F.e("Spreads in the blood"), F.a, F.d("Glands and nervous system"), F.a, F.b([["Glands", F.e("Parotid, testis, ovary, breast, pancreas")], ["Nervous system", F.e("Meningitis, encephalitis, deafness")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "CDC", "Merck", "Bhutan STG", "This guide"], [
["Asymptomatic", "15–24% (pre-vaccine)", "20–30% of unvaccinated", "—", "About 1 in 5"],
["MMR effectiveness", "78% (1 dose), 88% (2 doses)", "72% / 86%", "\"MMR prevents mumps\"", "Two doses protect best"],
["Isolation", "5 days after parotitis onset", "5 days from parotitis", "Avoid contact ≥ 5 days", "5 days"],
["Incubation", "16–18 days (12–25)", "12–25, mostly 16–18", "2–3 weeks", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Parotid swelling", "Painful swelling in front of and below the ear, lifting the earlobe and blurring the angle of the jaw; one or both sides (STG; Merck)"],
["Pain on chewing, sour foods", "Saliva flow worsens the pain"],
["Fever, headache, malaise", "Prodrome (STG)"],
["Submandibular swelling", "Can occur with or without parotitis"],
["Testicular pain and swelling", "Orchitis, usually one-sided, about a week after the parotitis (Merck; CDC)"],
["Headache, neck stiffness, vomiting", "Meningitis (CDC)"],
["Upper abdominal pain, vomiting", "Pancreatitis toward the end of week 1 (Merck)"],
["Sudden hearing loss in one ear", "Sensorineural deafness (CDC; Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bacterial (suppurative) parotitis", "Red, very tender, pus from the duct; dehydrated or older patient (Merck)"],
["Salivary stone", "Swelling with meals, comes and goes"],
["Other viral parotitis", "EBV, CMV, influenza A, parainfluenza, enteroviruses, HIV (CDC; Merck)"],
["Cervical lymphadenitis", "Node below the jaw angle; ear lobe not lifted"],
["Dental abscess", "Bad tooth, facial cellulitis"],
["Juvenile recurrent parotitis", "Repeated episodes in a child aged about 4–6 (Merck sialadenitis)"],
["Tumour, Sjögren, metabolic (diabetes, uraemia), medicines", "Slow, persistent, painless swelling (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Usually a clinical diagnosis. Laboratory confirmation helps in outbreaks, in vaccinated people, and when the presentation is atypical: one-sided, recurrent, or with no salivary swelling (Merck).${r(3)}</p>
${tbl(["Test", "Notes"], [
["Buccal (cheek) swab RT-PCR", "Preferred; massage the parotid first; take as early as possible (Merck; CDC). Oral swab RT-PCR (Bhutan STG)"],
["IgM serology", "Best 3–10 days after parotitis onset; may be negative in vaccinated people — a negative test does not rule out mumps (CDC)"],
["Serum amylase", "Raised in parotitis and pancreatitis; can help in aseptic meningitis (Merck)"],
["CSF", "If meningitis or encephalitis is suspected"],
["Scrotal ultrasound", "If orchitis is uncertain or torsion is possible"]])}
` },

{ id: "staging", title: "Mumps isolation and red-flag tool", html: `
<p>Enter the day of illness and any warning features; the tool gives isolation dates, red flags and vaccine advice.</p>
<div class="calc" data-calc="mumpsplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Supportive care (no antiviral)</h4>
<ul>
<li>Pain and fever: ${dr("paracetamol")} or ${dr("ibuprofen")}.</li>
<li>Soft diet; avoid sour and acidic foods; plenty of fluids (Merck).</li>
<li>IV fluids if repeated vomiting from pancreatitis (Merck).</li>
<li>Antibiotics only for a secondary bacterial infection (STG).${r(1)}</li>
</ul>
<h4>Orchitis</h4>
<ul>
<li>Bed rest, scrotal support, ice packs, pain relief (Merck).</li>
<li>Glucocorticoids have not been shown to speed recovery and may lower testosterone (Merck).</li>
<li>Exclude <b>testicular torsion</b> if the history or examination is unclear.</li>
</ul>
<h4>Isolation and contacts</h4>
<ul>
<li>Stay home from school or work for <b>5 days</b> after the swelling starts (CDC; Merck; STG).</li>
<li>Post-exposure MMR does not protect against that exposure, and immune globulin does not help (Merck). Still vaccinate unvaccinated contacts to protect against future exposures.</li>
<li>Report clusters to public health.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Pain, fever", "NEML"],
[dr("ibuprofen"), "Pain, fever", "NEML; avoid if dehydrated or vomiting"],
["MMR vaccine", "Prevention (live)", "Not in pregnancy or severe immunosuppression (CDC)"],
["Antiviral, steroids, immune globulin", "No proven role (Merck)", "Do not use"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Post-pubertal males", "Orchitis about 30% (unvaccinated) vs 6% (vaccinated). Half of orchitis cases develop some testicular shrinkage, but sterility is rare (CDC; Merck)"],
["Post-pubertal females", "Oophoritis (7% pre-vaccine) can mimic appendicitis; mastitis (CDC; Merck)"],
["Pregnancy", "MMR is contraindicated; avoid pregnancy for 4 weeks after the vaccine (CDC). One old study linked first-trimester mumps with miscarriage; others did not confirm it (CDC)"],
["Immunosuppressed", "MMR contraindicated in severe immunosuppression, or on ≥ 20 mg/day prednisone (or ≥ 2 mg/kg) for ≥ 14 days (CDC)"],
["Outbreaks in schools, hostels, colleges", "Third MMR dose for at-risk groups, as decided by public health (CDC; Merck)"],
["Vaccinated people", "Milder illness; tests more often falsely negative (CDC)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Hostel outbreak of parotid swelling", "Confirm a few cases by buccal swab RT-PCR; isolate 5 days; notify public health; check vaccine coverage"],
["Young man, painful swollen testis after mumps", "Orchitis — support and analgesia; ultrasound if torsion is possible"],
["Child with mumps, severe headache and vomiting", "Possible meningitis — examine, CSF if indicated"],
["Child with mumps, now deaf in one ear", "ENT and audiology referral (hearing loss may be permanent)"],
["One-sided swelling, very tender, pus at the duct", "Bacterial parotitis, not mumps — antistaphylococcal antibiotic"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Frequency (CDC; Merck)"], [
["Orchitis (post-pubertal males)", "About 30% unvaccinated, 6% vaccinated"],
["Oophoritis / mastitis (post-pubertal females)", "7% / up to 30% pre-vaccine; ≤ 1% vaccinated"],
["Aseptic meningitis", "Up to 10% unvaccinated"],
["Encephalitis", "Rare (≤ 1%)"],
["Sensorineural hearing loss", "Up to 4% unvaccinated; may be permanent"],
["Pancreatitis", "Up to 4% unvaccinated"],
["Rare", "Nephritis, myocarditis, arthritis, cranial nerve palsies"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review if new pain or swelling develops in the testis, abdomen or head, or if hearing changes. Check hearing if there is any doubt after recovery. Catch up MMR for unvaccinated siblings and contacts.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Child with mumps", src: "images/mumps-child.jpg", mod: "Clinical photograph", ctx: "Child during mumps infection", loc: "Both parotid regions", find: "Swelling of both sides of the face below and in front of the ears, filling out the jaw line", interp: "Bilateral parotitis — the typical sign of mumps (STG; Merck)", by: "Heinrich Weingaertner", page: "https://commons.wikimedia.org/wiki/File:Mumps.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Parotid swelling with fever", [F.d("Pus from duct, very red, one side?"), F.a, F.b([["Yes", F.e("Bacterial parotitis — antibiotics")], ["No", F.s("Likely mumps")]]), F.a, F.ok("Pain relief, fluids, soft diet; isolate 5 days"), F.a, F.d("Testis pain, severe headache, abdominal pain, deafness?"), F.a, F.b([["Yes", F.e("Assess the complication")], ["No", F.ok("Home care; vaccinate contacts")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving antibiotics for mumps", "Viral; no benefit", "Only for secondary infection (STG)"],
["Ruling out mumps because the child was vaccinated", "Vaccinated people still get mumps", "Test by RT-PCR if needed"],
["Trusting a negative IgM", "False negatives are common", "Use buccal RT-PCR (CDC)"],
["Steroids for orchitis", "No benefit; may lower testosterone", "Supportive care (Merck)"],
["Missing testicular torsion", "Loss of the testis", "Ultrasound when unsure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gland is classically swollen in mumps?", "The parotid gland(s).")}
${qa("Intern/MO", "How long should a child with mumps stay away from school?", "5 days after the parotid swelling starts.")}
${qa("Intern/MO", "Best confirmatory test?", "Buccal swab RT-PCR, taken early after parotid massage.")}
${qa("Specialist", "Orchitis rate in unvaccinated vs vaccinated post-pubertal males?", "About 30% vs 6% (CDC).")}
${qa("Specialist", "Does post-exposure MMR prevent mumps from that exposure?", "No (Merck), but it protects against future exposures.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.5.7 Mumps. National Essential Medicines List 2025. WHO immunization data portal — Bhutan schedule (read 26 Nov 2026).</li>
<li id="ref-2">Centers for Disease Control and Prevention. Epidemiology and Prevention of Vaccine-Preventable Diseases (Pink Book), Chapter 15: Mumps; and Clinical Overview of Mumps (Jan 2025). <a href="https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-15-mumps.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-3">Merck Manual Professional. Mumps. Updated Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/mumps" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG §8.5.7", "<span class='pass'>Read directly</span>", "Local STG text"],
["CDC Pink Book + clinical overview", "<span class='pass'>Read directly</span>", "May 2024; Jan 2025"],
["Merck Mumps", "<span class='pass'>Read directly</span>", "Oct 2026"],
["Isolation 5 days", "<span class='pass'>3 sources</span>", "STG + CDC + Merck"],
["Complication rates", "<span class='pass'>2 sources</span>", "CDC + Merck (orchitis, meningitis)"],
["Bhutan second MMR dose", "<span class='unv'>Not read</span>", "Portal showed only the 9-month dose"],
["Calculator", "<span class='pass'>Tested</span>", "mumpsplan"]], "qc")}` }
]
});
