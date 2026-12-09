/* Testicular torsion. NEW disease (batch N-56, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section found for torsion). Merck Manual Professional, Testicular torsion (Dec 2025: emergency
   — rotation of testis strangles blood supply; bell-clapper deformity in ~5–16% of males; commonest 12–18 years, second peak in
   infancy; 3.8 per 100,000 under 18 per year; uncommon over 30; more often left; sudden severe pain, nausea, vomiting, then
   swelling and induration; fever and frequency may occur and do not exclude; testis tender, may be high and horizontal; other
   testis may be horizontal; cremasteric reflex usually absent; colour Doppler preferred, radioisotope slower; imaging only if
   equivocal; salvage falls from 80–100% at 6–8 h to near zero at 12 h; manual detorsion outward — 'open the book', left testis
   clockwise viewed from the front, may need > 1 turn; surgery urgently if detorsion fails, otherwise electively, with fixation of
   the other testis). Mohammed SE et al. Cureus 2025;17:e97469 (PMC12638096): TWIST — hard testis 2, swelling 2, nausea/vomiting 1,
   high-riding testis 1, absent cremasteric reflex 1; 0–2 low (consider other diagnoses; ultrasound if symptoms persist), 3–4
   intermediate (ultrasound), 5–7 high (immediate surgery without imaging); a score < 5 does not rule out torsion. Tobu S et al.
   Cureus 2025;17:e98125 (PMC12753124): same cut-offs; in 50 surgical cases TWIST sensitivity 88.2%, specificity 43.8%. */
