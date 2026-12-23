/* Soil-transmitted helminths in adults (roundworm, hookworm, whipworm) — NEW (batch N-255, 22 Dec 2026). Related: worms-child, strongyloidiasis, eosinophilia-approach, anaemia-adult, anaemia-preg, cutaneous-larva-migrans, wash-hygiene, gallstones-adult, neurocysticercosis, iron-deficiency-without-anaemia. Sources: no search run for this topic this batch — content recalled from WHO fact sheet on soil-transmitted helminth infections (2023), WHO 2017 guideline on preventive chemotherapy (deworming), WHO model formulary (albendazole/mebendazole dosing; pregnancy after first trimester), and reviews on albendazole–ivermectin for trichuris, marked. Calculator: sthcalc. */
registerPage({
id: "soil-transmitted-helminths-adult",
title: "Soil-transmitted helminths in adults (roundworm, hookworm, whipworm)",
subtitle: "Soil-transmitted helminths (STH) infect about 1.5 billion people worldwide (WHO), with high prevalence in South Asia and in rural areas with poor sanitation. Ascaris lumbricoides (roundworm): faecal–oral (eggs). Löffler syndrome (cough, wheeze, eosinophilia during lung migration); heavy loads cause intestinal obstruction (children), biliary or pancreatic ascariasis (biliary colic, cholangitis, pancreatitis; worms seen on ultrasound), malnutrition; Hookworm (Necator americanus, Ancylostoma duodenale): larvae penetrate the skin (barefoot). Ground itch, then chronic blood loss: iron deficiency anaemia (a major cause in adults and in pregnancy), hypoalbuminaemia; Trichuris trichiura (whipworm): colitis, dysentery, rectal prolapse in heavy infection; Strongyloides is related but distinct: autoinfection, hyperinfection with steroids (see the strongyloidiasis page); Diagnosis: stool microscopy for ova (Kato–Katz for intensity), repeat samples; eosinophilia (especially in the migratory phase); worms passed or seen on imaging. Treatment (WHO): Albendazole 400 mg single dose (ascaris, hookworm). For trichuris: albendazole 400 mg daily for 3 days, or add ivermectin (better efficacy); Mebendazole 500 mg single dose, or 100 mg twice daily for 3 days, as an alternative; Pregnancy: avoid in the first trimester; albendazole may be given in the 2nd or 3rd trimester (WHO); Treat iron deficiency; Biliary ascariasis: anthelmintic, plus ERCP extraction if the worm persists or there is cholangitis; Prevention: WHO preventive chemotherapy (periodic deworming of school-age children, women of reproductive age, pregnant women after the first trimester) in endemic areas; WASH (latrines, handwashing, footwear).",
age: "Adults (children: see worms page)", specs: ["id","gi","ph"],
keywords: ["soil transmitted helminths","ascariasis roundworm","hookworm anaemia","trichuriasis whipworm","biliary ascariasis","Loffler syndrome","albendazole 400 mg single dose","mebendazole","deworming pregnancy second trimester","WHO preventive chemotherapy","Kato-Katz stool","eosinophilia helminth"],
related: ["worms-child","strongyloidiasis","eosinophilia-approach","anaemia-adult","anaemia-preg","cutaneous-larva-migrans","wash-hygiene","gallstones-adult","neurocysticercosis","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rural adult with iron-deficiency anaemia, eosinophilia, abdominal pain or worms passed: think hookworm, ascaris or whipworm; stool microscopy; albendazole 400 mg single dose (3 days, ± ivermectin, for whipworm); avoid in first trimester; treat anaemia; biliary ascariasis may need ERCP; prevent with WASH, footwear and periodic deworming.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Hookworm</h4><p>Anaemia.</p></div>
<div><h4>Ascaris</h4><p>Biliary/obstruction.</p></div>
<div><h4>Whipworm</h4><p>Colitis.</p></div>
<div><h4>Drug</h4><p>Albendazole.</p></div>
<div><h4>Pregnancy</h4><p>After T1.</p></div>
<div><h4>Prevent</h4><p>WASH, shoes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STH remain common in rural southern Bhutan; the national programme deworms schoolchildren with albendazole — consider hookworm in any rural adult with iron-deficiency anaemia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major neglected tropical diseases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hookworm blood feeding; ascaris migration and mass effect; trichuris mucosal invasion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Single vs multi-day regimens; ivermectin co-therapy for trichuris.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Anaemia, fatigue, abdominal pain, worms passed, cough (Löffler).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other anaemia causes, strongyloides, schistosomiasis, gallstones.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool ova ×3, FBC, eosinophils, ferritin; ultrasound if biliary.</li></ul>
` },

{ id: "staging", title: "STH tool", html: `
<p>Tick findings: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="sthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anthelmintic + iron.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("albendazole")}; mebendazole; ${dr("ivermectin")}; ${dr("ferrous")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: 2nd/3rd trimester.</li><li>Steroids planned: exclude strongyloides.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Farmer, Hb 70, microcytic, hookworm ova", "Albendazole + iron"],["Biliary colic, worm in CBD on US", "Albendazole; ERCP if persists/cholangitis"],["Pregnant 10 weeks, ascaris eggs", "Defer to 2nd trimester"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe anaemia, obstruction, cholangitis, pancreatitis, malnutrition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb at 4–8 weeks; re-infection common.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected STH", [F.s("Stool ova, FBC"), F.a, F.d("Biliary/obstruction?"), F.b([["Yes", F.e("Surgical/ERCP + anthelmintic")], ["No", F.e("Albendazole; iron; WASH")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iron without deworming", "Recurrent anaemia", "Check stool"],["Single dose for trichuris", "Low cure", "3 days ± ivermectin"],["Steroids without strongyloides check", "Hyperinfection", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hookworm entry?", "Skin (barefoot).")}
${qa("Intern/MO", "Standard dose?", "Albendazole 400 mg single.")}
${qa("Specialist", "Pregnancy timing?", "After first trimester.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Soil-transmitted helminth infections fact sheet (recalled, not searched). <a href="https://www.who.int/news-room/fact-sheets/detail/soil-transmitted-helminth-infections" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Guideline: preventive chemotherapy to control STH (2017) (recalled). <a href="https://www.who.int/publications/i/item/9789241550116" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Albendazole–ivermectin for trichuriasis review (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=albendazole+ivermectin+trichuris" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Clinical, dosing, pregnancy", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "sthcalc"]], "qc")}
` }
]
});
