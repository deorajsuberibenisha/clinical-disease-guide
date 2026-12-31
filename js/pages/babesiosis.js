/* Babesiosis — NEW (batch N-412, 22 Dec 2026). Related: splenectomy-asplenia, haemolytic-anaemia, malaria-adult, lyme-disease, transfusion-reactions, fever-returned-traveller, spotted-fever-rickettsioses, ards-adult, dic-adult, transfusion-adult. Sources (search summaries): CDC Clinical care and Clinical overview of babesiosis (risk factors, atovaquone + azithromycin, clindamycin + quinine, manual smear review); PMC2734943 (Mayo series, exchange transfusion parasitaemia 12.3–28.5%); PMID 38993805 (2024 case — asplenia, > 10%); PMC6667709, PMC5387270, PMC8366920 (Long Island 62 cases, 15% exchange; indications lacking); PMID 19727410. Species, geography, transmission, incubation, features, severe complications, risk groups, smear morphology, Maltese cross, co-infection, exchange thresholds, prolonged therapy recalled, marked. Calculator: babcalc. */
registerPage({
id: "babesiosis",
title: "Babesiosis",
subtitle: "CDC and reviews (via search summary): asplenia/hyposplenia key risk factor for severe babesiosis and relapse; asplenia and parasitaemia > 10% associated with severe disease, hospitalisation and prolonged therapy; preferred regimen atovaquone plus azithromycin 7–10 days; clindamycin plus quinine alternative (preferred by some in pregnancy and for severe disease/exchange transfusion); exchange transfusion considered for severe disease (case series parasitaemia 12–28%; 15% of a 62-case series); evidence-based indications lacking; request manual review of peripheral smear. Recalled: tick-borne (Ixodes) intraerythrocytic protozoa — B. microti (USA north-east/upper Midwest), B. divergens (Europe, cattle, severe in asplenic), also transfusion-transmitted and rarely congenital; Asia reports (B. venatorum, B. microti-like in China, Taiwan, India); incubation 1–4 weeks (up to 9 weeks after transfusion); flu-like fever, fatigue, haemolysis (dark urine, jaundice), hepatosplenomegaly; severe — ARDS, renal failure, DIC, splenic rupture, warm autoimmune haemolysis after treatment; risk — asplenia, age > 50, HIV, malignancy, rituximab, immunosuppression; ring forms resembling Plasmodium falciparum without pigment or gametocytes, tetrad \"Maltese cross\" pathognomonic; PCR; co-infection with Lyme/anaplasma; exchange transfusion for parasitaemia > 10% or severe haemolysis/organ dysfunction (expert); immunocompromised need ≥ 6 weeks therapy with 2 weeks negative smears; monitor parasitaemia daily in severe cases.",
age: "Adults, especially asplenic, elderly or immunocompromised", specs: ["id","medicine"],
keywords: ["babesiosis","babesia","babesia microti","maltese cross","tick borne haemolytic anaemia","transfusion transmitted babesia","malaria like illness without travel","intraerythrocytic parasite","asplenia tick fever"],
related: ["splenectomy-asplenia","haemolytic-anaemia","malaria-adult","lyme-disease","transfusion-reactions","fever-returned-traveller","spotted-fever-rickettsioses","ards-adult","dic-adult","transfusion-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever with haemolytic anaemia (dark urine, jaundice, low platelets) and parasites inside red cells on the blood film — but no travel to a malaria area, or a recent tick bite or blood transfusion, and especially in someone without a spleen — suggests babesiosis; tetrads ("Maltese cross") are diagnostic; treat with atovaquone plus azithromycin (clindamycin plus quinine for severe disease), and consider exchange transfusion for high parasitaemia (> 10%) or organ failure.${r(1,2)}</p>
<div class="glance">
<div><h4>Vector</h4><p>Ixodes tick.</p></div>
<div><h4>Risk</h4><p>Asplenia.</p></div>
<div><h4>Film</h4><p>Maltese cross.</p></div>
<div><h4>Treat</h4><p>Atovaquone + azithro.</p></div>
<div><h4>Severe</h4><p>Clinda + quinine.</p></div>
<div><h4>&gt; 10%</h4><p>Exchange.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, babesiosis is not established but should be considered when a "malaria-like" film is seen in an asplenic or transfused patient with negative malaria RDT; ${dr("azithromycin")} and ${dr("quinine")} are available, atovaquone usually is not — use clindamycin plus quinine where available and discuss with JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly North America and Europe; sporadic cases in Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Babesia sporozoites invade red cells, multiply by budding and lyse cells, causing haemolysis; the spleen clears infected cells, so asplenia allows overwhelming parasitaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exchange transfusion thresholds and regimens for severe disease vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Gradual fever, fatigue, sweats, myalgia.</li><li>Haemolysis: dark urine, jaundice, anaemia.</li><li>Hepatosplenomegaly.</li><li>Severe: ARDS, renal failure, DIC, shock.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Malaria", "Travel, pigment/gametocytes, RDT positive"],["Anaplasmosis/ehrlichiosis", "Morulae in white cells, leucopenia"],["Lyme disease", "Erythema migrans (may coexist)"],["Autoimmune haemolysis", "DAT positive, no parasites"],["TTP", "Schistocytes, neurological signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Manual thin/thick smear; parasitaemia %.</li><li>PCR; serology.</li><li>FBC, haemolysis markers, LFTs, creatinine.</li><li>Test for Lyme/anaplasma co-infection.</li></ul>
` },

{ id: "staging", title: "Babesiosis tool", html: `
<p>Enter parasitaemia and labs: the tool suggests severity and treatment.</p>
<div class="calc" data-calc="babcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild–moderate: atovaquone + ${dr("azithromycin")} 7–10 days.${r(1,2)}</li><li>Severe: IV azithromycin + atovaquone, or clindamycin + ${dr("quinine")}; daily parasitaemia.</li><li>Exchange transfusion: parasitaemia > 10%, severe haemolysis, organ failure.</li><li>Immunocompromised: ≥ 6 weeks, until smears negative 2 weeks.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Quinine: tinnitus, hypoglycaemia, QT prolongation; atovaquone with fatty food.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: clindamycin + quinine.</li><li>Blood donors: transfusion transmission.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Asplenic patient, 15% parasitaemia", "Exchange transfusion + IV therapy"],["Relapse after treatment", "Prolonged therapy, check immunity"],["Film thought to be falciparum, no travel", "Consider Babesia, PCR"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ARDS, renal failure, DIC, splenic rupture, relapse, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat smear until negative; longer in immunocompromised.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + haemolysis, intraerythrocytic parasites", [F.s("Travel? RDT? Smear morphology"), F.a, F.d("Tetrads/no pigment, tick/transfusion?"), F.b([["Yes", F.e("Babesiosis: treat; exchange if > 10%")], ["No", F.e("Treat as malaria")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called falciparum malaria", "Wrong drugs", "Check travel, tetrads, RDT"],["Automated counts only", "Missed parasites", "Manual smear"],["Short course in asplenia", "Relapse", "Extended therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Ixodes tick.")}
${qa("Intern/MO", "Pathognomonic smear finding?", "Tetrad (Maltese cross).")}
${qa("Specialist", "Indication for exchange transfusion?", "Parasitaemia > 10% or organ failure/severe haemolysis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical care of babesiosis (via search summary). <a href="https://cdc.gov/babesiosis/hcp/clinical-care/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Babesiosis case series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2734943" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors, regimens, exchange transfusion", "<span class='warn'>Search summary</span>", "CDC/case series"],["Species, Maltese cross, severe features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "babcalc"]], "qc")}
` }
]
});
