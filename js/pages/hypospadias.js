/* Hypospadias. NEW disease (batch N-84, 9 Dec 2026). Related: undescended-testis-child, phimosis-child.
   Sources read: Bhutan STG 2024 (no section). Merck Manual Professional, Urethral anomalies (Oct 2026: failure of tubularisation
   and fusion of the urethral groove; almost always boys; meatus on underside of shaft, penoscrotal junction, scrotum or perineum;
   foreskin a dorsal hood; chordee frequently associated — scrotal type with significant ventral chordee; outpatient repair at about
   6 months — neourethra from penile shaft skin or foreskin and chordee repair; prognosis for function and cosmesis good; urethral
   stricture can follow repair; meatal stenosis occasionally associated). Merck Penile anomalies (Oct 2026: chordee = ventral,
   lateral or rotational curvature, most apparent on erection). Alqadrie IM et al. Children (Basel) 2026;13:1330 (PMC13703442):
   classified distal, midshaft, proximal; most distal; endocrine/genetic evaluation in proximal hypospadias even with descended
   testes; genetic testing not for every isolated distal case; genetic differences in 10% of proximal with descended testes vs 33%
   with cryptorchidism (another series 17% vs 53%); testing for proximal + cryptorchidism, micropenis, undervirilisation, DSD
   features or family history; late problems — stricture, fistula, diverticulum, recurrent curvature, sexual dysfunction; lifelong
   follow-up with transition to adult urology. */
