/* Haemophagocytic lymphohistiocytosis (HLH), including macrophage activation syndrome. NEW disease (batch N-93, 9 Dec 2026). Related: infectious-mononucleosis, sle-adult, jia-child, leukaemia-lymphoma.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: dexamethasone listed; etoposide and anakinra not checked — referral.
   Merck Manual Professional, Hemophagocytic lymphohistiocytosis (read directly 9 Dec 2026: failure of normal NK and cytotoxic T-cell
   controls → excessive cytokines; activated T cells and macrophages attack blood cells; familial (primary) or acquired (secondary) —
   infections (EBV, CMV, others), cancer (leukaemias, lymphomas), immune disorders (SLE, RA, Still's), transplant; usually affects infants
   (familial); features — fever, hepatomegaly, splenomegaly, rash, lymphadenopathy, neurological abnormalities; diagnosis — HLH-associated
   gene or ≥ 5 of 8 HLH-2004 criteria: fever > 38.5 °C > 7 days; spleen > 3 cm below costal margin; cytopenia > 2 lines (Hb < 9 g/dL,
   ANC < 100/µL, platelets < 100 000/µL); triglycerides > 177 mg/dL (2.0 mmol/L) or fibrinogen < 150 mg/dL (1.5 g/L); haemophagocytosis in
   marrow, spleen or nodes; low/absent NK activity; ferritin > 500 ng/mL; soluble CD25 > 2400 U/mL; genes PRF1, RAB27, STX11, STXBP2,
   UNC13D, XLP; treatment — chemotherapy (etoposide + dexamethasone, HLH-2004), cytokine inhibitors (early anakinra in secondary HLH),
   ruxolitinib reported, immune suppression, haematopoietic stem cell transplant for familial/refractory; fatal H1N1 cases reported).
   Second source: none read (1 source). */
