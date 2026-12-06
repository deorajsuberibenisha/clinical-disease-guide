/* Cerebral amyloid angiopathy (CAA) — β-amyloid in cortical/leptomeningeal vessels of older adults; lobar ICH, microbleeds,
   cortical superficial siderosis (cSS) and convexity SAH, transient focal neurological episodes (amyloid spells), cognitive
   decline; inflammatory CAA (CAA-ri/ABRA) steroid-responsive; Boston 2.0 criteria; strict BP control; avoid anticoagulation where
   possible; antiplatelets for secondary prevention acceptable (RESTART).
   NEW page (batch N-82, 7 Dec 2026, session f75a768b).
   Source read directly 7 Dec 2026 (full text, Europe PMC):
   - Singh B, Lavezo J, Gavito-Higueroa J, et al. Updated outlook of cerebral amyloid angiopathy and inflammatory subtypes:
     pathophysiology, clinical manifestations, diagnosis and management. J Alzheimers Dis Rep 2022;6(1):627–639 (PMC9661355): Aβ
     deposition in small/medium cortical and leptomeningeal vessels; untreatable; older people; lobar haemorrhage and cognitive
     decline; prevalence ~30% in 6th decade rising to 50% in 7th (pathology); amyloid in ~50% of lobar ICH; APOE ε4 risk, ε2 ICH
     risk; hypertension amplifies bleeding — strict BP control in probable CAA may cut haemorrhage ~77%; hereditary forms (APP
     Dutch/Italian/Iowa/Piedmont, cystatin C Icelandic, TTR, BRI2, Down syndrome); lobar cortical/subcortical haemorrhage with
     extension to subarachnoid space; recurrence common and fatal; anticoagulants worsen; cSS — bilinear track-like low signal,
     independent risk of recurrent ICH; TFNE (amyloid spells) — brief stereotyped TIA- or seizure-like episodes, probably spreading
     depression; CAA-ri — subacute cognitive decline, encephalopathy, headache, seizures, focal signs; ABRA — rapid decline; Boston
     2.0 — probable CAA: age ≥ 55, spontaneous ICH/TFNE/cognitive impairment, ≥ 2 strictly lobar haemorrhagic lesions (ICH,
     microbleeds, cSS/cSAH foci) OR 1 lobar lesion + 1 white matter feature (severe centrum semiovale PVS or multispot WMH), no
     deep haemorrhage, no other cause; possible CAA — one lobar lesion; ED — CT for lobar ICH, ask about anticoagulants and reverse,
     rebleeding risk highest in first 24 h, ICU, hourly neuro checks, SBP to 140 safe (AHA) with MAP > 65; long-term BP control;
     ACC/AHA against antiplatelets for primary prevention; RESTART — antiplatelets for secondary prevention no ICH increase; avoid
     anticoagulants if possible in AF — consider left atrial appendage closure; mechanical valves need lifelong anticoagulation;
     no RCT for antiseizure drugs in TFNE; CAA-ri/ABRA — IV methylprednisolone 1 g/day 3–5 days then prednisone 60 mg daily
     tapering over 6 months; cyclophosphamide, mycophenolate, rituximab alternatives; biopsy if no response within 3 weeks;
     early MRI with SWI. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cerebral-amyloid-angiopathy",
title: "Cerebral amyloid angiopathy (CAA)",
subtitle: "An older person with a lobar brain bleed, brief recurring tingling or weakness spells, or memory decline with many tiny bleeds on MRI — keep BP tight, think twice about anticoagulants, and look for the steroid-responsive inflammatory form",
age: "Adults ≥ 55 y", specs: ["neuro", "medicine", "nsurg"],
keywords: ["cerebral amyloid angiopathy", "CAA", "lobar haemorrhage elderly", "lobar intracerebral haemorrhage", "cerebral microbleeds", "cortical superficial siderosis", "convexity subarachnoid haemorrhage elderly", "amyloid spells", "transient focal neurological episodes", "TFNE", "CAA-related inflammation", "ABRA", "Boston criteria 2.0", "anticoagulation after ICH"],
related: ["stroke-adult", "dementia-adult", "cerebral-avm", "rcvs", "amyloidosis", "sah-adult", "af-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2022",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Presents</h4><p>Lobar ICH, amyloid spells, cognitive decline, CAA-ri ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Boston 2.0: age ≥ 55 + strictly lobar bleeds on MRI ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Strict BP control — ~77% fewer bleeds ${r(1)}.</p></div>
<div><h4>Caution</h4><p>Avoid anticoagulants where possible ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI with SWI/GRE sequences is needed to see microbleeds and siderosis — request it specifically at JDWNRH ${r(1)} ${LB.loc()}. Elderly lobar bleeds on CT should prompt a review of any anticoagulant or antiplatelet ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Frequency", "Pathological CAA ~30% in 60s, 50% in 70s " + r(1)],
["Lobar ICH", "Amyloid in ~50% " + r(1)],
["Genetics", "APOE ε4 (and ε2 for ICH); hereditary APP, cystatin C, Down syndrome " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>β-amyloid weakens cortical and leptomeningeal vessels → lobar bleeds, microbleeds, superficial siderosis; inflammation against amyloid causes CAA-ri ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antiplatelets", "Against for primary prevention; RESTART supports secondary prevention " + r(1)],
["AF anticoagulation", "Avoid if possible; consider LAA closure " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Lobar ICH: weakness, confusion, visual loss, seizures ${r(1)}.</li>
<li>TFNE: brief stereotyped spreading tingling/weakness ${r(1)}.</li>
<li>Progressive cognitive decline ${r(1)}.</li>
<li>CAA-ri: subacute encephalopathy, headache, seizures ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hypertensive ICH", "Deep (basal ganglia, thalamus, pons) " + P("stroke-adult", "Stroke")],
["TIA", "Amyloid spells mimic — check SWI " + r(1)],
["Tumour", "CAA-ri mass-like on MRI " + r(1)],
["AVM", "Younger " + P("cerebral-avm", "AVM")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>CT for acute ICH ${r(1)}.</li>
<li>MRI with SWI/GRE: lobar microbleeds, cSS, white matter changes ${r(1)}.</li>
<li>Clotting/anticoagulant history ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Boston 2.0 and antithrombotic check", html: `<div class="calc" data-calc="caaboston"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Acute ICH: reverse anticoagulant, ICU, hourly neuro checks; SBP 140 (MAP &gt; 65) ${r(1)}.</li>
<li>Long-term strict BP control ${r(1)}.</li>
<li>Avoid anticoagulants if possible; mechanical valves still need them ${r(1)}.</li>
<li>CAA-ri: ${dr("methylprednisolone")} 1 g/day 3–5 days → ${dr("prednisolone")} 60 mg tapering over 6 months ${r(1)}.</li>
<li>Alternatives: ${dr("cyclophosphamide")}, mycophenolate, rituximab ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("amlodipine"), "BP control " + LB.exp("AGENT")],
[dr("methylprednisolone"), "CAA-ri pulse " + r(1)],
[dr("prednisolone"), "CAA-ri taper " + r(1)],
[dr("levetiracetam"), "Seizures " + LB.exp("ASM")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Down syndrome:</b> early CAA ${r(1)}.</li>
<li><b>AF patients:</b> LAA closure alternative ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["AF, prior lobar ICH, many microbleeds", "Avoid anticoagulant; LAA closure " + r(1)],
["Recurrent 'TIAs', SWI siderosis", "Amyloid spells — no antiplatelet escalation " + r(1) + " " + LB.exp("TFNE")],
["Subacute confusion, patchy white matter oedema", "CAA-ri — steroids " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Recurrent ICH (often fatal), dementia, seizures ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>BP, cognition; steroid taper review in CAA-ri ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Older adult: lobar ICH / spells / cognitive decline", [F.s("MRI SWI"), F.a, F.d("≥ 2 lobar bleeds, no deep?"), F.a, F.b([["Yes", F.s("Probable CAA")], ["1", F.s("Possible CAA")]]), F.a, F.e("BP control; avoid anticoagulant")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Spells treated as TIA with anticoagulant", "ICH", "SWI first " + r(1)],
["CT only", "Microbleeds missed", "MRI SWI " + r(1)],
["CAA-ri called tumour", "Wrong surgery", "Early MRI SWI " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical ICH site?", "Lobar (cortical/subcortical).")}
${qa("Intern/MO", "Key MRI sequence?", "SWI/GRE.")}
${qa("Registrar", "Boston 2.0 age?", "≥ 55 years.")}
${qa("Specialist", "CAA-ri treatment?", "Pulse methylprednisolone then oral taper over 6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Singh B, Lavezo J, Gavito-Higueroa J, et al. Updated outlook of cerebral amyloid angiopathy and inflammatory subtypes: pathophysiology, clinical manifestations, diagnosis and management. J Alzheimers Dis Rep 2022;6(1):627–639. <a href="https://europepmc.org/article/PMC/PMC9661355" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Singh 2022 review", "<span class='pass'>Read</span>", "Boston 2.0, management"],
["Merck", "<span class='warn'>No page</span>", ""],
["BP agent, ASM, TFNE antiplatelet", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
