/* TMJ joint disorders — internal derangement (disc displacement with/without reduction, capsulitis), TMJ arthritis (infectious,
   traumatic, osteoarthritis, secondary degenerative, rheumatoid/JIA), ankylosis, condylar hyperplasia and hypoplasia.
   NEW page (batch N-70, dental run, 6 Dec 2026, session f75a768b). Complements tmj-disorders (myofascial TMD).
   Sources read directly 6 Dec 2026 (all Klasser, Merck Manual Professional, Full Review Aug 2025):
   Internal TMJ Derangement — anterior disc displacement commonest; with reduction: click/pop on opening > 10 mm, reciprocal click on
   closing, pain with tough food; painless derangement with reduction in ~1/3 of population; without reduction: no click, opening ≤ 30 mm
   (normal 45–50 mm), deflection to affected side, pain on closing/protrusion against resistance; often acute in a chronically clicking
   joint, may wake unable to open; occasionally resolves in 6–12 months; capsulitis — localised pain, tenderness, ± restricted opening;
   diagnosis history/exam, MRI open and closed; with reduction no treatment if opens ~40 mm (3 fingers) painlessly; NSAID e.g. ibuprofen
   400 mg 6-hourly; passive jaw-motion devices; anterior repositioning appliance if onset < 6 months; disc plication variable; without
   reduction — NSAIDs, appliances (long-term use → irreversible bite change), stretching, arthroscopic/open surgery if conservative fails;
   capsulitis — NSAIDs or oral glucocorticoids, jaw rest, brief appliance, intra-articular steroid or arthroscopic lavage.
   Arthritis of the TMJ — infectious: adjacent spread or haematogenous; inflamed, painful limited movement; radiographs normal early;
   aspirate if suppurative; rapid diagnosis; broad-spectrum antibiotics until culture; IV vancomycin for MRSA; drain; then passive opening
   exercises; traumatic (difficult extraction, intubation) — pain, tenderness, limited motion; oral glucocorticoids, NSAIDs, heat,
   pain-free diet, restricted movement; osteoarthritis — usually > 50, bilateral, stiffness, grating, mild pain; imaging flattening,
   lipping, spurring, erosions, subchondral cysts; night appliance, NSAIDs; secondary degenerative — RA, JIA, trauma, derangement;
   unilateral; limited opening, pain, tenderness, crepitus; conservative, appliance worn constantly then reduced; repeated steroid
   injections may accelerate cartilage loss; arthroplasty or high condylectomy; rheumatoid — severe disease, pain, swelling, limited
   movement; children: condylar destruction → growth disturbance, facial deformity, ankylosis; late anterior open bite; NSAIDs, restrict
   function, night appliance, exercises; surgery for ankylosis once quiescent.
   Ankylosis — trauma or infection commonest, congenital, RA; chronic painless limitation (< 3 cm); facial asymmetry if growth arrested;
   true (intra-articular) vs false (coronoid enlargement, depressed zygomatic arch fracture, scarring from surgery/irradiation/infection);
   condylectomy or ramus ostectomy; continue opening exercises after surgery; forced opening without surgery usually ineffective.
   Condylar hyperplasia — unknown cause, continued condylar growth late adolescence/early adulthood; unilateral; crossbite, asymmetry, chin
   to unaffected side; prognathic look; convex lower border; chondroma/osteochondroma faster; panoramic/CBCT/CT; SPECT for active growth;
   biopsy if localised; condylectomy during active growth; after — orthodontics + surgical repositioning; inferior border reduction.
   Condylar hypoplasia — short ramus from trauma, infection or irradiation during growth, or idiopathic; fullness on affected side, chin
   toward affected side, flat unaffected side; antegonial notching; osteotomy of unaffected side or distraction of affected side;
   presurgical orthodontics.
   Bhutan STG 2024 17.10 TMD — reassurance, heat, splint, physiotherapy, amitriptyline 25 mg at night 1 month then 2–4 months
   maintenance if successful; refer if no help. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tmj-joint-disorders",
title: "TMJ Joint Disorders — Clicking, Locking, Arthritis and Ankylosis",
subtitle: "A painless click needs no treatment; sudden limited opening (≤ 30 mm) with deflection is a disc that no longer reduces; a hot painful joint may be septic; painless fixed restriction in a child after injury or infection is ankylosis",
age: "Children and adults", specs: ["dental", "rheum", "ent"],
keywords: ["TMJ internal derangement", "disc displacement with reduction", "disc displacement without reduction", "jaw clicking", "jaw popping", "closed lock", "TMJ capsulitis", "TMJ arthritis", "septic arthritis TMJ", "TMJ osteoarthritis", "TMJ rheumatoid arthritis", "JIA jaw", "TMJ ankylosis", "condylar hyperplasia", "condylar hypoplasia", "facial asymmetry jaw", "limited mouth opening", "anterior repositioning splint"],
related: ["tmj-disorders", "mandibular-dislocation", "bruxism", "malocclusion", "ra-adult", "jia-child", "oa-adult", "dental-trauma"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Click</h4><p>Disc displaced with reduction — click on opening and closing; ~1 in 3 people; treat only if painful ${r(1)}.</p></div>
<div><h4>Locked closed</h4><p>No click, opening ≤ 30 mm (normal 45–50), jaw deflects to affected side; NSAID, appliance, stretching ${r(1)}.</p></div>
<div><h4>Arthritis</h4><p>Septic (urgent aspirate + antibiotics), traumatic, osteoarthritis (&gt; 50, bilateral grating), rheumatoid/JIA ${r(2)}.</p></div>
<div><h4>Ankylosis</h4><p>Painless fixed restriction &lt; 3 cm after trauma/infection; asymmetry in children; surgery ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.10 groups all of these under TMD: reassurance, heat, a splint, jaw physiotherapy and amitriptyline 25 mg at night, referring if no response ${r(5)} ${P("tmj-disorders", "TMD (muscle)")}. MRI and cone-beam CT are only at the national referral hospital — diagnosis in districts is clinical (mouth-opening in mm or fingers) ${LB.loc()}. Children with neglected jaw injury or ear/jaw infection can present years later with ankylosis and a small, deviated jaw ${r(3)} ${r(4)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Disorder", "Key features", "Mainstay"], [
["Disc displacement with reduction", "Opening click > 10 mm, reciprocal closing click", "Nothing if painless; NSAID; repositioning appliance if < 6 months " + r(1)],
["Disc displacement without reduction", "No click, ≤ 30 mm, deflects to affected side", "NSAID, appliance, stretching; surgery if fails " + r(1)],
["Capsulitis", "Exquisite joint tenderness", "NSAID/oral steroid, rest; injection or lavage " + r(1)],
["Infectious arthritis", "Inflamed, painful, limited; ± fever", "Aspirate, IV antibiotics, drain " + r(2)],
["Traumatic arthritis", "After hard extraction or intubation", "Steroid, NSAID, heat, soft diet " + r(2)],
["Osteoarthritis", "> 50, bilateral, grating", "Night splint, NSAID " + r(2) + " " + P("oa-adult", "OA")],
["Secondary degenerative", "Unilateral, crepitus, limited", "Appliance; surgery " + r(2)],
["Rheumatoid / JIA", "Polyarthritis; children — growth disturbance", "Treat RA; splint; exercises " + r(2) + " " + P("ra-adult", "RA")],
["Ankylosis", "Painless fixed < 3 cm", "Condylectomy/ostectomy " + r(3)],
["Condylar hyperplasia", "Late-teen asymmetry, chin to unaffected side", "Condylectomy if active " + r(4)],
["Condylar hypoplasia", "Short ramus, chin to affected side", "Osteotomy/distraction " + r(4)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The articular disc sits between condyle and fossa. Elongated ligaments and disc deformity let it slip forward: if the condyle recaptures it on opening there is a click; if not, the disc blocks translation and opening is limited. Arthritis destroys cartilage and bone; in growing children condylar damage stops mandibular growth on that side, and fibrous or bony fusion causes ankylosis ${r(1)} ${r(2)} ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Long-term oral appliances", "Helpful for symptoms, but long-term use can permanently alter the bite " + r(1)],
["Intra-articular steroids", "May relieve symptoms but repeated injections may accelerate cartilage loss " + r(2)],
["Amitriptyline", "STG first-line for all TMD; Merck internal derangement chapter does not mention it " + r(5) + " " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Clicking/popping — loud to the patient, often not heard by others ${r(1)}.</li>
<li>Sudden reduced opening, often on waking, in a long-standing clicker; altered bite ${r(1)}.</li>
<li>Septic: inflamed joint, painful limited movement, local and systemic infection signs ${r(2)}.</li>
<li>OA: stiffness, grating, mild pain ${r(2)}.</li>
<li>Ankylosis: painless limitation, facial asymmetry, small jaw ${r(3)}.</li>
<li>Hyperplasia: progressive asymmetry, crossbite, prognathic look; hypoplasia: fullness on short side ${r(4)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Aching muscles, no joint signs", "Myofascial TMD " + P("tmj-disorders", "TMD")],
["Mouth stuck open", "Dislocation " + P("mandibular-dislocation", "Jaw dislocation")],
["Trismus with fever and dental pain", "Odontogenic/deep neck infection " + P("pulpitis-periapical", "Periapical infection")],
["Jaw claudication, age > 50", "Giant cell arteritis " + LB.exp("GCA JAW")],
["Restricted opening after zygoma fracture or radiotherapy", "False ankylosis " + r(3)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Measure maximum opening between incisors (normal 45–50 mm; ~40 mm = 3 fingers) ${r(1)}.</li>
<li>MRI open and closed for disc position ${r(1)}.</li>
<li>Radiograph/CBCT/CT: OA and degenerative change; ankylosis; condylar size ${r(2)} ${r(3)} ${r(4)}.</li>
<li>Suspected septic arthritis: aspirate, culture ${r(2)}.</li>
<li>SPECT for active condylar growth; biopsy if localised growth ${r(4)}.</li>
</ul>
` },

{ id: "staging", title: "TMJ joint problem sorter", html: `<div class="calc" data-calc="tmjsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Disc with reduction:</b> no treatment if opening ~40 mm painless; ${dr("ibuprofen")} 400 mg 6-hourly if painful; passive jaw-motion exercises; anterior repositioning appliance if &lt; 6 months; plication rarely ${r(1)}.</li>
<li><b>Disc without reduction:</b> NSAIDs; appliance if disc not deformed; stretching; arthroscopic/open surgery if conservative fails ${r(1)}.</li>
<li><b>Capsulitis:</b> NSAIDs or oral ${dr("prednisolone")}, jaw rest, brief appliance; injection or arthroscopic lavage ${r(1)}.</li>
<li><b>Septic:</b> broad-spectrum antibiotics until culture; vancomycin IV for MRSA; aspirate or drain; hydration; then passive opening exercises ${r(2)}.</li>
<li><b>Traumatic:</b> oral steroid, NSAIDs, heat, pain-free diet, restricted movement ${r(2)}.</li>
<li><b>OA:</b> night splint, NSAIDs ${r(2)}. <b>Secondary degenerative:</b> appliance worn constantly then weaned; arthroplasty/high condylectomy ${r(2)}.</li>
<li><b>RA/JIA:</b> treat systemic disease; NSAIDs; restrict function acutely; night appliance; exercises; ankylosis surgery when quiescent ${r(2)} ${P("jia-child", "JIA")}.</li>
<li><b>Ankylosis:</b> condylectomy or ramus ostectomy, then lifelong opening exercises; forced opening alone fails ${r(3)}.</li>
<li><b>Condylar hyperplasia:</b> condylectomy during active growth; later orthodontics + repositioning; <b>hypoplasia:</b> osteotomy or distraction ${r(4)}.</li>
<li><b>STG primary care:</b> reassure, heat, splint, physiotherapy, ${dr("amitriptyline")} 25 mg at night ${r(5)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("ibuprofen"), "400 mg 6-hourly for pain " + r(1)],
[dr("prednisolone"), "Capsulitis, traumatic arthritis (short course) " + r(1) + " " + r(2) + " " + LB.exp("PREDNISOLONE TMJ DOSE")],
[dr("amitriptyline"), "25 mg at night (STG TMD) " + r(5)],
["Vancomycin IV", "MRSA septic TMJ " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> injury, infection or JIA can stop condylar growth — asymmetry, open bite, ankylosis; early specialist referral ${r(2)} ${r(3)} ${r(4)}.</li>
<li><b>Late adolescents:</b> progressive asymmetry → condylar hyperplasia ${r(4)}.</li>
<li><b>Over 50s:</b> osteoarthritis ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Painless click for years", "Reassure — no treatment " + r(1)],
["Woke unable to open beyond 25 mm, used to click", "Disc without reduction — NSAID, appliance, stretching; MRI if persists " + r(1)],
["Hot swollen jaw joint with fever after ear infection", "Septic arthritis — aspirate, IV antibiotics " + r(2)],
["10-year-old, mouth opens 1.5 cm, fell on chin at 4", "Ankylosis — imaging, OMFS " + r(3)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Disc without reduction sometimes resolves in 6–12 months ${r(1)}.</li>
<li>Septic arthritis → permanent joint damage if diagnosis delayed ${r(2)}.</li>
<li>Childhood joint damage → facial deformity, open bite, ankylosis ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Measure opening at each visit ${r(1)}.</li>
<li>Condylar hyperplasia: serial clinical and radiographic review to confirm growth ${r(4)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Jaw joint symptoms", [F.s("Measure opening; listen for click; check fever"), F.a, F.d("Fever, hot swollen joint?"), F.a, F.b([["Yes", F.s("Septic: aspirate, IV antibiotics")], ["No", F.s("Mechanical or degenerative")]]), F.a, F.d("Opening ≤ 30 mm?"), F.a, F.b([["Yes", F.s("Disc without reduction / ankylosis — imaging")], ["No", F.s("Click/OA — NSAID, splint, exercises")]]), F.a, F.e("Refer if no response or child with asymmetry")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating every painless click", "Needless appliances", "Reassure " + r(1)],
["Long-term repositioning appliance", "Permanent bite change", "Time-limited use " + r(1)],
["Forcing an ankylosed jaw open", "Ineffective", "Surgery " + r(3)],
["Repeated steroid injections", "Cartilage loss", "Limit " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Normal maximal incisal opening?", "About 45–50 mm.")}
${qa("Intern/MO", "Which way does the jaw deflect in disc displacement without reduction?", "Towards the affected side.")}
${qa("Registrar", "True vs false ankylosis?", "True is intra-articular fusion; false from coronoid enlargement, zygomatic fracture or scarring.")}
${qa("Specialist", "How to show active condylar growth?", "SPECT/SPECT-CT with Tc-99m diphosphonate or serial review.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Internal TMJ Derangement. Klasser GD. Aug 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/temporomandibular-disorders/internal-temporomandibular-joint-tmj-derangement" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Arthritis of the TMJ. Klasser GD. Aug 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/temporomandibular-disorders/arthritis-of-the-temporomandibular-joint-tmj" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Ankylosis of the TMJ. Klasser GD. Aug 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/temporomandibular-disorders/ankylosis-of-the-temporomandibular-joint-tmj" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Merck Manual Professional. Mandibular Condylar Hyperplasia; Mandibular Condylar Hypoplasia. Klasser GD. Aug 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/temporomandibular-disorders/mandibular-condylar-hyperplasia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.10 Temporomandibular disorders.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck TMJ chapters (5)", "<span class='pass'>Read</span>", "Aug 2025"],
["Bhutan STG 17.10", "<span class='pass'>Read</span>", "TMD"],
["Steroid dose, GCA", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
