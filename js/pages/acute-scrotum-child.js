/* Acute scrotum in children — NEW (batch N-277, 22 Dec 2026). Related: testicular-torsion, epididymo-orchitis, scrotal-swelling-approach, hsp-child, inguinal-hernia-child, hydrocele-varicocele, undescended-testis-child, uti-child, acute-abdomen-child, testicular-cancer. Sources: no search run for this topic this batch — content recalled from Barbosa JA, et al. TWIST score (J Urol 2013), Sheth KR, et al. TWIST validation (2016), EAU/ESPU paediatric urology guidelines (acute scrotum, 2023), AUA/BAUS guidance on testicular torsion, NICE CKS scrotal pain and swelling, marked. Calculator: scrotumcalc. */
registerPage({
id: "acute-scrotum-child",
title: "Acute scrotum in children",
subtitle: "Acute scrotal pain or swelling in a child is testicular torsion until proven otherwise. Torsion needs surgery within about 6 hours to save the testis. Causes by frequency: Torsion of a testicular appendage (appendix testis or epididymis), the commonest cause in pre-pubertal boys (peak 7–12 years); Testicular torsion (peaks in neonates and adolescents 12–18 years); Epididymo-orchitis (infants with urinary tract anomalies, or sexually active adolescents; also post-viral, e.g. mumps); Idiopathic scrotal oedema (age 4–7: painless or mildly tender red swelling, often bilateral and extending to the groin or perineum; testis normal); IgA vasculitis (Henoch–Schönlein purpura) with scrotal involvement; Incarcerated inguinal hernia, trauma, hydrocele, varicocele, tumour, insect bites; Clinical clues: Testicular torsion: sudden severe pain, often waking from sleep, with nausea and vomiting, a high-riding horizontally lying testis, and an absent cremasteric reflex. TWIST score (testicular swelling 2, hard testis 2, absent cremasteric reflex 1, nausea or vomiting 1, high-riding testis 1): 5 or more is high risk (go straight to theatre); 0–2 is low risk; Torsed appendage: more gradual pain, focal tenderness at the upper pole, \"blue dot sign\" (a visible infarcted appendage through the skin), cremasteric reflex present; Epididymo-orchitis: gradual onset, fever, dysuria, tenderness of the epididymis, pyuria; Investigations: do not delay surgery for imaging when torsion is likely. Doppler ultrasound in equivocal cases (reduced or absent flow, \"whirlpool sign\" of twisted cord), only if it is immediately available. Urinalysis. Management: Suspected testicular torsion: urgent surgical exploration with detorsion and fixation of both testes (orchidopexy); orchidectomy if non-viable. Manual detorsion (\"open the book\", outwards rotation) can be attempted while awaiting theatre but does not replace surgery; Neonatal torsion (often prenatal, extravaginal): urgent paediatric urology opinion; Torsed appendage (confirmed clinically or on ultrasound): rest, analgesia (NSAIDs), scrotal support; resolves in 1–2 weeks; Epididymo-orchitis: urine culture, antibiotics; renal tract ultrasound in younger boys (urinary anomalies); STI testing in sexually active teenagers; Idiopathic scrotal oedema: reassurance, antihistamine or analgesia;",
age: "Children and adolescents (including neonates)", specs: ["paeds","surg","uro","emerg"],
keywords: ["acute scrotum children","testicular torsion boys","torsion appendix testis blue dot sign","TWIST score","absent cremasteric reflex","high riding testis","epididymo-orchitis child","idiopathic scrotal oedema","Henoch Schonlein purpura scrotum","Doppler ultrasound whirlpool sign","scrotal exploration orchidopexy 6 hours","neonatal testicular torsion"],
related: ["testicular-torsion","scrotal-swelling-approach","hsp-child","inguinal-hernia-child","undescended-testis-child","uti-child","acute-abdomen-child","testicular-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute scrotal pain in a boy is testicular torsion until proven otherwise — sudden pain, vomiting, high-riding testis and absent cremasteric reflex (TWIST ≥ 5) mean straight to theatre within 6 hours; torsed appendix testis (upper-pole tenderness, blue dot, reflex present) is commonest pre-pubertally and needs only analgesia; consider epididymo-orchitis, idiopathic scrotal oedema and HSP; never let ultrasound delay surgery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rule</h4><p>Torsion first.</p></div>
<div><h4>Window</h4><p>6 hours.</p></div>
<div><h4>Score</h4><p>TWIST ≥ 5.</p></div>
<div><h4>Commonest</h4><p>Appendage.</p></div>
<div><h4>Sign</h4><p>Blue dot.</p></div>
<div><h4>Don't</h4><p>Delay for US.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Boys with acute scrotal pain in rural Bhutan should be referred immediately to the nearest hospital with a surgeon — teach parents and teachers that scrotal pain is an emergency; do not wait for ultrasound if torsion is likely ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time-critical paediatric emergency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bell-clapper deformity allows spermatic cord twisting → venous then arterial occlusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of ultrasound; manual detorsion.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, vomiting; signs vary by cause.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Torsion, appendage torsion, epididymo-orchitis, scrotal oedema, HSP, hernia, trauma, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; Doppler US if equivocal; urinalysis.</li></ul>
` },

{ id: "staging", title: "TWIST score", html: `
<p>Tick findings: the tool calculates TWIST and suggests action.</p>
<div class="calc" data-calc="scrotumcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exploration for torsion; conservative for appendage.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}, ${dr("paracetamol")}; antibiotics for epididymo-orchitis per age/cause.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: perinatal torsion — urgent urology.</li><li>Undescended testis: torsion presents as groin pain/mass.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old woke with severe pain, vomiting, absent reflex", "TWIST high — theatre now"],["9-year-old, upper pole tender, blue dot", "Appendage torsion — analgesia"],["5-year-old with red, bilateral swelling to groin, painless testes", "Idiopathic scrotal oedema"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Testicular loss, subfertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>After orchidectomy: prosthesis discussion; contralateral fixation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute scrotal pain", [F.s("TWIST score"), F.a, F.d("≥ 5?"), F.b([["Yes", F.e("Immediate surgical exploration")], ["No", F.e("Doppler US if 3–4; low score — other diagnoses")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for ultrasound", "Testis loss", "Theatre if likely torsion"],["Labelling 'epididymitis' in a young boy", "Missed torsion", "Low threshold to explore"],["Forgetting abdominal pain presentation", "Missed torsion", "Examine scrotum in all abdominal pain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest pre-pubertal cause?", "Torsion of appendix testis.")}
${qa("Intern/MO", "High-risk TWIST?", "≥ 5.")}
${qa("Specialist", "Surgical principle?", "Detorsion + bilateral fixation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Barbosa JA, et al. TWIST score for testicular torsion (J Urol 2013) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/23238437/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EAU/ESPU paediatric urology guidelines: acute scrotum (recalled). <a href="https://uroweb.org/guidelines/paediatric-urology" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">NICE CKS. Scrotal pain and swelling (recalled). <a href="https://cks.nice.org.uk/topics/scrotal-pain-swelling/" target="_blank" rel="noopener">NICE CKS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, TWIST, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "scrotumcalc"]], "qc")}
` }
]
});
