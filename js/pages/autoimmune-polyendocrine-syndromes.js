/* Autoimmune polyendocrine syndromes (APS-1 and APS-2) — NEW (batch N-175, 22 Dec 2026). Related: adrenal-insufficiency, thyroid-adult, dm-adult, calcium-adult, pseudohypoparathyroidism, oral-candidiasis, vitiligo, anaemia-adult, coeliac-malabsorption, primary-immunodeficiency. Sources (search summaries): Ferré EMN, et al. Frontiers in Pediatrics 2021 (APECED): AIRE loss-of-function, usually autosomal recessive (dominant with incomplete penetrance described); classic triad chronic mucocutaneous candidiasis, hypoparathyroidism, adrenal insufficiency; also hypothyroidism, T1DM, autoimmune gastritis/pernicious anaemia, hepatitis, enamel hypoplasia, keratitis; marked phenotypic variability even in siblings; non-endocrine features allow earlier diagnosis. JCI Insight expanded criteria and screening schema. Nature Rev Endocrinol 2010 (Kahaly): APS-2 most frequent; components develop years to decades apart. Diagnostic criteria (2 of 3 for APS-1), anti-interferon antibodies, APS-2 HLA-DR3/DR4, female predominance, screening intervals, thyroxine-before-steroid danger, IPEX recalled, marked. Calculator: apscheck. */
registerPage({
id: "autoimmune-polyendocrine-syndromes",
title: "Autoimmune polyendocrine syndromes (APS-1 and APS-2)",
subtitle: "Autoimmune polyendocrine syndromes are clusters of autoimmune gland failure. APS-1 (APECED) is a rare autosomal recessive disease caused by AIRE gene variants. It begins in childhood with chronic mucocutaneous candidiasis, hypoparathyroidism and Addison disease. APS-2 is far more common and presents in adults with Addison disease plus autoimmune thyroid disease and/or type 1 diabetes. A patient with one autoimmune endocrinopathy needs periodic screening for the others. Unrecognised Addison disease can be fatal.",
age: "Children (APS-1); adults 20–40 years (APS-2)", specs: ["endo","paeds","medicine"],
keywords: ["autoimmune polyendocrine syndrome","autoimmune polyglandular syndrome","APS-1","APECED","AIRE gene","APS-2","Schmidt syndrome","Carpenter syndrome","Addison thyroid diabetes","chronic mucocutaneous candidiasis hypoparathyroidism","IPEX"],
related: ["adrenal-insufficiency","thyroid-adult","dm-adult","calcium-adult","pseudohypoparathyroidism","oral-candidiasis","vitiligo","anaemia-adult","coeliac-malabsorption","primary-immunodeficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">APS-1 triad: candidiasis, hypoparathyroidism, Addison disease (AIRE);${r(1)} APS-2 is commoner, with components appearing years to decades apart;${r(3)} screen for the next gland.</p>
<div class="glance">
<div><h4>APS-1</h4><p>Child, AIRE.</p></div>
<div><h4>Triad</h4><p>Candida, PTH, adrenal.</p></div>
<div><h4>APS-2</h4><p>Adult, Addison +.</p></div>
<div><h4>Also</h4><p>Thyroid, T1DM.</p></div>
<div><h4>Danger</h4><p>Hidden Addison.</p></div>
<div><h4>Screen</h4><p>Periodic tests.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hydrocortisone and fludrocortisone supply must be secured before diagnosis is labelled; an emergency steroid card and sick-day rules are essential in remote districts ${LB.loc()}. Morning cortisol is available at JDWNRH; ACTH and autoantibodies may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>APS-1 is rare (more common in Finns, Sardinians, Iranian Jews); APS-2 affects ~1 in 1000–20 000, female-predominant, HLA-DR3/DR4-associated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Types", html: `
${tbl(["Type", "Components", "Genetics"], [["APS-1 (APECED)", "Candidiasis, hypoparathyroidism, Addison; plus gonadal failure, hepatitis, gastritis, alopecia, vitiligo, enamel hypoplasia, keratitis", "AIRE, autosomal recessive"],["APS-2", "Addison + autoimmune thyroid (Schmidt) and/or T1DM (Carpenter); vitiligo, coeliac, pernicious anaemia", "Polygenic, HLA"],["APS-3 (in some schemes)", "Autoimmune thyroid + other autoimmunity, no Addison", "Polygenic"],["IPEX", "Neonatal diabetes, enteropathy, eczema (boys)", "FOXP3, X-linked"]])}
<p>${r(1,3)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification of APS-3/4 varies; expanded APECED criteria include non-endocrine features.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, weight loss, pigmentation, hypotension (Addison); tetany, seizures (hypoparathyroidism); recurrent oral/nail candidiasis; hypothyroid or diabetes symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Isolated endocrinopathies, TB adrenalitis, DiGeorge (hypoparathyroidism + immunodeficiency), HIV-related candidiasis, CMC from STAT1/IL-17 defects.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>9am cortisol, ACTH, renin, Synacthen; 21-hydroxylase antibodies.</li><li>Calcium, PTH, magnesium; TSH, fT4, TPO antibodies; HbA1c, GAD antibodies.</li><li>B12, coeliac serology, LFT, FBC; gonadal function.</li><li>AIRE genetic testing (suspected APS-1), anti-interferon-ω antibodies ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "APS checker", html: `
<p>Tick known conditions: the tool suggests type and screening.</p>
<div class="calc" data-calc="apscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Replace each deficiency: hydrocortisone + fludrocortisone; calcium and activated vitamin D; thyroxine; insulin.</li><li><b>Start glucocorticoid before thyroxine</b> if adrenal insufficiency coexists (thyroxine can precipitate crisis).</li><li>Antifungals for candidiasis (long-term; risk of oral cancer in APS-1).</li><li>Steroid emergency card, sick-day rules; screen family (APS-1 siblings; APS-2 first-degree relatives).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("hydrocortisone_iv")} (crisis); ${dr("thyroxine")}; ${dr("calcitriol")}; ${dr("calcium_carbonate")}; ${dr("fluconazole")}; ${dr("vitamin_b12")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with chronic candidiasis: check calcium and cortisol.</li><li>Pregnancy: adjust thyroxine and hydrocortisone; stress dosing at delivery.</li><li>T1DM with recurrent hypoglycaemia and falling insulin needs: think Addison.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with oral thrush and hypocalcaemic seizure", "APS-1 — cortisol, AIRE testing"],["Hypothyroid started on thyroxine then collapses", "Unmasked Addison — IV hydrocortisone"],["T1DM with unexplained hypoglycaemia", "Check cortisol, coeliac serology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, hypocalcaemic seizures, oral/oesophageal cancer (APS-1), hepatitis, infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual screening of autoantibodies and gland function (APS-1 every 6–12 months) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("One autoimmune endocrinopathy", [F.s("Ask about candidiasis, other glands"), F.a, F.d("Second autoimmune gland disease?"), F.b([["Yes", F.e("APS — replace (steroid first), screen all glands, family")], ["No", F.e("Periodic screening (cortisol, TSH, HbA1c, B12)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thyroxine before hydrocortisone", "Adrenal crisis", "Exclude Addison"],["Ignoring chronic thrush in a child", "Missed APS-1", "Check calcium/cortisol"],["No steroid card", "Fatal crisis", "Card + sick-day rules"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "APS-1 triad?", "Chronic mucocutaneous candidiasis, hypoparathyroidism, Addison disease.")}
${qa("Intern/MO", "Gene in APS-1?", "AIRE.")}
${qa("Specialist", "Order of replacement in Addison + hypothyroidism?", "Glucocorticoid first, then thyroxine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ferré EMN, et al. APECED: clinical features. Front Pediatr 2021 (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fped.2021.723532/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-2">Expanded diagnostic criteria for APECED. JCI Insight (via search summary). <a href="https://insight.jci.org/articles/view/203021/figure/2" target="_blank" rel="noopener">JCI Insight</a></li>
<li id="ref-3">Kahaly GJ, et al. Autoimmune polyglandular syndromes. Nat Rev Endocrinol 2010 (via search summary). <a href="https://www.nature.com/articles/nrendo.2010.40" target="_blank" rel="noopener">Nature Rev Endocrinol</a></li>
<li id="ref-4">NHS Genomics Education. APS type 1 (via search summary). <a href="https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/autoimmune-polyendocrine-syndrome-type-1/" target="_blank" rel="noopener">HEE Genomics</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["APS-1 triad, AIRE, variability, APS-2 frequency", "<span class='warn'>Search summary</span>", "Frontiers/Nature"],["Criteria, screening intervals, steroid-first rule", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "apscheck"]], "qc")}
` }
]
});
