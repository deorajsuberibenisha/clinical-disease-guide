/* Temporomandibular disorders (TMD) — jaw pain, clicking and limited opening. NEW disease (batch N-35, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Temporomandibular myofascial pain syndrome (Klasser, Aug 2025: commonest TMD,
   bruxism, tongue-blade clench test, giant cell arteritis to exclude, NSAID/paracetamol, no long-term opioids, dentist-made oral
   appliance not boil-and-bite, short-term bedtime benzodiazepine or muscle relaxant, most improve in 6–12 months);
   Busse et al., BMJ 2023 MAGIC guideline for chronic TMD pain (abstract: strong for CBT, jaw/postural exercise, mobilisation, manual
   trigger point therapy, usual care; conditional against occlusal splints, benzodiazepines, gabapentin, botulinum toxin, injections;
   strong against irreversible splints, discectomy and NSAID + opioid). DC/TMD 2014 (Schiffman) cited, not read.
   Bhutan STG 2024: no section. */
registerPage({
id: "tmj-disorders",
title: "Temporomandibular Disorders (Jaw Pain)",
subtitle: "Aching jaw muscles, pain on chewing, clicking or limited opening, often with clenching or grinding, is usually a self-limiting muscle problem. Explain, teach jaw rest and exercises, short simple analgesia — and do not miss giant cell arteritis, dental infection, angina or a locked jaw",
age: "Adults and adolescents", specs: ["dental", "ent", "rheum", "medicine"],
keywords: ["temporomandibular disorder", "TMD", "TMJ pain", "jaw pain", "jaw clicking", "locked jaw", "bruxism", "teeth grinding", "clenching", "myofascial pain jaw", "trismus", "facial pain", "earache with normal ear", "occlusal splint"],
related: ["headache-adult", "oral-health", "dental-trauma", "otitis-adult", "trigeminal-neuralgia", "fibromyalgia-adult", "angina-adult", "pmr-gca-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">TMD are the second commonest chronic musculoskeletal pain after low back pain, affecting 6–9% of adults (BMJ 2023).${r(2)} The commonest form is <b>myofascial pain</b> of the chewing muscles, often from clenching or grinding (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Jaw or temple ache, pain on chewing, earache with a normal ear, clicking, limited opening, morning headache.</p></div>
<div><h4>Examine</h4><p>Tender masseter and temporalis, jaw deviation on opening, mouth opening, teeth wear, ear and teeth.</p></div>
<div><h4>Red flags</h4><p>Older patient with new headache and jaw claudication (GCA), fever and swelling (dental infection), pain on exertion (angina), numbness, mass, locked jaw.</p></div>
<div><h4>Treat</h4><p>Explanation, soft diet, jaw rest, stop gum and clenching, jaw and posture exercises, paracetamol or NSAID short term.</p></div>
<div><h4>Avoid</h4><p>Opioids, irreversible tooth grinding or bite changes, surgery (BMJ strong).</p></div>
<div><h4>Course</h4><p>Most settle within 6–12 months even without treatment (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no TMD section. Dentists at district hospitals and the dental departments at JDWNRH and the regional referral hospitals manage TMD and make oral appliances; physiotherapy units can teach jaw exercises. NEML 2025 has paracetamol, ibuprofen and diazepam. Chewing doma (areca nut) for hours a day loads the jaw muscles — ask about it. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Myofascial pain (commonest)", "Aching, tender chewing muscles; pain spreads to temple, ear, neck; worse with clenching"],
["Disc displacement with reduction", "Click on opening and closing; usually painless and harmless"],
["Disc displacement without reduction (closed lock)", "Sudden limited opening, jaw deviates to the affected side"],
["Arthralgia / arthritis", "Joint tenderness, crepitus; osteoarthritis, rheumatoid arthritis"],
["Bruxism", "Sleep grinding or awake clenching; worn teeth, morning jaw ache"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Overload of the jaw", [F.s("Clenching, grinding, prolonged chewing, stress, poor sleep"), F.a, F.e("Muscle fatigue and trigger points in masseter and temporalis"), F.a, F.e("Pain, referred to ear, temple, teeth"), F.a, F.e("Pain → more tension; central sensitisation in chronic cases"), F.a, F.ok("Self-management breaks the cycle")])}
<p>Sleep bruxism and sleep-disordered breathing (obstructive sleep apnoea) are linked to morning headache (Merck).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "BMJ 2023 (chronic pain ≥ 3 months)", "This guide"], [
["Oral appliance (splint)", "Dentist-made appliance helps; avoid long-term boil-and-bite guards", "Conditional against reversible splints; strong against irreversible splints", "Dentist appliance for heavy bruxism (protects teeth); not as main pain treatment"],
["Benzodiazepine / muscle relaxant", "Short-term at bedtime for flares", "Conditional against benzodiazepines", "Avoid, or a few nights only"],
["Paracetamol", "Effective with or without NSAID", "Conditional against paracetamol", "Short course, with exercises"],
["Trigger point / botulinum injections", "Options", "Conditional against", "Not routine"],
["Exercise, CBT, manual therapy", "Physical and behavioural therapy help some", "Strong for", "First line"]])}
<p>The BMJ guideline applies to chronic pain, not acute TMD.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Pain", "Dull ache in front of the ear, cheek or temple; worse with chewing, yawning, clenching"],
["Sounds", "Clicking (disc), grating (arthritis)"],
["Movement", "Limited or deviated opening; jaw may lock"],
["Referred", "Earache with a normal ear, toothache with healthy teeth, headache"],
["Clench test", "Biting gently on 2–3 tongue blades between the back teeth reproduces muscle pain (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Giant cell arteritis", "Older adult, new headache, jaw pain on chewing, scalp tenderness, visual symptoms — ESR/CRP urgently (Merck)"],
["Dental abscess, pericoronitis (wisdom tooth)", "Fever, swelling, trismus, bad tooth"],
["Otitis media/externa", "Abnormal ear examination"],
["Trigeminal neuralgia", "Electric-shock pain, triggers, seconds long"],
["Angina", "Jaw pain on exertion, relieved by rest"],
["Parotitis, tumour", "Swelling, mass, facial weakness"],
["Tetanus", "Trismus after a wound, spasms"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Diagnosis is clinical. X-rays rarely help but can exclude arthritis or other disease (Merck).${r(1)} ESR and CRP if GCA is possible; dental X-ray (OPG) for tooth causes; sleep study if sleep apnoea is suspected; MRI only for a locked jaw or before surgery.</p>
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Tick the findings to see red flags and the plan.</p>
<div class="calc" data-calc="tmdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Self-management (everyone)</h4>
<ul>
<li>Explain that TMD is common, not dangerous and usually improves.</li>
<li>Jaw rest: soft diet for a while, small bites, no gum, no wide yawning; stop chewing doma or betel for long periods.</li>
<li>Notice and stop daytime clenching ("lips together, teeth apart"); warm packs.</li>
<li><b>Jaw stretching and posture exercises</b>, ideally taught by a physiotherapist (BMJ strong).${r(2)}</li>
<li>Stress, sleep and mood: CBT or relaxation where available (BMJ strong for CBT).</li>
</ul>
<h4>Medicines</h4>
<ul>
<li>NSAID or paracetamol, short term (Merck); no opioids except very briefly (Merck); NSAID + opioid strongly discouraged (BMJ).</li>
<li>Low-dose amitriptyline at night may help chronic pain (antidepressants useful in some — Merck).</li>
</ul>
<h4>Refer</h4>
<ul><li>Dentist: heavy bruxism with tooth wear (appliance), dental cause.</li><li>Oral and maxillofacial surgeon: closed lock not settling, arthritis, mass.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("ibuprofen"), "400 mg 8-hourly with food, 1–2 weeks", "Acute pain"],
[dr("paracetamol"), "1 g 6-hourly (max 4 g)", "Alone or with NSAID"],
[dr("amitriptyline"), "10 mg at night, increase slowly", "Chronic pain, poor sleep"],
[dr("diazepam"), "2–5 mg at night for a few nights only", "Merck option for flares; BMJ conditional against; caution in sleep apnoea"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Common with stress and gum chewing; reassurance and exercises"],
["Older adults", "Exclude GCA and arthritis first"],
["Sleep apnoea", "Avoid benzodiazepines and muscle relaxants (Merck)"],
["Rheumatoid or juvenile arthritis", "TMJ involvement; rheumatology"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman of 72 with new temple and jaw pain while eating", "ESR/CRP and treat as GCA until excluded"],
["Student with exam stress, morning jaw ache and worn teeth", "Self-care, exercises, dentist for appliance"],
["Jaw suddenly cannot open beyond two fingers after a click stopped", "Closed lock: analgesia, gentle exercise, refer to maxillofacial surgeon"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Chronic pain, poor sleep, low mood</li><li>Tooth wear and fracture (bruxism)</li><li>Persistent limited opening</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 4–6 weeks; most improve. If pain lasts 3 months or more, use the BMJ chronic-pain approach (exercise, manual therapy, CBT) and avoid invasive treatments.${r(2)}</p>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Temporomandibular joint", src: "images/tmj-anatomy.svg", mod: "Diagram", ctx: "Anatomy", loc: "Jaw joint", find: "Condyle, articular disc and temporal bone", interp: "Disc displacement causes clicking or locking", by: "Frank Gaillard (derivative)", page: "https://commons.wikimedia.org/wiki/File:Temporomandibular_joint_number.svg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Jaw or face pain", [F.d("Red flags? (GCA, infection, exertional, mass, numbness)"), F.a, F.b([["Yes", F.e("Investigate the cause first")], ["No", F.s("Explain, jaw rest, exercises, NSAID/paracetamol")]]), F.a, F.d("Better in 4–6 weeks?"), F.a, F.b([["Yes", F.ok("Self-care")], ["No", F.e("Physiotherapy, CBT, dentist for bruxism; maxillofacial if locked")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling jaw pain TMD in an older adult", "Missed GCA and blindness", "ESR/CRP"],
["Grinding teeth down to 'fix the bite'", "Irreversible, no benefit", "BMJ strong against"],
["Long-term opioids or benzodiazepines", "Dependence, no lasting benefit", "Exercise and CBT"],
["Treating a painless click", "Unnecessary", "Reassure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type of TMD?", "Myofascial pain of the chewing muscles.")}
${qa("Intern/MO", "Which serious condition must be excluded in an older adult with jaw pain on chewing?", "Giant cell arteritis — ESR/CRP.")}
${qa("Intern/MO", "First-line treatment?", "Explanation, jaw rest, exercises, short-term NSAID or paracetamol.")}
${qa("Specialist", "What does the BMJ 2023 guideline strongly recommend against?", "Irreversible oral splints, discectomy, NSAID with opioid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Klasser GD. Temporomandibular myofascial pain syndrome. Merck Manual Professional Version. Reviewed August 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/temporomandibular-disorders/temporomandibular-myofascial-pain-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Busse JW, Casassus R, Carrasco-Labra A, et al. Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline. BMJ 2023;383:e076227. <a href="https://doi.org/10.1136/bmj-2023-076227" target="_blank" rel="noopener">doi:10.1136/bmj-2023-076227</a></li>
<li id="ref-3">Schiffman E, Ohrbach R, Truelove E, et al. Diagnostic criteria for temporomandibular disorders (DC/TMD). J Oral Facial Pain Headache 2014;28(1):6–27. <a href="https://doi.org/10.11607/jop.1151" target="_blank" rel="noopener">doi:10.11607/jop.1151</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Myofascial TMD page"],
["BMJ 2023", "<span class='pass'>Read directly</span>", "Abstract with all recommendations"],
["DC/TMD 2014", "<span class='unv'>Not read</span>", "Cited by Merck; DOI verified"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists"],
["Types table (disc displacement, arthralgia)", "<span class='unv'>Not read</span>", "DC/TMD categories; Merck overview page not reachable"],
["Amitriptyline dose", "<span class='unv'>Not read</span>", "From drug card; TMD-specific dose not in sources read"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "tmdcheck"]], "qc")}` }
]
});
