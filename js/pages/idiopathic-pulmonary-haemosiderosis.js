/* Idiopathic pulmonary haemosiderosis — NEW (batch N-410, 22 Dec 2026). Related: haemoptysis-adult, anaemia-child, iron-deficiency-without-anaemia, coeliac-malabsorption, cows-milk-allergy, anti-gbm-disease, anca-associated-vasculitis, pneumonia-child, clubbing-signs, long-term-steroid-therapy. Sources (search summaries): Romanian 15-child series (triad incomplete, steroids alone failed 12/15); PMC5029079, PMC6384493 (Chinese 107 children — misdiagnosis, recurrence, immunosuppression); Ital J Pediatr 2016 (s13052-016-0296-x — biopsy gold standard, coeliac/CMPA/infection triggers); PMC4545926 (bimodal age); French 25-child cohort (outcomes); OJRD 2015 (s13023-015-0319-5); PMC3999482, PMC8448246, J Int Med Res 2019 (hydroxychloroquine). Acute/chronic features, gastric aspirate, exclusion work-up, DLCO, specific drugs and diets recalled, marked. Calculator: iphcalc. */
registerPage({
id: "idiopathic-pulmonary-haemosiderosis",
title: "Idiopathic pulmonary haemosiderosis",
subtitle: "Paediatric series and reviews (via search summary): classic triad haemoptysis, iron-deficiency anaemia, diffuse pulmonary infiltrates — often incomplete in children (full triad 4/15 in one series; all anaemic); young children swallow sputum so haemoptysis less common; may present with severe iron-deficiency anaemia alone; diagnosis by exclusion of other causes of pulmonary haemorrhage; BAL haemosiderin-laden macrophages supportive; lung biopsy gold standard but invasive; associations — coeliac disease (Lane–Hamilton), cow's milk protein allergy (Heiner), respiratory infections; bimodal age < 5 and > 11 years; corticosteroids first, failed alone in 12/15 in one series; hydroxychloroquine alternative; French cohort 23/25 satisfactory outcome over 5.5 years; Chinese 107-child study high misdiagnosis and recurrence — early recognition and adequate immunosuppression. Recalled: acute episodes — cough, breathlessness, hypoxia, falling haemoglobin; chronic — fatigue, pallor, clubbing, fibrosis; iron deficiency refractory to oral iron; gastric aspirate haemosiderin macrophages in young children; exclude vasculitis (ANCA, anti-GBM, ANA), heart disease (mitral stenosis, pulmonary vein stenosis), coagulopathy; DLCO raised in acute bleed; treatment — methylprednisolone pulses for acute bleed, oral prednisolone then taper, azathioprine/hydroxychloroquine/cyclophosphamide as steroid-sparing; gluten-free diet if coeliac; milk-free diet if CMPA; transfusion; mortality historically high.",
age: "Children (bimodal < 5 and > 11 years); occasionally adults", specs: ["paeds","resp"],
keywords: ["pulmonary haemosiderosis","idiopathic pulmonary hemosiderosis","iph","diffuse alveolar haemorrhage child","haemosiderin laden macrophages","haemoptysis anaemia child","iron deficiency anaemia lung infiltrates","heiner syndrome","lane hamilton syndrome"],
related: ["haemoptysis-adult","anaemia-child","iron-deficiency-without-anaemia","coeliac-malabsorption","cows-milk-allergy","anti-gbm-disease","anca-associated-vasculitis","pneumonia-child","clubbing-signs","long-term-steroid-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with iron-deficiency anaemia that does not respond to iron, with episodes of cough, breathlessness, low oxygen and patchy shadows on chest X-ray — even without visible blood — may have idiopathic pulmonary haemosiderosis; look for haemosiderin-laden macrophages in BAL or gastric aspirate, exclude vasculitis, heart disease, coeliac disease and cow's milk allergy, and treat bleeds with steroids plus a steroid-sparing drug (hydroxychloroquine, azathioprine) to prevent recurrence and fibrosis.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Bleed, anaemia, infiltrates.</p></div>
<div><h4>Child</h4><p>Often no haemoptysis.</p></div>
<div><h4>Test</h4><p>Haemosiderin macrophages.</p></div>
<div><h4>Exclude</h4><p>Vasculitis, heart.</p></div>
<div><h4>Treat</h4><p>Steroids + sparing.</p></div>
<div><h4>Check</h4><p>Coeliac, CMPA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with repeated "pneumonia" and iron-deficiency anaemia not responding to ${dr("ferrous")} should be referred to JDWNRH paediatrics for chest imaging, gastric aspirate/BAL, coeliac serology and vasculitis screen; ${dr("prednisolone")} and ${dr("hydroxychloroquine")} are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 0.24–1.23 per million children) (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Recurrent diffuse alveolar haemorrhage, probably immune-mediated, deposits haemosiderin in macrophages; iron trapped in lungs causes systemic iron deficiency; repeated bleeds cause fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of steroid-sparing agent varies between centres.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute: cough, haemoptysis (older children), tachypnoea, hypoxia, pallor.</li><li>Chronic: fatigue, failure to thrive, clubbing.</li><li>Iron-deficiency anaemia, often severe.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Recurrent pneumonia", "Fever, responds to antibiotics, no anaemia"],["ANCA vasculitis/anti-GBM", "Renal involvement, antibodies"],["Mitral stenosis/pulmonary vein stenosis", "Echo findings"],["Coagulopathy", "Abnormal clotting"],["Nutritional iron deficiency", "Normal lungs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin, reticulocytes; coagulation; ANCA, anti-GBM, ANA; coeliac serology; milk-specific IgG/IgE.</li><li>Chest X-ray/CT; BAL or gastric aspirate (Perls stain); urine for haematuria.</li><li>Echocardiography; lung function; biopsy if unclear.</li></ul>
` },

{ id: "staging", title: "Haemosiderosis tool", html: `
<p>Enter values and findings: the tool suggests interpretation and treatment.</p>
<div class="calc" data-calc="iphcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute bleed: oxygen, transfusion, IV ${dr("methylprednisolone")} pulses.${r(1,2)}</li><li>Maintenance: ${dr("prednisolone")} taper plus ${dr("hydroxychloroquine")} or ${dr("azathioprine")}; ${dr("cyclophosphamide")} for refractory disease.</li><li>Gluten-free diet if coeliac; milk-free diet if CMPA.</li><li>Iron replacement once bleeding controlled.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term steroids: growth, bone, infection monitoring; hydroxychloroquine eye checks.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: consider Heiner syndrome (milk).</li><li>Adolescents: adherence to maintenance therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hb 50 with patchy infiltrates", "Transfuse, BAL/gastric aspirate, steroids"],["Relapse on steroid taper", "Add hydroxychloroquine/azathioprine"],["Coeliac positive", "Strict gluten-free diet"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, pulmonary fibrosis, growth failure, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb, ferritin, lung function and imaging every 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Iron deficiency + lung infiltrates", [F.s("BAL/gastric aspirate, vasculitis screen"), F.a, F.d("Haemosiderin macrophages, no other cause?"), F.b([["Yes", F.e("IPH: steroids + sparing agent")], ["No", F.e("Treat specific cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics for 'pneumonia'", "Missed bleeding", "Check Hb and BAL"],["Iron only", "Ongoing haemorrhage", "Investigate refractory anaemia"],["Stopping steroids abruptly", "Relapse", "Taper with sparing agent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Haemoptysis, iron-deficiency anaemia, lung infiltrates.")}
${qa("Intern/MO", "Supporting test?", "Haemosiderin-laden macrophages on BAL/gastric aspirate.")}
${qa("Specialist", "Associated GI disease?", "Coeliac disease (Lane–Hamilton syndrome).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Idiopathic pulmonary haemosiderosis in children (via search summary). <a href="https://link.springer.com/10.1186/s13052-016-0296-x" target="_blank" rel="noopener">Ital J Pediatr</a></li>
<li id="ref-2">Pulmonary haemosiderosis in 107 children (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6384493" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, diagnosis, triggers, steroids, outcomes", "<span class='warn'>Search summary</span>", "Paediatric series"],["Exclusion work-up, drugs, diets", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "iphcalc"]], "qc")}
` }
]
});
