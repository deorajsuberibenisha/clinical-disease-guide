/* Ptosis (drooping upper eyelid). NEW disease (batch N-86, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (ptosis only as a sign of snake envenomation and botulism-type neurotoxicity). AAO EyeWiki,
   Congenital blepharoptosis (ptosis) (status Aug 2026: drooping eyelid; congenital = at birth or within first year, localised
   myogenic dysgenesis; types — congenital, acquired myogenic, aponeurotic, neurogenic, mechanical, traumatic; pseudoptosis;
   neurogenic — third nerve palsy, Horner (ptosis, miosis, anhidrosis), Marcus Gunn jaw-winking, myasthenia (fluctuating ptosis
   with strabismus; single-fibre EMG, Tensilon or ice test, AChR antibody); neuroimaging for new third nerve palsy or new Horner;
   measure palpebral fissure and levator function in mm; amblyopia → immediate surgery; amblyopia may not reverse after 7–10 years;
   monitor every 3–12 months; levator resection needs moderate function: 4–6 mm → ≥ 22 mm resection, 6–8 mm → 16–18 mm, > 8 mm →
   10–13 mm; < 4 mm → frontalis suspension (autogenous fascia lata if > 3 years); otherwise surgery often at 3–4 years; ≥ 50% may need
   repeat surgery in 8–10 years). Merck Third cranial nerve disorders (Aug 2025: diplopia, ptosis, adduction/vertical gaze palsy;
   pupil-involving — aneurysm (especially posterior communicating) or transtentorial herniation; pupil-sparing — ischaemia (diabetes,
   hypertension); dilated pupil + sudden severe headache or reducing consciousness → immediate CT or MRI). */
