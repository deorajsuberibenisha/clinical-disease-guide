/* Care in the last days of life — NEW (batch N-134, 16 Dec 2026). Related: palliative-care, palliative-child, death-certification, resuscitation-decisions, childhood-grief, palliative-breathlessness. Sources read: NICE NG31 Care of dying adults in the last days of life (recognising dying, ≥ 24-hourly review; avoid unhelpful tests; communication and prognosis; shared decisions, named lead, individual care plan; drinking, mouth care, clinically assisted hydration trial reviewed 12-hourly; medicine review; SC/IV not IM; syringe pump if > 2–3 PRN doses/24 h; lowest effective dose; pain incl. urinary retention; breathlessness; nausea; obstructive bowel; agitation — benzodiazepine; delirium — antipsychotic; noisy secretions — reassure, anticholinergic, review). Merck Symptom relief for the dying patient (anticholinergics; delirium prevention). Marked: doses, sublingual atropine, Bhutan practices (expert/local). No image used. */
registerPage({
id: "last-days-of-life",
title: "Care in the last days of life",
subtitle: "When someone is dying, good care means honest talk with the family, stopping what no longer helps, mouth care and sips, and quick relief of pain, agitation, breathlessness and noisy breathing with small injections or a syringe pump — often at home, respecting the family's rites.",
age: "Adults", specs: ["pall"],
keywords: ["end of life care","last days of life","dying patient","terminal agitation","death rattle","syringe driver","anticipatory medicines"],
related: ["palliative-care","palliative-child","death-certification","resuscitation-decisions","childhood-grief","palliative-breathlessness"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recognise dying, talk honestly, agree an individual plan and review at least daily (NICE).${r(1)} Use SC/IV not IM; a syringe pump if &gt; 2–3 PRN doses in 24 h; benzodiazepine for agitation, antipsychotic for delirium, anticholinergic for distressing secretions (NICE).${r(1)}</p>
<div class="glance">
<div><h4>Talk</h4><p>Honestly.</p></div>
<div><h4>Stop</h4><p>Unhelpful.</p></div>
<div><h4>Mouth</h4><p>Care.</p></div>
<div><h4>PRN</h4><p>SC.</p></div>
<div><h4>> 2–3/day</h4><p>Pump.</p></div>
<div><h4>Review</h4><p>Daily.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese families prefer death at home with prayers and rituals (phowa) — plan medicines, family teaching and contact numbers ${LB.loc()}. ${dr("morphine")}, ${dr("midazolam")}, ${dr("haloperidol")} are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Anticipatory medicines", html: `
${tbl(["Symptom", "Drug"], [["Pain/breathlessness", dr("morphine")],["Agitation", dr("midazolam")],["Delirium/nausea", dr("haloperidol")],["Secretions", "Hyoscine/glycopyrronium/" + dr("atropine")]])}<p>Doses ${LB.exp()}</p>
` },

{ id: "patho", title: "Signs of dying", html: `
<p>Reduced intake, drowsiness, breathing changes, mottling ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Hydration", html: `
<p>Clinically assisted hydration may help thirst/delirium but may not prolong life — trial and review (NICE).</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Needs (physical, psychological, social, spiritual) at least daily (NICE).</li></ul>
` },

{ id: "ddx", title: "Reversible causes of agitation", html: `
${tbl(["Cause", "Action"], [["Urinary retention", "Catheter"],["Pain", "Analgesia"],["Constipation", "Relieve"],["Hyponatraemia, kidney failure", "Consider"]])}<p>(NICE)</p>
` },

{ id: "invest", title: "Tests", html: `
<p>Avoid investigations unlikely to change care (NICE).</p>
` },

{ id: "staging", title: "Last-days tool", html: `
<p>Tick symptoms and enter PRN doses: the tool builds the plan (NICE).</p>
<div class="calc" data-calc="lastdays"></div>
` },

{ id: "manage", title: "Management (NICE)", html: `
<ul><li>SC PRN medicines; pump if &gt; 2–3 doses/day.</li><li>Mouth care, sips; hydration trial if indicated.</li><li>Family support; spiritual care.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("morphine"), "Reduce in kidney failure " + LB.exp()],[dr("midazolam"), "Agitation"],[dr("haloperidol"), "Delirium"]])}
` },

{ id: "populations", title: "Children", html: `
<p>See palliative-child.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Restless dying man, bladder distended", "Catheter"],
["Family distressed by rattling breathing", "Reassure, reposition, anticholinergic"],
["4 PRN morphine doses today", "Syringe pump"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Unrecognised dying, missed retention, poor communication ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bereavement support (see childhood-grief); death certification (see death-certification).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dying patient", [F.s("Recognise, communicate"), F.a, F.e("Stop unhelpful; anticipatory SC medicines"), F.a, F.e("Daily review; pump if needed")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["IM injections", "Painful", "SC"],
["Forgetting mouth care", "Distress", "Regular"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Route for medicines?", "SC or IV, not IM (NICE).")}
${qa("Intern/MO", "When syringe pump?", "> 2–3 PRN doses/24 h (NICE).")}
${qa("Specialist", "Delirium drug?", "Antipsychotic trial (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG31. Care of dying adults in the last days of life. <a href="https://www.nice.org.uk/guidance/ng31/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional Version. Symptom relief for the dying patient.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE NG31", "<span class='pass'>Read directly</span>", "Core"],
["Doses, Bhutan", "<span class='warn'>Expert/local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "lastdays"]], "qc")}
` }
]
});
