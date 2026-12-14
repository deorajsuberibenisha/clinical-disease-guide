/* Near-hanging and strangulation survivors — NEW (batch N-109, 14 Dec 2026).
   Related: suicide-self-harm, intimate-partner-violence, headinjury-adult, ards-adult, arrest-adult, assault-medicolegal, sci-rehab.
   Sources read: emDocs review "Managing the hanging injury" (judicial vs non-judicial; hangman's fracture with drop; death from cerebral hypoxia;
   neck abrasions, Tardieu spots, laryngeal tenderness, stridor, muffled voice; intubation may be needed with little warning; cricothyroidotomy;
   judicious fluids (ARDS, cerebral oedema); treat comatose as raised ICP; imaging — soft-tissue neck X-ray, CXR, CT brain, CT C-spine,
   CTA/MRA neck; admit all for 24 h observation; pulmonary oedema neurogenic or post-obstructive, aspiration, carotid dissection, tracheal
   stenosis, seizures, cord injury; GCS on presentation not predictive; poor outcome predictors). Search summaries: C-spine fracture ~2–6%,
   CT preferred over plain films. Bhutan STG — no section (suicide covered in mental health). Marked: Bhutan context, safeguarding (expert/local). No image used. */
registerPage({
id: "near-hanging",
title: "Near-hanging and strangulation",
subtitle: "Hanging is a common method of suicide in Bhutan. People who survive to reach hospital can look well and then deteriorate from airway swelling or pulmonary oedema, or have hidden neck vessel and spinal injuries. Protect the spine and airway, image, admit for 24 hours — and treat the suicidal crisis.",
age: "Adolescents and adults (children: accidental cord/strap strangulation)", specs: ["emerg", "psych", "picu"],
keywords: ["near hanging", "hanging injury", "strangulation", "ligature", "suicide attempt hanging", "hangman's fracture", "negative pressure pulmonary oedema", "carotid dissection", "Tardieu spots", "non-fatal strangulation", "choking partner"],
related: ["suicide-self-harm", "intimate-partner-violence", "headinjury-adult", "ards-adult", "arrest-adult", "assault-medicolegal", "sci-rehab"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Spinal precautions; airway can deteriorate <b>with little warning</b> — intubate early if stridor or low GCS (emDocs).${r(1)} CT brain, CT C-spine, CT angiography of the neck, chest X-ray (emDocs).${r(1)} <b>Admit all survivors for 24 h</b> — delayed pulmonary oedema and airway problems (emDocs).${r(1)} Then suicide risk assessment and safety plan.</p>
<div class="glance">
<div><h4>Spine</h4><p>Collar.</p></div>
<div><h4>Airway</h4><p>Early intubation.</p></div>
<div><h4>Lungs</h4><p>Pulmonary oedema.</p></div>
<div><h4>Image</h4><p>CT brain, spine, CTA.</p></div>
<div><h4>Admit</h4><p>24 h minimum.</p></div>
<div><h4>Mind</h4><p>Suicide care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hanging is reported as the most common suicide method in Bhutan ${LB.loc()}. Survivors often arrive from remote villages after long transport — keep the collar on, give oxygen, and refer to a hospital with CT ${LB.loc()}. Every survivor needs mental health follow-up (see suicide-self-harm; Bhutan suicide prevention programme) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features (emDocs)"], [
["Complete (judicial) hanging with drop", "Upper cervical fracture (hangman's C2), cord transection"],
["Incomplete (suicidal) hanging", "Feet/knees touching ground; hypoxic brain injury, venous congestion"],
["Manual/ligature strangulation (assault)", "Laryngeal injury, carotid dissection; partner violence " + LB.exp()],
["Accidental (children)", "Cords, straps, cot gaps " + LB.exp()]])}
` },

{ id: "patho", title: "How it injures", html: `
${F.chart("Neck compression (emDocs)", [F.e("Venous then arterial occlusion; airway compression"), F.a, F.e("Cerebral hypoxia → ischaemic neuronal death"), F.a, F.b([["Survivors", F.e("Pulmonary oedema (neurogenic / post-obstructive), aspiration")], ["Vessels", F.e("Carotid intimal tear, thrombosis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["C-spine imaging if well, no drop", "Clinical clearance", "CT all", "CT if any neck pain/deficit or altered GCS " + LB.exp()],
["Discharge well patients from ED", "After 6 h", "24 h admission (emDocs)", "24 h"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Ligature mark, neck abrasions, swelling; Tardieu spots (petechiae); laryngeal tenderness, hoarse/muffled voice, stridor (emDocs) ${r(1)}.</li>
<li>Hypoxia (late), crackles, frothy sputum; seizures; altered consciousness.</li>
<li>Neurological deficits — cord injury, stroke from dissection.</li>
</ul>
` },

{ id: "ddx", title: "Associated problems", html: `
${tbl(["Problem", "Clue"], [
["Co-ingested poison/alcohol", "Ask; toxicology (see poisoning-adult) " + LB.exp()],
["Hypoxic brain injury", "Low GCS, CT changes"],
["Carotid dissection", "Delayed hemiparesis"],
["Assault", "Defensive injuries — forensic documentation"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (emDocs)"], [
["CT brain", "Oedema, anoxic injury"],
["CT cervical spine", "Fracture ~2–6% (search summaries); CT preferred to plain film"],
["CT angiography neck", "Carotid/vertebral dissection"],
["Chest X-ray, blood gas", "Pulmonary oedema, aspiration"],
["ECG, glucose, paracetamol/alcohol levels", LB.exp()]])}
` },

{ id: "staging", title: "Near-hanging tool", html: `
<p>Enter GCS and tick findings: the tool lists airway, imaging, admission and safety steps (emDocs).</p>
<div class="calc" data-calc="nearhang"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Collar; high-flow oxygen; early intubation if stridor, voice change progressing, or GCS ≤ 8 (emDocs) ${r(1)}.</li>
<li>Judicious fluids (ARDS, cerebral oedema risk) (emDocs).</li>
<li>Pulmonary oedema: CPAP/PEEP ventilation ${LB.exp()}.</li>
<li>Raised ICP measures if comatose; seizures: ${dr("diazepam")} / ${dr("midazolam")}.</li>
<li>Admit ≥ 24 h; psychiatric assessment before discharge (see suicide-self-harm).</li>
<li>Assault strangulation: safeguarding, forensic documentation (see intimate-partner-violence).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("diazepam"), "10 mg IV/rectal", "Seizures"],
[dr("midazolam"), "0.1–0.2 mg/kg IV/IM", "Seizures, intubation " + LB.exp()],
[dr("mannitol"), "0.5–1 g/kg IV", "Raised ICP (specialist) " + LB.exp()],
[dr("furosemide"), "Avoid routine use", "Pulmonary oedema here is non-cardiogenic " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Social media 'choking games' " + LB.exp()],
["Prisoners", "High risk (emDocs)"],
["Women strangled by partner", "High future homicide risk — safeguarding " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Talking, ligature mark, wants to go home", "Admit 24 h, CT, psychiatric review"],
["Hoarse voice worsening over 1 h", "Early intubation, senior airway help"],
["New arm weakness day 2", "Carotid dissection — CTA"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Pulmonary oedema, ARDS, aspiration", "emDocs"],
["Carotid dissection/thrombus", "emDocs"],
["Tracheal stenosis", "emDocs"],
["Hypoxic brain injury, seizures, cord injury", "emDocs"],
["Repeat suicide attempt", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Mental health follow-up within 1 week of discharge; means restriction; family involvement ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Near-hanging survivor", [F.s("Collar, oxygen, ABC"), F.a, F.d("Stridor / GCS ≤ 8?"), F.a, F.b([["Yes", F.e("Intubate")], ["No", F.e("Monitor closely")]]), F.a, F.e("CT brain + C-spine + CTA; CXR"), F.a, F.e("Admit 24 h; suicide risk care")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Discharging the well-looking patient", "Delayed airway/pulmonary death", "Admit 24 h"],
["Using GCS to predict outcome", "Not predictive (emDocs)", "Treat fully"],
["No psychiatric review", "Repeat attempt", "Before discharge"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name two pulmonary complications.", "Neurogenic and post-obstructive pulmonary oedema; aspiration (emDocs).")}
${qa("Intern/MO", "Why admit for 24 hours?", "Delayed airway and pulmonary complications (emDocs).")}
${qa("Specialist", "Poor prognostic factors?", "Anoxic injury on CT, long hanging time, arrest, C-spine injury, hypotension, PaO₂/FiO₂ < 100 (emDocs).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">emDocs. Managing the hanging injury. <a href="https://www.emdocs.net/managing-the-hanging-injury/" target="_blank" rel="noopener">emdocs.net</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (mental health); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["emDocs review", "<span class='pass'>Read directly</span>", "Airway, imaging, 24 h"],
["C-spine incidence", "<span class='warn'>Search summaries</span>", "Europe PMC unavailable"],
["Bhutan context, safeguarding", "<span class='warn'>Local / expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "nearhang"]], "qc")}` }
]
});
