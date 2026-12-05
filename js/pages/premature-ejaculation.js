/* Premature ejaculation. NEW disease (batch N-38, 5 Dec 2026).
   Sources read directly: ISSM unified definition (Serefoglu et al., Sex Med 2014, full text: lifelong PE — ejaculation always or nearly
   always before or within about 1 minute of vaginal penetration from first sexual experiences; acquired PE — clinically significant
   and bothersome reduction in latency, often to about 3 minutes or less; inability to delay on all or nearly all penetrations;
   negative personal consequences); ISSM guideline update (Althof et al., Sex Med 2014, full text: behavioural squeeze and stop–start;
   all clinicians should diagnose, support and prescribe behavioural exercises; dapoxetine 30–60 mg 1–2 h before intercourse;
   off-label daily paroxetine 10–40 mg, clomipramine 12.5–50 mg, sertraline 50–200 mg, fluoxetine 20–40 mg, citalopram 20–40 mg;
   topical lidocaine/prilocaine; tramadol off-label; PDE5i not recommended for lifelong PE with normal erections);
   EAU Sexual and Reproductive Health guideline, ejaculation chapter (uroweb, read online: self-estimated IELT sufficient; no routine
   tests; treat ED, prostatitis, LUTS, anxiety, hyperthyroidism first in acquired PE; dapoxetine or lidocaine/prilocaine spray first-line
   for lifelong PE (strong); daily SSRI or clomipramine second-line; tramadol third-line with caution; PDE5i alone or combined in PE
   without ED (strong); paroxetine 20–40 mg, sertraline 25–200 mg, fluoxetine 10–60 mg, clomipramine 25–50 mg studied; on-demand
   clomipramine 15 mg 2–6 h before; behavioural/couple therapy with drugs). Merck: overview only (timing disorders mostly psychological).
   Bhutan: STG 2024 no section. NEML 2025: fluoxetine 20 mg, lignocaine 2% gel, tramadol. Sildenafil, dapoxetine, paroxetine,
   clomipramine not on NEML. */
