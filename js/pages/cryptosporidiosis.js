/* Cryptosporidiosis. NEW disease (batch N-95, 9 Dec 2026). Related: ge-child, ge-adult, hiv-adult, hiv-child, sam-child.
   Sources read: Bhutan STG 2024 (no section; ge pages mention cryptosporidium in persistent diarrhoea). NEML 2025: ORS, zinc sulphate 20 mg
   listed; nitazoxanide not found.
   Merck Manual Professional, Cryptosporidiosis (read directly 9 Dec 2026: protozoan Cryptosporidium; faecal-oral; watery diarrhoea; self-
   limited in immunocompetent; severe in HIV especially end-stage; < 100 oocysts can infect; oocysts resist usual chlorine levels; water
   (drinking, pools), food, person-to-person, animals (cattle), day care; common cause of moderately severe diarrhoea in sub-Saharan Africa
   and southern Asia; children, travellers, immunocompromised, carers at risk; incubation ~1 week; up to 80% ill; abrupt watery diarrhoea,
   cramps, less often nausea, anorexia, fever; lasts 2–3 weeks, rarely ≥ 1 month; shedding continues weeks; asymptomatic shedding common in
   children where sanitation poor; linked to undernutrition; in HIV — intractable, > 5–10 L/day; diagnosis — stool antigen EIA, PCR,
   modified acid-fast microscopy; routine O&P unreliable; multiple samples; treatment — self-limited; nitazoxanide for severe/persistent in
   immunocompetent; no drug proven in immunosuppressed; ART key in HIV; supportive care, oral or parenteral rehydration, hyperalimentation
   for severe immunocompromised; prevention — water treatment, food hygiene, stool precautions; boil water 1 min (3 min > 2000 m);
   filters ≤ 1 µm).
   Sebastian AM et al. Gut Pathog 2026 (PMC13560282, open access: pooled prevalence 5.7% in diarrhoeic Indian children, 3.2% non-diarrhoeic;
   Cryptosporidium third major contributor to diarrhoea morbidity/mortality, linked to stunting, malnutrition, cognitive dysfunction).
   Noor Z et al. Am J Trop Med Hyg 2025 (PMC11965742, open access: Bangladeshi children; nitazoxanide 3 days ± probiotic did not
   significantly shorten infection). */
