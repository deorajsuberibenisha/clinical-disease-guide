/* Blocked nose (nasal obstruction and congestion) in adults and children: an approach — NEW (batch N-115, 15 Dec 2026).
   Related: allergic-rhinitis, nonallergic-rhinitis, rhinosinusitis-adult, nasal-septum-disorders, nasopharyngeal-cancer, ent-foreignbody, adenoid-snoring-child.
   Sources read: Merck Manual Professional, Nasal congestion and rhinorrhea (Mar 2025/Sept 2026: commonest causes URI and allergy; acute sinusitis,
   atrophic rhinitis, decongestant overuse — rebound after > 3–5 days (rhinitis medicamentosa), nasal foreign body (child, unilateral foul),
   vasomotor rhinitis; cold dry air; unilateral clear watery discharge after head trauma = CSF leak, also spontaneous in obese women in their
   40s (IIH); red flags — unilateral discharge especially purulent or bloody, facial pain/tenderness; treatment — humidification, saline,
   second-generation antihistamine (cetirizine), nasal corticosteroid (fluticasone 2 sprays each nostril daily)). NEML 2025: fluticasone
   nasal spray 27.5 mcg, budesonide nasal, oxymetazoline 0.05% drops, cetirizine (checked). Marked: nasopharyngeal cancer red flags, antibiotic
   thresholds, Bhutan context (expert/local). No image used. */
