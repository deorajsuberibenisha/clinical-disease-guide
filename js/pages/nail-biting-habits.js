/* Nail biting and other body-focused repetitive behaviours (lip biting, cheek chewing, thumb sucking) — NEW (batch N-122, 16 Dec 2026).
   Related: nail-disorders, paronychia, tic-disorders, anxiety-depression-child, ocd-adult, anxiety-adult, dental-caries.
   Sources read: Merck Manual Professional, Body-focused repetitive behavior disorder (Nov 2025; updated Jan 2026): repetitive body-focused
   behaviours other than hair pulling/skin picking (nail biting, lip biting, cheek chewing) with attempts to stop; "other specified OCD and
   related disorder" in DSM-5-TR; automatic or focused; preceded by tension relieved by the behaviour, often gratification; not driven by
   obsessions or appearance concerns; unable to stop; severe nail biting/picking (onychotillomania) → washboard/habit-tic nail deformity,
   subungual haemorrhage; diagnosis — behaviours, repeated attempts to stop, distress/impairment; treatment — CBT habit reversal training;
   no high-quality drug studies — consider N-acetylcysteine, memantine, SSRIs, clomipramine by analogy. Marked: prevalence in children
   (~20–30%), paronychia/dental/pinworm complications, bitter nail varnish, thumb-sucking age thresholds (expert). */
