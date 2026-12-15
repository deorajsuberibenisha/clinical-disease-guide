/* Loss of smell (anosmia, hyposmia) — NEW (batch N-115, 15 Dec 2026).
   Related: rhinosinusitis-adult, allergic-rhinitis, covid-19, headinjury-adult, parkinsons-adult, dementia-adult, nasal-obstruction.
   Sources read: Merck Manual Professional, Anosmia (Mar 2025/Sept 2026: anosmia complete, hyposmia partial; unilateral often unrecognised; patients
   complain of loss of taste/flavour; mechanisms — obstruction, neuroepithelium destruction, central pathways; causes — allergic rhinitis,
   polyps, chronic sinusitis, atrophic rhinitis, COVID-19, viral URI (14–26%), drugs, toxins (cadmium, manganese), tumours (rare), Alzheimer,
   MS, head trauma, intracranial surgery/infection; major causes head trauma (young), viral infection, Alzheimer (older); red flags — head
   injury, neurological signs, sudden onset, COVID exposure; office test with coffee/cinnamon crude; CT head/sinuses then MRI if no cause;
   treatment of cause; smell may not recover; flavouring; smoke alarms; caution with stored food and natural gas; ageing — marked after 70)
   and Overview of smell and taste abnormalities. Marked: smell training, Parkinson's association, LPG adaptation (expert/local). No image used. */
registerPage({
id: "smell-loss",
title: "Loss of smell (anosmia)",
subtitle: "Loss of smell often feels like loss of taste. Most follows a viral infection (including COVID-19), sinus disease or a head injury. It can also be an early sign of Parkinson's or Alzheimer's. Whatever the cause, people who cannot smell are at risk from gas leaks, smoke and spoiled food.",
age: "Adults", specs: ["ent", "neuro"],
keywords: ["anosmia", "loss of smell", "hyposmia", "smell disorder", "olfactory dysfunction", "loss of taste", "post-viral anosmia", "COVID smell loss", "smell training", "parosmia"],
related: ["rhinosinusitis-adult", "allergic-rhinitis", "covid-19", "headinjury-adult", "parkinsons-adult", "dementia-adult", "nasal-obstruction"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Major causes: <b>viral infection</b> (URI in 14–26%; COVID-19), <b>head trauma</b>, sinonasal disease/polyps, ageing and Alzheimer's (Merck).${r(1)} Red flags: head injury, neurological signs, sudden onset (Merck). No cause found → CT head/sinuses, then MRI (Merck). <b>Safety</b>: smoke alarms, gas leaks, spoiled food (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Feels like</h4><p>Taste loss.</p></div>
<div><h4>Common</h4><p>Post-viral.</p></div>
<div><h4>Trauma</h4><p>Head injury.</p></div>
<div><h4>Nose</h4><p>Polyps.</p></div>
<div><h4>No cause</h4><p>CT/MRI.</p></div>
<div><h4>Safety</h4><p>Gas, smoke.</p></div>
</div>
${box("bt", "Bhutan note", `<p>LPG cylinders and wood stoves are used in most Bhutanese homes — people who cannot smell need gas-leak and smoke precautions ${LB.loc()}. CT is available at regional hospitals; MRI at JDWNRH ${LB.loc()}. ${dr("fluticasone_nasal")} spray is on the NEML for sinonasal causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `
${tbl(["Mechanism", "Causes"], [
["Obstruction", "Allergic rhinitis, nasal polyps"],
["Neuroepithelium damage", "Viral URI, COVID-19, chronic sinusitis, atrophic rhinitis, drugs, toxins"],
["Central", "Head trauma, Alzheimer, MS, tumours (rare), intracranial surgery/infection"],
["Ageing", "Marked after 70"]])}
` },

{ id: "patho", title: "Smell and flavour", html: `<p>Basic tastes (salt, sweet, sour, bitter) are preserved; flavour depends on smell, so patients report 'loss of taste' (Merck) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Smell training", "Recommended by rhinology groups", "Not covered by Merck", "Low-cost, try it " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment (Merck)", html: `
<ul>
<li>Onset, relation to URI or head injury, nasal symptoms, neurological and memory symptoms, drugs, fumes ${r(1)}.</li>
<li>Examine nose (polyps, swelling), cranial nerves, mental state.</li>
<li>Bedside test: each nostril with coffee or cinnamon (crude) (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Red flags (Merck)", html: `
${tbl(["Flag", "Action"], [
["Head injury", "CT; check CSF leak"],
["Neurological signs", "MRI"],
["Sudden onset", "Consider COVID-19, trauma"],
["One-sided with bleeding", "ENT endoscopy " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Clear post-viral or sinonasal cause"],
["CT head and sinuses", "No cause (Merck)"],
["MRI", "CT normal, neurological signs (Merck)"],
["COVID-19 test", "If suspected (Merck)"]])}
` },

{ id: "staging", title: "Smell loss tool", html: `
<p>Enter age and onset and tick features: the tool gives likely cause, tests and safety advice (Merck).</p>
<div class="calc" data-calc="smellloss"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat cause: ${dr("fluticasone_nasal")} for sinonasal disease; stop offending drugs (Merck).</li>
<li>Post-viral: smell training twice daily for months ${LB.exp()}.</li>
<li>Flavouring agents; safety advice (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>${dr("fluticasone_nasal")} for polyps/rhinosinusitis; oral steroid course only via ENT ${LB.exp()}. No drug restores post-viral smell (Merck).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older people", "Ageing loss common; nutrition, safety (Merck)"],
["Cooks, food workers", "Occupational impact " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["No smell since COVID-19 6 months ago", "Smell training, reassure"],
["65-year-old with smell loss and tremor", "Parkinson's assessment"],
["Smell loss after a fall, clear nasal drip", "CT, CSF leak"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Risk", "Source"], [
["Gas leaks, fire", "Merck"],
["Food poisoning", "Merck"],
["Poor appetite, depression", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review 3–6 months; refer ENT if not improving ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Smell loss", [F.s("Red flags?"), F.a, F.b([["Yes", F.e("CT/MRI, ENT/neuro")], ["No", F.d("Obvious cause?")]]), F.a, F.b([["Yes", F.e("Treat; smell training; safety")], ["No", F.e("CT, then MRI")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as 'taste' problem", "Wrong focus", "Ask about smell"],
["No safety advice", "Gas/fire risk", "Always advise"],
["Missing polyps", "Treatable cause", "Look in nose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why do anosmic patients complain of taste loss?", "Flavour depends on smell (Merck).")}
${qa("Intern/MO", "Common causes?", "Viral infection, head trauma, sinonasal disease (Merck).")}
${qa("Specialist", "Imaging when no cause?", "CT head/sinuses, then MRI (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Anosmia; Overview of smell and taste abnormalities. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/approach-to-the-patient-with-nasal-and-pharyngeal-symptoms/anosmia" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck anosmia", "<span class='pass'>Read directly</span>", "Causes, tests, safety"],
["Smell training, Parkinson's link, LPG", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "smellloss"]], "qc")}` }
]
});
