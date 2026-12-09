/* Priapism. NEW disease (batch N-88, 9 Dec 2026). Related: ed-adult, sickle-cell-disease.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: phenylephrine 10 mg/mL injection (1 mL).
   Merck Manual Professional, Priapism (Sept 2024, read this session: ischaemic (low-flow, painful) vs non-ischaemic (high-flow,
   usually after trauma); ischaemic becomes painful after ~4 h; in children commonly sickle cell disease; also drugs (intracavernous
   erectile agents, PDE5 inhibitors, trazodone, antipsychotics); treatment — corporal aspiration and irrigation with intracavernous
   phenylephrine; surgical shunt if this fails or after ~48 h). Brahima K et al. Res Rep Urol 2026 (PMC13505758; priapism = erection
   > 4 h; ischaemic — painful, rigid corpora, soft glans; sickle cell 46.3% of a sub-Saharan cohort; mean presentation delay 85 h;
   treatment delay > 48 h was the only independent predictor of erectile dysfunction, adjusted OR 13.7). */
registerPage({
id: "priapism",
title: "Priapism",
subtitle: "An erection that lasts more than four hours without sexual desire. The common painful (ischaemic) type is an emergency: blood is trapped in the penis, the tissue starves of oxygen, and after about 48 hours permanent erectile failure is likely. Blood is drained with a needle and a vasoconstrictor (phenylephrine) is injected. Sickle cell disease is a common cause in children and young men.",
age: "Children (sickle cell) and adults", specs: ["uro", "emerg", "surg"],
keywords: ["priapism", "prolonged erection", "ischaemic priapism", "low flow priapism", "high flow priapism", "sickle cell priapism", "corporal aspiration", "intracavernous phenylephrine", "penile emergency"],
related: ["ed-adult", "sickle-cell-disease", "testicular-torsion"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, rigid erection lasting &gt; 4 hours with a soft glans is ischaemic priapism — a urological emergency. Aspirate and irrigate the corpora and inject phenylephrine (Merck).${r(1)} Delay beyond 48 hours is the strongest predictor of permanent erectile dysfunction (Brahima 2026).${r(2)}</p>
<div class="glance">
<div><h4>Define</h4><p>Erection &gt; 4 h (Brahima 2026).</p></div>
<div><h4>Ischaemic</h4><p>Painful, rigid, soft glans (Brahima).</p></div>
<div><h4>Children</h4><p>Sickle cell common (Merck).</p></div>
<div><h4>Treat</h4><p>Aspiration + phenylephrine (Merck).</p></div>
<div><h4>Fails</h4><p>Surgical shunt (Merck).</p></div>
<div><h4>Delay</h4><p>&gt; 48 h → ED, OR 13.7 (Brahima).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has phenylephrine 10 mg/mL injection; intracavernous use follows local urology protocol by an experienced doctor. Corporal aspiration can be done in district hospitals by a trained surgeon; refer early if it fails. Shame often delays presentation — ask kindly and act fast.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Features (Merck)"], [
["Ischaemic (low-flow)", "Painful, rigid; emergency"],
["Non-ischaemic (high-flow)", "Often after perineal/penile trauma; less painful"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Ischaemic priapism", [F.s("Blood trapped in corpora"), F.a, F.e("Hypoxia, acidosis"), F.a, F.e("Smooth muscle death"), F.a, F.e("Fibrosis, erectile dysfunction")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Phenylephrine dose", "Not given in sources read", "Senior urologist / local protocol"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Note"], [
["Erection &gt; 4 h", "Brahima 2026"],
["Pain, rigid corpora, soft glans", "Ischaemic (Brahima 2026)"],
["Sickle cell, drug history", "Causes (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["High-flow priapism", "Trauma history, less pain"],
["Penile fracture, haematoma", "Trauma, swelling"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Cavernosal blood gas", "Distinguishes ischaemic from high-flow (urologist)"],
["Full blood count, sickle test", "Sickle cell (Merck)"],
["Penile Doppler", "If high-flow suspected"]])}
` },

{ id: "staging", title: "Priapism urgency check", html: `
<p>Enter duration and tick features; the tool gives the type and urgency (Merck; Brahima 2026).</p>
<div class="calc" data-calc="priapcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Ischaemic</b>: corporal aspiration and irrigation with intracavernous phenylephrine (Merck).${r(1)}</li>
<li>Surgical shunt if aspiration/phenylephrine fails or after ~48 h (Merck).</li>
<li>Treat the cause (sickle cell crisis care; stop causative drugs) (Merck).</li>
<li>Non-ischaemic: urology; not an emergency in the same way (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Phenylephrine", "Intracavernous (Merck)", "NEML 10 mg/mL; dose not in sources read — local protocol"],
[dr("paracetamol"), "Pain", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Sickle cell disease", "46.3% of one cohort (Brahima 2026); also needs sickle care"],
["Men on erectile drugs or psychiatric drugs", "Drug-induced (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["12-year-old with sickle cell, painful erection 6 h", "Aspiration + phenylephrine, sickle care"],
["Presents after 3 days", "Still treat; counsel high ED risk (Brahima 2026)"],
["Painless erection after a fall onto bicycle bar", "High-flow — urology, Doppler"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Permanent erectile dysfunction", "Delay &gt; 48 h, OR 13.7 (Brahima 2026)"],
["Penile fibrosis", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Urology review for erectile function; prevention plan in sickle cell disease.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cross-section of the penis", src: "images/penis-cross-section.png", mod: "Anatomical diagram", ctx: "Anatomy", loc: "Penile shaft", find: "Two corpora cavernosa (with deep arteries) above the corpus spongiosum and urethra, surrounded by fascial layers", interp: "In ischaemic priapism blood is trapped in the corpora cavernosa — these are aspirated; the glans (corpus spongiosum) stays soft (Brahima 2026)", by: "Mcstrother", page: "https://commons.wikimedia.org/wiki/File:Penis_cross_section.svg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Erection > 4 hours", [F.d("Painful, rigid, soft glans?"), F.a, F.b([["Yes — ischaemic", F.e("Aspirate + phenylephrine now")], ["No — high-flow?", F.e("Urology, Doppler")]]), F.a, F.d("Failed?"), F.a, F.e("Surgical shunt")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for it to settle", "ED after 48 h (Brahima 2026)", "Act within hours"],
["Trying oral drugs or ice and waiting", "Ischaemia continues", "Aspiration (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Erection lasting more than 4 hours (Brahima 2026).")}
${qa("Intern/MO", "Commonest cause in children?", "Sickle cell disease (Merck).")}
${qa("Specialist", "Strongest predictor of ED?", "Treatment delay &gt; 48 h (Brahima 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Priapism. Sept 2024. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/priapism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Brahima K, et al. Delayed presentation as an independent predictor of erectile dysfunction after ischemic priapism. Res Rep Urol 2026. PMC13505758. <a href="https://europepmc.org/article/PMC/PMC13505758" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; phenylephrine on NEML"],
["Merck, Brahima 2026", "<span class='pass'>Read directly</span>", ""],
["Phenylephrine dose", "<span class='unv'>Not read</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "priapcheck"]], "qc")}` }
]
});
