/* Strongyloidiasis. NEW disease (batch N-51, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no strongyloidiasis section; soil-transmitted helminths treated with albendazole); NEML 2025
   (albendazole; ivermectin NOT listed). Merck Manual Professional, Strongyloidiasis (2025: Strongyloides stercoralis; estimated 614
   million infected (313–910 million); larvae penetrate skin from soil; autoinfection lets infection persist for decades; larva currens
   moves up to 10 cm/hour; hyperinfection/dissemination with corticosteroids, other immunosuppressants and biologics, transplant,
   HTLV-1, haematological cancer; gram-negative bacteraemia and meningitis from gut bacteria carried by larvae; single stool exam about
   25% sensitive — examine several samples; serology (EIA) useful; screen people from endemic areas before steroids or transplant; check
   for Loa loa before ivermectin in people from Central/West Africa; follow-up stool 2–4 weeks; hyperinfection: ivermectin 200 mcg/kg
   daily until stool and sputum negative for 2 weeks). CDC, Strongyloides — clinical overview and treatment (2024–2026: hyperinfection
   mortality approaching 90%; up to 7 stool samples; eosinophilia/raised IgE in up to 75% of chronic infection but often absent in
   hyperinfection; ivermectin 200 mcg/kg orally once daily for 1–2 days is drug of choice; albendazole 400 mg twice daily for 7 days is
   alternative (less effective; avoid in first trimester); relative contraindications to ivermectin: Loa loa, weight < 15 kg, pregnancy,
   breastfeeding; follow-up stool 2–4 weeks; subcutaneous/rectal ivermectin if oral route impossible in hyperinfection). */
