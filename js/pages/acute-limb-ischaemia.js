/* Acute limb ischaemia — NEW (batch N-206, 22 Dec 2026). Related: pad-adult, af-adult, compartment-adult, rhabdomyolysis, aortic-aneurysm-dissection, amputation-prosthetics, vte-adult, heparin-induced-thrombocytopenia, diabeticfoot-adult, trauma-adult. Sources (search summaries): Björck M, et al. ESVS 2020 clinical practice guidelines on management of acute limb ischaemia (Eur J Vasc Endovasc Surg 2020;59:173–218; Lund, Utrecht, CORE copies; slideshare summary; commentary PMC7235121 "word of caution"; Bern update review): modified Rutherford classification; prophylactic fasciotomy after revascularisation listed as prevention. NCEPOD 2025 ALI report (severity chapter): untreated IIa progresses to IIb then III; IIb revascularisation as soon as possible, ideally within 6 hours; Rutherford I may be anticoagulation alone; fasciotomy within 2 hours. ICMR standard treatment workflow: heparin 100 units/kg IV for stages I, IIa, IIb. 6 Ps, causes, category III amputation, reperfusion hyperkalaemia, long-term anticoagulation, imaging recalled, marked. Calculator: alicalc. */
registerPage({
id: "acute-limb-ischaemia",
title: "Acute limb ischaemia",
subtitle: "Acute limb ischaemia is a sudden decrease in limb perfusion threatening viability, present for less than 2 weeks. Causes are embolism (AF, recent MI, aneurysm), thrombosis on existing atherosclerosis or a bypass graft or stent, popliteal aneurysm thrombosis, trauma, dissection and hypercoagulable states. It presents with the 6 Ps: pain, pallor, pulselessness, perishing cold, paraesthesia and paralysis. Sensory and motor loss mean the limb is threatened. Classify with Rutherford (ESVS 2020 modified): I viable; IIa marginally threatened (minimal sensory loss); IIb immediately threatened (sensory loss beyond the toes, mild to moderate weakness); III irreversible (profound anaesthesia, paralysis, rigor, inaudible arterial and venous Doppler). Give IV unfractionated heparin immediately (e.g. 5,000 units or 70–100 units/kg bolus) and analgesia, and refer to vascular surgery at once. Revascularise IIb as soon as possible, ideally within 6 hours, by embolectomy, thrombolysis or endovascular means. IIa needs urgent imaging and revascularisation, and some Rutherford I cases need anticoagulation alone. Category III needs amputation or palliation. After reperfusion, watch for compartment syndrome (fasciotomy within 2 hours of diagnosis, or prophylactic), reperfusion hyperkalaemia, rhabdomyolysis and AKI. Find the embolic source and anticoagulate long term.",
age: "Adults", specs: ["surg","emerg","cardio"],
keywords: ["acute limb ischaemia","ALI","6 Ps","Rutherford classification","embolectomy","arterial embolism leg","heparin limb ischaemia","catheter-directed thrombolysis","compartment syndrome fasciotomy","reperfusion injury","popliteal aneurysm","cold pulseless leg"],
related: ["pad-adult","af-adult","compartment-adult","rhabdomyolysis","aortic-aneurysm-dissection","amputation-prosthetics","vte-adult","heparin-induced-thrombocytopenia","diabeticfoot-adult","trauma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rutherford IIb: revascularise as soon as possible, ideally within 6 h;${r(2)} untreated IIa progresses to IIb and III; fasciotomy within 2 h when indicated;${r(2)} IV heparin at diagnosis (e.g. 100 units/kg).${r(3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>6 Ps.</p></div>
<div><h4>Give</h4><p>IV heparin.</p></div>
<div><h4>Grade</h4><p>Rutherford.</p></div>
<div><h4>IIb</h4><p>&lt; 6 h.</p></div>
<div><h4>After</h4><p>Compartments, K⁺.</p></div>
<div><h4>Source</h4><p>AF, aneurysm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Vascular surgery and angiography are available at JDWNRH; give IV heparin and analgesia at the first hospital and transfer immediately — every hour counts ${LB.loc()}. Rheumatic AF is a common embolic source in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Amputation rate 10–30% and 30-day mortality ~15% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embolus lodges at bifurcations (femoral, popliteal); thrombosis on plaque develops with collaterals (less abrupt); muscle tolerates ~6 h ischaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Open vs endovascular first; prophylactic fasciotomy.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden pain, pale/mottled cold limb, absent pulses, sensory loss, weakness; fixed mottling = irreversible.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DVT (phlegmasia), low-flow state (shock), aortic dissection, spinal cord compression, chronic critical ischaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Handheld Doppler (arterial/venous signals).</li><li>CTA (don't delay IIb surgery); ECG, echo later.</li><li>FBC, U&E, CK, coagulation, group and save.</li></ul>
` },

{ id: "staging", title: "ALI tool", html: `
<p>Tick findings: the tool gives the Rutherford category and actions.</p>
<div class="calc" data-calc="alicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV heparin bolus + infusion, analgesia, oxygen, fluids.${r(3)}</li><li>I/IIa: urgent imaging; thrombolysis or surgery.</li><li>IIb: immediate revascularisation (embolectomy/bypass/endovascular).${r(2)}</li><li>III: primary amputation or palliation.</li><li>Post-op: compartments, potassium, CK, urine output; long-term anticoagulation if embolic.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("heparin_ufh")}; ${dr("morphine")}; ${dr("alteplase")}; ${dr("apixaban")}; ${dr("warfarin")}; ${dr("atorvastatin")}; ${dr("aspirin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail/bedbound with III: palliative approach.</li><li>HIT: switch to non-heparin anticoagulant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AF, sudden cold leg, sensory loss foot", "IIb — heparin, theatre"],["Fixed mottling, paralysis 24 h", "III — amputation/palliation"],["Swollen tense calf after embolectomy", "Fasciotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Amputation, compartment syndrome, reperfusion injury, AKI, hyperkalaemia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Secondary prevention; graft surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden cold painful limb", [F.s("Heparin, analgesia, Doppler"), F.a, F.d("Sensory/motor loss?"), F.b([["Yes, reversible", F.e("Revascularise &lt; 6 h")], ["No", F.e("Urgent imaging and plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for CTA in IIb", "Limb loss", "Theatre"],["No heparin", "Clot propagation", "Give at diagnosis"],["Ignoring calf after reperfusion", "Compartment syndrome", "Hourly checks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Six Ps?", "Pain, pallor, pulselessness, perishing cold, paraesthesia, paralysis.")}
${qa("Intern/MO", "First drug?", "IV heparin.")}
${qa("Specialist", "Rutherford IIb timing?", "Revascularise ideally within 6 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Björck M, et al. ESVS 2020 ALI guidelines (via search summary). <a href="https://lup.lub.lu.se/search/publication/36a0339e-1d78-46fd-bd33-14374db984aa" target="_blank" rel="noopener">Lund</a></li>
<li id="ref-2">NCEPOD 2025. Severity of acute limb ischaemia (via search summary). <a href="https://www.ncepod.org.uk/2025ali/3 THE SEVERITY OF ACUTE LIMB ISCHAEMIA.pdf" target="_blank" rel="noopener">NCEPOD</a></li>
<li id="ref-3">ICMR. Acute limb ischaemia standard treatment workflow (via search summary). <a href="https://icmr.gov.in/icmrobject/uploads/STWs/1726643577_2_acute_limb_ischemia.pdf" target="_blank" rel="noopener">ICMR</a></li>
<li id="ref-4">ESVS 2020 ALI guidelines: a word of caution (PMC7235121) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7235121" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rutherford, 6 h, fasciotomy 2 h, heparin dose", "<span class='warn'>Search summary</span>", "ESVS/NCEPOD/ICMR"],["Causes, III, reperfusion", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "alicalc"]], "qc")}
` }
]
});
