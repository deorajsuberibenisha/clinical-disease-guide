/* Undescended testis (cryptorchidism), retractile testis — with testicular torsion red flag. NEW page (batch N-27, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Cryptorchidism' (last updated Oct 2026: ~3% of term and ~30% of preterm boys; right more
   often; ~7% bilateral; spontaneous descent in 50% in the first month, 3% in first 3 months, 1% in first year; surgery if not descended by 6–12 months;
   80% diagnosed at birth, rest 'ascending' testes after growth spurts (ectopic gubernacular attachment); true undescended vs ectopic (suprapubic,
   superficial inguinal pouch, perineum, thigh); subfertility and testicular cancer (esp. intra-abdominal), risk lower if surgery before puberty, ideally
   <2 y; torsion of intra-abdominal testis presents as acute abdomen; almost all have patent processus vaginalis/hernia; bilateral nonpalpable at birth —
   suspect CAH (esp. with hypospadias) → DSD evaluation, paediatric endocrinology; examine at birth and annually; warm room/hands, frog-leg, soap;
   retractile testis needs no treatment; palpable → orchiopexy (+ hernia repair); nonpalpable → diagnostic laparoscopy; enlarged contralateral testis
   suggests atrophic/absent testis; imaging rarely indicated; surgery 6–12 months corrected (some guidelines 6–18 months acceptable); cites AUA 2025).
   Merck 'Testicular torsion' (last updated Dec 2025): bell-clapper 5–16% of males; peaks 12–18 y and infancy; severe sudden pain, nausea, vomiting,
   high horizontal testis, absent cremasteric reflex; salvage 80–100% at 6–8 h → near zero at 12 h; manual detorsion outward ('open the book') then
   surgery; bilateral fixation.
   Sondermann M, et al. World J Urol 2024 (PMC11199275) read: physiological descent possible in 7% within first 12 months (less likely after 6 months);
   untreated UDT → subfertility (higher if bilateral) and ~2.2× testicular cancer risk; German, American and European guidelines moved to earlier
   orchidopexy in the 2010s. AUA 2025 guideline page did not load (not bypassed) — NOT read directly.
   Bhutan STG 2024 / NEML 2025: no entry found for undescended testis — marked. Hormonal therapy not covered by sources read — not recommended here. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "undescended-testis-child",
title: "Undescended Testis (Cryptorchidism) — Children",
subtitle: "Check both testes at birth and at every well-child visit; if a testis is still not in the scrotum by 6 months (corrected), refer for orchidopexy — ideally done by 12–18 months; both impalpable in a newborn = urgent DSD/CAH check",
age: "Newborn – adolescent", specs: ["paeds", "surg", "uro", "neo"],
keywords: ["undescended testis", "undescended testes", "cryptorchidism", "empty scrotum", "retractile testis", "ectopic testis", "ascending testis", "orchidopexy", "orchiopexy", "impalpable testis", "laparoscopy testis", "testicular torsion", "bell clapper", "disorder of sex development", "hypospadias", "inguinal hernia boy"],
related: ["hernia-adult", "hydrocele-varicocele", "epididymo-orchitis", "preterm-child", "acute-abdomen-child", "infertility-adult", "phimosis-child", "growth-monitoring", "neolocal-child", "abdominal-wall-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A testis that has not reached the scrotum. Common at birth (about 3% of term and 30% of preterm boys); most that will descend do so in the first months ${r(1)}.</p>
<div class="glance">
<div><h4>When</h4><p>Not descended by 6 months (corrected) → refer; surgery at 6–12 (to 18) months ${r(1)}.</p></div>
<div><h4>Why</h4><p>Subfertility and ~2× testicular cancer risk; lower if fixed before puberty, ideally &lt;2 y ${r(1)} ${r(2)}.</p></div>
<div><h4>Exam</h4><p>Warm hands and room, frog-leg, soap on fingers; distinguish retractile testis ${r(1)}.</p></div>
<div><h4>Danger</h4><p>Both impalpable at birth (± hypospadias) → CAH/DSD; sudden scrotal or groin pain → torsion ${r(1)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG or NEML entry was found ${LB.exp("NOT IN BHUTAN SOURCES")}. Many boys are first noticed at school or adolescence — check testes at birth, at the 6-week and 6-month immunisation visits and at school health screening, and refer to the paediatric/general surgeon at the regional referral hospital ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Description " + r(1)], [
["True undescended", "Stopped along the normal path — inguinal canal (most) or abdomen"],
["Ectopic", "Passed the external ring then went astray — suprapubic, superficial inguinal pouch, perineum, inner thigh"],
["Ascending (acquired)", "In the scrotum at birth, 'rises' with growth (tethered gubernaculum) — found later in childhood"],
["Retractile", "Can be brought fully into the scrotum and stays without tension; cremasteric reflex pulls it up — no treatment"],
["Absent/atrophic (vanishing)", "Usually prenatal torsion; contralateral testis often larger"]
])}
<p>Right side more often; about 7% bilateral ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Normal descent", [F.s("Testes form at 7–8 weeks' gestation"), F.a, F.s("Stay near internal ring until ~28 weeks"), F.a, F.s("Descend to scrotum guided by gubernaculum (androgens, AMH, abdominal pressure)"), F.a, F.e("Arrest → undescended; diversion → ectopic; patent processus → hernia")])} <p>Higher temperature outside the scrotum damages germ cells — hence subfertility; cancer risk mainly in an intra-abdominal testis ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Spontaneous descent", "Merck: 50% in first month, 3% by 3 months, 1% by 1 year " + r(1) + "; Sondermann: 7% within the first 12 months, unlikely after 6 months " + r(2)],
["Timing of surgery", "6–12 months corrected age; some guidelines accept 6–18 months " + r(1) + "; guidelines moved earlier in the 2010s " + r(2)],
["Hormone therapy (hCG/GnRH)", "Not recommended by Merck (surgery is the treatment) " + r(1) + "; other guidelines not read " + LB.exp("NOT READ")]
])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Warm room, warm hands, relaxed child; supine and frog-leg (or squatting in older boys) ${r(1)}.</li>
<li>Sweep from the anterior superior iliac spine along the inguinal canal towards the scrotum with soap/lubricant on the fingers ${r(1)}.</li>
<li>If felt: can it be brought to the bottom of the scrotum and does it stay? Yes = retractile. No = undescended ${r(1)}.</li>
<li>Look for hernia, hypospadias, micropenis, scrotal hypoplasia (empty, flat hemiscrotum) ${r(1)}.</li>
<li>Large contralateral testis with impalpable side suggests absent/atrophic testis ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 7-month-old term boy at his immunisation visit has an empty, flat left hemiscrotum; a small testis is felt in the left groin and cannot be brought down. → Palpable undescended testis: refer for left orchidopexy (with herniotomy) now — aim for surgery before 12–18 months ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Retractile testis", "Comes fully down and stays " + r(1)],
["Inguinal hernia", "Reducible groin swelling, often coexists " + r(1) + " " + P("hernia-adult", "Hernia")],
["Hydrocele", "Transilluminates, testis inside " + P("hydrocele-varicocele", "Hydrocele")],
["Disorder of sex development / CAH", "Both testes impalpable at birth, hypospadias, ambiguous genitalia " + r(1)],
["Torsion of undescended testis", "Painful tender groin lump or acute abdomen with empty scrotum " + r(1)]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li><b>Imaging is rarely indicated</b> — ultrasound does not change management; examination is the test ${r(1)}.</li>
<li>Impalpable unilateral: diagnostic laparoscopy (finds intra-abdominal testis or confirms absence) ${r(1)}.</li>
<li>Bilateral impalpable in a newborn: urgent paediatric endocrinology — karyotype, electrolytes and adrenal tests for CAH (salt-wasting crisis risk) ${r(1)} ${LB.exp("TEST LIST")}.</li>
</ul>
` },

{ id: "staging", title: "Testis check and referral timing", html: `<div class="calc" data-calc="udtcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Newborn</h3>
<ul><li>Unilateral, otherwise normal: record; re-examine at 6 weeks and by 6 months (corrected) ${r(1)} ${LB.exp("6-WEEK CHECK")}.</li><li>Bilateral impalpable or with hypospadias/ambiguous genitalia: same-week endocrine/DSD review ${r(1)}.</li></ul>
<h3>Not descended by 6 months (corrected age) ${r(1)}</h3>
<ul>
<li>Refer to paediatric/general surgeon; operate at 6–12 months (6–18 acceptable, esp. with other medical problems).</li>
<li><b>Palpable:</b> inguinal orchidopexy — testis brought into scrotum and fixed; repair associated hernia.</li>
<li><b>Impalpable:</b> laparoscopy — bring down if healthy; remove atrophic remnant.</li>
</ul>
<h3>Retractile testis ${r(1)}</h3>
<ul><li>No treatment; examine yearly — a few become ascending testes needing surgery ${LB.exp("YEARLY REVIEW")}.</li></ul>
<h3>Older boys and adolescents</h3>
<ul><li>Still refer — orchidopexy allows self-examination and may reduce cancer risk; teach testicular self-examination ${r(2)}.</li></ul>
<h3>Testicular torsion — emergency ${r(3)}</h3>
<ul><li>Sudden severe scrotal pain, vomiting, high horizontal testis, absent cremasteric reflex: do not wait for ultrasound if clinically clear.</li><li>Salvage 80–100% if fixed within 6–8 h, almost none after 12 h; manual detorsion outward ("open the book") while arranging surgery; bilateral fixation.</li><li>Empty scrotum + groin pain/acute abdomen = torsion of an undescended testis ${r(1)} ${P("acute-abdomen-child", "Acute abdomen")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Treatment is surgical ${r(1)}. Hormonal treatment (hCG, GnRH) is not covered by the sources read ${LB.exp("NOT READ")}. Analgesia peri-operatively per local paediatric protocol ${LB.loc()}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Preterm boys:</b> very common; use corrected age for timing ${r(1)} ${P("preterm-child", "Preterm")}.</li>
<li><b>Bilateral:</b> higher infertility risk ${r(2)}.</li>
<li><b>Adults with uncorrected testis:</b> urology review; cancer awareness ${r(2)} ${P("infertility-adult", "Infertility")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Newborn: both testes impalpable, small phallus", "Possible virilised girl with CAH — check electrolytes/glucose, urgent endocrine review; do not assign sex hastily " + r(1)],
["10-year-old found at school screening", "Refer for orchidopexy; explain fertility and cancer reasons " + r(2)],
["Parents want to wait until 'he grows'", "Spontaneous descent after 6 months is rare; delay increases risk " + r(1) + " " + r(2)],
["Boy with empty scrotum and groin pain", "Torsion of undescended testis — emergency surgery " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Subfertility, testicular cancer (~2.2× if untreated), torsion, inguinal hernia, psychological effects ${r(1)} ${r(2)}. Surgical: testicular atrophy, re-ascent ${LB.exp("SURGICAL RISKS")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Examine testes at birth and annually ${r(1)}; after orchidopexy, surgical review and annual checks of position and size ${LB.exp("POST-OP")}.</li><li>Teach testicular self-examination at puberty ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Empty scrotum on examination", [F.d("Both impalpable / hypospadias / ambiguous?"), F.a, F.b([["Yes", F.e("Urgent endocrine/DSD review")], ["No", F.d("Can testis be brought down and stay?")]]), F.a, F.b([["Yes", F.s("Retractile — yearly check")], ["No", F.s("Undescended — recheck by 6 months")]]), F.a, F.e("Still undescended at 6 months → surgeon: orchidopexy (palpable) or laparoscopy (impalpable) by 12–18 months")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Cold hands, crying child", "Retractile testis called undescended (or reverse)", "Warm, relaxed, frog-leg, soap " + r(1)],
["Ordering ultrasound first", "Delays referral; rarely helps", "Refer on examination " + r(1)],
["Waiting till school age", "More germ-cell damage", "Refer at 6 months " + r(1)],
["Ignoring torsion in a boy with empty scrotum", "Testis lost after 12 h", "Treat groin pain as torsion " + r(1) + " " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Prevalence of undescended testis in term and preterm boys?", "About 3% of term, 30% of preterm.")}
${qa("Intern/MO", "Age to refer if not descended?", "6 months (corrected) — surgery at 6–12 (up to 18) months.")}
${qa("Registrar", "Investigation for a unilateral impalpable testis?", "Diagnostic laparoscopy (imaging rarely indicated).")}
${qa("Specialist", "Newborn with bilateral impalpable testes and hypospadias — first concern?", "Disorder of sex development, especially a virilised 46,XX infant with congenital adrenal hyperplasia (salt-wasting risk).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cryptorchidism. Last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-anomalies-of-the-kidney-and-urinary-tract/cryptorchidism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Sondermann M, et al. Treatment trends for undescended testis and impact of guideline changes … Germany 2006–2020. World J Urol. 2024;42:386. doi:<a href="https://doi.org/10.1007/s00345-024-05095-x" target="_blank" rel="noopener">10.1007/s00345-024-05095-x</a></li>
<li id="ref-3">Merck Manual Professional. Testicular torsion. Last updated Dec 2025. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/testicular-torsion" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck cryptorchidism", "<span class='pass'>Read</span>", "Oct 2026"], ["Second source", "<span class='pass'>Read</span>", "Sondermann 2024 (PMC)"], ["AUA 2025 guideline", "<span class='unv'>Not read</span>", "Page did not load; not bypassed"], ["Hormone therapy", "<span class='unv'>Not covered</span>", "Omitted"], ["Bhutan STG/NEML", "<span class='unv'>No entry</span>", "Marked"]], "qc")}` }
]
});
})();