registerPage({
id: "strongyloidiasis",
title: "Strongyloidiasis",
subtitle: "A threadworm caught from soil through bare skin. It can live silently in the gut for decades because it re-infects its own host. Usually it causes mild belly symptoms, an itchy creeping rash or just eosinophilia — but if the person is given steroids or other immune-suppressing drugs, the worms can multiply massively (hyperinfection) and kill. Screen and treat before steroids.",
age: "All ages; risk with soil contact, steroids, HTLV-1, transplant", specs: ["medicine", "paeds", "derm"],
keywords: ["strongyloidiasis", "Strongyloides stercoralis", "threadworm", "larva currens", "hyperinfection syndrome", "disseminated strongyloides", "steroids worms", "eosinophilia", "autoinfection", "ivermectin", "HTLV-1", "gram negative meningitis worms"],
related: ["worms-child", "cutaneous-larva-migrans", "kidney-transplant-adult", "asthma-adult", "copd-adult", "leukaemia-lymphoma"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><i>Strongyloides stercoralis</i> infects an estimated 614 million people (Merck).${r(2)} It is the one common worm that can multiply inside the body, so infection lasts for life unless treated.</p>
<div class="glance">
<div><h4>Most people</h4><p>No symptoms or mild abdominal pain, diarrhoea, cough; eosinophilia.</p></div>
<div><h4>Skin</h4><p>Larva currens: itchy, fast-moving wavy line on buttocks, thighs, trunk (up to 10 cm/hour, Merck).</p></div>
<div><h4>Danger</h4><p>Hyperinfection after steroids or immunosuppression — mortality approaching 90% (CDC).${r(3)}</p></div>
<div><h4>Diagnose</h4><p>Several stool samples (one is only ~25% sensitive) and serology (Merck).</p></div>
<div><h4>Treat</h4><p>Ivermectin 200 µg/kg once daily for 1–2 days (CDC).</p></div>
<div><h4>Prevent</h4><p>Screen or treat before steroids in people with soil exposure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no separate strongyloidiasis section. <b>Albendazole</b> is on the NEML and is the alternative (400 mg twice daily for 7 days, CDC); <b>ivermectin</b>, the drug of choice, is not on the NEML and must be specially procured. Anyone who has walked barefoot or farmed on soil may carry it. Before starting long or high-dose <b>prednisolone</b> or dexamethasone in someone with soil exposure or unexplained eosinophilia, test stools or give empirical treatment.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Filariform larvae in soil penetrate skin, travel to the lungs, are swallowed and mature in the small bowel. Eggs hatch inside the gut; some larvae re-penetrate bowel wall or perianal skin (autoinfection), so infection can persist for decades (Merck).${r(2)}</p>
${tbl(["Form", "Meaning"], [
["Chronic", "Low worm load; few or no symptoms"],
["Hyperinfection", "Accelerated autoinfection; huge numbers in gut and lungs"],
["Disseminated", "Larvae in other organs (brain, liver, skin)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Strongyloides", [F.s("Larvae in soil penetrate bare skin"), F.a, F.e("Lungs → swallowed → small bowel"), F.a, F.e("Autoinfection keeps infection alive for decades"), F.a, F.d("Steroids, HTLV-1, transplant, cancer"), F.a, F.e("Hyperinfection: larvae carry gut bacteria → sepsis, meningitis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Hyperinfection ivermectin", "200 µg/kg daily until stool and sputum negative for 2 weeks", "Daily; parenteral routes if oral impossible", "Daily until negative for 2 weeks"],
["Number of stool samples", "Several", "Up to 7", "At least 3"],
["Albendazole", "Alternative", "400 mg twice daily × 7 days; less effective", "Use when ivermectin unavailable"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Phase", "Features (Merck; CDC)"], [
["Skin entry", "Itchy rash at entry site; larva currens — serpiginous urticarial track moving fast"],
["Lung migration", "Cough, wheeze, Löffler-like infiltrates"],
["Gut", "Epigastric pain, diarrhoea, bloating; malabsorption"],
["Hyperinfection", "Fever, severe diarrhoea, ileus, GI bleeding, cough, haemoptysis, respiratory failure; gram-negative bacteraemia or meningitis"]])}
<p>Eosinophilia or raised IgE in up to 75% of chronic infection (CDC), but often absent in hyperinfection.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Cutaneous larva migrans", "Slow track on feet (hookworm), not buttocks"],
["Hookworm, other worms", "Stool eggs; anaemia"],
["Asthma, COPD exacerbation", "Eosinophilia in steroid-treated patient — think Strongyloides"],
["Gram-negative sepsis/meningitis without source", "Check for worms in immunosuppressed"],
["Tropical pulmonary eosinophilia", "Filarial serology"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck; CDC)"], [
["FBC", "Eosinophil count"],
["Stool microscopy, several samples", "One sample ~25% sensitive (Merck); up to 7 samples (CDC)"],
["Serology (EIA)", "Sensitive; cross-reacts with other worms"],
["Sputum, BAL", "Larvae in hyperinfection"],
["Blood culture, CSF", "Gram-negative sepsis or meningitis"],
["HTLV-1 serology", "If recurrent or severe"]])}
` },

{ id: "staging", title: "Strongyloides dose and risk tool", html: `
<p>Enter weight and tick risk factors; the tool gives the ivermectin dose (200 µg/kg, rounded to 3 mg tablets) and flags hyperinfection risk.</p>
<div class="calc" data-calc="strongyplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Chronic infection</b>: ${dr("ivermectin")} 200 µg/kg once daily for 1–2 days (CDC).${r(3)} Alternative ${dr("albendazole")} 400 mg twice daily for 7 days (CDC).</li>
<li><b>Hyperinfection</b>: ivermectin 200 µg/kg daily until stool and sputum are negative for 2 weeks (Merck); reduce immunosuppression if possible; treat gram-negative sepsis; parenteral ivermectin if oral not possible (CDC).</li>
<li><b>Before steroids or transplant</b>: screen people with soil exposure; treat if positive (Merck).</li>
<li>From Central/West Africa: exclude Loa loa before ivermectin (Merck; CDC).</li>
<li>Repeat stool 2–4 weeks after treatment (Merck; CDC).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("ivermectin"), "200 µg/kg once daily, 1–2 days (CDC)", "Not on NEML; relative contraindications: Loa loa, weight < 15 kg, pregnancy, breastfeeding (CDC)"],
[dr("albendazole"), "400 mg twice daily for 7 days (CDC)", "NEML; less effective; avoid in first trimester"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Ivermectin relatively contraindicated; albendazole avoided in first trimester (CDC) — specialist advice"],
["Children < 15 kg", "Ivermectin relative contraindication (CDC)"],
["On steroids, transplant, chemotherapy", "Hyperinfection risk — screen or empirical treatment"],
["HTLV-1", "Hyperinfection and treatment failure"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer starting high-dose prednisolone for nephrotic syndrome; eosinophils raised", "Stool × 3 and serology; or empirical ivermectin"],
["COPD patient on steroids with E. coli meningitis", "Look for hyperinfection — sputum and stool for larvae"],
["Ivermectin unavailable", "Albendazole 400 mg twice daily × 7 days (CDC); procure ivermectin"],
["Itchy fast-moving rash on buttocks", "Larva currens — treat Strongyloides"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Hyperinfection / dissemination", "Mortality approaching 90% (CDC)"],
["Gram-negative sepsis, meningitis", "Bacteria carried by larvae (Merck)"],
["Malabsorption", "Heavy chronic infection"],
["Respiratory failure", "Hyperinfection"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Stool examination 2–4 weeks after treatment; repeat treatment if positive (Merck; CDC). In hyperinfection continue until stool and sputum negative for 2 weeks.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Strongyloides larva in stool", src: "images/strongyloides-larva.jpg", mod: "Light microscopy, stool wet mount", ctx: "Patient with diarrhoea and eosinophilia", loc: "Stool", find: "A slender worm-like larva among stool debris", interp: "Rhabditiform larva of Strongyloides stercoralis — larvae, not eggs, are seen in stool (Merck)", by: "Ajay Kumar Chaurasiya", page: "https://commons.wikimedia.org/wiki/File:Strongyloides_stercoralis_in_Stool_Wet_Mount_Microscopy.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Before steroids or immunosuppression", [F.d("Soil exposure, endemic area or eosinophilia?"), F.a, F.b([["Yes", F.e("Stool × 3 + serology, or empirical ivermectin")], ["No", F.ok("Proceed")]]), F.a, F.d("Positive?"), F.a, F.b([["Yes", F.e("Ivermectin 200 µg/kg × 1–2 days; stool at 2–4 weeks")], ["No", F.ok("Proceed; low threshold if unwell")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroids without thinking of worms", "Fatal hyperinfection", "Screen or treat first"],
["One negative stool = no infection", "Only ~25% sensitive", "Several samples + serology"],
["Waiting for eosinophilia", "Often absent in hyperinfection", "Clinical suspicion"],
["Short albendazole course", "Inadequate", "Ivermectin, or albendazole 7 days (CDC)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why can Strongyloides persist for decades?", "Autoinfection.")}
${qa("Intern/MO", "Drug of choice and dose?", "Ivermectin 200 µg/kg once daily for 1–2 days (CDC).")}
${qa("Specialist", "Why is gram-negative meningitis linked?", "Migrating larvae carry gut bacteria into the blood (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no separate section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Strongyloidiasis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/nematodes-roundworms/strongyloidiasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Strongyloides: clinical overview and treatment. <a href="https://www.cdc.gov/strongyloides/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"],
["Merck", "<span class='pass'>Read directly</span>", "2025"],
["CDC", "<span class='pass'>Read directly</span>", "2024–2026"],
["Ivermectin dose", "<span class='pass'>2 sources</span>", "Merck + CDC"],
["Albendazole dose", "<span class='unv'>1 source</span>", "CDC"],
["Calculator", "<span class='pass'>Tested</span>", "strongyplan"]], "qc")}` }
]
});
