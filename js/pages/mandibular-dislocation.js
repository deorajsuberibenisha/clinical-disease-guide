/* Mandibular (TMJ) dislocation — open locked jaw after yawning, wide bite or dental work; manual reduction "down then back".
   NEW page (batch N-70, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Mandibular Dislocation (Safar; Full Review Aug 2026): spontaneous
   dislocation usually in people with previous episodes; trauma occasionally; typical trigger wide opening then biting (large hard
   sandwich), wide yawn, dental procedure; loose TMJ ligaments; mouth wide open, cannot close; pain from attempts to close; midline
   deviation to one side = unilateral; rarely lidocaine 2% 2–5 mL into joint and lateral pterygoid insertion allows spontaneous
   reduction; manual reduction; benzodiazepine (diazepam/midazolam) + opioid (fentanyl) may relax but usually unnecessary; longer
   dislocation → harder reduction and more recurrence; Barton bandage 2–3 days; avoid wide opening at least 6 weeks; fist under chin when
   yawning; small food pieces; chronic → OMFS; ligament tightening or eminectomy as last resort.
   Merck — How To Reduce a Mandibular Dislocation (Powers; May 2025, updated Nov 2025): indication uncomplicated anterior dislocation;
   absolute contraindications — associated fracture; lateral, medial, superior or posterior dislocation → OMFS; complications — rare
   mandibular fracture, displacement of pre-existing fracture, avulsion of TMJ fibrocartilage; fracture may only be recognised when pain
   persists after reduction; equipment gloves, chair with head support, gauze thumb wraps; sedation/LA only for uncooperative or > a few
   hours; LA lidocaine 2% without epinephrine, 27 G needle, ~1 mL into joint space 2.5 cm in front of tragus below zygoma, 0.5 cm deep,
   aspirate; reduce promptly; reassure; sedation weighed in older patients; panoramic radiograph for possible non-anterior dislocation,
   not always for non-traumatic recurrent; CT for traumatic; closed reduction may fail → GA; anatomy — condyle anterior to articular
   eminence, spasm of masseter/pterygoids/temporalis; jaw snaps shut — tongue and thumbs at risk; spontaneous more often bilateral;
   patient upright/slightly reclined, head braced, operator elbows at/above mandible; thumbs on external oblique ridge lateral to third
   molars (or gauze-wrapped on lower molars — bite risk); fingers under mandible, index behind rami; steady downward force on back of jaw,
   rock chin up, then push back — "down … then back"; repeated failures → severe spasm → propofol or paralysis in critical care/OR;
   success = mouth closes; check bite by slight opening only; aftercare moist heat, NSAID (ibuprofen), no wide opening 4–6 weeks, soft
   diet small bites, fist under chin to yawn, Barton figure-of-8 bandage 2–3 days, OMFS/ENT follow-up in 1–2 days; tip — reassurance is key.
   Bhutan STG 2024: no specific section (17.9 jaw fracture — radiograph, refer OMFS; 17.10 TMD). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "mandibular-dislocation",
title: "Dislocated Jaw (Mandibular / TMJ Dislocation)",
subtitle: "Mouth stuck wide open after a yawn, big bite or dental work — reassure, brace the head, thumbs on the outer ridge beside the back teeth, press down then back; no wide opening for 4–6 weeks",
age: "Adolescents and adults", specs: ["dental", "emerg", "ent"],
keywords: ["jaw dislocation", "dislocated jaw", "mandibular dislocation", "TMJ dislocation", "temporomandibular joint dislocation", "open lock", "locked jaw open", "cannot close mouth", "jaw reduction", "Barton bandage", "recurrent jaw dislocation", "yawn jaw stuck"],
related: ["tmj-disorders", "tmj-joint-disorders", "dental-trauma", "tetanus-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Mouth wide open, cannot close, after yawn, big bite or dental work; previous episodes; chin deviates if one-sided ${r(1)}.</p></div>
<div><h4>Do first</h4><p>Calm reassurance; exclude fracture (trauma → CT); reduce promptly — it gets harder with time ${r(2)}.</p></div>
<div><h4>Reduce</h4><p>Head braced; thumbs on external oblique ridges; steady force down, rock chin up, then push back ${r(2)}.</p></div>
<div><h4>After</h4><p>Moist heat, ibuprofen, soft small bites, fist under chin to yawn, no wide opening 4–6 weeks, review 1–2 days ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most district hospitals have no oral-maxillofacial surgeon — an uncomplicated anterior dislocation can be reduced by the emergency doctor or dentist; send traumatic, non-anterior or failed cases to the national referral hospital ${LB.loc()}. STG 17.9: jaw injury → radiograph and refer to OMFS ${r(3)} ${P("dental-trauma", "Dental trauma")}. A locked jaw that is <i>closed</i> (cannot open) is different — think tetanus or infection ${P("tetanus-adult", "Tetanus")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `<p>The condyle slides forward past the articular eminence and is locked there by spasm of the masseter, pterygoid and temporalis muscles. It is usually anterior and, when spontaneous, more often bilateral; recurrent episodes occur in people with lax ligaments ${r(1)} ${r(2)}.</p>
${tbl(["Type", "Clue", "Action"], [
["Anterior bilateral", "Mouth open, chin central", "Manual reduction " + r(2)],
["Anterior unilateral", "Chin deviates to the opposite side of the dislocation " + LB.exp("UNILATERAL DEVIATION SIDE"), "Manual reduction (push back on dislocated side) " + r(1) + " " + r(2)],
["Traumatic / with fracture", "Injury, step, bleeding", "CT; OMFS — do not reduce " + r(2)],
["Lateral, medial, superior, posterior", "Unusual position after trauma", "OMFS " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Wide opening translates the condyle forward over the eminence; biting or muscle contraction then locks it in front. Stretched ligaments and muscle spasm (trismus) stop it returning. The longer it stays out, the stronger the spasm and the higher the recurrence ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Period without wide opening", "Merck dislocation chapter: at least 6 weeks; procedure chapter: 4–6 weeks " + r(1) + " " + r(2)],
["Thumb position", "External oblique ridge preferred (safer) vs gauze-wrapped thumbs on molars " + r(2)],
["Local anaesthetic", "2–5 mL into joint and lateral pterygoid insertion vs ~1 mL into joint space; both rarely needed " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sudden inability to close the mouth; drooling, difficulty speaking ${r(1)}.</li>
<li>Pain mostly when trying to close ${r(1)}.</li>
<li>Hollow in front of the tragus where the condyle should be ${LB.exp("PREAURICULAR HOLLOW")}.</li>
<li>History of previous dislocations; trigger — yawn, large bite, dental procedure ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Trauma, step, malocclusion, bleeding", "Mandibular or condylar fracture " + r(2) + " " + P("dental-trauma", "Dental trauma")],
["Cannot open (closed lock)", "TMJ disc displacement without reduction, trismus from infection, tetanus " + P("tmj-joint-disorders", "TMJ joint disorders")],
["Jaw/neck spasm after antiemetic or antipsychotic", "Acute dystonia " + LB.exp("DYSTONIA JAW")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Non-traumatic recurrent dislocation: radiograph not always needed ${r(2)}.</li>
<li>Possible non-anterior dislocation: panoramic radiograph if available ${r(2)}.</li>
<li>Trauma: CT ${r(2)}.</li>
<li>Pain persisting after reduction: image for fracture ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Jaw dislocation reduction checklist", html: `<div class="calc" data-calc="jawdisloc"></div>` },

{ id: "manage", title: "Management — reduction", html: `
<ol>
<li><b>Prepare:</b> gloves, chair with head support, gauze; explain calmly — pressure but not sharp pain; keep jaw relaxed ${r(2)}.</li>
<li><b>Position:</b> patient upright or slightly reclined, head braced; stand in front with elbows at or above the mandible ${r(2)}.</li>
<li><b>Hands:</b> thumbs on the external oblique ridges lateral to the third molars (or gauze-wrapped on lower molars — bite risk); fingers under the mandible, index fingers behind the rami ${r(2)}.</li>
<li><b>Down … then back:</b> steady (not jerky) downward pressure at the back, rock the chin up, then push the mandible backward (dislocated side, or both) ${r(2)}.</li>
<li><b>Check:</b> mouth closes; teeth meet normally on slight opening — do not open wide to test ${r(2)}.</li>
<li><b>If it fails:</b> local anaesthetic into the joint (lidocaine 2% without adrenaline ~1 mL, 2.5 cm in front of the tragus below the zygoma, 0.5 cm deep, aspirate) or procedural sedation (${dr("diazepam")} or midazolam + fentanyl); repeated failure → sedation/GA in theatre ${r(2)} ${r(1)}.</li>
</ol>
<h4>Aftercare ${r(2)} ${r(1)}</h4>
<ul>
<li>Moist heat; ${dr("ibuprofen")} if needed.</li>
<li>Barton (figure-of-8) bandage for 2–3 days.</li>
<li>Soft diet in small pieces; fist under chin when yawning; no wide opening 4–6 weeks.</li>
<li>OMFS or ENT review in 1–2 days; recurrent cases → ligament tightening or eminectomy as last resort.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Lidocaine 2% without adrenaline", "~1 mL into joint (procedure) or 2–5 mL joint + lateral pterygoid (Merck chapter) " + r(2) + " " + r(1)],
[dr("diazepam") + " / midazolam + fentanyl", "Procedural sedation if uncooperative or prolonged " + r(2)],
[dr("ibuprofen"), "Aftercare pain " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older people:</b> weigh sedation risks carefully ${r(2)}.</li>
<li><b>Recurrent dislocators:</b> lax ligaments; teach prevention; OMFS for surgery if conservative care fails ${r(1)}.</li>
<li><b>Patients on antipsychotics/antiemetics:</b> consider dystonia ${LB.exp("DYSTONIA JAW")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Yawned, jaw stuck open 30 min, 3rd episode", "Reassure; reduce without imaging " + r(2)],
["Jaw stuck open after a fall onto chin", "CT first — fracture is a contraindication " + r(2)],
["Very anxious, 6 h, two failed attempts", "Joint anaesthetic or procedural sedation; theatre if fails " + r(2)],
["Dislocated during dental extraction", "Reduce in the chair, then bandage and soft diet " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Rare mandibular fracture; displacement of an existing fracture; avulsed fibrocartilage ${r(2)}.</li>
<li>Bitten thumbs or tongue as the jaw snaps closed ${r(2)}.</li>
<li>Recurrence, more likely after long dislocation ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>OMFS/ENT within 1–2 days ${r(2)}.</li>
<li>Persistent pain → image for fracture ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Mouth stuck open", [F.s("History: trigger, trauma, previous episodes"), F.a, F.d("Trauma or fracture signs, or non-anterior?"), F.a, F.b([["Yes", F.s("CT; OMFS — do not reduce")], ["No", F.s("Reassure; brace head")]]), F.a, F.s("Thumbs on oblique ridges: down … then back"), F.a, F.d("Reduced?"), F.a, F.b([["Yes", F.s("Bandage, soft diet, no wide opening 4–6 wk")], ["No", F.s("Joint LA or sedation → theatre")]]), F.a, F.e("Review in 1–2 days")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Thumbs on molars without protection", "Bitten when jaw snaps shut", "Use external oblique ridge " + r(2)],
["Jerky thrust", "Pain, spasm, fracture", "Steady down then back " + r(2)],
["Reducing a traumatic dislocation blind", "Fracture displaced", "CT first " + r(2)],
["Asking patient to open wide to test", "Re-dislocation", "Slight opening only " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Key manoeuvre for anterior jaw dislocation?", "Downward pressure on the back of the mandible, then push it back.")}
${qa("Intern/MO", "Absolute contraindication to closed reduction?", "Associated fracture; non-anterior dislocation.")}
${qa("Registrar", "Aftercare?", "Moist heat, NSAID, soft diet, fist under chin when yawning, no wide opening 4–6 weeks, Barton bandage 2–3 days.")}
${qa("Specialist", "Surgical options for chronic recurrence?", "Ligament tightening or eminectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Mandibular Dislocation. Safar J. Aug 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/dental-emergencies/mandibular-dislocation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. How To Reduce a Mandibular Dislocation. Powers DB. May 2025 (updated Nov 2025). <a href="https://www.merckmanuals.com/professional/dental-disorders/how-to-do-dental-procedures/how-to-reduce-a-mandibular-dislocation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.9 Trauma; 17.10 TMD.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck dislocation + procedure", "<span class='pass'>Read</span>", "2026, 2025"],
["Bhutan STG", "<span class='pass'>Read</span>", "No specific section"],
["Deviation side, dystonia, preauricular hollow", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