registerPage({
id: "ptosis",
title: "Ptosis (Drooping Eyelid)",
subtitle: "A drooping upper eyelid. In babies it is usually a weak lid-lifting muscle present from birth, and the main danger is a lazy eye (amblyopia) if the lid covers the pupil. In adults it is usually a stretched lid tendon with age — but a new droop can be the first sign of a nerve palsy from a brain aneurysm, of Horner syndrome, or of myasthenia gravis, so the pupil and eye movements must always be checked.",
age: "Any age — babies (congenital) and adults (acquired)", specs: ["eye", "neuro", "paeds"],
keywords: ["ptosis", "blepharoptosis", "drooping eyelid", "congenital ptosis", "aponeurotic ptosis", "third nerve palsy", "oculomotor palsy", "Horner syndrome", "myasthenia ptosis", "ice pack test", "levator function", "frontalis sling", "amblyopia ptosis"],
related: ["myasthenia-adult", "squint-amblyopia", "eyelid-disorders", "botulism", "stroke-adult", "headache-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Every new ptosis needs the pupil checked: a droopy lid with a <b>dilated</b> pupil and eye-movement palsy is a third nerve palsy from an aneurysm until imaging says otherwise (Merck).${r(2)} In a child, a lid covering the pupil threatens amblyopia — surgery is urgent then (EyeWiki).${r(1)}</p>
<div class="glance">
<div><h4>Child</h4><p>Congenital; watch for amblyopia (EyeWiki).</p></div>
<div><h4>Pupil big</h4><p>Third nerve palsy — urgent scan (Merck).</p></div>
<div><h4>Pupil small</h4><p>Horner — scan if new (EyeWiki).</p></div>
<div><h4>Variable</h4><p>Myasthenia — ice test, AChR antibodies (EyeWiki).</p></div>
<div><h4>Measure</h4><p>Levator function in mm (EyeWiki).</p></div>
<div><h4>Surgery</h4><p>Levator resection or frontalis sling (EyeWiki).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG lists ptosis as a sign of neurotoxic snake envenomation — after a snakebite, ptosis means antivenom and airway watch, not an eyelid problem. Oculoplastic surgery is done at the national referral hospital. In district hospitals, the essential tasks are: check the pupils and eye movements, refer a pupil-involving palsy as an emergency, and send any child whose lid covers the pupil for early ophthalmology review.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Clue (EyeWiki; Merck)"], [
["Congenital", "Present at birth/first year; poor levator"],
["Aponeurotic", "Older adults; stretched tendon"],
["Myogenic (acquired)", "Muscle disease"],
["Neurogenic", "Third nerve, Horner, myasthenia, Marcus Gunn"],
["Mechanical", "Heavy lid mass"],
["Pseudoptosis", "Lid looks low but isn't (e.g. other lid retracted)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Ptosis", [F.s("Weak levator muscle, tendon or nerve supply"), F.a, F.e("Upper lid sits low"), F.a, F.b([["Child, lid over pupil", F.e("Amblyopia")], ["Adult", F.e("Visual field loss; may signal nerve disease")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Timing of congenital surgery", "Urgent if amblyopia; otherwise often 3–4 years (EyeWiki)", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Finding", "Meaning"], [
["Dilated pupil + ophthalmoplegia", "Compressive third nerve palsy — aneurysm (Merck)"],
["Pupil spared + ophthalmoplegia", "Ischaemic third nerve palsy — diabetes, hypertension (Merck)"],
["Small pupil, mild ptosis, reduced sweating", "Horner syndrome (EyeWiki)"],
["Fluctuating ptosis with double vision", "Myasthenia (EyeWiki)"],
["Lid moves with jaw/chewing", "Marcus Gunn jaw-winking (EyeWiki)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pseudoptosis", "Other lid retracted (e.g. thyroid eye disease — Merck lid retraction)"],
["Lid swelling/mass", "Mechanical"],
["Neurotoxic snakebite / botulism", "Bulbar weakness, history (STG)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Pupils, eye movements, levator function (mm)", "All (EyeWiki)"],
["Urgent CT/MRI", "Pupil-involving third nerve palsy, new Horner (Merck; EyeWiki)"],
["Ice test, AChR antibody, single-fibre EMG", "Suspected myasthenia (EyeWiki)"],
["Visual acuity, refraction", "Children — amblyopia"]])}
` },

{ id: "staging", title: "Ptosis triage helper", html: `
<p>Enter levator function and tick the findings; the tool gives urgency and the surgical option band (EyeWiki; Merck).</p>
<div class="calc" data-calc="ptosisplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Treat the cause</b> for neurogenic ptosis (Merck).${r(2)}</li>
<li><b>Child</b>: monitor vision every 3–12 months; amblyopia → immediate surgery; otherwise surgery often at 3–4 years (EyeWiki).${r(1)}</li>
<li><b>Surgery by levator function</b> (EyeWiki): &gt; 8 mm → 10–13 mm resection; 6–8 mm → 16–18 mm; 4–6 mm → ≥ 22 mm; &lt; 4 mm → frontalis suspension.</li>
<li>Half or more may need repeat surgery in 8–10 years (EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Pyridostigmine", "If myasthenia confirmed", "See myasthenia page"],
["Antivenom", "Neurotoxic snakebite with ptosis (STG)", "See snakebite guidance"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Amblyopia risk; may not reverse after 7–10 years (EyeWiki)"],
["Diabetics", "Pupil-sparing third nerve palsy (Merck)"],
["Snakebite victims", "Ptosis = neurotoxicity (STG)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["45-year-old: sudden headache, right ptosis, dilated pupil", "Emergency CT/CT angiography (Merck)"],
["Diabetic, ptosis + double vision, pupil normal", "Likely ischaemic; still neurology review"],
["Baby whose lid covers the pupil", "Urgent ophthalmology — amblyopia (EyeWiki)"],
["Ptosis worse in the evening", "Myasthenia — ice test, antibodies"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (EyeWiki)"], [
["Amblyopia", "Children"],
["Head tilt (torticollis)", "Chin-up posture"],
["Recurrence after surgery", "≥ 50% at 8–10 years"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Children: vision checks every 3–12 months (EyeWiki). Adults: depends on cause.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Congenital ptosis", src: "images/congenital-ptosis.jpg", mod: "Clinical photograph", ctx: "Congenital ptosis", loc: "Right upper eyelid", find: "The right upper lid sits lower and covers more of the iris than the left, with a weaker lid crease", interp: "Measure levator function to choose levator resection or frontalis suspension (EyeWiki)", by: "Andrewya", page: "https://commons.wikimedia.org/wiki/File:Congenitalptosis.JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Drooping eyelid", [F.d("Pupil dilated + eye movement palsy?"), F.a, F.b([["Yes", F.e("Emergency imaging — aneurysm")], ["No", F.d("Small pupil / fluctuating?")]]), F.a, F.b([["Yes", F.e("Horner work-up / myasthenia tests")], ["No", F.ok("Congenital or aponeurotic — eye surgeon")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not checking the pupil", "Missed aneurysm", "Always compare pupils"],
["Waiting in a baby with lid over pupil", "Permanent amblyopia", "Early referral"],
["Calling snakebite ptosis 'tiredness'", "Respiratory paralysis", "Ptosis = neurotoxicity (STG)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Horner triad?", "Ptosis, miosis, anhidrosis (EyeWiki).")}
${qa("Intern/MO", "Pupil-involving third nerve palsy suggests?", "Aneurysm (posterior communicating) or herniation (Merck).")}
${qa("Specialist", "Levator function under 4 mm — operation?", "Frontalis suspension (EyeWiki).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Academy of Ophthalmology EyeWiki. Congenital blepharoptosis (ptosis). Aug 2026. <a href="https://eyewiki.org/Congenital_Blepharoptosis_(Ptosis)" target="_blank" rel="noopener">eyewiki.org</a></li>
<li id="ref-2">Merck Manual Professional. Third cranial nerve (oculomotor) disorders. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/third-cranial-nerve-oculomotor-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (snakebite).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read directly</span>", "Snakebite sign"],
["EyeWiki, Merck", "<span class='pass'>Read directly</span>", "2025–26"],
["Levator surgery bands", "<span class='unv'>1 source</span>", "EyeWiki"],
["Calculator", "<span class='pass'>Tested</span>", "ptosisplan"]], "qc")}` }
]
});
