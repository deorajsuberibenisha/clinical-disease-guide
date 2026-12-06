/* Glossopharyngeal neuralgia — paroxysmal stabbing throat/tongue-base/ear pain triggered by swallowing, coughing, talking,
   yawning; ICHD-3 criteria; vagal syncope; MRI; carbamazepine/gabapentin; MVD.
   NEW page (batch N-76, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Glossopharyngeal Neuralgia (Rubin M; Full Review Aug 2025): recurrent severe pain in CN IX/X
     distribution (posterior pharynx, tonsils, back of tongue, middle ear, under jaw angle); rare, more in men, usually after 40;
     sometimes vascular compression; elongated styloid (Eagle syndrome); rarely CPA or neck tumour, peritonsillar abscess, carotid
     aneurysm, demyelination; often no cause; unilateral brief excruciating pain, seconds to minutes, triggered by chewing,
     swallowing, coughing, talking, yawning, sneezing; starts at tonsil/tongue base, radiates to ear; vagal activation → sinus arrest
     with syncope; diagnosis clinical; touching tonsil provokes pain; lidocaine to throat temporarily abolishes pain; MRI to exclude
     tonsillar, pharyngeal, CPA tumours and neck metastases; X-ray/CT for styloid; nerve blocks to distinguish carotidynia,
     superior laryngeal neuralgia, tumour pain; treat as trigeminal neuralgia — carbamazepine, oxcarbazepine, lamotrigine,
     gabapentin, pregabalin, phenytoin, amitriptyline; nerve block as bridge; topical anaesthetic; MVD if drugs fail (extracranial
     surgery if pain only in pharynx, intracranial if widespread).
   - Kim MK, Park JS, Ahn YH. Microvascular decompression for glossopharyngeal neuralgia: clinical analyses of 30 cases. J Korean
     Neurosurg Soc 2017;60(6):738–748 (PMC5678068): incidence 0.2–1.3% of trigeminal neuralgia; ICHD-3 criteria — ≥ 3 attacks of
     unilateral pain in posterior tongue, tonsillar fossa, pharynx, beneath jaw angle and/or ear; ≥ 3 of 4: paroxysms seconds–2 min,
     severe, shooting/stabbing/sharp, precipitated by swallowing/coughing/talking/yawning; no neurological deficit; not better
     explained; vagal bradycardia/syncope may need pacemaker; mean age 52, 63% male, 70% left-sided; 13% misdiagnosed as TN, 10%
     concurrent TN; PICA offending vessel in 70%; pain-free 86.7% immediately, 83.3% (BNI I) at ≥ 2 years; complications —
     transient dysphonia/dysphagia 6.7%, CSF leak 6.6%, hearing decrease 3.3%, no deaths; radiosurgery success ~55%. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "glossopharyngeal-neuralgia",
title: "Glossopharyngeal neuralgia",
subtitle: "Electric-shock pain deep in the throat, tongue base or ear set off by swallowing, talking or yawning — sometimes with fainting; treat like trigeminal neuralgia and scan to exclude a tumour",
age: "Adults (usually > 40), more men", specs: ["neuro", "ent", "nsurg", "dental"],
keywords: ["glossopharyngeal neuralgia", "throat neuralgia", "pain on swallowing shooting", "ear pain stabbing swallowing", "tonsil pain electric", "vagoglossopharyngeal neuralgia", "Eagle syndrome", "elongated styloid", "neuralgia syncope", "cough syncope pain", "microvascular decompression IX"],
related: ["trigeminal-neuralgia", "hemifacial-spasm", "tonsillopharyngitis", "peritonsillar-abscess", "oral-cancer", "laryngeal-cancer"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Unilateral stabbing pain in tonsil/tongue base → ear, seconds to 2 min, triggered by swallowing, coughing, talking, yawning ${r(1)} ${r(2)}.</p></div>
<div><h4>Danger</h4><p>Vagal bradycardia/asystole with syncope ${r(1)} ${r(2)}.</p></div>
<div><h4>Confirm</h4><p>Lidocaine to throat abolishes pain; MRI to exclude tumour; CT for long styloid ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Carbamazepine or gabapentin; MVD if drugs fail (~83% pain-free long-term) ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Oropharyngeal and tongue-base cancer can mimic it — examine the throat fully (and refer for endoscopy) before calling it neuralgia ${P("oral-cancer", "Oral cancer")} ${r(1)}. Carbamazepine and amitriptyline are on the essential list ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Frequency", "Rare — 0.2–1.3% of trigeminal neuralgia incidence " + r(2)],
["Who", "Men, > 40 years; left-sided commoner in one series " + r(1) + " " + r(2)],
["Causes", "Vascular compression (PICA 70%), Eagle syndrome, tumour, demyelination; often none " + r(1) + " " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>A pulsating artery (usually PICA) compresses the root entry zone of IX and X, causing ectopic discharges; vagal connections can trigger reflex bradycardia and syncope ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Surgery", "MVD preferred over radiosurgery (success ~55%) " + r(2)],
["Vagal symptoms", "Not part of ICHD criteria but well recognised " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Paroxysmal, severe, sharp pain — posterior tongue, tonsillar fossa, pharynx, under jaw angle, ear ${r(2)}.</li>
<li>Triggers: swallowing, chewing, coughing, talking, yawning, sneezing ${r(1)}.</li>
<li>Syncope during attacks (sinus arrest) ${r(1)}.</li>
<li>Normal neurological exam ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Face/jaw pain, V distribution", "Trigeminal neuralgia " + P("trigeminal-neuralgia", "TN")],
["Constant pain, mass, weight loss", "Oropharyngeal cancer " + P("oral-cancer", "Oral cancer")],
["Fever, trismus", "Peritonsillar abscess " + P("peritonsillar-abscess", "Quinsy")],
["Pain on head turning, palpable styloid", "Eagle syndrome " + r(1)],
["Neck tenderness over carotid", "Carotidynia " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Topical lidocaine to tonsil/pharynx — temporary relief supports diagnosis ${r(1)}.</li>
<li>MRI brain and neck ${r(1)}.</li>
<li>CT/X-ray for elongated styloid ${r(1)}.</li>
<li>ECG/Holter if syncope ${r(2)} ${LB.exp("ECG")}.</li>
</ul>
` },

{ id: "staging", title: "ICHD-3 criteria checker", html: `<div class="calc" data-calc="gpncrit"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>First line: ${dr("carbamazepine")} or ${dr("gabapentin")}; alternatives oxcarbazepine, lamotrigine, pregabalin, phenytoin, ${dr("amitriptyline")} ${r(1)}.</li>
<li>Bridge: glossopharyngeal nerve block; topical anaesthetic ${dr("lignocaine_gel")} ${r(1)}.</li>
<li>Refractory: MVD — 86.7% pain-free immediately, 83.3% at ≥ 2 years ${r(2)}.</li>
<li>Syncope: cardiology; pacemaker in select cases ${r(2)}.</li>
<li>Eagle syndrome: styloidectomy ${LB.exp("EAGLE")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("carbamazepine"), "First line, as for TN " + r(1)],
[dr("gabapentin"), "First line alternative " + r(1)],
[dr("amitriptyline"), "Adjunct " + r(1)],
[dr("lignocaine_gel"), "Topical — diagnostic and temporary relief " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young patient / bilateral:</b> consider demyelination (MS) ${r(1)} ${LB.exp("MS")}.</li>
<li><b>Elderly:</b> carbamazepine side effects (hyponatraemia, falls) ${LB.exp("CBZ")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Faints while eating with throat pain", "Vagal GPN — ECG, Holter, carbamazepine " + r(1) + " " + r(2)],
["Constant throat pain, smoker", "Exclude cancer — endoscopy, MRI " + r(1)],
["Failed two drugs", "Neurosurgery referral for MVD " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Weight loss/dehydration (fear of swallowing) ${LB.exp("WT")}.</li><li>MVD: transient dysphagia/dysphonia 6.7%, CSF leak 6.6% ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Taper drug after remission; monitor sodium/LFT on carbamazepine ${LB.exp("MON")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Paroxysmal throat/ear pain", [F.s("Examine throat, neck"), F.a, F.s("MRI ± CT styloid"), F.a, F.d("Structural cause?"), F.a, F.b([["Yes", F.s("Treat cause")], ["No", F.s("Carbamazepine/gabapentin")]]), F.a, F.d("Refractory?"), F.a, F.e("MVD")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Called trigeminal neuralgia", "Wrong surgery", "Location, lidocaine test " + r(1)],
["No throat exam/MRI", "Missed cancer", "Image " + r(1)],
["Ignoring syncope", "Asystole", "ECG/Holter " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical trigger?", "Swallowing (also coughing, talking, yawning).")}
${qa("Intern/MO", "Dangerous associated event?", "Vagal bradycardia/asystole with syncope.")}
${qa("Registrar", "Bedside test supporting diagnosis?", "Lidocaine to throat abolishes pain temporarily.")}
${qa("Specialist", "Commonest offending vessel at MVD?", "PICA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Glossopharyngeal neuralgia. Rubin M. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/glossopharyngeal-neuralgia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Kim MK, Park JS, Ahn YH. Microvascular decompression for glossopharyngeal neuralgia: clinical analyses of 30 cases. J Korean Neurosurg Soc 2017;60(6):738–748. <a href="https://europepmc.org/article/PMC/PMC5678068" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck glossopharyngeal neuralgia", "<span class='pass'>Read</span>", "Aug 2025"],
["Kim 2017 (ICHD-3 table, MVD)", "<span class='pass'>Read</span>", "30 cases"],
["ECG work-up, MS, monitoring", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
