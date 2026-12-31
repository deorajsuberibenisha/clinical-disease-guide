/* Wiskott–Aldrich syndrome — NEW (batch N-392, 22 Dec 2026). Related: primary-immunodeficiency, itp, eczema, thrombocytopenia-approach, neonatal-thrombocytopenia, chronic-granulomatous-disease, non-hodgkin-lymphoma, iga-nephropathy, rectal-bleeding-child, otitis-child. Sources (search summaries): J Blood Med review (JBM.S232650 — triad, autoimmunity, malignancy, HSCT primary cure); PMC4012343 (HSCT and gene therapy, conditioning advances); PubMed 16264326, 18043243, 19351959, 20008191 reviews; PMC9433875. Presentation details, MPV, immunoglobulin pattern, organisms, supportive care, splenectomy and vaccine advice recalled, marked. Calculator: wascalc. */
registerPage({
id: "wiskott-aldrich-syndrome",
title: "Wiskott–Aldrich syndrome",
subtitle: "Reviews (via search summary): X-linked disorder of the WAS gene — congenital thrombocytopenia with small platelets, eczema, recurrent infections, higher risk of autoimmunity and malignancy; allogeneic haematopoietic stem cell transplant is the main cure (better with reduced-intensity conditioning and HLA matching) — \"lethal syndrome turned curable\"; autologous lentiviral gene therapy is an option when no donor; WASp expressed only in blood-forming cells. Recalled: boys; bleeding from birth (petechiae, bloody diarrhoea, bleeding after circumcision, intracranial haemorrhage); mean platelet volume low (under 7 fL) — distinguishes from ITP (large platelets); eczema; infections — encapsulated bacteria (otitis, pneumonia, meningitis), later viral and opportunistic (PJP); low IgM, high IgA/IgE, poor polysaccharide antibody responses; autoimmune haemolytic anaemia, vasculitis, IgA nephropathy; lymphoma (EBV); X-linked thrombocytopenia milder variant; diagnosis — blood film/MPV, WASP flow cytometry, WAS gene sequencing; supportive — co-trimoxazole PJP prophylaxis, IVIG, irradiated CMV-negative blood products, platelet transfusion for bleeding, avoid aspirin/NSAIDs, eczema care; splenectomy raises platelets but increases sepsis risk; avoid live vaccines; carrier mothers normal.",
age: "Infant boys (presents in first months of life)", specs: ["paeds","id","onc"],
keywords: ["wiskott aldrich syndrome","was syndrome","eczema thrombocytopenia immunodeficiency","small platelets boy","x-linked thrombocytopenia","microthrombocytopenia","low mpv thrombocytopenia","bleeding eczema infections boy","wasp"],
related: ["primary-immunodeficiency","itp","eczema","thrombocytopenia-approach","neonatal-thrombocytopenia","chronic-granulomatous-disease","non-hodgkin-lymphoma","iga-nephropathy","rectal-bleeding-child","otitis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby boy with bleeding (petechiae, bloody stools), eczema and repeated ear or chest infections, whose platelets are low and unusually small, has Wiskott–Aldrich syndrome until proven otherwise; confirm with platelet size, WASP protein testing and genetics, prevent bleeding and infection (co-trimoxazole, immunoglobulin, no aspirin), and refer early for stem cell transplant, which cures it — gene therapy is an option when no donor is found.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Bleeding, eczema, infection.</p></div>
<div><h4>Platelets</h4><p>Low and small.</p></div>
<div><h4>Who</h4><p>Boys (X-linked).</p></div>
<div><h4>Test</h4><p>WASP, gene.</p></div>
<div><h4>Support</h4><p>IVIG, co-trimoxazole.</p></div>
<div><h4>Cure</h4><p>Stem cell transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a boy with eczema and low platelets should not be treated simply as ITP; look at platelet size on the blood film and refer to the paediatricians at JDWNRH; ${dr("cotrimoxazole")} and ${dr("ivig")} can be started there, while genetic testing and transplant need referral abroad through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–10 per million male births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutations in WAS (X chromosome) reduce WAS protein, which organises the actin cytoskeleton in blood cells; platelets are small and short-lived; T, B, NK and regulatory cells move and signal poorly, causing immunodeficiency and autoimmunity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Gene therapy versus matched-donor transplant: transplant remains standard; gene therapy is reserved mainly for children without a suitable donor.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bleeding from early infancy: petechiae, bruising, bloody diarrhoea, prolonged bleeding after circumcision; intracranial bleeding.</li><li>Eczema (often severe, infected).</li><li>Infections: otitis, sinusitis, pneumonia, meningitis, sepsis; later viral and Pneumocystis.</li><li>Autoimmunity: haemolytic anaemia, vasculitis, arthritis, kidney disease; lymphoma risk rises with age.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Immune thrombocytopenia (ITP)", "Large platelets, no eczema/infections"],["X-linked thrombocytopenia", "Same gene, mild — thrombocytopenia only"],["Hyper-IgE syndrome", "Eczema, abscesses, normal platelets"],["Neonatal alloimmune thrombocytopenia", "First days of life, improves"],["Atopic eczema alone", "Normal platelets"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full blood count and film: low platelets with low mean platelet volume (under about 7 fL).</li><li>Immunoglobulins (low IgM, raised IgA and IgE), vaccine responses, lymphocyte subsets.</li><li>WASP flow cytometry; WAS gene sequencing; carrier testing of mother.</li><li>HLA typing of patient and siblings early.</li></ul>
` },

{ id: "staging", title: "WAS tool", html: `
<p>Enter weight and findings: the tool flags features and supportive doses.</p>
<div class="calc" data-calc="wascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer early for allogeneic stem cell transplant (best results before age 5 with a matched donor).${r(1,2)}</li><li>Infection prevention: ${dr("cotrimoxazole")} Pneumocystis prophylaxis; ${dr("ivig")} replacement (about 0.4–0.6 g/kg every 3–4 weeks).</li><li>Bleeding: platelet transfusion for active bleeding or before surgery; irradiated, CMV-safe blood products.</li><li>Eczema care: emollients, topical steroids, treat skin infection.</li><li>Avoid aspirin, NSAIDs, IM injections; no live vaccines.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Splenectomy raises the platelet count but greatly increases sepsis risk (lifelong antibiotics needed) — specialist decision only; treat autoimmune complications with specialist immunosuppression.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Carrier mothers: usually healthy; genetic counselling for future pregnancies.</li><li>Older boys/adults (untransplanted): lymphoma surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant with bloody stools and platelets 20 × 10⁹/L", "Check MPV, consider WAS, platelets if bleeding"],["Head injury in a WAS child", "Urgent CT, platelet transfusion"],["No matched donor", "Discuss haploidentical transplant or gene therapy centres"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intracranial haemorrhage, overwhelming infection, autoimmune disease, lymphoma (often EBV-related), transplant complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist review every 1–3 months: blood count, immunoglobulin troughs, growth, autoimmunity screen.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with low platelets ± eczema", [F.s("Blood film, MPV"), F.a, F.d("Small platelets?"), F.b([["Yes", F.e("WASP/gene test, immunology, HSCT referral")], ["No", F.e("Consider ITP or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as ITP", "Wrong treatment, delayed transplant", "Check platelet size"],["Giving live vaccines", "Disseminated infection", "Avoid until immune reconstitution"],["Routine splenectomy", "Fatal sepsis", "Specialist only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Thrombocytopenia with small platelets, eczema, recurrent infections.")}
${qa("Intern/MO", "Platelet feature separating WAS from ITP?", "Small platelets (low MPV).")}
${qa("Specialist", "Curative treatment?", "Allogeneic stem cell transplant (or gene therapy).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wiskott–Aldrich syndrome review, J Blood Med (via search summary). <a href="https://www.tandfonline.com/doi/abs/10.2147/JBM.S232650" target="_blank" rel="noopener">T&amp;F</a></li>
<li id="ref-2">HSCT and gene therapy in Wiskott–Aldrich syndrome (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4012343" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, HSCT, gene therapy", "<span class='warn'>Search summary</span>", "Reviews"],["MPV, immunoglobulins, supportive doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wascalc"]], "qc")}
` }
]
});
