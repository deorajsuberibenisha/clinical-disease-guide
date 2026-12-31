/* Rat-bite fever — NEW (batch N-394, 22 Dec 2026). Related: animal-bite-wounds, leptospirosis, scrub-adult, scrub-child, septic-arthritis-adult, endocarditis-adult, fever-returned-traveller, psittacosis, erysipelas, reactive-arthritis. Sources (search summaries): CDC Clinical overview of rat-bite fever (organisms by region, incubation, rash, doxycycline when RMSF possible, no combination studies); StatPearls NBK448197; MSD/Merck Manuals (rash timing, polyarthralgia, septic arthritis, 14-day course IV then oral, endocarditis regimen, 10% untreated mortality); MedlinePlus. Exposure groups, Haverhill fever, spirillary ulcer, lab culture issues, complications, prophylaxis and differentials recalled, marked. Calculator: rbfcalc. */
registerPage({
id: "rat-bite-fever",
title: "Rat-bite fever",
subtitle: "CDC clinical overview, StatPearls, MSD Manual (via search summary): Streptobacillus moniliformis (mainly North America) and Spirillum minus (mainly Asia, \"sodoku\"); S. minus symptoms 7–21 days after exposure; streptobacillary symptoms start abruptly within a day to about 3 weeks, often after the bite has healed; maculopapular (sometimes petechial) rash on limbs 2–4 days after fever; migratory polyarthralgia common, septic arthritis of large joints in some; spirillary rash red-brown macules, bite reopens; treatment penicillin or doxycycline — about 14 days, often IV for 6–7 days then oral; endocarditis — high-dose penicillin plus streptomycin or gentamicin for 4 weeks; untreated mortality about 10%. Recalled: exposure — rat bites/scratches, handling rats (pets, labs, poor housing), contaminated food or water (Haverhill fever — outbreaks with vomiting, sore throat); fever, rigors, headache, myalgia, vomiting; hands and feet rash; spirillary — indurated ulcer at bite, lymphangitis, regional nodes, relapsing fevers; S. moniliformis grows poorly (inhibited by SPS in blood culture bottles) — alert lab; PCR; complications — endocarditis, myocarditis, abscesses, meningitis; wound care, tetanus; prophylactic penicillin after rat bite (some advise); rabies risk from rodents low; differentials leptospirosis, scrub typhus.",
age: "All ages (children in poor housing, pet-rat owners, laboratory workers)", specs: ["id","paeds","medicine"],
keywords: ["rat bite fever","rat-bite fever","streptobacillus moniliformis","spirillum minus","sodoku","haverhill fever","rat bite","fever after rat bite","rodent bite infection"],
related: ["animal-bite-wounds","leptospirosis","scrub-adult","scrub-child","septic-arthritis-adult","endocarditis-adult","fever-returned-traveller","psittacosis","erysipelas","reactive-arthritis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, chills, headache and vomiting a few days to 3 weeks after a rat bite or contact with rats — often after the bite has healed — followed by a rash on the hands and feet and painful, moving joint pains suggests rat-bite fever (in Asia, the bite may ulcerate again with swollen glands: sodoku); take blood cultures (tell the lab), treat with penicillin (or doxycycline) for about 2 weeks, and watch for endocarditis; untreated, about 1 in 10 die.${r(1,2)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Rats.</p></div>
<div><h4>Onset</h4><p>1 day–3 weeks.</p></div>
<div><h4>Rash</h4><p>Hands, feet.</p></div>
<div><h4>Joints</h4><p>Migratory pain.</p></div>
<div><h4>Treat</h4><p>Penicillin 14 days.</p></div>
<div><h4>Watch</h4><p>Endocarditis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rat bites occur in homes and grain stores; clean the wound, check tetanus (give ${dr("td_vaccine")}), consider rabies risk per national guidelines (rodent bites rarely need it), and treat fever with rash and joint pain after rat contact with ${dr("benzylpenicillin")} or oral ${dr("amoxicillin")}/${dr("doxycycline")} — also think of leptospirosis and scrub typhus ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but under-recognised; children account for many cases (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bacteria from rat mouths enter through bites or scratches (or via contaminated food/milk in Haverhill fever) and spread in the blood, seeding joints, heart valves and other organs.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Penicillin is the traditional first choice; CDC suggests doxycycline where rickettsial infection is also possible.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Streptobacillary: abrupt fever, rigors, headache, myalgia, vomiting; maculopapular/petechial rash on hands and feet; migratory polyarthralgia or septic arthritis.</li><li>Spirillary (sodoku): healed bite becomes swollen and ulcerated, lymphangitis, regional nodes, relapsing fevers, red-brown rash; arthritis rare.</li><li>Haverhill fever: outbreak with vomiting and sore throat after contaminated food.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Leptospirosis", "Water/flooding, conjunctival suffusion, jaundice, kidneys"],["Scrub typhus", "Eschar, field exposure"],["Meningococcaemia", "Rapid purpura, shock"],["Septic arthritis (other)", "No rodent contact; culture"],["Viral exanthem / rheumatic fever", "No bite; different rash"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood and joint fluid cultures — tell the lab (S. moniliformis is slow and inhibited by some culture additives); PCR where available.</li><li>Spirillum: dark-field or stained smear of blood/ulcer (not culturable).</li><li>Blood count, CRP, kidney and liver tests; echo if murmur or persistent bacteraemia.</li></ul>
` },

{ id: "staging", title: "Rat-bite fever tool", html: `
<p>Enter age, weight and findings: the tool gives treatment and checks.</p>
<div class="calc" data-calc="rbfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("benzylpenicillin")} IV for 5–7 days then oral ${dr("amoxicillin")} or penicillin to complete 14 days.${r(1,2)}</li><li>Penicillin allergy: ${dr("doxycycline")} (or ${dr("ceftriaxone")} if no severe allergy).</li><li>Endocarditis: high-dose penicillin plus ${dr("gentamicin")} or streptomycin for 4 weeks.</li><li>Septic arthritis: drainage plus antibiotics; wound care and tetanus.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Some advise prophylactic oral penicillin/amoxicillin for 3 days after a rat bite (recalled) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: common victims; doxycycline acceptable for short courses when needed.</li><li>Pregnancy: penicillin.</li><li>Pet-rat owners and lab workers: education, gloves, hand washing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever and joint pains 2 weeks after a healed rat bite", "Rat-bite fever — cultures, penicillin"],["Culture negative despite clinical picture", "Ask lab for prolonged incubation/PCR"],["New murmur", "Echo — endocarditis regimen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endocarditis, myocarditis, pericarditis, abscesses, meningitis, septic arthritis, chronic arthritis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review joints and heart after treatment; rodent control at home.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever after rat contact", [F.s("Cultures (alert lab), examine joints, heart"), F.a, F.d("Endocarditis or septic joint?"), F.b([["Yes", F.e("IV penicillin + gentamicin / drainage")], ["No", F.e("Penicillin 14 days (IV then oral)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about rats", "Missed diagnosis", "Animal history in fever with rash"],["Assuming healed bite is irrelevant", "Delay", "Symptoms often start after healing"],["Not alerting the lab", "Negative cultures", "Tell lab the suspicion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two causative organisms?", "Streptobacillus moniliformis and Spirillum minus.")}
${qa("Intern/MO", "First-line treatment?", "Penicillin (doxycycline alternative) for about 14 days.")}
${qa("Specialist", "Untreated mortality?", "About 10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical overview of rat bite fever (via search summary). <a href="https://www.cdc.gov/rat-bite-fever/hcp/clinical-overview/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MSD Manual Professional. Rat-bite fever (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/spirochetes/rat-bite-fever" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Organisms, incubation, rash, treatment, mortality", "<span class='warn'>Search summary</span>", "CDC/MSD"],["Exposure, labs, prophylaxis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rbfcalc"]], "qc")}
` }
]
});