registerPage({
id: "nail-biting-habits",
title: "Nail biting and other repetitive habits",
subtitle: "Nail biting, cuticle picking, lip biting, cheek chewing and thumb sucking are very common, especially in children and anxious adults. Most are harmless and fade, but some cause infection, nail deformity, dental problems or real distress. Habit reversal training is the treatment with the best evidence; nagging and punishment make it worse.",
age: "Children and adults", specs: ["psych", "paeds", "derm"],
keywords: ["nail biting", "onychophagia", "cuticle picking", "onychotillomania", "lip biting", "cheek chewing", "thumb sucking", "body-focused repetitive behaviour", "BFRB", "habit reversal training", "habit tic nail"],
related: ["nail-disorders", "tic-disorders", "anxiety-depression-child", "ocd-adult", "anxiety-adult", "dental-caries"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Body-focused repetitive behaviours such as nail biting, lip biting and cheek chewing are often preceded by tension that the behaviour relieves; people try to stop but cannot (Merck).${r(1)} It becomes a disorder when it causes <b>distress or impairment</b> (Merck).${r(1)} Severe biting or picking deforms nails (washboard "habit-tic" nails) (Merck).${r(1)} <b>Habit reversal training</b> is the main treatment (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>Children, teens.</p></div>
<div><h4>Driver</h4><p>Tension relief.</p></div>
<div><h4>Disorder if</h4><p>Distress, harm.</p></div>
<div><h4>Harm</h4><p>Paronychia, nails, teeth.</p></div>
<div><h4>Treat</h4><p>Habit reversal.</p></div>
<div><h4>Avoid</h4><p>Nagging, punishment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Habits are often noticed by teachers; school counsellors (present in most Bhutanese secondary schools) can teach simple habit-reversal steps ${LB.loc()}. Check for exam stress and family stressors ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Behaviours", html: `
${tbl(["Behaviour", "Note"], [
["Nail biting (onychophagia)", "Merck example"],
["Nail/cuticle picking (onychotillomania)", "Nail deformity (Merck)"],
["Lip biting, cheek chewing", "Merck examples"],
["Thumb/finger sucking", "Normal in infants; dental effects if persisting beyond ~4–5 years " + LB.exp()],
["Hair pulling, skin picking", "Separate disorders (Merck)"]])}
` },

{ id: "patho", title: "Why it happens", html: `<p>Behaviours may be automatic (done without awareness, e.g. reading, screens) or focused (to relieve tension or an urge); relief and gratification reinforce them (Merck).${r(1)} They are not driven by obsessions or appearance concerns (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Bitter nail varnish", "Useful reminder", "Limited evidence", "Adjunct to habit reversal " + LB.exp()],
["Medication", "SSRIs, NAC", "No high-quality studies (Merck)", "Only for severe/comorbid cases"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Which behaviours, when, where, triggers (boredom, stress), awareness (Merck).</li>
<li>Attempts to stop; distress; school/work/social impact (Merck).</li>
<li>Examine nails (short, ragged, washboard ridges, paronychia), lips, cheeks, teeth ${LB.exp()}.</li>
<li>Screen for anxiety, ADHD, OCD, tics ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["OCD", "Obsessions drive compulsions (Merck: BFRB not obsession-driven)"],
["Tic disorder", "Sudden brief movements, urge"],
["Self-harm", "Intent to hurt, other injuries " + LB.exp()],
["Nail disease (psoriasis, fungal)", "Pitting, onycholysis"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>None routinely ${LB.exp()}. Swab infected paronychia; consider iron deficiency or pica if eating nails/other items ${LB.exp()}.</p>` },

{ id: "staging", title: "Habit severity and plan tool", html: `
<p>Tick the features: the tool rates severity and gives a habit-reversal plan (Merck criteria; plan expert).</p>
<div class="calc" data-calc="habitplan"></div>
` },

{ id: "manage", title: "Habit reversal training", html: `
<ol>
<li><b>Awareness</b>: record when and where it happens (Merck: HRT).</li>
<li><b>Competing response</b>: when the urge comes, clench fists or hold an object for 1 minute ${LB.exp()}.</li>
<li><b>Stimulus control</b>: keep nails short, gloves/plasters, fidget toy, bitter varnish ${LB.exp()}.</li>
<li><b>Social support</b>: family gently prompts and praises — no scolding ${LB.exp()}.</li>
<li>Treat anxiety/ADHD if present ${LB.exp()}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `<p>No high-quality studies; by analogy with trichotillomania, N-acetylcysteine, memantine, SSRIs (e.g. ${dr("fluoxetine")}) or clomipramine may be considered for severe cases (Merck).${r(1)} Treat paronychia as in that chapter.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Young children", "Usually outgrow; ignore and redirect " + LB.exp()],
["Children with ADHD/autism", "More common " + LB.exp()],
["Adults", "Often with anxiety (Merck: tension)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child bites nails till they bleed before exams", "HRT + stress plan; check anxiety"],
["Thumb sucking at 7 with open bite", "Dental review, gentle reminder strategies"],
["Adult with washboard thumbnails", "Habit-tic deformity — HRT, covering the nail"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Nail deformity, subungual haemorrhage", "Merck"],
["Paronychia, warts spread", LB.exp()],
["Dental malocclusion, enamel wear", LB.exp()],
["Pinworm reinfection", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 4–8 weeks; refer to psychology if distress persists ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Repetitive habit", [F.d("Harm or distress?"), F.a, F.b([["Yes", F.e("Habit reversal ± treat anxiety; psychology")], ["No", F.e("Reassure, redirect, short nails")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Scolding", "Raises tension", "Praise, prompts"],
["Ignoring anxiety", "Habit persists", "Screen"],
["Mistaking for OCD", "Wrong treatment", "No obsessions (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name three BFRBs.", "Nail biting, lip biting, cheek chewing (Merck).")}
${qa("Intern/MO", "First-line treatment?", "Habit reversal training (Merck).")}
${qa("Specialist", "Nail deformity from picking?", "Washboard / habit-tic nails (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Body-focused repetitive behavior disorder (Nov 2025). <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/obsessive-compulsive-and-related-disorders/body-focused-repetitive-behavior-disorder" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck BFRB", "<span class='pass'>Read directly</span>", "Definition, HRT"],
["HRT steps", "<span class='warn'>Expert</span>", "Standard technique"],
["Calculator", "<span class='pass'>Tested</span>", "habitplan"]], "qc")}` }
]
});
