/* Common variable immunodeficiency (CVID) — NEW (batch N-377, 22 Dec 2026). Related: primary-immunodeficiency, secondary-hypogammaglobulinaemia, bronchiectasis-adult, giardiasis, itp, chronic-diarrhoea-adult, sarcoidosis, non-hodgkin-lymphoma, lymphadenopathy-child, splenomegaly-approach. Sources (search summaries): ICON consensus criteria (via reviews PMC4869529, PMC8222108 — IgG < 2 SD, low IgA/IgM, poor vaccine response, age > 4, exclusion of secondary causes); ESID/PAGID 1999 criteria; MSD Manual CVID; review on non-infectious complications and survival; lifelong Ig replacement standard. Clinical features, secondary causes, IVIG dose/trough, prophylaxis, vaccines recalled, marked. Calculator: cvidcalc. */
registerPage({
id: "cvid",
title: "Common variable immunodeficiency (CVID)",
subtitle: "ICON consensus (via search summary): IgG more than 2 SD below age reference on repeat tests > 3 weeks apart, plus low IgA or IgM, poor vaccine responses, age > 4 years, and no secondary cause; some require low IgA in all; lifelong immunoglobulin replacement (IV or subcutaneous) is standard care; patients with non-infectious complications (autoimmunity, lymphoproliferation) have worse survival despite replacement (reviews PMC4869529, PMC8222108, MSD). Recalled: commonest symptomatic primary antibody deficiency; onset often 20–40 years; recurrent sinusitis, otitis, pneumonia (encapsulated bacteria), bronchiectasis, giardiasis/chronic diarrhoea, autoimmune cytopenias (ITP, AIHA), granulomatous disease, splenomegaly, lymphoma and gastric cancer risk; exclude secondary causes (drugs — rituximab, steroids, antiepileptics; protein loss; CLL/lymphoma/myeloma); IVIG 0.4–0.6 g/kg every 3–4 weeks aiming trough > 7–8 g/L (higher if bronchiectasis); prompt antibiotics, prophylaxis if breakthrough; avoid live vaccines; CT chest baseline;",
age: "Adolescents and adults (diagnosed after age 4)", specs: ["medicine","id","resp"],
keywords: ["common variable immunodeficiency","CVID","hypogammaglobulinaemia","low IgG","antibody deficiency","recurrent chest infections adult","immunoglobulin replacement","IVIG","SCIG","recurrent sinusitis immunodeficiency","granulomatous lymphocytic interstitial lung disease"],
related: ["primary-immunodeficiency","secondary-hypogammaglobulinaemia","bronchiectasis-adult","giardiasis","itp","chronic-diarrhoea-adult","sarcoidosis","non-hodgkin-lymphoma","lymphadenopathy-child","splenomegaly-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult or teenager with repeated sinus, ear and chest infections, bronchiectasis, chronic diarrhoea (often Giardia) or autoimmune low platelets may have common variable immunodeficiency — low IgG with low IgA or IgM and poor responses to vaccines, after excluding drugs, protein loss and blood cancers; treatment is lifelong immunoglobulin replacement (about 0.4–0.6 g/kg every 3–4 weeks IV, or weekly under the skin), quick antibiotics for infections, and monitoring for lung disease, autoimmunity and lymphoma.${r(1,2)}</p>
<div class="glance">
<div><h4>Infections</h4><p>Sinus, chest.</p></div>
<div><h4>Labs</h4><p>Low IgG + IgA/IgM.</p></div>
<div><h4>Vaccines</h4><p>Poor response.</p></div>
<div><h4>Exclude</h4><p>Secondary causes.</p></div>
<div><h4>Treat</h4><p>Ig replacement.</p></div>
<div><h4>Watch</h4><p>Lymphoma, lungs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, immunoglobulin is expensive and may require special procurement; check serum immunoglobulins in adults with recurrent pneumonia or bronchiectasis without a cause, and refer for immunology input abroad if needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 25,000–50,000; diagnosis often delayed 5–10 years (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of B-cell differentiation into plasma cells; genetic causes in a minority; immune dysregulation drives autoimmunity and granulomas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether low IgA is required for diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Recurrent bacterial respiratory infections, bronchiectasis.</li><li>Diarrhoea, malabsorption, weight loss.</li><li>ITP/AIHA, granulomas (lung, liver, skin), splenomegaly, lymphadenopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Secondary hypogammaglobulinaemia (rituximab, steroids, antiepileptics, nephrotic syndrome, protein-losing enteropathy, CLL, myeloma), XLA, CID, HIV.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>IgG, IgA, IgM (repeat); vaccine responses (tetanus, pneumococcal).</li><li>Lymphocyte subsets; protein electrophoresis; HIV; urine protein.</li><li>CT chest; lung function; stool for Giardia.</li></ul>
` },

{ id: "staging", title: "CVID tool", html: `
<p>Enter levels and features: the tool checks criteria and dosing.</p>
<div class="calc" data-calc="cvidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Ig replacement 0.4–0.6 g/kg/4 weeks; adjust to trough and infection rate.${r(1,2)}</li><li>Treat infections promptly; prophylactic antibiotics if breakthrough.</li><li>Airway clearance for bronchiectasis.</li><li>Immunosuppressants for granulomatous/autoimmune complications (specialist).</li><li>Inactivated vaccines only (no live vaccines).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")}; ${dr("azithromycin")} prophylaxis; ${dr("amoxicillin")} for exacerbations; ${dr("cotrimoxazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: continue Ig (higher doses).</li><li>Children &lt; 4: diagnosis deferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third pneumonia in 2 years, age 30", "Check immunoglobulins"],["IgG 3 g/L on rituximab", "Secondary hypogammaglobulinaemia"],["CVID with new lung nodules", "GLILD vs lymphoma — CT, biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bronchiectasis, lymphoma, gastric cancer, liver disease, autoimmune cytopenias, GLILD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Trough IgG every 3–6 months; yearly lung function, FBC, LFT; CT as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent infections", [F.s("IgG, IgA, IgM"), F.a, F.d("Low IgG + low IgA/IgM, poor vaccine response?"), F.b([["Yes", F.e("Exclude secondary; Ig replacement")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking Ig in bronchiectasis", "Missed CVID", "Check Ig"],["Live vaccines", "Disseminated infection", "Avoid"],["Labelling secondary causes as CVID", "Wrong treatment", "Exclude drugs, protein loss"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key lab finding?", "Low IgG with low IgA or IgM.")}
${qa("Intern/MO", "Standard treatment?", "Lifelong immunoglobulin replacement.")}
${qa("Specialist", "Main non-infective complications?", "Autoimmunity, granulomas, lymphoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CVID diagnostic criteria review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8222108/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual — CVID (via search summary). <a href="https://merckmanuals.com/professional/immunology-allergic-disorders/immunodeficiency-disorders/common-variable-immunodeficiency-cvid" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, Ig replacement, complications", "<span class='warn'>Search summary</span>", "ICON, reviews"],["Dose, trough, features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cvidcalc"]], "qc")}
` }
]
});