registerPage({
id: "haemophagocytic-lymphohistiocytosis",
title: "Haemophagocytic Lymphohistiocytosis (HLH)",
subtitle: "A life-threatening over-reaction of the immune system. Activated immune cells flood the body with inflammatory signals and start eating blood cells. Patients have days of high fever, a big spleen, falling blood counts and a very high ferritin. It can be inherited (mostly babies) or triggered by infections such as EBV, cancers or autoimmune disease. Fast recognition and specialist treatment save lives.",
age: "Infants (familial); any age (acquired)", specs: ["medicine", "paeds", "picu", "onc"],
keywords: ["haemophagocytic lymphohistiocytosis", "hemophagocytic lymphohistiocytosis", "HLH", "macrophage activation syndrome", "MAS", "very high ferritin fever", "HLH-2004 criteria", "EBV HLH", "cytokine storm", "fever splenomegaly cytopenia"],
related: ["infectious-mononucleosis", "sle-adult", "jia-child", "leukaemia-lymphoma"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent high fever, splenomegaly, falling counts in two or more cell lines, ferritin over 500 ng/mL, high triglycerides or low fibrinogen = suspect HLH; diagnosis needs 5 of 8 HLH-2004 criteria or a known HLH gene (Merck).${r(1)} Look for a trigger (EBV, lymphoma, lupus) and involve haematology early — treatment is etoposide and dexamethasone based, with cytokine blockers and transplant for some.</p>
<div class="glance">
<div><h4>Fever</h4><p>&gt; 38.5 °C for &gt; 7 days.</p></div>
<div><h4>Spleen</h4><p>&gt; 3 cm below margin.</p></div>
<div><h4>Counts</h4><p>≥ 2 lines low.</p></div>
<div><h4>Ferritin</h4><p>&gt; 500 ng/mL.</p></div>
<div><h4>Triggers</h4><p>EBV, CMV, lymphoma, SLE.</p></div>
<div><h4>Treat</h4><p>Etoposide + dexamethasone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Ferritin, triglycerides and fibrinogen are quick first tests; NK-cell activity, soluble CD25 and gene tests need a specialised laboratory. Do not wait for every test — a deteriorating patient with fever, cytopenias and very high ferritin needs urgent haematology and ICU discussion. Dexamethasone is on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Detail (Merck)"], [
["Familial (primary)", "Gene defects (PRF1, UNC13D, STX11, STXBP2, RAB27, XLP); usually infants"],
["Acquired (secondary)", "Infection (EBV, CMV), cancer (leukaemia, lymphoma), immune disease (SLE, RA, Still's), transplant"],
["Macrophage activation syndrome", "Secondary HLH with rheumatic disease"],
["Distinction", "Only by family history or genetic testing"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("HLH", [F.s("Defective NK/cytotoxic T-cell control"), F.a, F.e("Uncontrolled T-cell and macrophage activation"), F.a, F.e("Cytokine storm"), F.a, F.b([["Blood", F.e("Haemophagocytosis, cytopenias")], ["Organs", F.e("Liver, spleen, brain injury")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>One source read (Merck). Early anakinra in secondary HLH and ruxolitinib with dexamethasone are reported options; protocols vary by centre (Merck).</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Prolonged high fever", "Merck"],
["Enlarged liver and spleen", "Merck"],
["Rash", "Merck"],
["Swollen lymph nodes", "Merck"],
["Confusion, seizures, irritability", "Merck (neurological abnormalities)"],
["Bleeding, jaundice", "Cytopenias, liver involvement"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Sepsis", "Source found; responds to antibiotics"],
["Leukaemia / lymphoma", "Marrow, film, nodes — also a trigger"],
["Severe EBV / infectious mononucleosis", "Can progress to HLH"],
["Still's disease / JIA flare", "MAS overlaps — see jia-child"],
["Severe dengue, rickettsial infection", "Exposure, serology"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "HLH-2004 threshold (Merck)"], [
["FBC", "Hb &lt; 9 g/dL; ANC &lt; 0.1 ×10⁹/L; platelets &lt; 100 ×10⁹/L (≥ 2 lines)"],
["Ferritin", "&gt; 500 ng/mL"],
["Fasting triglycerides", "&gt; 2.0 mmol/L (177 mg/dL)"],
["Fibrinogen", "&lt; 1.5 g/L"],
["Bone marrow / node / spleen", "Haemophagocytosis"],
["NK-cell activity", "Low or absent"],
["Soluble CD25", "&gt; 2400 U/mL"],
["Genetic panel", "PRF1, UNC13D, STX11, STXBP2…"],
["Trigger search", "EBV/CMV PCR, imaging for lymphoma, ANA"]])}
` },

{ id: "staging", title: "HLH-2004 criteria counter", html: `
<p>Tick the criteria met; ≥ 5 of 8 (or a known gene) establishes HLH (Merck).</p>
<div class="calc" data-calc="hlhcrit"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Urgent haematology</b>; ICU support as needed.</li>
<li><b>Etoposide + dexamethasone</b> (HLH-2004 based) chemotherapy (Merck).${r(1)}</li>
<li>Cytokine inhibitors — early anakinra in secondary HLH may avoid chemotherapy in some; ruxolitinib reported (Merck).</li>
<li>Treat the trigger (infection, lymphoma, lupus) (Merck).</li>
<li><b>Haematopoietic stem cell transplant</b> for familial or refractory HLH (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
[dr("dexamethasone"), "With etoposide (HLH-2004)", "Merck"],
["Etoposide", "Chemotherapy", "Merck"],
["Anakinra", "Early in secondary HLH", "Merck"],
["Ruxolitinib", "Reported with dexamethasone", "Merck"]])}
<p class="small">Specialist protocols only; doses not given.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Familial HLH likely (Merck)"],
["Children with JIA / Still's", "Macrophage activation syndrome"],
["Adults with lymphoma", "Malignancy-associated HLH (Merck)"],
["Transplant recipients", "Recognised risk (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teenager with glandular fever, now 10 days of fever, falling platelets, ferritin 8000", "Count HLH criteria; haematology urgently"],
["Infant with fever, big spleen, pancytopenia; sibling died young", "Familial HLH — genetic tests, transplant centre"],
["Lupus patient with fever and suddenly falling counts", "Secondary HLH vs flare — ferritin, triglycerides, fibrinogen"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Multi-organ failure, death", "Merck"],
["Neurological damage", "Merck"],
["Bleeding, infection", "Cytopenias"],
["Treatment toxicity", "Chemotherapy"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Specialist follow-up for relapse; familial cases are followed through transplant (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Bone marrow in HLH", src: "images/hlh-marrow.jpg", mod: "Bone marrow trephine, H&E", ctx: "Haemophagocytic lymphohistiocytosis", loc: "Bone marrow", find: "Cellular marrow with many histiocytes, some containing engulfed red cells and nuclear debris", interp: "Haemophagocytosis supports HLH — one of the 8 criteria (Merck)", by: "Jon Salisbury at English Wikipedia (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Haemophagocytic_lymphohistiocytosis_Bone_marrow.JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + cytopenias + big spleen", [F.s("Ferritin, triglycerides, fibrinogen"), F.a, F.d("≥ 5 of 8 criteria or HLH gene?"), F.a, F.b([["Yes", F.e("Haematology: etoposide + dexamethasone; treat trigger")], ["Not yet", F.s("Marrow, sCD25, NK activity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as sepsis only", "Delay, death", "Check ferritin in persistent fever with cytopenia"],
["Waiting for marrow haemophagocytosis", "Not required if 5 other criteria", "Count criteria (Merck)"],
["Missing the trigger", "Relapse", "EBV, lymphoma, SLE (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How many HLH-2004 criteria are needed?", "5 of 8, or an HLH gene (Merck).")}
${qa("Intern/MO", "Ferritin threshold?", "&gt; 500 ng/mL (Merck).")}
${qa("Specialist", "Backbone therapy?", "Etoposide + dexamethasone (HLH-2004) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hemophagocytic lymphohistiocytosis (HLH). <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/histiocytic-syndromes/hemophagocytic-lymphohistiocytosis-hlh" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", ""],
["Second source", "<span class='unv'>1 source</span>", "Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "hlhcrit"]], "qc")}` }
]
});
