/* Pre-travel advice (travel medicine) — NEW (batch N-131, 16 Dec 2026). Related: fever-returned-traveller, malaria-adult, immunisation-schedule, altitude-adult, rabies-adult, enteric-adult, toddler-diarrhoea. Sources read: Merck Manual Professional, Foreign travel (routine vaccines up to date; hepatitis A/B, influenza for all travellers, typhoid, rabies, JE by risk; RTS,S not for travellers; malaria endemic regions; DEET/picaridin, permethrin, nets; travellers' diarrhoea prevention — bottled/boiled water, avoid ice, hot food, peel fruit; loperamide except fever, bloody stool, abdominal pain or < 2 years; ORS; carry medicines; road traffic crashes commonest non-natural death; heart attack/stroke in older travellers; freshwater exposure — schistosomiasis serology 6–8 weeks or praziquantel). Marked: altitude regimen, yellow fever, standby antibiotics, Bhutan context (expert/local). No image used. */
registerPage({
id: "travel-medicine",
title: "Before travel: health advice",
subtitle: "Bhutanese students, workers, pilgrims and patients travel to India, Southeast Asia, Australia and beyond. A short pre-travel visit — vaccines, malaria protection, safe food and water, altitude and road safety, and a plan for chronic illness — prevents most travel illness.",
age: "All ages", specs: ["ph","medicine"],
keywords: ["travel medicine","pre-travel advice","travel vaccines","malaria prophylaxis","travellers diarrhoea prevention","pilgrimage health","students abroad health"],
related: ["fever-returned-traveller","malaria-adult","immunisation-schedule","altitude-adult","rabies-adult","enteric-adult","toddler-diarrhoea"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Update routine vaccines; add hepatitis A, typhoid, rabies, JE by destination and activity (Merck).${r(1)} Mosquito protection and malaria chemoprophylaxis where needed; safe food and water; loperamide only without fever or blood (Merck). Road crashes are the commonest non-natural cause of death (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Vaccines</h4><p>Routine + travel.</p></div>
<div><h4>Malaria</h4><p>Bites + pills.</p></div>
<div><h4>Water</h4><p>Boiled/bottled.</p></div>
<div><h4>Diarrhoea</h4><p>ORS.</p></div>
<div><h4>Roads</h4><p>Seatbelts.</p></div>
<div><h4>Return</h4><p>Fever → test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese visit Indian pilgrimage sites (Bodh Gaya, Varanasi) and study or work in Australia and the Gulf ${LB.loc()}. Typhoid, hepatitis A and rabies vaccines may need to be bought privately ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Core components (Merck)", html: `
<ul><li>Vaccines</li><li>Malaria and insect protection</li><li>Food/water and diarrhoea</li><li>Injury prevention</li><li>Chronic illness plan</li></ul>
` },

{ id: "patho", title: "Risks", html: `
<p>Infections, injuries, exacerbation of chronic illness (Merck).</p>
` },

{ id: "conflicts", title: "Malaria vaccine", html: `
<p>RTS,S is not recommended for travellers (Merck).</p>
` },

{ id: "presentation", title: "Visit", html: `
<ul><li>4–6 weeks before travel; itinerary, activities, health status ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Special travellers", html: `
${tbl(["Group", "Point"], [["Pregnant", "Avoid malaria areas " + LB.exp()],["Immunosuppressed", "No live vaccines " + LB.exp()],["Older", "Cardiovascular risk (Merck)"]])}
` },

{ id: "invest", title: "Records", html: `
<p>Vaccination card; yellow fever certificate if required ${LB.exp()}.</p>
` },

{ id: "staging", title: "Pre-travel tool", html: `
<p>Choose destination and tick traveller features: the tool builds the checklist (Merck).</p>
<div class="calc" data-calc="travprep"></div>
` },

{ id: "manage", title: "Advice (Merck)", html: `
<ul><li>${dr("rabies_vaccine")} pre-exposure for rural/animal risk.</li><li>${dr("doxycycline")} malaria prophylaxis where indicated ${LB.exp()}.</li><li>${dr("ors")}, ${dr("loperamide")} kit.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("doxycycline"), "Malaria prophylaxis " + LB.exp()],[dr("azithromycin"), "Standby diarrhoea " + LB.exp()],[dr("acetazolamide"), "Altitude " + LB.exp()]])}
` },

{ id: "populations", title: "Children", html: `
<p>ORS, rabies risk, sun ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Student to Australia", "Routine vaccines; insurance"],
["Pilgrimage to Bihar in monsoon", "Typhoid, hepatitis A, mosquito protection"],
["Trek to 5000 m", "Altitude plan"]])}
` },

{ id: "complications", title: "Common problems", html: `
<p>Diarrhoea, respiratory infections, injuries (Merck).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return visit if fever within a year of malaria-area travel ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pre-travel visit", [F.s("Itinerary + health"), F.a, F.e("Vaccines, malaria, food/water"), F.a, F.e("Injury and chronic illness plan")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Forgetting routine vaccines", "Measles abroad", "Check card"],
["Loperamide with bloody diarrhoea", "Harm", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest non-natural death in travellers?", "Road crashes (Merck).")}
${qa("Intern/MO", "Loperamide contraindications?", "Fever, blood, < 2 years (Merck).")}
${qa("Specialist", "Malaria vaccine for travellers?", "Not recommended (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Foreign travel. <a href="https://www.merckmanuals.com/professional/special-subjects/medical-aspects-of-travel/foreign-travel" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Altitude, yellow fever, standby", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "travprep"]], "qc")}
` }
]
});
