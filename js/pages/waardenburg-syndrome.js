/* Waardenburg syndrome — NEW (batch N-428, 22 Dec 2026). Related: hearing-loss, newborn-hearing-screening, hirschsprung-child, albinism, birthmarks, vitiligo, constipation-child, genetic-counselling, hydrocephalus-child, sudden-sensorineural-hearing-loss. Sources (search summaries): StatPearls Waardenburg syndrome NBK560879 (four types, gene list, type 4 with aganglionic megacolon, type 4A EDNRB); MedlinePlus Genetics (features, type 1 vs 2 by canthal spacing, hearing loss commoner in type 2, relative frequencies); GeneReviews NBK1531; NORD; Waardenburg syndrome review (PubMed 9279758); UCT repository. Prevalence and share of congenital deafness, inheritance, neural crest mechanism, full feature list, type 1 diagnostic criteria, investigations, cochlear implant outcomes, counselling and prognosis recalled, marked. Calculator: wscalc. */
registerPage({
id: "waardenburg-syndrome",
title: "Waardenburg syndrome",
subtitle: "Reviews (via search summary): four types; type 1 from PAX3 variants, type 2 involving MITF, type 3 the rare form with limb involvement, type 4 linked to SOX10, EDN3 or EDNRB; EDN3, EDNRB, MITF, PAX3, SNAI2 and SOX10 variants can all cause it; type 4 combines the classic pigmentary abnormalities and sensorineural hearing loss with aganglionic megacolon (Hirschsprung disease), with type 4A from EDNRB variants; common features — white forelock, heterochromia, leukoderma and, in some types, dystopia canthorum; types 1 and 2 are told apart mainly by the canthal feature (type 1 almost always has widely spaced inner canthi, type 2 does not); hearing loss occurs more often in type 2; types 1 and 2 are the commonest, types 3 and 4 rare; management guidance was not retrieved. Recalled: about 1 in 40,000, and roughly 2–5% of congenital deafness; autosomal dominant for types 1, 2 and 3 (type 4 may be dominant or recessive); caused by failure of neural crest-derived melanocyte migration, which also affects the stria vascularis of the cochlea, iris, skin, hair and enteric ganglia; features — congenital sensorineural hearing loss (unilateral or bilateral, non-progressive), white forelock or early greying, patches of depigmented skin, brilliant blue or heterochromic irides, broad nasal root, synophrys, medial eyebrow flare; type 3 (Klein–Waardenburg) adds upper limb contractures and hypoplasia; diagnostic criteria for type 1 need 2 major or 1 major plus 2 minor criteria (major — congenital sensorineural hearing loss, iris pigmentary abnormality, hair hypopigmentation, dystopia canthorum, affected first-degree relative); investigation — newborn hearing screening and formal audiometry, ophthalmology, contrast enema or rectal biopsy if constipation suggests Hirschsprung disease, genetic testing; management — early hearing aids or cochlear implant (results are generally good), speech and language therapy, educational support, surgery for Hirschsprung disease, sun protection for depigmented skin, genetic counselling (50% risk for children in dominant forms), no effect on intelligence or life expectancy except from Hirschsprung complications.",
age: "Newborns and children (lifelong)", specs: ["ent","paeds","derm"],
keywords: ["waardenburg syndrome","white forelock deafness","different coloured eyes deafness","heterochromia iridis child","deaf child white patch skin","pax3 mitf sox10","klein waardenburg","deafness with hirschsprung"],
related: ["hearing-loss","newborn-hearing-screening","hirschsprung-child","albinism","birthmarks","vitiligo","constipation-child","genetic-counselling","hydrocephalus-child","sudden-sensorineural-hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A deaf child with a white forelock, patches of pale skin, or one brilliant blue or two differently coloured eyes has Waardenburg syndrome — failure of neural crest melanocytes to reach the inner ear, iris and skin; type 1 (PAX3) has widely spaced inner canthi while type 2 (MITF) does not and is deaf more often, and type 4 (SOX10, EDN3, EDNRB) adds Hirschsprung disease, so ask about neonatal constipation; hearing aids or a cochlear implant fitted early give good results, and each child of an affected parent has a 1 in 2 risk.${r(1,2)}</p>
<div class="glance">
<div><h4>Hair</h4><p>White forelock.</p></div>
<div><h4>Eyes</h4><p>Blue/heterochromia.</p></div>
<div><h4>Ears</h4><p>Congenital deafness.</p></div>
<div><h4>Type 1</h4><p>Wide canthi.</p></div>
<div><h4>Type 4</h4><p>Hirschsprung.</p></div>
<div><h4>Act</h4><p>Implant early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, every newborn with a white forelock, unusual eye colour or a depigmented patch should have formal hearing assessment, not just the screening test, and any delay in passing meconium or severe constipation should prompt assessment for Hirschsprung disease at JDWNRH. Early hearing aids and speech therapy change the outcome ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 40,000 and some 2–5% of congenital deafness (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transcription factor defects stop neural crest-derived melanocytes populating the cochlear stria vascularis, iris, skin and hair — and, in type 4, stop enteric ganglion cells reaching the distal bowel.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact diagnostic criteria and frequency of each feature.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Congenital sensorineural hearing loss (often non-progressive).</li><li>White forelock, early greying, depigmented patches.</li><li>Blue or heterochromic irides, broad nasal root, synophrys; limb changes in type 3.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Vitiligo", "Acquired, progressive, normal hearing"],["Piebaldism", "White forelock and patches, KIT, normal hearing"],["Albinism", "Generalised, nystagmus, poor vision"],["Usher syndrome", "Deafness with retinitis pigmentosa"],["Tietz syndrome", "Generalised hypopigmentation, profound deafness, MITF"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Audiometry (and ABR in infants); newborn hearing screening.</li><li>Ophthalmology assessment.</li><li>Contrast enema or rectal biopsy if bowel symptoms; genetic testing.</li></ul>
` },

{ id: "staging", title: "Waardenburg tool", html: `
<p>Tick the features present: the tool applies the criteria and suggests the type.</p>
<div class="calc" data-calc="wscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early hearing aids; cochlear implant for severe to profound loss.${r(1,2)}</li><li>Speech and language therapy, educational support.</li><li>Surgery for Hirschsprung disease.</li><li>Sun protection for depigmented skin; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment for the syndrome itself.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: hearing and bowel assessment before discharge.</li><li>Parents: examine for subtle signs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn not passing meconium", "Urgent Hirschsprung work-up"],["Unilateral deafness", "Still needs support and monitoring"],["Parent wants prenatal testing", "Genetic counselling, known family variant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Language delay if deafness untreated; enterocolitis in Hirschsprung disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual audiology; developmental and school review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Deaf child with pigment changes", [F.s("Audiometry, eye examination, bowel history"), F.a, F.d("Constipation or delayed meconium?"), F.b([["Yes", F.e("Type 4: assess for Hirschsprung disease")], ["No", F.e("Type 1 or 2 by canthal spacing; genetic testing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Passing the screen and stopping", "Mild loss missed", "Formal audiometry"],["Ignoring constipation", "Enterocolitis", "Ask about meconium and stooling"],["Calling the pale patch vitiligo", "Missed syndrome", "Congenital and stable, with deafness"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic hair sign?", "White forelock.")}
${qa("Intern/MO", "What separates type 1 from type 2?", "Dystopia canthorum (widely spaced inner canthi).")}
${qa("Specialist", "Which type has Hirschsprung disease?", "Type 4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Waardenburg syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK560879/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Waardenburg syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/waardenburg-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, genes, type 4 with Hirschsprung, canthal feature", "<span class='warn'>Search summary</span>", "StatPearls/MedlinePlus"],["Prevalence, criteria, investigations, implant outcomes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wscalc"]], "qc")}
` }
]
});
