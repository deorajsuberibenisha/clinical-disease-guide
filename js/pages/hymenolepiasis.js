/* Hymenolepiasis (dwarf tapeworm) — NEW (batch N-291, 22 Dec 2026). Related: taeniasis, worms-child, soil-transmitted-helminths-adult, giardiasis, pruritus-ani, eosinophilia-approach, wash-hygiene, neurocysticercosis, hiv-adult, ge-child. Sources (search summaries): CDC Clinical care of hymenolepiasis (praziquantel 25 mg/kg single dose drug of choice; nitazoxanide 500 mg bd 3 days adults; suspension for children ≤ 11; eggs immediately infectious); MSD Manual (internal autoinfection, large burdens); Merck Manual (repeat stool 1 month); MedlinePlus (single dose repeated in 10 days — differs). Clinical features recalled, marked. Calculator: hnanacalc. */
registerPage({
id: "hymenolepiasis",
title: "Hymenolepiasis (dwarf tapeworm)",
subtitle: "Infection with Hymenolepis nana, the most common human tapeworm worldwide, especially in children in warm regions with poor sanitation and in institutions. Hymenolepis diminuta (rat tapeworm) is rare. Transmission: faecal–oral via eggs, which are infectious immediately after being shed (CDC, via search summary); also via insects (beetles, fleas). Internal autoinfection, where eggs hatch within the gut and start a second generation, can produce large worm burdens (MSD, via search summary). Clinical (recalled): mostly asymptomatic. Heavy infections cause abdominal pain, diarrhoea, anorexia, weight loss, irritability and perianal itch. Eosinophilia may be mild. Infection is more severe in immunocompromised patients. Diagnosis: eggs in stool (oval, with polar filaments). Treatment (CDC, via search summary): Praziquantel 25 mg/kg single dose (adults and children) is the drug of choice. Some sources repeat it in 10 days because of autoinfection; Alternative: nitazoxanide (adults 500 mg twice daily for 3 days; children use the suspension); Repeat stool 1 month after therapy to confirm cure (Merck). Treat household members if infected. Hand hygiene, sanitation and rodent control.",
age: "Children (any age)", specs: ["id","gi","paeds"],
keywords: ["hymenolepiasis","Hymenolepis nana dwarf tapeworm","commonest human tapeworm children","autoinfection tapeworm","eggs infectious immediately","praziquantel 25 mg/kg","nitazoxanide tapeworm","stool microscopy eggs polar filaments","abdominal pain diarrhoea child worms","household treatment hygiene","rat tapeworm Hymenolepis diminuta","immunocompromised heavy infection"],
related: ["taeniasis","worms-child","soil-transmitted-helminths-adult","giardiasis","pruritus-ani","eosinophilia-approach","wash-hygiene","neurocysticercosis","hiv-adult","ge-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dwarf tapeworm is the commonest human tapeworm, spreading person to person and by autoinfection, so burdens can be heavy in children — diagnose by stool microscopy, treat with praziquantel 25 mg/kg single dose (some repeat at 10 days), use nitazoxanide as an alternative, re-check stool at 1 month and improve hand hygiene for the household.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children.</p></div>
<div><h4>Spread</h4><p>Faecal–oral.</p></div>
<div><h4>Burden</h4><p>Autoinfection.</p></div>
<div><h4>Drug</h4><p>PZQ 25 mg/kg.</p></div>
<div><h4>Alt</h4><p>Nitazoxanide.</p></div>
<div><h4>Check</h4><p>Stool 1 month.</p></div>
</div>
${box("bt", "Bhutan note", `<p>H. nana is found in stool surveys of Bhutanese schoolchildren in boarding settings — praziquantel is available through the national programme; note that routine albendazole deworming does not reliably clear it ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Direct life cycle without intermediate host required ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cysticercoid larvae develop in villi; adults in ileum.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Single vs repeated praziquantel dosing.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Abdominal pain, diarrhoea, anorexia, itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Giardiasis, other helminths, coeliac disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool microscopy ×3; FBC (eosinophils).</li></ul>
` },

{ id: "staging", title: "Dwarf tapeworm treatment tool", html: `
<p>Enter weight: the tool calculates doses.</p>
<div class="calc" data-calc="hnanacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Praziquantel, hygiene, contacts.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Praziquantel; nitazoxanide.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunocompromised: repeat course, close follow-up.</li><li>Institutions: group screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Boarding school cluster", "Screen, treat, hygiene"],["Persistent eggs after treatment", "Repeat praziquantel; check contacts"],["Child with HIV and diarrhoea", "Stool for multiple parasites"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, growth faltering in heavy infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Stool at 1 month.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("H. nana eggs in stool", [F.s("Praziquantel 25 mg/kg"), F.a, F.d("Stool clear at 1 month?"), F.b([["Yes", F.e("Discharge; hygiene")], ["No", F.e("Repeat; treat household")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using albendazole", "Poor efficacy", "Praziquantel"],["Not checking contacts", "Reinfection", "Household stools"],["No follow-up stool", "Persisting", "1 month"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest human tapeworm?", "Hymenolepis nana.")}
${qa("Intern/MO", "Dose of praziquantel?", "25 mg/kg single dose.")}
${qa("Specialist", "Why heavy burdens?", "Autoinfection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical care of hymenolepiasis (via search summary). <a href="https://www.cdc.gov/hymenolepis/hcp/clinical-care/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MSD Manual. Hymenolepis nana infection (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/cestodes-tapeworms/hymenolepis-nana-dwarf-tapeworm-infection" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">MedlinePlus. Hymenolepiasis (via search summary). <a href="https://medlineplus.gov/ency/article/001378.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, transmission", "<span class='warn'>Search summary</span>", "CDC, MSD"],["Clinical, Bhutan data", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hnanacalc"]], "qc")}
` }
]
});
