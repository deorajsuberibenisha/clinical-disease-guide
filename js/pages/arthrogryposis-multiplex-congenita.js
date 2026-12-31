/* Arthrogryposis multiplex congenita — NEW (batch N-418, 22 Dec 2026). Related: clubfoot-child, spinal-muscular-atrophy, neuromuscular-child, hip-child, scoliosis, congenital-hand-differences, genetic-counselling, cerebral-palsy, abortion-care, difficult-airway. Sources (search summaries): Arthrogryposis classification, diagnosis, perioperative care and anaesthesia (PubMed 28213879 — early MDT, surgery); Med Sci Monit 2026 narrative review (recurrent foot deformity algorithms); Patient.info (physiotherapy early, serial casting weekly); MSD/Merck Manual (fetal akinesia, manipulation/casting first months, equinovarus); McGill eScholarship. Incidence, causes, amyoplasia features, distal type, CNS prognosis, investigations, complications, Ponseti specifics, hip/knee/upper limb care, orthoses recalled, marked. Calculator: amccalc. */
registerPage({
id: "arthrogryposis-multiplex-congenita",
title: "Arthrogryposis multiplex congenita",
subtitle: "Reviews and MSD Manual (via search summary): multiple congenital joint contractures due to fetal akinesia (reduced fetal movement); very early treatment favourable; multidisciplinary care; physiotherapy very useful (especially amyoplasia and distal arthrogryposis) started early; serial casting (weekly changes with gentle manipulation) after physiotherapy maximised; manipulation and casting in first months may give considerable improvement; most need surgery for contracture release/joint reconstruction; severe equinovarus feet in four-limb involvement; recurrent foot deformity algorithms; anaesthesia considerations. Recalled: ~1 in 3,000–5,000; > 400 causes — neurogenic (SMA, CNS malformation), myopathic, connective tissue, intrauterine crowding (oligohydramnios, twins), maternal (myasthenia antibodies, infection, drugs e.g. misoprostol); amyoplasia (~1/3) — symmetrical, internally rotated shoulders, extended elbows, flexed wrists (\"policeman's tip\"), clubfeet, dimples, normal intelligence, sporadic; distal arthrogryposis — hands/feet, autosomal dominant; examine for CNS signs (poor prognosis), dysmorphism; investigations — genetics (exome), CK, MRI brain/spine, EMG/muscle biopsy selectively; complications — fractures at birth, feeding/respiratory problems (pulmonary hypoplasia), difficult airway, malignant hyperthermia-like reactions (rare), scoliosis; Ponseti casting for clubfoot (higher recurrence, tenotomy), hip dislocation, knee contractures (serial casting, soft tissue release), upper limb goals — feeding/hygiene function; orthoses, occupational therapy, school inclusion.",
age: "Neonates and children", specs: ["paeds","ortho","neo","rehab"],
keywords: ["arthrogryposis","arthrogryposis multiplex congenita","amyoplasia","multiple joint contractures newborn","fetal akinesia","stiff joints at birth","congenital contractures","distal arthrogryposis"],
related: ["clubfoot-child","spinal-muscular-atrophy","neuromuscular-child","hip-child","scoliosis","congenital-hand-differences","genetic-counselling","cerebral-palsy","abortion-care","difficult-airway"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with stiff joints in several limbs (for example inward-rotated shoulders, straight elbows, bent wrists and clubfeet) has arthrogryposis — a sign of reduced movement in the womb from many causes; examine carefully for brain, nerve or muscle disease and dysmorphism, check breathing and feeding, start gentle stretching and serial casting in the first weeks, treat clubfeet with Ponseti, and plan multidisciplinary care focused on function — children with amyoplasia usually have normal intelligence.${r(1,2)}</p>
<div class="glance">
<div><h4>Joints</h4><p>Multiple fixed.</p></div>
<div><h4>Cause</h4><p>Fetal akinesia.</p></div>
<div><h4>Type</h4><p>Amyoplasia 1/3.</p></div>
<div><h4>Start</h4><p>Early stretching.</p></div>
<div><h4>Feet</h4><p>Ponseti.</p></div>
<div><h4>Look</h4><p>CNS signs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborns with multiple contractures should be assessed at JDWNRH (neurology, genetics, physiotherapy); start stretching and Ponseti casting locally; ask about maternal myasthenia, oligohydramnios or attempted abortion with ${dr("misoprostol")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 3,000–5,000 live births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lack of fetal joint movement (neurogenic, myopathic, connective tissue, space restriction, maternal factors) leads to periarticular fibrosis and contractures.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery vs prolonged casting varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Contractures of ≥ 2 body areas, reduced muscle bulk, skin dimples.</li><li>Clubfeet, dislocated hips, knee flexion/extension contractures.</li><li>Possible micrognathia, cleft palate, pulmonary hypoplasia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Spinal muscular atrophy type 0", "Severe weakness, tongue fasciculation"],["Congenital myotonic dystrophy", "Maternal myotonia, hypotonia"],["Isolated clubfoot", "Single joint area"],["Cerebral palsy", "Spasticity developing later"],["Skeletal dysplasia", "Short limbs, X-ray changes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Examination for CNS/dysmorphism; family history.</li><li>Genetic testing (microarray/exome); CK.</li><li>MRI brain/spine, EMG/biopsy selectively; X-rays of hips/spine.</li></ul>
` },

{ id: "staging", title: "Arthrogryposis tool", html: `
<p>Tick findings: the tool suggests type and care plan.</p>
<div class="calc" data-calc="amccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early physiotherapy and stretching; serial casting.${r(1,2)}</li><li>Clubfoot: Ponseti ± tenotomy; surgical release if recurrent.</li><li>Knee/hip: casting, soft tissue release; upper limb for feeding function.</li><li>Orthoses, OT, mobility aids, school support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; anaesthesia planning (difficult airway).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: fractures, feeding and respiratory support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fracture during delivery", "Gentle handling, splint"],["Poor feeding, micrognathia", "Feeding team, airway assessment"],["Recurrent clubfoot", "Repeat casting/surgical release"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, scoliosis, recurrent deformity, respiratory infections, anaesthetic difficulty.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Multidisciplinary review every 3–6 months in early years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with multiple contractures", [F.s("Exam: CNS, dysmorphism, breathing"), F.a, F.d("Neurological signs?"), F.b([["Yes", F.e("Neurogenic AMC: MRI, genetics, prognosis")], ["No", F.e("Amyoplasia/distal: physio, casting")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying physiotherapy", "Stiffer joints", "Start in first weeks"],["Assuming intellectual disability", "Low expectations", "Assess — amyoplasia normal cognition"],["Forceful manipulation", "Fractures", "Gentle casting"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Basic cause?", "Fetal akinesia.")}
${qa("Intern/MO", "Commonest type?", "Amyoplasia.")}
${qa("Specialist", "Clubfoot treatment?", "Ponseti casting (higher recurrence).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arthrogryposis multiplex congenita: classification, diagnosis, perioperative care (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28213879/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MSD Manual. Arthrogryposis multiplex congenita (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-craniofacial-and-musculoskeletal-abnormalities/arthrogryposis-multiplex-congenita" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fetal akinesia, early physio/casting, surgery", "<span class='warn'>Search summary</span>", "Reviews/MSD"],["Causes, amyoplasia features, investigations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "amccalc"]], "qc")}
` }
]
});
