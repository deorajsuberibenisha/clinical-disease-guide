/* Bladder exstrophy–epispadias complex — NEW (batch N-417, 22 Dec 2026). Related: hypospadias, anorectal-child, neurogenic-bladder, vesicoureteric-reflux, undescended-testis-child, inguinal-hernia-child, antenatal-hydronephrosis, uti-child, genetic-counselling, hip-child. Sources (search summaries): Urol Clin North Am 2023 Exstrophy–epispadias complex (PubMed 37385703 — epidemiology, embryology, prenatal, outcomes); Orphanet J Rare Dis 2009 (PubMed 19878548 — reconstruction concepts, diversion alternative); Am J Perinatol Rep 2015 (Thieme s-0035-1556759 — occlusive dressings, avoid umbilical catheters, closure at 72 h without osteotomy, staged timing, 28 mm diastasis); Springer chapter; Curr Urol Rep 2013/2015; Frontiers Pediatr 2019 (PMC6449419 — trends, closure timing, osteotomy). Incidence, spectrum, anatomy, prenatal signs, delivery-room care details, osteotomy timing, VUR, continence rates, sexual function, cancer surveillance recalled, marked. Calculator: bexcalc. */
registerPage({
id: "bladder-exstrophy",
title: "Bladder exstrophy–epispadias complex",
subtitle: "Reviews (via search summary): newborn — occlusive dressings to prevent air contact and drying/heat loss of the bladder plate; avoid umbilical catheters; initial bladder and abdominal wall closure with or without pelvic osteotomy, epispadias repair at 6–12 (or 6–9) months, bladder neck repair around 5 years (staged approach); case — primary closure at 72 hours without osteotomy; pubic diastasis measured (28 mm in case); gentle successful initial closure crucial for capacity and continence; competing concepts (staged vs complete primary repair); bladder template removal with diversion to rectal reservoir alternative. Recalled: ~1 in 30,000–50,000 births, boys 2:1; spectrum — epispadias alone, classic bladder exstrophy (commonest), cloacal exstrophy (with omphalocele, imperforate anus, spinal defects — OEIS); exposed bladder mucosa below low umbilicus, widely separated pubic bones, epispadiac short upturned penis (bifid clitoris in girls), anteriorly displaced anus, inguinal hernias; prenatal signs — absent bladder, low umbilical cord, wide pubis; at birth — tie cord with silk (not plastic clamp), cover with non-adherent plastic wrap, saline irrigation, avoid gauze; transfer to specialist exstrophy centre; closure within 72 hours may avoid osteotomy (pelvic malleability), later needs osteotomy; antibiotics perioperative, immobilisation (spica/traction); VUR universal — prophylaxis; continence achieved in ~70–80% at centres (may need augmentation, CIC via Mitrofanoff); sexual function/fertility counselling; long-term bladder cancer risk (adenocarcinoma) — surveillance.",
age: "Neonates and children", specs: ["paeds","uro","neo","surg"],
keywords: ["bladder exstrophy","exstrophy epispadias complex","epispadias","cloacal exstrophy","open bladder newborn","exposed bladder at birth","pubic diastasis newborn","oeis complex"],
related: ["hypospadias","anorectal-child","neurogenic-bladder","vesicoureteric-reflux","undescended-testis-child","inguinal-hernia-child","antenatal-hydronephrosis","uti-child","genetic-counselling","hip-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with the inside of the bladder exposed on the lower abdomen, a low umbilicus, widely separated pubic bones and epispadias has bladder exstrophy; tie the cord with a ligature (no plastic clamp), cover the bladder with clean plastic film (not gauze), avoid umbilical lines, and transfer urgently to a specialist centre — early closure (ideally within 72 hours) protects the bladder and may avoid pelvic osteotomy; lifelong urological follow-up is needed for continence, reflux and fertility.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Open bladder.</p></div>
<div><h4>Pubis</h4><p>Diastasis.</p></div>
<div><h4>Cover</h4><p>Plastic film.</p></div>
<div><h4>Cord</h4><p>Ligature.</p></div>
<div><h4>Close</h4><p>&lt; 72 h.</p></div>
<div><h4>Later</h4><p>Continence surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a baby born with exstrophy should have the bladder covered with clean cling film, cord tied with suture, and be transferred to JDWNRH NICU; definitive reconstruction usually needs an experienced exstrophy centre abroad — arrange early, ideally within days ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Classic exstrophy ~1 in 30,000–50,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal overdevelopment of the cloacal membrane prevents mesenchymal ingrowth, so the lower abdominal wall and anterior bladder fail to form and the pubis separates.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Staged vs complete primary repair; timing of osteotomy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Exposed bladder plate, low umbilicus, inguinal hernias.</li><li>Pubic diastasis, waddling gait later.</li><li>Epispadias; anteriorly placed anus.</li><li>Cloacal exstrophy: omphalocele, bowel exstrophy, spinal defects.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cloacal exstrophy", "Omphalocele, two hemibladders, bowel plate"],["Isolated epispadias", "Closed bladder"],["Omphalocele", "Membrane-covered viscera"],["Gastroschisis", "Bowel beside umbilicus"],["Urachal anomaly", "Umbilical discharge, normal pubis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal ultrasound; spinal ultrasound/MRI (cloacal).</li><li>Pelvic X-ray/CT for diastasis; karyotype if genitalia unclear.</li></ul>
` },

{ id: "staging", title: "Exstrophy tool", html: `
<p>Enter age in hours and diastasis: the tool suggests immediate care and closure planning.</p>
<div class="calc" data-calc="bexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Delivery room: cord ligature, plastic film, saline, warmth, no umbilical lines.${r(1,2)}</li><li>Early closure (≤ 72 h) ± osteotomy; immobilisation.</li><li>Epispadias repair (6–12 months); bladder neck reconstruction (~4–5 years).</li><li>Antibiotic prophylaxis for VUR; augmentation/Mitrofanoff if incontinent.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Perioperative antibiotics; analgesia (epidural); prophylaxis with ${dr("cotrimoxazole")} or ${dr("nitrofurantoin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls: bifid clitoris, vaginal anomalies — gynaecology later.</li><li>Adults: pregnancy (prolapse), sexual function, cancer surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Delayed referral beyond 72 h", "Closure with osteotomy"],["Failed closure/dehiscence", "Specialist re-closure"],["Persistent incontinence", "Bladder neck surgery, augmentation, CIC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehiscence, incontinence, VUR, stones, sexual dysfunction, bladder adenocarcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong urology; renal ultrasound regularly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with exposed bladder", [F.s("Cover with film, ligature cord"), F.a, F.d("Cloacal features?"), F.b([["Yes", F.e("Cloacal exstrophy pathway, spinal imaging")], ["No", F.e("Classic exstrophy: early closure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Plastic cord clamp", "Abrades bladder", "Silk ligature"],["Gauze dressing", "Mucosal damage", "Cling film"],["Delay in referral", "Needs osteotomy, worse outcomes", "Early transfer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is seen at birth?", "Exposed bladder plate on lower abdomen.")}
${qa("Intern/MO", "How to cover bladder?", "Non-adherent plastic film.")}
${qa("Specialist", "Why close within 72 h?", "Pelvis malleable — may avoid osteotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Exstrophy–epispadias complex review (Urol Clin North Am, via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37385703/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">The exstrophy–epispadias complex (Orphanet J Rare Dis, via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19878548/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Newborn care, staged timing, closure concepts", "<span class='warn'>Search summary</span>", "Reviews/case review"],["Spectrum, anatomy, continence, cancer risk", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bexcalc"]], "qc")}
` }
]
});
