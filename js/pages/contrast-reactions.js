/* Reactions to iodinated contrast media — NEW (batch N-147, 22 Dec 2026). Related: anaphylaxis-adult, anaphylaxis-child, penicillin-allergy, asthma-adult, aki-adult, urticaria. Sources (search summaries): ACR Manual on Contrast Media via Yale, Dartmouth, UW–Madison pages and ACR adult reaction card: premedication prednisone 50 mg at 13, 7 and 1 h + diphenhydramine 50 mg 1 h before; methylprednisolone 32 mg at 12 and 2 h; urgent IV hydrocortisone 200 mg 5 h and 1 h + diphenhydramine; regimens &lt; 4–5 h not shown effective; breakthrough ~81% similar severity. Merck Manual: premedication by prior reaction severity. Severity definitions and treatment doses (ACR) recalled, marked. Calculator: contrastrx. */
registerPage({
id: "contrast-reactions",
title: "Reactions to iodinated contrast media",
subtitle: "Most reactions to CT contrast are mild (itch, a few hives, nausea) and settle with observation. Severe reactions (airway swelling, hypoxic bronchospasm, shock) need intramuscular adrenaline. After a previous reaction, change the contrast agent and consider steroid premedication; shellfish allergy is not a reason to withhold contrast.",
age: "Adults and children", specs: ["emerg","medicine"],
keywords: ["contrast reaction","contrast allergy","iodinated contrast","CT contrast reaction","premedication","breakthrough reaction","shellfish allergy contrast"],
related:["anaphylaxis-adult","anaphylaxis-child","penicillin-allergy","asthma-adult","aki-adult","urticaria"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify reactions as mild, moderate or severe; severe → <b>adrenaline IM</b>. After a prior moderate or severe reaction: change agent and premedicate (prednisone 50 mg at 13, 7 and 1 h + antihistamine).${r(1,2)}</p>
<div class="glance">
<div><h4>Mild</h4><p>Observe.</p></div>
<div><h4>Moderate</h4><p>Treat, monitor.</p></div>
<div><h4>Severe</h4><p>Adrenaline IM.</p></div>
<div><h4>Premed</h4><p>13-7-1 h.</p></div>
<div><h4>Switch</h4><p>Agent.</p></div>
<div><h4>Shellfish</h4><p>Not a risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT with contrast is done at JDWNRH and regional referral hospitals; reaction kits (adrenaline, oxygen, salbutamol, fluids) must be in every CT room ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
<ul><li><b>Allergic-like</b>: urticaria, angioedema, bronchospasm, anaphylaxis.</li><li><b>Physiological</b>: nausea, vomiting, warmth, metallic taste, vasovagal, arrhythmia.</li><li>Delayed (1 h–1 week): rash; contrast-associated kidney injury is separate.</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Direct mast-cell activation (non-IgE in most), occasionally IgE-mediated; physiological effects relate to osmolality and chemotoxicity ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Premedication evidence is limited and regimens under 4–5 h have not been shown to work;${r(2)} breakthrough reactions usually match the original severity (~81%).${r(4)}</p>
` },

{ id: "presentation", title: "Severity", html: `
${tbl(["Severity", "Allergic-like features", "Physiological"], [["Mild", "Limited urticaria/itch, mild skin oedema, nasal congestion, sneezing", "Nausea, brief vomiting, flushing, chills"],["Moderate", "Diffuse urticaria, facial oedema without dyspnoea, bronchospasm without hypoxia, throat tightness without voice change", "Protracted vomiting, hypertensive urgency, vasovagal responding to treatment"],["Severe", "Diffuse oedema with dyspnoea, laryngeal oedema, hypoxic bronchospasm, anaphylactic shock", "Vasovagal resistant to treatment, arrhythmia, seizures, hypertensive emergency"]])}
<p>Definitions ${LB.exp("ACR RECALLED")}.</p>
` },

{ id: "ddx", title: "Risk factors", html: `
<ul><li>Previous allergic-like reaction to the same class (strongest).</li><li>Asthma, multiple allergies; beta-blockers worsen severity and blunt adrenaline response.</li><li>Shellfish/iodine allergy and povidone-iodine sensitivity are not specific risks ${LB.exp()}.</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; serum tryptase within 1–2 h of a severe reaction if available.</li><li>Document agent, reaction, treatment in the record.</li></ul>
` },

{ id: "staging", title: "Reaction and premedication tool", html: `
<p>Enter features: the tool grades severity and gives treatment, or gives a premedication plan for a patient with a prior reaction (ACR-derived; doses recalled).</p>
<div class="calc" data-calc="contrastrx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop injection; ABC; IV access; observe.</li><li>Mild urticaria: observe ± oral/IV antihistamine.</li><li>Bronchospasm: oxygen, salbutamol; adrenaline IM if moderate–severe.</li><li>Laryngeal oedema/anaphylaxis: adrenaline IM 0.5 mg adult (0.01 mg/kg child, max 0.5 mg), repeat every 5 min; fluids for hypotension ${LB.exp()}.</li><li>Vasovagal (bradycardia + hypotension): legs up, fluids, atropine.</li><li>Premedication: oral 13-7-1 h prednisone 50 mg + antihistamine 1 h before; urgent IV hydrocortisone 200 mg at 5 h and 1 h.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("adrenaline_im")}; ${dr("salbutamol")}; ${dr("cetirizine")} or diphenhydramine (plain text); ${dr("prednisolone")}/prednisone, ${dr("hydrocortisone_iv")}, ${dr("methylprednisolone")} for premedication.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based adrenaline; premedication doses scaled.</li><li>Pregnancy: contrast is safe when indicated.</li><li>Gadolinium (MRI) reactions are rarer; cross-reactivity with iodinated contrast is low.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["A few hives after CT", "Observe 30 min ± antihistamine"],["Wheeze and SpO₂ 88%", "Severe — adrenaline IM, oxygen, salbutamol"],["Prior anaphylaxis, urgent CT for stroke", "Consider non-contrast/alternate imaging; if needed, different agent + IV steroids, resuscitation ready"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaphylactic shock, death (very rare), delayed skin reactions, extravasation injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Label allergy with agent and severity; give patient a written note; refer severe reactions to allergy service.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reaction during contrast", [F.s("Stop injection, ABC"), F.a, F.d("Airway, breathing or circulation compromised?"), F.b([["Yes", F.e("Adrenaline IM, oxygen, fluids, call team")], ["No", F.e("Mild/moderate: antihistamine, salbutamol, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Withholding contrast for shellfish allergy", "Delayed diagnosis", "Not a contraindication"],["Relying on premedication alone", "Breakthrough reactions", "Change agent, be prepared"],["IV adrenaline bolus for mild reaction", "Arrhythmia", "IM route"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is shellfish allergy a contraindication?", "No.")}
${qa("Intern/MO", "Oral premedication regimen?", "Prednisone 50 mg at 13, 7, 1 h + antihistamine 1 h before.")}
${qa("Specialist", "Breakthrough reaction severity?", "Usually similar to the original (~81%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACR. Contrast reaction card (adult) (via search summary). <a href="https://ACR.org/-/media/ACR/Files/Clinical-Resources/Contrast-Reaction-Card-Adult.pdf" target="_blank" rel="noopener">ACR</a></li>
<li id="ref-2">Dartmouth Radiology. Steroid premedication regimens (via search summary). <a href="https://geiselmed.dartmouth.edu/radiology/policies-protocols/policies-guidelines/steroid-premedication-regimens" target="_blank" rel="noopener">link</a></li>
<li id="ref-3">Yale Radiology. Premedication policy (via search summary). <a href="https://medicine.yale.edu/radiology-biomedical-imaging/quality-safety/premedication" target="_blank" rel="noopener">link</a></li>
<li id="ref-4">Radiographic contrast agents and contrast reactions. Merck Manual Professional (via search summary). <a href="https://www.merckmanuals.com/professional/special-subjects/principles-of-radiologic-imaging/radiographic-contrast-agents-and-contrast-reactions" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Premedication regimens", "<span class='warn'>Search summary</span>", "ACR-derived"],["Severity, adrenaline doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "contrastrx"]], "qc")}
` }
]
});