registerPage({
id: "nasal-obstruction",
title: "Blocked nose (nasal obstruction)",
subtitle: "A blocked nose is usually a cold or allergy, often made worse by weeks of decongestant drops. One-sided blockage that persists, bleeds, or comes with a neck lump or blocked ear is different: it needs an ENT look for a polyp, foreign body or tumour.",
age: "All ages", specs: ["ent"],
keywords: ["blocked nose", "nasal obstruction", "nasal congestion", "stuffy nose", "rhinitis medicamentosa", "decongestant rebound", "unilateral nasal obstruction", "nasal blockage", "rhinorrhoea", "CSF rhinorrhoea"],
related: ["allergic-rhinitis", "nonallergic-rhinitis", "rhinosinusitis-adult", "nasal-septum-disorders", "nasopharyngeal-cancer", "ent-foreignbody", "adenoid-snoring-child"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest causes: <b>viral URI and allergy</b> (Merck).${r(1)} Decongestant use &gt; 3–5 days causes <b>rebound congestion</b> (Merck). <b>Red flags</b>: one-sided discharge (especially bloody or purulent), facial pain; one-sided clear drip after head injury = CSF leak; child with one-sided foul discharge = foreign body (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>Cold, allergy.</p></div>
<div><h4>Drops</h4><p>Max 3 days.</p></div>
<div><h4>One side</h4><p>Look carefully.</p></div>
<div><h4>Child</h4><p>Foreign body.</p></div>
<div><h4>Clear drip</h4><p>CSF?</p></div>
<div><h4>Treat</h4><p>Steroid spray.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 has ${dr("fluticasone_nasal")} spray, budesonide nasal spray, ${dr("oxymetazoline")} 0.05% drops and ${dr("cetirizine")} ${r(2)}. Oxymetazoline drops are often used for weeks — a common cause of rebound blockage ${LB.loc()}. Smoke from wood stoves and incense, and dust in dry winters, worsen rhinitis ${LB.loc()}. Nasopharyngeal cancer occurs in South and East Asia — persistent one-sided symptoms in adults need ENT endoscopy ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `
${tbl(["Cause", "Clue"], [
["Viral URI", "Acute, sore throat, malaise"],
["Allergic rhinitis", "Sneezing, itchy eyes, pale boggy mucosa"],
["Acute sinusitis", "Purulent discharge, facial pain"],
["Rhinitis medicamentosa", "Decongestant > 3–5 days"],
["Vasomotor rhinitis", "Watery, triggers like cold air"],
["Atrophic rhinitis", "Crusts, foul smell, wide passages"],
["Foreign body", "Child, one side, foul"],
["Septal deviation, polyps, adenoids, tumour", "Persistent " + LB.exp()]])}
` },

{ id: "patho", title: "Why the nose blocks", html: `<p>Swollen turbinates (inflammation, rebound vasodilatation) or a structural block (septum, polyp, adenoid, tumour, foreign body) ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Antibiotics for sinus symptoms", "Early", "Only if > 10 days/severe", "Usually viral; antibiotics selectively " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment (Merck)", html: `
<ul>
<li>Nature of discharge, side, duration, triggers, drops/sprays, head trauma ${r(1)}.</li>
<li>Look with a light/otoscope: mucosa, polyps, septum, foreign body.</li>
<li>Ears (fluid), neck (lymph nodes), eyes, cranial nerves in persistent unilateral cases ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Feature", "Think"], [
["One-sided bloody/purulent discharge", "Tumour, foreign body, sinusitis (Merck)"],
["One-sided clear drip after head injury", "CSF leak (Merck)"],
["Neck lump, blocked ear, diplopia", "Nasopharyngeal cancer " + LB.exp()],
["Facial swelling, eye swelling", "Complicated sinusitis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical cold/allergy (Merck)"],
["Nasal endoscopy (ENT)", "Persistent one-sided " + LB.exp()],
["CT sinuses", "Complicated, chronic, immunocompromised (Merck)"]])}
` },

{ id: "staging", title: "Blocked nose tool", html: `
<p>Enter age, side and duration and tick features: the tool gives the likely cause and plan (Merck).</p>
<div class="calc" data-calc="nasalblock"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul>
<li>Saline drops/irrigation, steam/humidification.</li>
<li>Allergy: ${dr("cetirizine")} 10 mg daily; ${dr("fluticasone_nasal")} 2 sprays each nostril daily.</li>
<li>Decongestant (${dr("oxymetazoline")}) no more than 3 days.</li>
<li>Rebound: stop drops; nasal steroid.</li>
<li>Structural/unilateral persistent: ENT.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("fluticasone_nasal"), "2 sprays each nostril daily", "Takes 1–2 weeks (Merck; onset expert)"],
[dr("cetirizine"), "10 mg daily", "Second-generation (Merck)"],
[dr("oxymetazoline"), "0.05%, ≤ 3 days", "Rebound (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Foreign body, adenoids (see adenoid-snoring-child)"],
["Pregnancy", "Pregnancy rhinitis; saline, nasal steroid " + LB.exp()],
["Older people", "Avoid sedating antihistamines (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Using oxymetazoline daily for 3 months", "Stop, steroid spray"],
["4-year-old with smelly right-sided discharge", "Foreign body"],
["45-year-old, right nasal block, bloody spit, neck node", "Urgent ENT endoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Sinusitis, otitis media with effusion", LB.exp()],
["Sleep disturbance, snoring", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review in 4–6 weeks on nasal steroid; ENT if not better ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blocked nose", [F.s("One side or red flags?"), F.a, F.b([["Yes", F.e("ENT examination / endoscopy")], ["No", F.d("Decongestant overuse?")]]), F.a, F.b([["Yes", F.e("Stop; steroid spray")], ["No", F.e("Saline, antihistamine/steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term decongestant drops", "Rebound", "≤ 3 days"],
["Antibiotics for every cold", "Resistance", "Viral"],
["Missing one-sided tumour", "Late cancer", "Endoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest causes?", "Viral URI and allergy (Merck).")}
${qa("Intern/MO", "How long can decongestants be used?", "No more than 3–5 days (Merck).")}
${qa("Specialist", "Unilateral clear discharge after head injury?", "CSF leak (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Nasal congestion and rhinorrhea. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/approach-to-the-patient-with-nasal-and-pharyngeal-symptoms/nasal-congestion-and-rhinorrhea" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck nasal congestion", "<span class='pass'>Read directly</span>", "Causes, red flags, treatment"],
["NEML 2025", "<span class='pass'>Checked</span>", "Sprays, drops"],
["NPC red flags, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "nasalblock"]], "qc")}` }
]
});
