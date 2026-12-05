/* Myelodysplastic syndromes (myelodysplastic neoplasms, MDS) — adults (mostly older).
   NEW page (batch N-43, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Myelodysplastic syndromes (Feb 2026, updated Oct 2026: clonal stem-cell
   disorders with cytopenias, dysplasia, hyper- or hypocellular marrow, risk of AML; most diagnosed in their 70s; somatic mutations (often RNA
   splicing genes); risk — age, benzene, radiation, chemotherapy (alkylators, hydroxyurea, topoisomerase inhibitors); subtypes listed in older
   terms — refractory anaemia (blasts ≤ 5%), ring sideroblasts > 15%, multilineage dysplasia, excess blasts 5–9% / 10–19%, isolated del(5q)
   (severe anaemia + thrombocytosis, mainly women, lenalidomide-responsive), CMML/JMML (monocytes > 1 ×10⁹/L), chronic neutrophilic leukaemia;
   transfusion iron overload; hepatosplenomegaly; myelofibrosis; symptoms by cell line — fatigue/pallor, infections/fever, bruising/bleeding;
   exclude autoimmune disease, B12/folate deficiency, aplastic anaemia, PNH, copper deficiency, zinc toxicity, drugs; dysplasia in 10–20% of a
   lineage suggests, cytogenetics/mutations establish; macrocytosis and high RDW; hypogranular neutrophils, pseudo-Pelger-Huët; variable
   platelets; chromosome 5 or 7 abnormalities; treatment for symptomatic patients; transfusions; chelation if lower-risk and ferritin
   > 1000 ng/mL; ESA helps 15–20% (non-transfusion-dependent, low EPO); luspatercept (ring sideroblasts after ESA failure, or ESA-naive
   very low–intermediate risk); imetelstat; azacitidine (≥ 4–6 cycles; median survival 21 months), decitabine (remission up to 43%),
   oral decitabine/cedazuridine; lenalidomide for del(5q); ivosidenib for IDH1; ciclosporin ± ATG for hypoplastic MDS; allogeneic HSCT only
   cure — younger fit, intermediate-2/high risk; IPSS-R (cytogenetics, blasts, Hb, platelets, ANC): median OS ~8 y lowest group, 0.8 y
   highest; 10–30% transform to AML). IPSS-R point table NOT reproduced: NCBI/PMC and cancer.gov were blocked or timed out — not bypassed.
   Bhutan STG / NEML: no MDS section; no hypomethylating agents (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "myelodysplastic-syndromes",
title: "Myelodysplastic Syndromes (MDS)",
subtitle: "An older adult with unexplained macrocytic anaemia or falling counts may have MDS — rule out B12, folate, copper, drugs and alcohol first, then look at the film and marrow; treatment ranges from transfusion to hypomethylating drugs to transplant",
age: "Adult (mostly > 60)", specs: ["medicine", "onc"],
keywords: ["myelodysplastic syndrome", "myelodysplastic syndromes", "myelodysplastic neoplasm", "MDS", "myelodysplasia", "refractory anaemia", "ring sideroblasts", "sideroblastic anaemia", "excess blasts", "del(5q)", "5q minus syndrome", "CMML", "chronic myelomonocytic leukaemia", "macrocytic anaemia elderly", "pancytopenia elderly", "dysplasia", "pseudo-Pelger-Huët", "IPSS-R", "azacitidine", "decitabine", "lenalidomide", "luspatercept", "iron chelation", "transfusion dependence", "therapy-related MDS", "preleukaemia"],
related: ["pancytopenia-aplastic", "anaemia-adult", "leukaemia-lymphoma", "transfusion-adult", "myeloma-adult", "haemolytic-anaemia", "fever-approach"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Older adult (usually 70s) with refractory anaemia — often <b>macrocytic</b> with high RDW — or low neutrophils/platelets; infections, bruising; prior chemotherapy or radiation ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>B12 and folate deficiency, copper deficiency, zinc excess, drugs, alcohol, autoimmune disease, aplastic anaemia, PNH ${r(1)} ${P("anaemia-adult", "Anaemia")}.</p></div>
<div><h4>Confirm</h4><p>Film (hypogranular neutrophils, pseudo-Pelger-Huët) and <b>bone marrow</b> with cytogenetics and mutation testing ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Lower risk: transfusion, ESA, chelation, luspatercept, lenalidomide for del(5q). Higher risk: azacitidine/decitabine; transplant is the only cure ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section; hypomethylating agents and lenalidomide are not on the NEML 2025 ${r(2)}. Bone marrow examination is done at the national referral hospital; cytogenetics and mutation panels need referral abroad ${LB.exp("BHUTAN MARROW / CYTOGENETICS ACCESS")}. Before referral, check B12, folate, reticulocytes and the film ${LB.loc()} ${P("pancytopenia-aplastic", "Pancytopenia")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>MDS are clonal stem-cell disorders: the marrow is busy (or sometimes empty) but production is ineffective and dysplastic, so blood counts fall. Risk rises with age and after benzene, radiation or chemotherapy (alkylating agents, topoisomerase inhibitors, hydroxyurea). About 10–30% transform to acute myeloid leukaemia ${r(1)} ${P("leukaemia-lymphoma", "Leukaemia")}.</p>
${tbl(["Subgroup (as described by Merck)", "Key features"], [
["Refractory anaemia", "Anaemia, low reticulocytes, blasts ≤ 5% " + r(1)],
["With ring sideroblasts", "Ring sideroblasts &gt; 15% of marrow nucleated cells " + r(1)],
["Multilineage dysplasia", "More than one cell line affected " + r(1)],
["Excess blasts", "Blasts 5–9% or 10–19% — higher AML risk " + r(1)],
["Isolated del(5q)", "Mainly women; macrocytic anaemia with high platelets; responds to lenalidomide " + r(1)],
["CMML / JMML", "Overlap MDS/MPN; monocytes &gt; 1 × 10⁹/L " + r(1)]
])}
<p>Newer WHO and ICC classifications rename these groups using genetics; check the current scheme used by your laboratory ${LB.exp("WHO 2022 / ICC 2022 MDS CLASSIFICATION")}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Acquired mutations (often in RNA-splicing genes) and chromosome changes (frequently 5 or 7) give one stem-cell clone a growth advantage. Its progeny die in the marrow before maturing (ineffective haematopoiesis), causing cytopenias despite a cellular marrow. Transfusions and increased gut iron absorption lead to iron overload. The clone can acquire further mutations and become AML; marrow fibrosis may develop ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Classification", "Older morphology names vs WHO 2022/ICC genetics-based names " + LB.exp("CLASSIFICATION")],
["Iron chelation", "Suggested for lower-risk MDS with ferritin &gt; 1000 ng/mL; benefit in older patients debated " + r(1)],
["When to treat", "Generally only symptomatic patients " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Anaemia (commonest): fatigue, breathlessness, pallor ${r(1)}.</li>
<li>Neutropenia: recurrent fever and infections ${r(1)}.</li>
<li>Thrombocytopenia: bruising, petechiae, nosebleeds, mucosal bleeding ${r(1)}.</li>
<li>Hepatomegaly or splenomegaly in some ${r(1)}.</li>
<li>Often found by chance on a routine blood count ${LB.exp("INCIDENTAL DETECTION")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "How to separate"], [
["B12 or folate deficiency", "Low levels, response to replacement " + r(1) + " " + P("anaemia-adult", "Anaemia")],
["Copper deficiency / zinc toxicity", "Bariatric surgery, zinc supplements; serum copper " + r(1)],
["Medication effects", "Methotrexate, azathioprine, chemotherapy " + r(1) + "; alcohol macrocytosis " + LB.exp("ALCOHOL MACROCYTOSIS")],
["Aplastic anaemia, PNH", "Empty marrow without dysplasia; PNH flow cytometry " + r(1) + " " + P("pancytopenia-aplastic", "Aplastic")],
["Acute myeloid leukaemia", "Blasts ≥ 20% " + LB.exp("AML BLAST THRESHOLD")],
["Autoimmune disorders", "Clinical context, autoantibodies " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC with MCV and RDW, reticulocytes, <b>blood film</b> ${r(1)}.</li>
<li>B12, folate, ferritin, copper, zinc (if supplements), renal and liver tests; medication history ${r(1)}.</li>
<li><b>Bone marrow aspirate and trephine</b>: dysplasia in 10–20% of a lineage, blast %, ring sideroblasts (iron stain), cellularity ${r(1)}.</li>
<li><b>Cytogenetics and mutation testing</b> — establish the diagnosis and risk (IPSS-R uses cytogenetics, blast %, Hb, platelets, neutrophils) ${r(1)}.</li>
<li>Serum erythropoietin before ESA; ferritin if transfused ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "MDS work-up and treatment helper", html: `<div class="calc" data-calc="mdsplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Supportive (most patients)</h4>
<ul>
<li>Red cell and platelet transfusions for symptoms ${r(1)} ${P("transfusion-adult", "Transfusion")}.</li>
<li>Iron chelation for lower-risk MDS with ferritin &gt; 1000 ng/mL ${r(1)} ${dr("desferrioxamine")}.</li>
<li>ESA (erythropoietin) — helps 15–20%, mainly if not transfusion-dependent and serum EPO is low ${r(1)} ${dr("epoetin")}.</li>
<li>Treat infections promptly; febrile neutropenia is an emergency ${P("fever-approach", "Fever")}.</li>
</ul>
<h4>Disease-directed</h4>
<ul>
<li><b>Lower risk:</b> luspatercept (ring sideroblasts after ESA failure, or ESA-naive transfusion-needing very low–intermediate risk); lenalidomide for del(5q); imetelstat for transfusion-dependent cases; ciclosporin ± ATG for hypoplastic MDS ${r(1)}.</li>
<li><b>Higher risk:</b> azacitidine (at least 4–6 cycles, continue while benefiting; median survival 21 months) or decitabine (IV or oral with cedazuridine); ivosidenib for IDH1-mutated relapse ${r(1)}.</li>
<li><b>Allogeneic stem cell transplant</b> — the only cure; for younger, fit patients with higher-risk disease ${r(1)}.</li>
<li>AML transformation: treat as AML ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("epoetin"), "Anaemia, low EPO, not transfusion-dependent " + r(1)],
[dr("desferrioxamine"), "Iron overload, lower-risk MDS " + r(1)],
[dr("folic_acid"), "Only if folate deficient " + LB.exp("FOLATE IN MDS")],
["Azacitidine / decitabine", "Higher-risk MDS " + r(1)],
["Lenalidomide", "del(5q) " + r(1)],
["Luspatercept", "Anaemia in lower-risk MDS " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Very old or frail:</b> supportive care and quality of life may be the main goal ${r(1)}.</li>
<li><b>After chemotherapy or radiotherapy:</b> therapy-related MDS — usually higher risk ${r(1)} ${LB.exp("THERAPY-RELATED MDS PROGNOSIS")}.</li>
<li><b>Children:</b> rare; JMML is a distinct overlap disorder ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["75-year-old, MCV 108, B12 normal, no alcohol", "Film, reticulocytes, copper; refer for marrow " + r(1)],
["Transfusion every 3 weeks, ferritin 2400", "Lower-risk? discuss chelation " + r(1)],
["Woman with macrocytic anaemia and platelets 600", "Think del(5q) — cytogenetics; lenalidomide-responsive " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Infections, bleeding, transfusion iron overload, myelofibrosis and transformation to AML (10–30%). Median overall survival is about 8 years in the lowest IPSS-R group and 0.8 years in the highest ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>FBC at intervals set by risk; ferritin if transfused; repeat marrow if counts change or blasts appear ${r(1)} ${LB.exp("MDS MONITORING INTERVALS")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unexplained cytopenia(s), older adult", [F.s("Film · retic · B12/folate · copper · drugs · alcohol · HIV"), F.a, F.d("Reversible cause found?"), F.a, F.b([["Yes", F.s("Treat; recheck counts")], ["No", F.s("Bone marrow + cytogenetics + mutations")]]), F.a, F.b([["Lower risk", F.s("Transfusion, ESA, chelation, luspatercept, lenalidomide (del5q)")], ["Higher risk", F.s("Azacitidine/decitabine; transplant if fit")]]), F.e("Watch for AML transformation")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling macrocytosis 'just age'", "MDS missed", "Investigate unexplained macrocytosis " + r(1)],
["Marrow before checking B12/folate/copper", "Reversible cause missed", "Exclude first " + r(1)],
["Ignoring ferritin in transfused patients", "Iron overload", "Monitor; chelate if indicated " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest blood picture in MDS?", "Macrocytic anaemia with high RDW.")}
${qa("Intern/MO", "Name three reversible mimics to exclude.", "B12/folate deficiency, copper deficiency, drugs/alcohol.")}
${qa("Registrar", "Drug for MDS with isolated del(5q)?", "Lenalidomide.")}
${qa("Specialist", "Only curative treatment?", "Allogeneic haematopoietic stem cell transplantation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Myelodysplastic syndromes (MDS). Feb 2026 (updated Oct 2026). <a href="https://www.merckmanuals.com/professional/oncology/leukemias/myelodysplastic-syndromes-mds" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 and National Essential Medicines List 2025 — no MDS section.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck MDS", "<span class='pass'>Read</span>", "Updated Oct 2026"], ["IPSS-R point table, WHO 2022/ICC", "<span class='unv'>Not read</span>", "Source sites blocked — not reproduced"], ["Bhutan STG / NEML", "<span class='unv'>No section</span>", "Marked"]], "qc")}` }
]
});
})();
