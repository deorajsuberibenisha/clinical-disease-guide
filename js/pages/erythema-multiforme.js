/* Erythema multiforme. NEW disease (batch N-89, 9 Dec 2026). Related: sjs-adult, sjs-child, urticaria.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: aciclovir 3% eye ointment; oral aciclovir/valaciclovir not confirmed.
   Merck Manual Professional, Erythema multiforme (Sept 2026, read directly 9 Dec 2026: inflammatory reaction with target or iris
   lesions — annular, violaceous centre and pink halo separated by a pale ring; commonest cause herpes simplex (HSV-1 > HSV-2);
   also Mycoplasma, other infections (hepatitis C), drugs (allopurinol, anticonvulsants, sulfonamides), vaccines, possibly SLE;
   now considered a separate entity from SJS/TEN; oral mucosa may be involved, painful, impairs eating; widespread purpuric macules
   and blisters with trunk/face involvement suggest SJS instead; lesions resolve spontaneously but often recur; recurrent HSV-related —
   suppressive aciclovir 400 mg every 12 h, famciclovir 250 mg every 12 h or valaciclovir 500 mg every 12 h for 6 months).
   DermNet, Erythema multiforme (2022: target lesions with three zones; minor vs major by mucosal involvement; ~90% infection-related;
   resolves within ~4 weeks, up to 6 in severe). */
registerPage({
id: "erythema-multiforme",
title: "Erythema Multiforme",
subtitle: "A sudden rash of round 'target' spots — a dark centre, a pale ring and a red outer ring — often on the hands, arms and legs, sometimes with mouth sores. It is usually a reaction to a cold sore (herpes simplex) infection, less often to Mycoplasma or a medicine. It settles by itself in a few weeks but can keep coming back with each cold sore; then antiviral tablets taken daily for months prevent attacks. It is different from Stevens-Johnson syndrome.",
age: "Children and young adults mostly; any age", specs: ["derm", "medicine"],
keywords: ["erythema multiforme", "target lesions", "iris lesions", "herpes associated erythema multiforme", "EM major", "EM minor", "recurrent erythema multiforme", "mycoplasma rash", "oral ulcers target rash"],
related: ["sjs-adult", "sjs-child", "urticaria", "lichen-planus"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fixed target lesions on the limbs, often after a cold sore = erythema multiforme; herpes simplex is the commonest cause (Merck).${r(1)} Widespread purpuric macules and blisters on the trunk and face suggest Stevens-Johnson syndrome instead. Frequent recurrences: suppressive antiviral for 6 months.</p>
<div class="glance">
<div><h4>Lesion</h4><p>Target: dark centre, pale ring, red halo.</p></div>
<div><h4>Cause</h4><p>HSV commonest; ~90% infection (DermNet).</p></div>
<div><h4>Mucosa</h4><p>EM major if mucosa involved (DermNet).</p></div>
<div><h4>Course</h4><p>Resolves in ~4 weeks (DermNet).</p></div>
<div><h4>Recurs</h4><p>Often (Merck).</p></div>
<div><h4>Prevent</h4><p>Aciclovir 400 mg 12-hourly × 6 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Oral aciclovir availability should be checked locally (NEML lists the eye ointment). The key safety task is to tell erythema multiforme from Stevens-Johnson syndrome — blistering on the trunk and face, skin peeling or a new drug in the past weeks needs same-day referral.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Lesion", "Target/iris: violaceous centre, pale ring, pink halo (Merck)"],
["Causes", "HSV (commonest), Mycoplasma, drugs, vaccines (Merck)"],
["Minor vs major", "Mucosal involvement = major (DermNet)"],
["Relation to SJS", "Separate entity (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Erythema multiforme", [F.s("HSV or other trigger"), F.a, F.e("Immune reaction in skin"), F.a, F.e("Target lesions ± mouth sores"), F.a, F.b([["Self-limited", F.ok("~4 weeks")], ["Recurrent", F.e("With HSV flares")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "DermNet", "This guide"], [
["Duration", "Resolves spontaneously", "~4 weeks, up to 6", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Target lesions", "Merck; DermNet"],
["Painful mouth lesions, poor intake", "Merck"],
["Preceding cold sore", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Stevens-Johnson syndrome / TEN", "Widespread purpuric macules, blisters, trunk/face (Merck)"],
["Urticaria", "Lesions move within 24 h"],
["Fixed drug eruption", "Same site recurrence with drug"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Clinical diagnosis", "Typical targets"],
["HSV swab of cold sore", "Cause"],
["Mycoplasma testing", "Chest symptoms"],
["Skin biopsy", "If unsure"]])}
` },

{ id: "staging", title: "EM helper", html: `
<p>Tick the features; the tool separates EM minor/major from SJS warning signs and gives prevention advice (Merck; DermNet).</p>
<div class="calc" data-calc="emplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Remove or treat the cause (stop suspect drug; treat Mycoplasma) (Merck).${r(1)}</li>
<li>Symptomatic care; mouth care and fluids if oral lesions.</li>
<li><b>Recurrent HSV-associated</b>: aciclovir 400 mg every 12 h, famciclovir 250 mg every 12 h or valaciclovir 500 mg every 12 h for 6 months (Merck).</li>
<li>Severe mucosal disease or eye involvement → specialist.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (Merck)", "Notes"], [
["Aciclovir", "400 mg every 12 h × 6 months", "Recurrent"],
["Valaciclovir", "500 mg every 12 h × 6 months", ""],
["Famciclovir", "250 mg every 12 h × 6 months", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children with chest infection", "Mycoplasma (Merck)"],
["On allopurinol, anticonvulsants, sulfonamides", "Drug cause (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Target spots on palms a week after cold sore", "EM minor — reassure"],
["Fourth episode this year, each after cold sore", "Aciclovir 400 mg 12-hourly for 6 months"],
["Started carbamazepine 2 weeks ago; blisters on trunk", "SJS — stop drug, refer urgently"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Painful mouth, dehydration", "Merck"],
["Recurrence", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review if recurrent; consider suppressive antiviral (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Target lesion", src: "images/em-target-lesion.jpg", mod: "Clinical photograph", ctx: "Target lesion", loc: "Leg", find: "A round red plaque with a darker centre and surrounding paler and red zones, with smaller nearby lesions", interp: "Target (iris) lesions with zones of colour are typical of erythema multiforme (Merck)", by: "Kilbad", page: "https://commons.wikimedia.org/wiki/File:Target_lesion_2.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Target-like rash", [F.d("Blisters on trunk/face, skin peeling, new drug?"), F.a, F.b([["Yes", F.e("Possible SJS — urgent")], ["No", F.e("EM — treat cause, symptomatic")]]), F.a, F.d("Frequent recurrences?"), F.a, F.ok("Suppressive antiviral 6 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling SJS 'erythema multiforme'", "Delay in stopping drug", "Check trunk, blisters (Merck)"],
["Missing the HSV link", "Recurrences continue", "Ask about cold sores"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Herpes simplex virus (Merck).")}
${qa("Intern/MO", "Feature that makes EM 'major'?", "Mucosal involvement (DermNet).")}
${qa("Specialist", "Suppressive regimen?", "Aciclovir 400 mg 12-hourly for 6 months (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Erythema multiforme. Sept 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-inflammatory-skin-disorders/erythema-multiforme" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">DermNet. Erythema multiforme. 2022. <a href="https://dermnetnz.org/topics/erythema-multiforme" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, DermNet", "<span class='pass'>Read directly</span>", ""],
["Antiviral doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "emplan"]], "qc")}` }
]
});