registerPage({
id: "testicular-torsion",
title: "Testicular Torsion",
subtitle: "The testis twists on its cord and cuts off its own blood supply — a true surgical emergency in boys and young men. Sudden severe scrotal pain with vomiting is torsion until proven otherwise. The testis can usually be saved if untwisted within about 6 hours; by 12 hours it is usually lost. Don't let a scan delay the operating theatre.",
age: "Mostly 12–18 years; second peak in newborns/infants", specs: ["surg", "paeds", "emerg"],
keywords: ["testicular torsion", "torsion of testis", "spermatic cord torsion", "acute scrotum", "scrotal pain", "bell clapper deformity", "cremasteric reflex", "TWIST score", "manual detorsion", "open the book", "orchidopexy", "neonatal torsion"],
related: ["epididymo-orchitis", "undescended-testis-child", "hernia-adult", "appendicitis-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Testicular salvage falls from 80–100% at 6–8 hours to near zero at 12 hours (Merck).${r(1)} A boy with sudden scrotal pain goes to the surgeon now — fever or urinary symptoms do not exclude torsion.</p>
<div class="glance">
<div><h4>Who</h4><p>12–18 y; infants; uncommon &gt; 30 (Merck).</p></div>
<div><h4>Story</h4><p>Sudden severe pain, nausea, vomiting (Merck).</p></div>
<div><h4>Signs</h4><p>High, horizontal, tender testis; no cremasteric reflex (Merck).</p></div>
<div><h4>Score</h4><p>TWIST ≥ 5 → theatre without scan (Mohammed 2025).</p></div>
<div><h4>Scan</h4><p>Colour Doppler only if equivocal (Merck).</p></div>
<div><h4>Fix</h4><p>Detorsion + fix both testes (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Scrotal exploration is done by general and paediatric surgeons at regional and national referral hospitals; Doppler ultrasound may not be available at night at district level, and travel times over mountain roads are long — so time from pain onset matters more than any test. If surgery is hours away, a trained doctor can attempt manual detorsion ('open the book') with analgesia while transfer is arranged; the boy still needs surgery (Merck). Give pain relief while arranging surgery.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Mechanism", "Testis rotates, strangling its blood supply"],
["Predisposition", "Bell-clapper deformity — ~5–16% of males"],
["Incidence", "3.8 per 100,000 under 18 per year"],
["Side", "Left more often"],
["Peaks", "12–18 years; infancy"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Torsion", [F.s("Bell-clapper: testis hangs free"), F.a, F.e("Twists on spermatic cord"), F.a, F.e("Venous then arterial block"), F.a, F.b([["&lt; 6–8 h", F.ok("80–100% salvage")], ["12 h", F.e("Near-zero salvage")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "TWIST studies", "This guide"], [
["Imaging", "Only if equivocal", "Ultrasound for 3–4; none for ≥ 5", "Same"],
["Low score", "—", "≤ 2 'reliably excludes' (Tobu) vs '&lt; 5 does not rule out' (Mohammed)", "Low score ≠ safe if story is classic"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Pain", "Sudden, severe, scrotal ± lower abdominal"],
["Nausea/vomiting", "Common"],
["Testis", "Tender, swollen, hard, high-riding, horizontal"],
["Cremasteric reflex", "Usually absent"],
["Fever, frequency", "May be present — do not exclude"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Epididymo-orchitis", "Gradual, dysuria, fever, older/sexually active; reflex present"],
["Torsion of appendix testis", "Localised upper-pole tenderness, child"],
["Incarcerated inguinal hernia", "Groin lump, bowel obstruction"],
["Trauma", "History"],
["Appendicitis", "Referred pain — examine the scrotum in every boy with abdominal pain"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Clinical exam + TWIST", "Decide on theatre (Mohammed 2025)"],
["Colour Doppler ultrasound", "Preferred if equivocal (Merck)"],
["Radioisotope scan", "Diagnostic but slower (Merck)"],
["Fever or urinary frequency", "May be present in torsion — do not exclude it (Merck)"]])}
` },

{ id: "staging", title: "TWIST score", html: `
<p>Tick the findings. TWIST: hard testis 2, swelling 2, nausea/vomiting 1, high-riding testis 1, absent cremasteric reflex 1 (Mohammed 2025, citing Barbosa 2013).</p>
<div class="calc" data-calc="twistscore"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Suspected torsion</b>: urgent surgical exploration; do not delay for imaging if the picture is clear (Merck; TWIST ≥ 5).${r(1)}${r(2)}</li>
<li><b>Manual detorsion</b> while waiting: rotate outward — 'stand at the foot and open the book'; left testis clockwise viewed from the front; may need more than one turn (Merck).</li>
<li>Surgery: urgent if detorsion fails, otherwise elective; fix the opposite testis too (Merck).</li>
<li>Pain relief and an antiemetic while arranging theatre.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Pain", "Weight-based"],
[dr("ondansetron"), "Vomiting", "NEML"],
["No medicine", "Treats torsion", "Detorsion/surgery"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns/infants", "Second peak (Merck) — surgical review for any scrotal swelling"],
["Adolescents", "Peak age (Merck) — ask directly about scrotal pain"],
["Men &gt; 30", "Uncommon (Merck) but possible"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["14-year-old woke with left testis pain and vomiting 3 h ago", "TWIST likely ≥ 5 — theatre now"],
["Same boy, surgeon 5 hours away", "Analgesia, attempt detorsion, transfer"],
["Pain 2 days, fever, dysuria, reflex present", "Epididymitis likely — but Doppler if any doubt"],
["Detorsion worked, pain gone", "Still needs surgery to fix both testes (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Loss of testis", "Near zero salvage at 12 h (Merck)"],
["Torsion of the other testis", "Prevented by fixation (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Surgical review after exploration; explain that the other testis has been fixed to stop it twisting (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Ultrasound of testicular torsion", src: "images/torsion-us.jpg", mod: "Scrotal colour Doppler ultrasound", ctx: "Testicular torsion", loc: "Affected testis", find: "Grey testis inside the colour Doppler box with no colour flow signal", interp: "Absent flow in a painful testis supports torsion — but in a classic story, surgery should not wait for the scan (Merck)", by: "Chee-Wai Mak and Wen-Sheng Tzeng (Sonography, InTech 2012)", page: "https://commons.wikimedia.org/wiki/File:Scrotal_ultrasonography_of_testicular_torsion.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute scrotal pain", [F.e("History, exam, TWIST"), F.a, F.b([["≥ 5", F.e("Theatre now")], ["3–4", F.e("Urgent Doppler")], ["0–2", F.e("Other causes; scan if persists")]]), F.a, F.d("Surgery far away?"), F.a, F.e("Manual detorsion + transfer")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for morning ultrasound", "Testis dies", "Clinical decision"],
["Not examining scrotum in abdominal pain", "Torsion missed", "Always examine"],
["Excluding torsion because of fever/dysuria", "Merck warns against it", "Reflex, TWIST"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Predisposing anomaly?", "Bell-clapper deformity (Merck).")}
${qa("Intern/MO", "Salvage at 12 hours?", "Near zero (Merck).")}
${qa("Specialist", "TWIST high-risk cut-off?", "5–7 — surgery without imaging (Mohammed 2025).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Testicular torsion. Dec 2025. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/testicular-torsion" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Mohammed SE, et al. Optimizing management of testicular torsion: assessing the TWIST score and ultrasound. Cureus 2025;17(11):e97469. PMC12638096. <a href="https://europepmc.org/article/PMC/PMC12638096" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Tobu S, et al. Comparison of TWIST, TT (Lim) and BAL scoring systems in 50 surgical cases. Cureus 2025;17(11):e98125. PMC12753124. <a href="https://europepmc.org/article/PMC/PMC12753124" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Dec 2025"],
["TWIST items/points", "<span class='unv'>1 source</span>", "Mohammed 2025 (cites Barbosa 2013; original not read)"],
["TWIST cut-offs", "<span class='pass'>2 sources</span>", "Mohammed, Tobu"],
["Calculator", "<span class='pass'>Tested</span>", "twistscore"]], "qc")}` }
]
});
