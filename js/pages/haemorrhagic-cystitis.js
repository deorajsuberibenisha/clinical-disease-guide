/* Haemorrhagic cystitis — NEW (batch N-294, 22 Dec 2026). Related: haematuria-adult, kidney-transplant-adult, chemo-symptoms, bladder-cancer, uti-adult, radiation-therapy-toxicity, acute-urinary-retention, bladder-stones, haematuria-child, leukaemia-lymphoma. Sources (search summaries): ECIL guidelines on BK polyomavirus-associated haemorrhagic cystitis after HSCT (PubMed 29190347; expert consensus; unmet need); Jandial et al. 2021 (no standard approved protocol; risk factors — unrelated donor, myeloablative, GVHD, CMV, high viruria/viraemia); paediatric BK-HC review (up to 80% shed BKV, minority symptomatic). Grading, mesna, platelet target, irrigation, radiation cystitis and refractory options recalled, marked. Calculator: hcystcalc. */
registerPage({
id: "haemorrhagic-cystitis",
title: "Haemorrhagic cystitis",
subtitle: "Diffuse bladder mucosal inflammation with haematuria (ranging from microscopic to clot retention). Causes: Drugs: cyclophosphamide and ifosfamide, through the urotoxic metabolite acrolein; Pelvic radiotherapy: late onset, months to years after treatment; Viruses: BK polyomavirus after haematopoietic stem cell transplant (HSCT), and adenovirus; Others: ketamine uropathy, bacterial infection, and others; BK virus: up to 80% of HSCT patients shed BKV in urine, but only a minority develop haemorrhagic cystitis (via search summary). A positive PCR alone is not diagnostic. Risk factors include unrelated donor, myeloablative conditioning, GVHD and high viruria or viraemia. Grading (recalled; Droller): Grade I: microscopic haematuria; Grade II: macroscopic haematuria; Grade III: with clots; Grade IV: clot retention or renal impairment; Prevention: mesna plus hyperhydration with cyclophosphamide or ifosfamide (recalled). Treatment: Supportive: hydration, platelet transfusion (target over 50, recalled), correct coagulation, analgesia, antispasmodics; Clots: large-bore three-way catheter, bladder irrigation, cystoscopic clot evacuation and fulguration; BK-HC: no standard approved protocol (via search summary; ECIL guidelines). Options include reducing immunosuppression where possible, cidofovir (intravenous or intravesical), and virus-specific T cells (experimental); Radiation cystitis: hyperbaric oxygen; intravesical agents (alum, formalin as a last resort); Refractory cases: embolisation, urinary diversion, cystectomy;",
age: "Adults and children after chemotherapy, HSCT or pelvic radiotherapy", specs: ["uro","onc"],
keywords: ["haemorrhagic cystitis","BK virus haemorrhagic cystitis HSCT","cyclophosphamide ifosfamide acrolein mesna","radiation cystitis hyperbaric oxygen","clot retention three-way catheter irrigation","cystoscopic clot evacuation","cidofovir BK virus","adenovirus cystitis transplant","grading haemorrhagic cystitis","ketamine bladder","platelet transfusion haematuria","ECIL BK guidelines"],
related: ["haematuria-adult","kidney-transplant-adult","chemo-symptoms","bladder-cancer","uti-adult","radiation-therapy-toxicity","acute-urinary-retention","bladder-stones","haematuria-child","leukaemia-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Haematuria with clots after cyclophosphamide/ifosfamide, pelvic radiotherapy or stem cell transplant is haemorrhagic cystitis — grade it, hydrate, correct platelets and clotting, place a large three-way catheter for irrigation if clots form, evacuate clots cystoscopically, treat BK virus disease with reduced immunosuppression ± cidofovir, use hyperbaric oxygen for radiation cystitis, and prevent drug-induced cystitis with mesna and hyperhydration.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Causes</h4><p>Chemo, RT, BK.</p></div>
<div><h4>Grade</h4><p>I–IV.</p></div>
<div><h4>Clots</h4><p>3-way irrigation.</p></div>
<div><h4>Support</h4><p>Platelets, fluids.</p></div>
<div><h4>BK</h4><p>Cidofovir?</p></div>
<div><h4>Prevent</h4><p>Mesna.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stem cell transplant is not done in Bhutan, but cyclophosphamide is used for lupus nephritis, vasculitis and cancers at JDWNRH — ensure mesna and hydration protocols, and teach patients to report red urine ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ranges from nuisance to life-threatening haemorrhage ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acrolein urothelial injury; radiation endarteritis; viral cytopathic effect with immune reconstitution.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BK therapy (cidofovir evidence weak).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Haematuria, frequency, dysuria, suprapubic pain, clot retention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacterial UTI, bladder cancer, coagulopathy, renal bleeding.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, coagulation, U&amp;E, urine culture, urine/blood BK PCR, adenovirus PCR, ultrasound, cystoscopy.</li></ul>
` },

{ id: "staging", title: "Haemorrhagic cystitis grading tool", html: `
<p>Enter values: the tool grades and advises.</p>
<div class="calc" data-calc="hcystcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, irrigation, cause-specific.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Mesna; cidofovir; hyperbaric oxygen; antispasmodics; ${dr("tranexamic_acid")} (caution — clot retention).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children post-HSCT: higher BK risk.</li><li>Radiotherapy survivors: late presentation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clot retention post-HSCT, platelets 15", "3-way catheter irrigation, platelets, BK PCR"],["Haematuria 5 years after prostate RT", "Cystoscopy (exclude cancer), hyperbaric oxygen"],["Cyclophosphamide without mesna", "Hydrate, mesna next doses"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaemia, clot retention, AKI, bladder contracture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urology review; BK viral load.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haematuria after chemo/RT/HSCT", [F.s("Grade, FBC, coag"), F.a, F.d("Clots?"), F.b([["Yes", F.e("3-way catheter, irrigation, urology")], ["No", F.e("Hydration, platelets, cause-specific")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Small catheter", "Blocks", "Large 3-way"],["Treating BK PCR alone", "Overtreatment", "Need symptoms"],["Missing cancer in RT cystitis", "Delay", "Cystoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxic metabolite?", "Acrolein.")}
${qa("Intern/MO", "Prevention?", "Mesna + hyperhydration.")}
${qa("Specialist", "Antiviral for BK-HC?", "Cidofovir.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ECIL guidelines BK haemorrhagic cystitis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29190347/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Jandial A et al. BK-HC review (2021) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7871057/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Paediatric BK-HC scoping review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10884191/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BK epidemiology, ECIL", "<span class='warn'>Search summary</span>", "Reviews"],["Grading, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hcystcalc"]], "qc")}
` }
]
});
