/* Meniscal tear — NEW (batch N-255, 22 Dec 2026). Related: knee-pain-adult, knee-ligament-injuries, oa-adult, patellar-dislocation, knee-extensor-mechanism-injuries, sprain-adult, fracture-rehab, joint-aspiration-injection, shin-splints, hamstring-strain. Sources: no search run for this topic this batch — content recalled from BMJ Rapid Recommendation on arthroscopic surgery for degenerative knee disease (Siemieniuk 2017), FIDELITY (Sihvonen NEJM 2013) and ESCAPE (van de Graaf JAMA 2018) trials, ESSKA meniscus consensus (2016, 2020), NICE IPG230 and Ottawa knee rules, marked. Calculator: meniscuscalc. */
registerPage({
id: "meniscal-tear",
title: "Meniscal tear",
subtitle: "There are two kinds of meniscal tear. Traumatic tears: young, active people; a twisting injury on a flexed, weight-bearing knee; often with ACL injury; Degenerative tears: over 40, minimal trauma, often with early OA; very common incidental MRI findings (present in a third or more of asymptomatic older knees); Features: joint-line pain and tenderness, delayed swelling (6–24 hours), catching, and a TRUE locked knee (unable to fully extend: bucket-handle tear: urgent surgical referral). McMurray and Thessaly tests have moderate accuracy. Investigations: X-ray (OA, fracture) if indicated (Ottawa knee rules); MRI if locked, mechanical symptoms persist, ligament injury is suspected, or surgery is being considered. Management: Degenerative tear in a middle-aged or older patient: exercise therapy / physiotherapy for 3 months is FIRST-LINE. Arthroscopic partial meniscectomy is no better than sham or exercise (FIDELITY, ESCAPE, BMJ Rapid Recommendation 2017: strong recommendation against arthroscopy for degenerative knee disease). Analgesia, weight management; Traumatic tear, young patient: repair if possible (peripheral \"red zone\", vertical longitudinal, bucket handle) to preserve meniscus and prevent OA; partial meniscectomy if irreparable; physiotherapy for stable small tears; True locked knee: urgent arthroscopy (within about 2 weeks); Root tears: repair considered (they behave like total meniscectomy); Return to sport: after repair, 4–6 months; after meniscectomy, 4–8 weeks.",
age: "Adolescents and adults", specs: ["ortho","rehab"],
keywords: ["meniscal tear","torn meniscus","degenerative meniscal tear","bucket handle tear locked knee","McMurray test","Thessaly test","arthroscopic partial meniscectomy","meniscal repair red zone","exercise therapy degenerative knee","BMJ rapid recommendation arthroscopy","meniscal root tear","Ottawa knee rules"],
related: ["knee-pain-adult","knee-ligament-injuries","oa-adult","patellar-dislocation","knee-extensor-mechanism-injuries","sprain-adult","fracture-rehab","joint-aspiration-injection","shin-splints","hamstring-strain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Twisting injury, joint-line pain, delayed swelling, catching: meniscal tear; a truly locked knee (bucket-handle) needs urgent arthroscopy; degenerative tears in middle-aged knees → 3 months of exercise therapy, not arthroscopy; repair traumatic tears in young people when possible.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Locked</h4><p>Urgent surgery.</p></div>
<div><h4>Degenerative</h4><p>Exercise.</p></div>
<div><h4>Arthroscopy</h4><p>Not for degenerative.</p></div>
<div><h4>Young</h4><p>Repair.</p></div>
<div><h4>MRI</h4><p>If surgery considered.</p></div>
<div><h4>Incidental</h4><p>Common.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Archery, football and farm work cause meniscal injuries in Bhutan; arthroscopy is available at JDWNRH — physiotherapy is effective first-line for older patients and avoids travel ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common knee injury; most degenerative tears do not need surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shear on fibrocartilage; inner zone avascular (poor healing).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery for persisting mechanical symptoms in degenerative tears.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Joint-line pain, effusion, catching, locking.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ACL/MCL injury, OA, loose body, patellofemoral pain, fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (Ottawa), MRI selectively.</li></ul>
` },

{ id: "staging", title: "Meniscus tool", html: `
<p>Enter age and features: the tool suggests management.</p>
<div class="calc" data-calc="meniscuscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exercise vs repair vs urgent surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("diclofenac")} gel.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: repair; discoid meniscus.</li><li>Older: exercise, OA care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["55, gradual knee pain, MRI degenerative tear", "Physiotherapy 3 months"],["22, football twist, cannot extend knee", "Locked — urgent arthroscopy"],["Tear + ACL rupture, young", "Combined reconstruction + repair"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>OA after meniscectomy, recurrent locking.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physio review at 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected meniscal tear", [F.s("Locked knee?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Urgent arthroscopy")], ["No", F.e("Young traumatic → MRI/repair; degenerative → exercise")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Arthroscopy for degenerative tears", "No benefit, risk", "Exercise"],["Calling pseudo-locking 'locked'", "Unneeded surgery", "Check extension"],["Excising repairable tear", "OA", "Repair young"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "True locking cause?", "Bucket-handle tear.")}
${qa("Intern/MO", "Degenerative tear first line?", "Exercise therapy.")}
${qa("Specialist", "Why repair?", "Preserves meniscus, reduces OA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Siemieniuk RAC, et al. Arthroscopic surgery for degenerative knee disease (BMJ 2017) (recalled, not searched). <a href="https://www.bmj.com/content/357/bmj.j1982" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-2">Sihvonen R, et al. FIDELITY trial (NEJM 2013) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa1305189" target="_blank" rel="noopener">NEJM</a></li>
<li id="ref-3">Beaufils P, et al. ESSKA meniscus consensus (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28120036/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, management, trials", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "meniscuscalc"]], "qc")}
` }
]
});