registerPage({
id: "premature-ejaculation",
title: "Premature Ejaculation",
subtitle: "Ejaculation that always or nearly always happens too soon (about 1 minute in lifelong PE, about 3 minutes or less in acquired PE), cannot be delayed, and causes distress. Take a sexual history, examine, and treat erectile dysfunction or prostatitis first. Behavioural techniques plus a daily SSRI, on-demand dapoxetine or a topical anaesthetic work for most men",
age: "Adult men", specs: ["uro", "medicine", "psych"],
keywords: ["premature ejaculation", "PE", "early ejaculation", "rapid ejaculation", "lifelong premature ejaculation", "acquired premature ejaculation", "IELT", "intravaginal ejaculatory latency time", "dapoxetine", "SSRI premature ejaculation", "stop-start technique", "squeeze technique", "lidocaine prilocaine spray", "sexual dysfunction male"],
related: ["ed-adult", "infertility-adult", "anxiety-adult", "depression-adult", "thyroid-adult", "uti-adult", "sti-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Premature ejaculation (PE) is one of the commonest male sexual problems. It is defined by three things together: <b>short time to ejaculation</b>, <b>poor control</b>, and <b>distress</b> for the man or couple (ISSM 2014).${r(1)}</p>
<div class="glance">
<div><h4>Lifelong PE</h4><p>From the first sexual experiences; ejaculation always or nearly always within about <b>1 minute</b> of penetration.</p></div>
<div><h4>Acquired PE</h4><p>New, bothersome shortening, often to about <b>3 minutes or less</b>; look for ED, prostatitis, anxiety, thyroid.</p></div>
<div><h4>Assess</h4><p>Sexual history, self-estimated latency, control, distress; examine genitals. No routine laboratory tests (EAU).</p></div>
<div><h4>Behavioural</h4><p>Stop–start and squeeze techniques; couple or sex therapy — best combined with drugs.</p></div>
<div><h4>Drugs</h4><p>Daily SSRI (fluoxetine on NEML), on-demand dapoxetine where available, topical anaesthetic before sex.</p></div>
<div><h4>ED present?</h4><p>Treat erectile dysfunction first (EAU) — PE may then improve.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on PE. NEML 2025 has <b>fluoxetine 20 mg</b> (off-label daily treatment) and <b>lignocaine 2% gel</b>; sildenafil, dapoxetine, paroxetine and clomipramine are not on the NEML. Many men do not mention PE unless asked — ask gently during visits for erectile dysfunction, infertility, diabetes or anxiety. Couples counselling is available through psychiatry and counselling services at referral hospitals. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Definitions and types", html: `
${tbl(["Type", "ISSM 2014 definition"], [
["Lifelong PE", "Ejaculation always or nearly always occurs before or within about 1 minute of vaginal penetration, from the first sexual experience; inability to delay on all or nearly all penetrations; negative personal consequences (distress, bother, frustration, avoiding intimacy)"],
["Acquired PE", "Clinically significant and bothersome reduction in latency time, often to about 3 minutes or less, in a man who previously had normal control; same control and distress criteria"],
["Variable PE / subjective PE (other classifications)", "Occasional early ejaculation, or normal latency but perceived as early — reassurance and education"]])}
<p>About 90% of men seeking treatment for lifelong PE ejaculate within 1 minute (stopwatch studies).${r(1)} Latency alone does not define PE: control and distress matter too (EAU).${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Ejaculation", [F.s("Sexual stimulation → spinal ejaculation generator"), F.a, F.e("Emission: semen into posterior urethra (sympathetic)"), F.a, F.e("Expulsion: rhythmic pelvic floor contractions"), F.a, F.e("Serotonin (5-HT) in the brain delays ejaculation → basis for SSRIs")])}
<p>Lifelong PE is thought to be largely neurobiological and genetic. Acquired PE is more often secondary — to erectile dysfunction, prostatitis, thyroid disease, anxiety or relationship problems.${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "ISSM 2014", "EAU (current)", "This guide"], [
["First-line for lifelong PE", "Dapoxetine on demand or daily off-label SSRI — doctor's choice", "Dapoxetine or lidocaine/prilocaine spray (strong); daily SSRI second-line", "In Bhutan: daily fluoxetine or topical anaesthetic (dapoxetine not on NEML)"],
["PDE5 inhibitors without ED", "Not recommended for lifelong PE", "Use alone or combined (strong)", "Consider, especially if anxious about erections"],
["Tramadol", "Off-label, some efficacy", "Third-line, with caution", "Avoid routinely — dependence and seizures"],
["Psychological therapy", "Effective (LOE 2b)", "Combine with drugs, mainly for acquired PE", "Offer to all, with drugs"]])}
` },

{ id: "presentation", title: "Clinical assessment", html: `
<p><b>History</b> (EAU: strong): time to ejaculation (self-estimated is enough), control, distress, effect on the relationship; lifelong or acquired; with every partner or only some; with masturbation; erection problems; urinary or prostate symptoms; anxiety, depression; drugs, alcohol, recreational substances; thyroid symptoms.${r(3)}</p>
<p><b>Examination</b>: genitals (phimosis, frenulum, testes), prostate if pelvic pain or urinary symptoms, signs of thyroid disease, BP and diabetes risk.</p>
<p>Questionnaires such as the Premature Ejaculation Diagnostic Tool (PEDT) can help but are optional.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Erectile dysfunction", "Hurries to ejaculate before losing erection — treat ED first"],
["Chronic prostatitis / pelvic pain", "Perineal pain, painful ejaculation, urinary symptoms"],
["Hyperthyroidism", "Weight loss, tremor, palpitations"],
["Anxiety, relationship conflict", "Acquired, situational PE"],
["Drug withdrawal", "Stopping opioids or SSRIs"],
["Normal variation", "Occasional early ejaculation, normal latency"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p><b>No routine laboratory or physiological tests</b> (EAU, strong). Test only if the history or examination suggests a cause:${r(3)}</p>
${tbl(["Suspected", "Test"], [
["Hyperthyroidism", "TSH"],
["Diabetes / ED risk", "Glucose or HbA1c, lipids"],
["Prostatitis", "Urine dipstick and culture"]])}
` },

{ id: "staging", title: "Assessment and treatment tool", html: `
<p>Answer the questions; the tool classifies PE (ISSM) and suggests a treatment ladder (ISSM, EAU).</p>
<div class="calc" data-calc="peplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Explain and reassure</b>: PE is common and treatable; involve the partner if the man agrees.${r(2)}</li>
<li><b>Treat causes first</b> in acquired PE: erectile dysfunction, prostatitis, thyroid disease, anxiety (EAU).${r(3)}</li>
<li><b>Behavioural techniques</b>: stop–start (stop stimulation at mid-level arousal until the urge passes) and squeeze (partner squeezes the glans) — practise first alone, then with a partner (ISSM).</li>
<li><b>Topical anaesthetic</b> (lidocaine ± prilocaine cream, gel or spray) on the glans before sex; a condom or washing before contact limits partner numbness.</li>
<li><b>Daily SSRI</b> (off-label): fluoxetine, paroxetine or sertraline; daily dosing needs time to work — review after a few weeks. Clomipramine daily or on demand is an alternative.</li>
<li><b>On-demand dapoxetine</b> 30–60 mg 1–2 hours before sex where available (approved in many countries, not the USA).</li>
<li><b>PDE5 inhibitor</b> (sildenafil) if ED co-exists; EAU also allows it without ED.</li>
<li><b>Couple or psychosexual therapy</b>, especially in acquired PE and relationship distress.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose (sources)", "Notes"], [
[dr("fluoxetine") + " (NEML)", "20–40 mg daily (ISSM); 10–60 mg studied (EAU)", "Off-label; nausea, reduced libido, delayed effect; do not stop abruptly"],
["Paroxetine (not NEML)", "10–40 mg daily (ISSM); 20–40 mg (EAU)", "Largest effect of SSRIs; withdrawal symptoms"],
["Sertraline (not NEML)", "50–200 mg daily (ISSM); 25–200 mg (EAU)", "Off-label"],
["Clomipramine (not NEML)", "12.5–50 mg daily (ISSM); 25–50 mg (EAU); on demand 15 mg 2–6 h before (EAU RCT)", "Tricyclic; dry mouth, drowsiness"],
["Dapoxetine (not NEML)", "30–60 mg 1–2 h before sex (ISSM; EAU)", "Nausea, dizziness, syncope — avoid alcohol, take with water"],
[dr("lignocaine_gel") + " / lidocaine–prilocaine", "Apply to glans before sex", "Penile and partner numbness; wipe off or use condom"],
[dr("sildenafil") + " (not NEML)", "If ED co-exists", "Not with nitrates"]])}
<p>SSRIs: warn about side effects (including sexual side effects and mood change) and the need for daily use.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Men with depression", "SSRI treats both; monitor mood"],
["Men who have sex with men", "PE occurs; IELT (vaginal) definition does not apply — use control and distress (EAU)"],
["Older men", "Acquired PE often with ED — treat ED"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young man ejaculates within a minute since first sex, very distressed", "Lifelong PE — education, stop–start, daily fluoxetine or topical anaesthetic"],
["50-year-old with new early ejaculation and weak erections", "Acquired PE secondary to ED — treat ED first"],
["Man stops SSRI after 3 days because 'it did nothing'", "Explain that daily SSRIs need time to work; review side effects"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Distress, low self-esteem, anxiety</li><li>Relationship conflict, avoidance of sex</li><li>Difficulty conceiving if ejaculation occurs before penetration</li><li>Drug side effects (SSRI sexual effects, dapoxetine syncope)</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review in a few weeks: control, distress, partner satisfaction, side effects. Many men stop drug treatment early (ISSM) — discuss expectations and combine with behavioural therapy for lasting benefit.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Anatomy of ejaculation", src: "images/ejaculation-anatomy.svg", mod: "Diagram", ctx: "Male pelvis", loc: "Testes, vas, seminal vesicles, prostate, urethra", find: "Path of sperm and seminal fluid during ejaculation", interp: "Emission and expulsion phases; serotonin in the brain delays the reflex", by: "Wumingbai", page: "https://commons.wikimedia.org/wiki/File:Ejaculation_anatomy_en.svg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Premature ejaculation", [F.s("History: latency, control, distress; lifelong or acquired"), F.a, F.d("Erectile dysfunction, prostatitis, thyroid, anxiety?"), F.a, F.b([["Yes", F.e("Treat the cause first")], ["No", F.ok("Education + behavioural techniques")]]), F.a, F.e("Add topical anaesthetic or daily SSRI (or on-demand dapoxetine); couple therapy"), F.a, F.e("Review in weeks; switch or combine if poor response")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing ED", "PE persists", "Ask about erections; treat ED first"],
["Ordering many tests", "No benefit", "Test only if history suggests (EAU)"],
["Judging by minutes alone", "Over- or under-diagnosis", "Use control and distress too"],
["SSRI without counselling", "Early stopping", "Explain onset and side effects"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Latency in lifelong PE (ISSM)?", "About 1 minute or less after vaginal penetration.")}
${qa("Intern/MO", "Three components of the PE definition?", "Short latency, inability to delay, and negative personal consequences.")}
${qa("Intern/MO", "Acquired PE with poor erections — first step?", "Treat erectile dysfunction.")}
${qa("Specialist", "On-demand drug approved for PE in many countries?", "Dapoxetine 30–60 mg 1–2 hours before intercourse.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Serefoglu EC, McMahon CG, Waldinger MD, et al. An evidence-based unified definition of lifelong and acquired premature ejaculation: report of the second International Society for Sexual Medicine Ad Hoc Committee. Sex Med 2014;2(2):41–59. <a href="https://doi.org/10.1002/sm2.27" target="_blank" rel="noopener">doi:10.1002/sm2.27</a></li>
<li id="ref-2">Althof SE, McMahon CG, Waldinger MD, et al. An update of the International Society of Sexual Medicine's guidelines for the diagnosis and treatment of premature ejaculation (PE). Sex Med 2014;2(2):60–90. <a href="https://doi.org/10.1002/sm2.28" target="_blank" rel="noopener">doi:10.1002/sm2.28</a></li>
<li id="ref-3">European Association of Urology. Guidelines on Sexual and Reproductive Health — Disorders of ejaculation. <a href="https://uroweb.org/guidelines/sexual-and-reproductive-health" target="_blank" rel="noopener">uroweb.org</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["ISSM definition 2014", "<span class='pass'>Read directly</span>", "Full text (PMC4184676)"],
["ISSM guideline 2014", "<span class='pass'>Read directly</span>", "Full text (PMC4184677): Table 5 doses"],
["EAU guideline", "<span class='pass'>Read directly</span>", "Online chapter: recommendations, doses"],
["SSRI and clomipramine doses", "<span class='pass'>2 sources</span>", "ISSM + EAU (ranges differ slightly — both shown)"],
["Dapoxetine dose", "<span class='pass'>2 sources</span>", "ISSM + EAU"],
["Bhutan counselling services note", "<span class='unv'>Not read</span>", "Local knowledge"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "peplan"]], "qc")}` }
]
});
