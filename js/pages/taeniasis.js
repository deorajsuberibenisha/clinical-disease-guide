/* Taeniasis (intestinal tapeworm) — NEW (batch N-290, 22 Dec 2026). Related: neurocysticercosis, worms-child, soil-transmitted-helminths-adult, hydatid, wash-hygiene, pruritus-ani, strongyloidiasis, epilepsy-adult, travel-medicine, fever-returned-traveller. Sources (search summaries): WHO Taeniasis/cysticercosis fact sheet (single-dose praziquantel 10 mg/kg or niclosamide 2 g adults/children > 6, 1 g ages 2–6; untreated T. solium persists 2–3 years; One Health integrated control — mass treatment, pig vaccination/treatment, health promotion, WASH; PAHO/WHO preventive chemotherapy guideline); WHO Western Pacific tapeworm page (praziquantel, niclosamide, albendazole; individual or MDA). Clinical features, diagnosis details and praziquantel seizure caution recalled, marked. Calculator: taeniacalc. */
registerPage({
id: "taeniasis",
title: "Taeniasis (intestinal tapeworm)",
subtitle: "Intestinal infection with adult Taenia tapeworms, acquired by eating undercooked infected meat: Taenia solium: pork tapeworm; Taenia saginata: beef tapeworm; Taenia asiatica: pig liver (Asia); Clinical: often asymptomatic or mild (abdominal discomfort, nausea, weight change, anal itch). Patients may notice proglottids (segments) in stool or crawling from the anus (T. saginata). Untreated T. solium infections persist 2–3 years (WHO, via search summary). Key importance: carriers of T. solium shed eggs, and ingestion of these eggs by the carrier or others causes CYSTICERCOSIS (including neurocysticercosis, a leading cause of acquired epilepsy in endemic areas). Diagnosis: stool microscopy for eggs (cannot distinguish species) and proglottids (species by uterine branches); copro-antigen or PCR; eosinophilia is uncommon. Treatment (WHO, via search summary): Praziquantel 10 mg/kg single dose or niclosamide (2 g single dose for adults and children over 6; 1 g for ages 2–6). Albendazole is also listed; CAUTION: praziquantel can provoke seizures in someone with undiagnosed neurocysticercosis; niclosamide is not absorbed (recalled). Ask about seizures and headache, and consider imaging before praziquantel in T. solium carriers with neurological symptoms; Collect stool after treatment to confirm scolex expulsion; repeat stool examination at 1–3 months; Screen household contacts of neurocysticercosis patients for tapeworm carriage; Prevention (WHO One Health): mass treatment of humans, pig vaccination and treatment, meat inspection, thorough cooking of pork and beef, sanitation (latrines), hand hygiene and WASH.",
age: "All ages", specs: ["id","gi","ph"],
keywords: ["taeniasis tapeworm","Taenia solium pork tapeworm","Taenia saginata beef tapeworm","proglottids in stool","praziquantel single dose taeniasis","niclosamide tapeworm","cysticercosis prevention carrier","neurocysticercosis household contacts","undercooked pork beef","One Health pig vaccination","stool microscopy eggs copro-antigen","praziquantel seizure risk neurocysticercosis"],
related: ["neurocysticercosis","worms-child","soil-transmitted-helminths-adult","hydatid","wash-hygiene","pruritus-ani","strongyloidiasis","epilepsy-adult","travel-medicine","fever-returned-traveller"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Segments in stool or crawling from the anus after eating undercooked pork or beef mean taeniasis — treat with single-dose niclosamide or praziquantel 10 mg/kg (ask about seizures first: praziquantel can unmask neurocysticercosis), confirm cure with repeat stool tests, screen households of neurocysticercosis cases, and prevent with cooking, sanitation and pig control.${r(1,2)}</p>
<div class="glance">
<div><h4>Source</h4><p>Pork, beef.</p></div>
<div><h4>Sign</h4><p>Proglottids.</p></div>
<div><h4>Danger</h4><p>Cysticercosis.</p></div>
<div><h4>Drug</h4><p>Niclosamide/PZQ.</p></div>
<div><h4>Caution</h4><p>PZQ seizures.</p></div>
<div><h4>Prevent</h4><p>One Health.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Pork and beef are commonly eaten in Bhutan, sometimes dried or undercooked, and neurocysticercosis is a recognised cause of seizures — treat tapeworm carriers, screen families of neurocysticercosis patients, and promote latrine use and meat inspection with the Department of Livestock ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Neglected zoonosis on WHO's NTD list ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cysticerci in meat → adult worm in small intestine → eggs/proglottids in faeces.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Albendazole role; preferred drug.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mild GI symptoms, proglottids, anal itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other helminths, Enterobius, Diphyllobothrium.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool microscopy ×3, proglottid identification, copro-antigen; neuroimaging if neurological symptoms.</li></ul>
` },

{ id: "staging", title: "Taeniasis treatment tool", html: `
<p>Enter weight and age: the tool calculates doses and cautions.</p>
<div class="calc" data-calc="taeniacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Single-dose anthelmintic, follow-up stool, contact screening.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("niclosamide")}; praziquantel; ${dr("albendazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: niclosamide preferred (not absorbed) (recalled).</li><li>Children under 2: specialist advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Proglottids + headaches/seizure", "Imaging before praziquantel; niclosamide"],["NCC patient's family", "Screen stools; treat carriers"],["Village with many cases", "Mass treatment, pig programme"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cysticercosis, rarely appendicitis/obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Stool at 1 and 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tapeworm suspected", [F.s("Stool exam"), F.a, F.d("Neuro symptoms?"), F.b([["Yes", F.e("Imaging; niclosamide")], ["No", F.e("Praziquantel or niclosamide")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring T. solium carrier", "Family cysticercosis", "Treat promptly"],["Praziquantel without asking about seizures", "Seizures", "Ask/image"],["No follow-up stool", "Persisting worm", "Repeat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which Taenia causes cysticercosis?", "T. solium.")}
${qa("Intern/MO", "Praziquantel dose?", "10 mg/kg single dose.")}
${qa("Specialist", "Why prefer niclosamide sometimes?", "Not absorbed; no NCC provocation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Taeniasis/cysticercosis fact sheet (via search summary). <a href="https://www.who.int/news-room/fact-sheets/detail/taeniasis-cysticercosis" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO Western Pacific. Tapeworm (via search summary). <a href="https://www.who.int/westernpacific/health-topics/tapeworm" target="_blank" rel="noopener">WHO WPRO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, control", "<span class='warn'>Search summary</span>", "WHO"],["Clinical, cautions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "taeniacalc"]], "qc")}
` }
]
});
