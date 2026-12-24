/* Hemiplegic shoulder pain after stroke — NEW (batch N-135, 16 Dec 2026). Related: stroke-adult, shoulder-adult, complex-regional-pain-syndrome, post-stroke-depression, amputation-prosthetics. Sources (search summaries): Canadian Stroke Best Practice — shoulder pain and CRPS (joint protection in flaccid stage; discourage slings after flaccid stage; botulinum toxin for spasticity-related pain (strong); acupuncture), Turner-Stokes & Jackson integrated care pathway (PubMed 12017515; handling, support, pain relief), KCL Cicely Saunders toolkit, NICE NG236 evidence review 10 (shoulder pain — draft). Marked: pulleys, strapping, injections, steroids for CRPS (expert). No image used. */
registerPage({
id: "hemiplegic-shoulder-pain",
title: "Painful shoulder after stroke",
subtitle: "Up to a third of stroke survivors develop a painful shoulder on the weak side, often from the floppy arm being pulled during transfers. Careful handling and arm support prevent most of it; spasticity, frozen shoulder and shoulder-hand syndrome need specific treatment.",
age: "Adults after stroke", specs: ["rehab","neuro"],
keywords: ["hemiplegic shoulder pain","post-stroke shoulder pain","shoulder subluxation stroke","shoulder-hand syndrome","stroke rehabilitation shoulder"],
related: ["stroke-adult","shoulder-adult","complex-regional-pain-syndrome","post-stroke-depression","amputation-prosthetics"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Protect the joint in the flaccid stage; <b>discourage slings</b> after it; botulinum toxin for spasticity-related pain (Canadian best practice).${r(1)} Handling, support and pain relief are the basis of care (UK pathway).${r(1)}</p>
<div class="glance">
<div><h4>Never</h4><p>Pull the arm.</p></div>
<div><h4>Support</h4><p>Pillow/tray.</p></div>
<div><h4>Flaccid</h4><p>Protect.</p></div>
<div><h4>Spastic</h4><p>Stretch, toxin.</p></div>
<div><h4>Swollen hand</h4><p>CRPS.</p></div>
<div><h4>Pulleys</h4><p>No.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Families often help transfers at home — teach them not to lift by the weak arm ${LB.loc()}. Physiotherapy is available at district hospitals; botulinum toxin is limited ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Clue"], [["Subluxation", "Gap under acromion"],["Spasticity", "Stiff, internally rotated"],["Adhesive capsulitis", "Global stiffness"],["CRPS", "Swollen, hot hand"],["Rotator cuff injury", "Trauma"]])}<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Weak muscles let the humeral head sublux; trauma from handling ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Slings", html: `
<p>Useful in flaccid stage for support; discouraged later (Canadian).</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Pain, range, subluxation, tone, hand swelling ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Fracture", "Fall"],["Central post-stroke pain", "Burning, sensory loss"],["Referred cardiac pain", "Exertion"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>X-ray if trauma; ultrasound for cuff ${LB.exp()}.</p>
` },

{ id: "staging", title: "Shoulder pain tool", html: `
<p>Choose tone and tick features: the tool gives prevention and treatment (Canadian; UK pathway).</p>
<div class="calc" data-calc="hspplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Positioning, handling training (UK pathway).</li><li>${dr("paracetamol")}, ${dr("ibuprofen")} ${LB.exp()}.</li><li>Botulinum toxin for spasticity (Canadian).</li><li>Steroid injection/nerve block specialist ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("prednisolone"), "CRPS short course " + LB.exp()],[dr("amitriptyline"), "Neuropathic pain " + LB.exp()]])}
` },

{ id: "populations", title: "Carers", html: `
<p>Teach safe transfers ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Floppy arm, pain at night, gap under acromion", "Support, positioning"],
["Stiff spastic arm, painful", "Stretching, botulinum"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Frozen shoulder, CRPS, reduced rehabilitation ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at each rehab visit ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Shoulder after stroke", [F.s("Prevent: handling, support"), F.a, F.b([["Flaccid", F.e("Protect")], ["Spastic", F.e("Stretch, toxin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Pulling the arm", "Injury", "Train carers"],
["Overhead pulleys", "Trauma", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main prevention?", "Correct handling and support.")}
${qa("Intern/MO", "Slings after flaccid stage?", "Discouraged (Canadian).")}
${qa("Specialist", "Spasticity pain?", "Botulinum toxin (Canadian).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Canadian Stroke Best Practice — shoulder pain and CRPS; Turner-Stokes & Jackson integrated care pathway (PubMed 12017515); NICE NG236 evidence review 10 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Guidance", "<span class='warn'>Search summaries</span>", "Core"],
["Injections, CRPS steroids", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hspplan"]], "qc")}
` }
]
});