registerPage({
id: "hypospadias",
title: "Hypospadias",
subtitle: "A common birth difference in boys in which the urine opening is on the underside of the penis instead of the tip, often with a downward bend (chordee) and a hooded foreskin. Most are mild (near the tip). Surgery at about 6 months of age gives good function and appearance. Boys with the opening far back, especially with an undescended testis, need checks for a difference of sex development.",
age: "Newborn boys; surgery around 6 months", specs: ["paeds", "surg"],
keywords: ["hypospadias", "ectopic urethral meatus", "chordee", "penile curvature", "hooded foreskin", "distal hypospadias", "proximal hypospadias", "penoscrotal hypospadias", "DSD", "disorder of sex development", "urethroplasty", "urethrocutaneous fistula"],
related: ["undescended-testis-child", "phimosis-child", "urethral-stricture"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">At the newborn check, a hooded foreskin is the clue — look for the urine opening. Proximal hypospadias with an undescended testis is a reason for genetic and endocrine testing before sex is assumed (Alqadrie 2026).${r(2)}</p>
<div class="glance">
<div><h4>What</h4><p>Urethra opens on the underside (Merck).</p></div>
<div><h4>Types</h4><p>Distal (most), midshaft, proximal (Alqadrie 2026).</p></div>
<div><h4>Also</h4><p>Chordee, dorsal hooded foreskin (Merck).</p></div>
<div><h4>Check</h4><p>Proximal + undescended testis → DSD work-up.</p></div>
<div><h4>Repair</h4><p>Around 6 months of age (Merck).</p></div>
<div><h4>Outlook</h4><p>Good function and appearance (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Hypospadias repair is done by paediatric and general surgeons at the national referral hospital. Tell parents not to have the baby circumcised (including religious or traditional circumcision) before the surgeon sees him — the foreskin is often used to build the new urethra (Merck: repair uses shaft skin or foreskin). Record the meatus position and both testes at every newborn examination.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Cause", "Urethral groove fails to close (Merck)"],
["Type", "Distal (glans/coronal) commonest; proximal smaller but complex (Alqadrie 2026)"],
["Associated", "Chordee; meatal stenosis; undescended testis (Merck; Alqadrie 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hypospadias", [F.s("Fetal urethral groove fails to fuse"), F.a, F.e("Meatus on underside"), F.a, F.e("Ventral tissue short — chordee"), F.a, F.e("Foreskin incomplete — dorsal hood")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Genetic tests", "Not for every isolated distal case; yes for proximal (Alqadrie 2026)", "Same"],
["Timing", "About 6 months (Merck)", "Same, by surgeon"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Meatus", "Glans, shaft, penoscrotal, scrotal or perineal (Merck)"],
["Foreskin", "Dorsal hood (Merck)"],
["Chordee", "Downward bend, clearer on erection (Merck)"],
["Testes", "Check both — undescended raises DSD concern (Alqadrie 2026)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Difference of sex development", "Proximal + undescended testes, small phallus"],
["Isolated chordee", "Normal meatus"],
["Megameatus with intact prepuce", "Normal foreskin"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (Alqadrie 2026)"], [
["None", "Isolated distal hypospadias"],
["Karyotype / genetic and endocrine tests", "Proximal; cryptorchidism; micropenis; undervirilisation; family history"]])}
` },

{ id: "staging", title: "Hypospadias assessment helper", html: `
<p>Choose the meatus position and tick the findings; the tool says when to investigate and when to refer (Merck; Alqadrie 2026).</p>
<div class="calc" data-calc="hypoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Do not circumcise</b> before surgical review (foreskin used in repair — Merck).${r(1)}</li>
<li>Refer to a paediatric surgeon/urologist in the first months; outpatient repair at about 6 months: new urethra and chordee correction (Merck).</li>
<li>Proximal or with undescended testis: genetic and endocrine work-up first (Alqadrie 2026).</li>
<li>Very mild distal cases without functional problem: repair is for function or appearance (Merck).</li>
<li>Lifelong follow-up with transition to adult urology (Alqadrie 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Analgesia (paracetamol)", "After surgery", "Weight-based"],
["Pre-operative hormones", "Some surgeons for small penis", "Not covered by sources read"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Proximal + undescended testis", "Genetic difference in up to 33–53% (Alqadrie 2026)"],
["Families with hypospadias", "Consider genetic testing (Alqadrie 2026)"],
["Adolescents after repair", "Ask about urinary and sexual function"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Newborn with hooded foreskin, meatus near tip, testes down", "Distal — refer, no circumcision"],
["Penoscrotal meatus and impalpable testis", "DSD work-up before sex assignment"],
["Teenager with spraying stream after childhood repair", "Stricture or fistula — urology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Urethral stricture", "After repair (Merck)"],
["Fistula, diverticulum, recurrent curvature", "Late (Alqadrie 2026)"],
["Meatal stenosis", "Merck"],
["Sexual/urinary dysfunction", "Some adults (Alqadrie 2026)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Surgical follow-up through childhood; check stream and curvature; transition to adult urology (Alqadrie 2026).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Hypospadias classification by meatus position", src: "images/hypospadias-types.png", mod: "Diagram", ctx: "Classification", loc: "Penis and scrotum", find: "Possible openings marked from the glans (distal/anterior) to the shaft, penoscrotal junction, scrotum and perineum (proximal/posterior)", interp: "The further back the opening, the more complex the repair and the stronger the case for a DSD work-up (Alqadrie 2026)", by: "Charles G Macias", page: "https://commons.wikimedia.org/wiki/File:Diagram-of-commonly-used-classifications-of-hypospadias-based-on-location-of-urethral.png", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with hooded foreskin", [F.e("Find meatus; feel both testes"), F.a, F.d("Proximal or testis undescended?"), F.a, F.b([["Yes", F.e("Genetic/endocrine work-up; surgeon")], ["No", F.ok("Refer surgeon; no circumcision")]]), F.a, F.e("Repair ~6 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Circumcision first", "Tissue lost for repair", "Advise parents"],
["Missing DSD", "Wrong sex assignment", "Proximal + testis check"],
["Discharge without follow-up plan", "Late complications", "Lifelong follow-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is the meatus in hypospadias?", "On the underside of the penis (Merck).")}
${qa("Intern/MO", "Age at repair?", "About 6 months (Merck).")}
${qa("Specialist", "When to test for DSD?", "Proximal hypospadias, especially with undescended testes (Alqadrie 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Urethral anomalies; Penile anomalies. Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-anomalies-of-the-kidney-and-urinary-tract/urethral-anomalies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Alqadrie IM, et al. Beyond surgical repair in hypospadias: genetics, emerging technologies, and lifelong outcomes. Children (Basel) 2026;13:1330. PMC13703442. <a href="https://europepmc.org/article/PMC/PMC13703442" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Oct 2026"],
["Alqadrie review", "<span class='pass'>Read directly</span>", "2026"],
["Incidence, complication rates", "<span class='unv'>Not read</span>", "Not in sources"],
["Calculator", "<span class='pass'>Tested</span>", "hypoplan"]], "qc")}` }
]
});