registerPage({
id: "cryptosporidiosis",
title: "Cryptosporidiosis",
subtitle: "A tiny parasite caught from contaminated water, food, animals or other people, causing watery diarrhoea and stomach cramps for 2–3 weeks. Healthy people recover on their own with fluids. In young children it is linked to poor growth, and in people with advanced HIV it can cause severe, life-long diarrhoea unless the immune system is restored with antiretroviral treatment.",
age: "Any age; worst in young children and people with HIV", specs: ["id", "gi", "paeds", "medicine"],
keywords: ["cryptosporidiosis", "cryptosporidium", "watery diarrhoea parasite", "persistent diarrhoea HIV", "acid-fast oocysts", "nitazoxanide", "chlorine resistant parasite", "swimming pool diarrhoea", "calf contact diarrhoea"],
related: ["ge-child", "ge-adult", "hiv-adult", "hiv-child", "sam-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Watery diarrhoea with cramps lasting 1–3 weeks, especially in a child, a traveller, someone exposed to calves or contaminated water, or a person with HIV = consider cryptosporidiosis (Merck).${r(1)} Routine 'ova and parasites' stool tests miss it — ask for acid-fast stain, antigen test or PCR. Rehydrate; most healthy people recover without drugs. In HIV, antiretroviral therapy is the treatment that works.</p>
<div class="glance">
<div><h4>Spread</h4><p>Water, food, people, calves.</p></div>
<div><h4>Incubation</h4><p>~1 week.</p></div>
<div><h4>Course</h4><p>2–3 weeks.</p></div>
<div><h4>Test</h4><p>Acid-fast, antigen, PCR.</p></div>
<div><h4>Treat</h4><p>Fluids; nitazoxanide if persistent.</p></div>
<div><h4>HIV</h4><p>ART is key.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section; the ge-child and ge-adult pages already list cryptosporidium as a cause of persistent diarrhoea. ORS and zinc are on the NEML 2025; nitazoxanide was not found. Boiling water for 1 minute (3 minutes above 2000 m — relevant to much of Bhutan) is the most reliable way to kill the oocysts; usual chlorine levels do not (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Cryptosporidium (protozoan) (Merck)"],
["Infective dose", "Fewer than 100 oocysts (Merck)"],
["Burden", "Common cause of moderately severe diarrhoea in southern Asia (Merck); 5.7% of Indian children with diarrhoea (Sebastian 2026) " + r(2)],
["Risk groups", "Children, travellers, immunocompromised, carers (Merck)"],
["Child health", "Linked to undernutrition, stunting (Merck; Sebastian 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cryptosporidium", [F.s("Ingested oocysts (chlorine-resistant)"), F.a, F.e("Parasites invade small-bowel lining"), F.a, F.e("Watery diarrhoea, malabsorption"), F.a, F.b([["Healthy host", F.ok("Clears in 2–3 weeks")], ["Advanced HIV", F.e("Persistent, severe diarrhoea")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck uses nitazoxanide for severe or persistent illness in immunocompetent people. A 2025 Bangladeshi trial in children found nitazoxanide (± probiotic) did not significantly shorten infection (Noor 2025).${r(3)} Rehydration remains the mainstay.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Abrupt watery diarrhoea", "Merck"],
["Abdominal cramps", "Merck"],
["Less often nausea, anorexia, fever, malaise", "Merck"],
["Lasts 2–3 weeks, rarely ≥ 1 month", "Merck"],
["HIV: chronic, very high-volume diarrhoea", "Merck"],
["Children: often asymptomatic shedding; poor growth", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Giardiasis", "Stool antigen test"],
["Viral or bacterial gastroenteritis", "See ge-child, ge-adult"],
["Other causes of persistent diarrhoea in HIV", "Stool tests — see ge-adult"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["Stool antigen (EIA) or PCR", "Most sensitive"],
["Modified acid-fast stain of stool", "Red oocysts"],
["Several stool samples", "Shedding is intermittent"],
["Electrolytes, creatinine", "Dehydration"],
["HIV test, CD4 if persistent", "Severe disease in HIV"]])}
` },

{ id: "staging", title: "Cryptosporidiosis helper", html: `
<p>Tick the situation; the tool lists testing, treatment and prevention (Merck).</p>
<div class="calc" data-calc="cryptocare"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Rehydration</b> — oral or parenteral (Merck).${r(1)} Children: ORS and zinc per ge-child.</li>
<li><b>Immunocompetent</b>: self-limited; nitazoxanide for severe or persistent infection (Merck).</li>
<li><b>HIV</b>: start or optimise ART — immune reconstitution is key; nitazoxanide may ease symptoms but does not reliably cure (Merck).</li>
<li>Nutrition support; hyperalimentation for severe immunocompromised cases (Merck).</li>
<li>Strict stool precautions in hospital (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
[dr("ors"), "Rehydration", "Merck; NEML"],
[dr("zinc"), "Children with diarrhoea", "NEML; see ge-child"],
["Nitazoxanide", "Severe/persistent infection (immunocompetent); 12-hourly with food for 3 days in children ≥ 1 year", "Merck; Noor 2025 (dose by age per monograph)"],
["Antiretroviral therapy", "HIV", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Advanced HIV", "Intractable diarrhoea; > 5–10 L/day reported (Merck)"],
["Young children", "Undernutrition, stunting (Merck; Sebastian 2026)"],
["Day-care and families", "Person-to-person spread (Merck)"],
["Health workers", "At risk; stool precautions (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child, 3 weeks of watery diarrhoea, routine stool 'normal'", "Ask for acid-fast stain or antigen test"],
["Adult with HIV, CD4 low, chronic watery diarrhoea", "Rehydrate; start ART; stool tests"],
["Family outbreak after a stream picnic", "Boil drinking water; hygiene"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Dehydration", "Merck"],
["Malnutrition, stunting in children", "Merck; Sebastian 2026"],
["Chronic diarrhoea in HIV", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Shedding may continue for weeks after symptoms stop — continue handwashing; pools spread infection (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cryptosporidium oocysts — modified acid-fast stain", src: "images/crypto-oocysts.jpg", mod: "Stool smear, modified acid-fast stain", ctx: "Cryptosporidiosis", loc: "Stool", find: "Small round bright-red oocysts against a blue-green background; sporozoites visible in some", interp: "Acid-fast oocysts confirm cryptosporidiosis (Merck)", by: "CDC DPDx (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Oocists_de_Cryptosporidium_parvum_2.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Watery diarrhoea", [F.s("Assess and correct dehydration"), F.a, F.d("> 2 weeks or HIV?"), F.a, F.b([["Yes", F.s("Acid-fast / antigen / PCR")], ["No", F.ok("Fluids; usually self-limited")]]), F.a, F.d("HIV?"), F.a, F.b([["Yes", F.e("ART ± nitazoxanide")], ["No", F.s("Nitazoxanide if severe/persistent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Trusting a routine stool O&P", "Misses it", "Request specific test (Merck)"],
["Relying on chlorine", "Oocysts resist it", "Boil water (Merck)"],
["Delaying ART in HIV", "Diarrhoea persists", "Immune recovery is the cure (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How long is the incubation?", "About 1 week (Merck).")}
${qa("Intern/MO", "Which stain shows the oocysts?", "Modified acid-fast (Merck).")}
${qa("Specialist", "Most effective treatment in advanced HIV?", "Antiretroviral therapy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cryptosporidiosis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/cryptosporidiosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Sebastian AM, et al. Prevalence of cryptosporidiosis among children in India: systematic review and meta-analysis. Gut Pathog 2026. <a href="https://europepmc.org/article/PMC/PMC13560282" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
<li id="ref-3">Noor Z, et al. Nitazoxanide and probiotic treatment in Bangladeshi children with cryptosporidiosis. Am J Trop Med Hyg 2025. <a href="https://europepmc.org/article/PMC/PMC11965742" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; ORS, zinc on NEML; no nitazoxanide"],
["Merck + 2 open-access papers", "<span class='pass'>Read directly</span>", ""],
["Nitazoxanide dose", "<span class='unv'>1 source</span>", "Regimen only (Noor 2025)"],
["Calculator", "<span class='pass'>Tested</span>", "cryptocare"]], "qc")}` }
]
});
