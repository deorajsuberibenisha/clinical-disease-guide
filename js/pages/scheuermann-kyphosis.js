/* Scheuermann kyphosis and postural round back in adolescents — NEW (batch N-263, 22 Dec 2026). Related: scoliosis, lbp-adult, neckpain-adult, potts-adult, osteoporotic-vertebral-fracture, spondylolisthesis, leg-pain-child, adolescent-health, marfan-ehlers-danlos, spondyloarthritis-adult. Sources: no search run for this topic this batch — content recalled from SRS (Scoliosis Research Society) information on kyphosis, Sorensen diagnostic criteria (1964), paediatric orthopaedic texts (Lovell &amp; Winter), and reviews of Scheuermann disease management (bracing 60–75°, surgery &gt; 75°), marked. Calculator: kyphosiscalc. */
registerPage({
id: "scheuermann-kyphosis",
title: "Scheuermann kyphosis and postural round back in adolescents",
subtitle: "Increased thoracic kyphosis is common in teenagers. Postural kyphosis (round back): flexible, corrects on extension or lying prone, no vertebral changes. Treat with posture advice and exercise only. Scheuermann kyphosis: structural, rigid thoracic (or thoracolumbar) kyphosis over 45° caused by wedging of 3 or more adjacent vertebrae of at least 5° each (Sorensen criteria). Also Schmorl nodes and endplate irregularity. Prevalence 1–8%; onset 10–15 years; boys more often. Features: Cosmetic deformity (\"hunchback\"); a sharp angular curve on forward bend (Adams test, seen from the side) that does not correct with extension; Back pain (often at the apex, worse with activity); Tight hamstrings; compensatory lumbar and cervical lordosis; Possible coexisting scoliosis or spondylolysis; Rarely neurological symptoms (disc herniation, cord compression): urgent; Assessment: standing lateral whole-spine X-ray (Cobb angle of kyphosis; normal thoracic kyphosis is about 20–45°); check for scoliosis; neurological examination; MRI if neurological signs. Differential: postural kyphosis, congenital kyphosis (vertebral anomalies; can cause paraplegia), TB spine (Pott: gibbus, constitutional symptoms; important in Bhutan), osteoporotic fractures (steroids, osteogenesis imperfecta), ankylosing spondylitis, tumour or infection, neuromuscular disease. Management: Under 60° and mild symptoms: physiotherapy (extension strengthening, hamstring stretching, core), activity encouraged, analgesia; observe with X-rays every 6–12 months during growth; 60–75° with growth remaining (Risser 0–3): extension bracing (Milwaukee-type), worn 16–23 hours a day until skeletal maturity; Surgery (posterior spinal fusion): curves over 75–80°, progressive deformity, intractable pain or neurological deficit (significant complication risk); Prognosis: most do well. Severe curves can cause chronic back pain and cosmetic concerns; rarely cardiopulmonary compromise (over 100°).",
age: "Adolescents (10–18 years)", specs: ["ortho","paeds"],
keywords: ["Scheuermann kyphosis","adolescent kyphosis","postural round back","vertebral wedging 5 degrees 3 vertebrae","Schmorl nodes","Cobb angle kyphosis","thoracic kyphosis over 45 degrees","kyphosis bracing Milwaukee","hamstring tightness","spinal fusion kyphosis","Pott spine gibbus differential","adolescent back pain"],
related: ["scoliosis","lbp-adult","neckpain-adult","potts-adult","osteoporotic-vertebral-fracture","spondylolisthesis","leg-pain-child","adolescent-health","marfan-ehlers-danlos","spondyloarthritis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Teenager with round back: if it corrects on extension it is postural (exercise); a rigid angular kyphosis &gt; 45° with ≥ 3 wedged vertebrae (≥ 5° each) is Scheuermann — physiotherapy and observation for &lt; 60°, bracing for 60–75° while growing, surgery for &gt; 75° or neurology; exclude TB spine and congenital kyphosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Postural</h4><p>Corrects.</p></div>
<div><h4>Scheuermann</h4><p>Rigid, &gt; 45°.</p></div>
<div><h4>X-ray</h4><p>Wedging ≥ 5° × 3.</p></div>
<div><h4>&lt; 60°</h4><p>Physio.</p></div>
<div><h4>60–75°</h4><p>Brace.</p></div>
<div><h4>&gt; 75°</h4><p>Surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any adolescent with a gibbus, back pain and weight loss or night sweats must be assessed for spinal TB before labelling kyphosis as Scheuermann; heavy school bags and long study hours contribute to postural round back ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common adolescent spinal deformity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Growth disturbance of vertebral endplates → anterior wedging.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bracing thresholds; surgical indications.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rigid round back, apical pain, tight hamstrings.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Postural, congenital, TB, fracture, AS, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Standing lateral spine X-ray; MRI if neuro signs.</li></ul>
` },

{ id: "staging", title: "Kyphosis tool", html: `
<p>Enter kyphosis angle and growth status: the tool suggests management.</p>
<div class="calc" data-calc="kyphosiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physio, brace, surgery by curve and growth.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}/${dr("ibuprofen")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: thoracolumbar (atypical) Scheuermann.</li><li>Congenital kyphosis: urgent surgical review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old, kyphosis 55°, mild pain", "Physio, X-ray in 6 months"],["13-year-old, 68°, Risser 1", "Extension brace"],["Gibbus, fever, weight loss", "Pott spine — MRI, TB work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, deformity, rarely cord compression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly X-rays until skeletal maturity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent round back", [F.s("Corrects on extension?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Postural — exercise")], ["No", F.e("X-ray: Scheuermann vs other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling all round backs postural", "Missed structural curve", "Forward bend from side"],["Missing TB spine", "Paraplegia", "Ask constitutional symptoms"],["Bracing after maturity", "Ineffective", "Brace while growing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic X-ray criterion?", "≥ 3 vertebrae wedged ≥ 5°.")}
${qa("Intern/MO", "Postural vs structural test?", "Correction on extension.")}
${qa("Specialist", "Bracing range?", "60–75° with growth left.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Scoliosis Research Society: kyphosis (recalled, not searched). <a href="https://www.srs.org/patients/conditions/kyphosis" target="_blank" rel="noopener">SRS</a></li>
<li id="ref-2">Scheuermann kyphosis review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK499966/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Palazzo C, et al. Scheuermann's disease: an update (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24581818/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, thresholds, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "kyphosiscalc"]], "qc")}
` }
]
});
