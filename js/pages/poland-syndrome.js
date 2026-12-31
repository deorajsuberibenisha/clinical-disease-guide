/* Poland syndrome — NEW (batch N-417, 22 Dec 2026). Related: pectus-excavatum, congenital-hand-differences, moebius-syndrome, benign-breast, breast-pain-approach, genetic-counselling, chest-wall-pain, body-dysmorphic-disorder, clubfoot-child, chd-child. Sources (search summaries): Vienna algorithm (PMC8509377 — severity/sex/BMI, lipofilling, flaps); Poland sequence 66 cases (PubMed 30985341 — implant + lipofilling, satisfaction); EM-consulte lipomodelling 11-year; TMG gracilis flap (PubMed 23018691); Grande systematic review (no gold standard, fat grafting); Aesthetic Plast Surg (s00266-009-9428-7); PMC3683949, PMC8107865; Transl Pediatr 2021 narrative review (vascular disruption). Incidence, sex/side, clinical findings, rib/lung issues, associations, imaging, surgical timing, hand surgery, psychological support recalled, marked. Calculator: polcalc. */
registerPage({
id: "poland-syndrome",
title: "Poland syndrome",
subtitle: "Reviews and series (via search summary): unilateral partial or full aplasia of pectoral muscles, deformity/absence of costal cartilages II–V, breast hypoplasia/aplasia and athelia, with ipsilateral brachysyndactyly; no gold standard for chest/breast correction — fat grafting and hybrid reconstruction gaining popularity; 66-case series — implant + lipofilling no major complications, high satisfaction up to 10 years; lipomodelling stable at 11 years; Vienna algorithm by severity, sex, BMI (lipofilling alone in 2, combined in 15 of 22); latissimus dorsi flap common but muscle may be absent — TMG gracilis flap alternative; vascular disruption (subclavian artery supply) theory. Recalled: ~1 in 20,000–30,000; boys 2–3:1; right side ~75%; absent sternocostal head of pectoralis major (anterior axillary fold missing), hypoplastic nipple/areola higher, chest wall depression, rib defects (lung herniation, paradoxical movement), short webbed fingers (symbrachydactyly), shortened arm; usually sporadic; associations — Moebius, dextrocardia (left-sided), renal anomalies, breast cancer/leukaemia rare reports; assess with chest X-ray, CT/MRI, breast ultrasound in girls; function usually good; timing — girls after breast development complete (temporary expanders during puberty), boys custom implant/fat grafting for contour; hand surgery for syndactyly in early childhood; psychological support.",
age: "Children and adolescents", specs: ["paeds","surg","ortho"],
keywords: ["poland syndrome","poland anomaly","absent pectoralis major","unilateral chest wall hypoplasia","breast absence one side","symbrachydactyly","missing chest muscle","amastia unilateral"],
related: ["pectus-excavatum","congenital-hand-differences","moebius-syndrome","benign-breast","breast-pain-approach","genetic-counselling","chest-wall-pain","body-dysmorphic-disorder","clubfoot-child","chd-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a flat or hollow upper chest on one side (missing front fold of the armpit because the pectoralis major is absent), a small or absent breast/nipple and short, webbed fingers on the same side has Poland syndrome; check ribs and lungs (chest X-ray/CT), kidneys and heart position, refer hand anomalies early, and plan chest/breast reconstruction (implants, fat grafting or flaps) once growth allows — girls usually after breast development.${r(1,2)}</p>
<div class="glance">
<div><h4>Muscle</h4><p>Pectoralis absent.</p></div>
<div><h4>Breast</h4><p>Hypoplastic.</p></div>
<div><h4>Hand</h4><p>Symbrachydactyly.</p></div>
<div><h4>Side</h4><p>Right 75%.</p></div>
<div><h4>Ribs</h4><p>Check.</p></div>
<div><h4>Repair</h4><p>After growth.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with unilateral chest wall and hand differences should be seen by paediatric surgery/orthopaedics at JDWNRH; reconstructive breast/chest surgery is elective and may require referral; offer psychological support for adolescents ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 20,000–30,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Interruption of subclavian artery blood flow around week 6 of development (subclavian artery supply disruption sequence) causes hypoplasia of chest wall and limb structures.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No gold-standard reconstruction; fat grafting vs implants vs flaps.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Absent anterior axillary fold, chest asymmetry.</li><li>Breast/nipple hypoplasia (high-riding nipple).</li><li>Rib defects; lung herniation.</li><li>Ipsilateral short webbed fingers, hypoplastic hand/arm.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pectus excavatum", "Central, bilateral muscles present"],["Isolated breast asymmetry", "Muscle present"],["Amniotic band sequence", "Constriction rings"],["Isolated symbrachydactyly", "Chest normal"],["Post-surgical/burn deformity", "History, scarring"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest X-ray; CT/MRI for muscle and ribs before surgery.</li><li>Hand X-ray; renal ultrasound; echo if dextrocardia.</li></ul>
` },

{ id: "staging", title: "Poland tool", html: `
<p>Enter age and findings: the tool suggests surgical timing.</p>
<div class="calc" data-calc="polcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hand: syndactyly release in early childhood.${r(1,2)}</li><li>Rib defects with lung herniation: chest wall reconstruction.</li><li>Girls: tissue expander during puberty, definitive breast reconstruction after growth.</li><li>Boys: custom implant/fat grafting for contour.</li><li>Psychological support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescent girls: body image support.</li><li>With Moebius: combined care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Paradoxical chest movement", "Chest wall reconstruction"],["Latissimus also absent", "Free flap (gracilis) or fat grafting"],["Teen distress", "Early psychology, temporary prosthesis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Psychological distress, lung herniation, functional hand limitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly during growth.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unilateral chest hypoplasia ± hand anomaly", [F.s("Chest X-ray, hand exam"), F.a, F.d("Rib defect/lung herniation?"), F.b([["Yes", F.e("Chest wall reconstruction")], ["No", F.e("Elective contour/breast surgery after growth")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Breast reconstruction before growth", "Asymmetry later", "Expander then definitive"],["Missing hand anomaly", "Delayed hand surgery", "Examine hands"],["No imaging before latissimus flap", "Muscle may be absent", "MRI/CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Muscle absent?", "Pectoralis major (sternocostal head).")}
${qa("Intern/MO", "Hand anomaly?", "Ipsilateral symbrachydactyly.")}
${qa("Specialist", "Theory of cause?", "Subclavian artery supply disruption.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Surgical algorithm for breast reconstruction in Poland syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8509377/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Poland sequence: retrospective analysis of 66 cases (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30985341/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, reconstruction options, outcomes", "<span class='warn'>Search summary</span>", "Series/reviews"],["Incidence, associations, timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "polcalc"]], "qc")}
` }
]
});
