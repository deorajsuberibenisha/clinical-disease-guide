/* Maxillofacial fractures: mandible, midface (Le Fort, zygoma), orbital blow-out and nasal fractures — NEW (batch N-102, 14 Dec 2026).
   Related: headinjury-adult, spinal-injury-adult, trauma-adult, dental-trauma, eye-injury, epistaxis-adult, mandibular-dislocation,
   tmj-joint-disorders, assault-medicolegal, nasal-septum-disorders.
   Sources read: Bhutan STG 2024 — 17.9.1 Jaw fracture (causes: falls, sports, assault; signs: pain, mobile segment, bruising, step,
   restricted TMJ, bleeding; radiography; manage bleeding and pain, suture soft tissue, refer to oral-maxillofacial surgeon);
   15.9.6 Orbital blow-out fracture (mechanism, signs: restricted upgaze/lateral gaze, emphysema, infraorbital hypoaesthesia, rim
   tenderness, enophthalmos; amoxicillin 250–500 mg if sinusitis/diabetes/immunocompromise, nasal decongestant 3 days, surgery depending
   on severity, refer, do not blow the nose). Trauma primary-survey table (facial bone X-ray/CT). Merck Manual Professional, Fractures of
   the mandible and midface (malocclusion, step, alveolar disruption, inferior alveolar/mental anaesthesia, condylar fracture → deviation
   and trismus, midface contour, Le Fort I–III, orbital floor signs, eye exam, zygomatic arch trismus, associated brain and C-spine injury,
   airway compromise; panoramic X-ray for isolated mandible, fine-cut CT preferred; airway first; tooth-socket fractures are open —
   antibiotics covering oral flora; soft diet to MMF/ORIF, liquid diet, wire cutters, chlorhexidine rinses) and Nasal fractures
   (clinical diagnosis, X-ray unhelpful, CT if other fractures, septal haematoma drained immediately, CSF leak — beta-2-transferrin,
   reduction at 3–5 days and within 2 weeks, packing 4–7 days, splint 7–14 days). Marked: entrapment urgency in children, retrobulbar
   haemorrhage/canthotomy, antibiotic choices for non-socket fractures, Bhutan access (expert/local). No image used. */
registerPage({
id: "maxillofacial-fractures",
title: "Facial fractures (jaw, cheek, orbit and nose)",
subtitle: "Fractures of the mandible, maxilla, zygoma, orbital floor and nasal bones after assaults, falls, road crashes and sport. The airway, cervical spine, brain and eyes come first. Malocclusion, a numb lip or cheek, double vision and a septal haematoma are the key findings that decide urgency and referral.",
age: "All ages (mostly young men)", specs: ["dental", "ent", "emerg", "surg"],
keywords: ["facial fracture", "maxillofacial trauma", "jaw fracture", "mandible fracture", "broken jaw", "Le Fort fracture", "midface fracture", "zygomatic fracture", "cheekbone fracture", "orbital blowout fracture", "orbital floor fracture", "nasal fracture", "broken nose", "septal haematoma", "CSF rhinorrhoea", "malocclusion", "trismus"],
related: ["headinjury-adult", "spinal-injury-adult", "trauma-adult", "dental-trauma", "eye-injury", "epistaxis-adult", "mandibular-dislocation", "tmj-joint-disorders", "assault-medicolegal", "nasal-septum-disorders"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Airway first</b> — bleeding, swelling or a mobile midface can block it; then C-spine, brain and eyes (Merck).${r(1)} Suspect a <b>mandible fracture</b> with malocclusion, a step in the teeth or a numb lower lip; an <b>orbital floor fracture</b> with double vision on upgaze and a numb cheek (Merck; Bhutan STG).${r(1)}${r(3)} <b>Drain a septal haematoma at once</b>; reduce a deformed nose at 3–5 days (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Priority</h4><p>Airway, C-spine, head, eyes.</p></div>
<div><h4>Jaw</h4><p>Malocclusion, step, numb lip.</p></div>
<div><h4>Orbit</h4><p>Diplopia, numb cheek, enophthalmos.</p></div>
<div><h4>Nose</h4><p>Clinical diagnosis; no X-ray.</p></div>
<div><h4>Septal haematoma</h4><p>Drain now.</p></div>
<div><h4>Best imaging</h4><p>Fine-cut CT face.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024: jaw fracture (17.9.1) — control bleeding and pain, suture soft tissues, refer to the oral-maxillofacial surgeon; orbital blow-out (15.9.6) — no nose blowing, nasal decongestant 3 days, ${dr("amoxicillin")} 250–500 mg if sinusitis, diabetes or immunocompromise, refer ${r(3)}. Oral-maxillofacial surgeons work at JDWNRH and regional referral hospitals; CT is available there ${LB.loc()}. Assaults with alcohol, road crashes on mountain roads and falls are the main causes ${LB.loc()}; document injuries carefully for medico-legal cases (see assault-medicolegal).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Fracture", "Key features (Merck)"], [
["Mandible (body, angle, symphysis)", "Malocclusion, step in occlusal plane, alveolar tear, numb lower lip/chin (inferior alveolar/mental nerve), mobile segment"],
["Mandibular condyle", "Pre-auricular pain/swelling, trismus; jaw deviates to the injured side on opening"],
["Le Fort I / II / III", "I: lower maxilla mobile; II: pyramidal, infraorbital rims; III: whole midface separated from the skull"],
["Zygoma / zygomatic arch", "Flat cheek, step at orbital rim, numb cheek; arch fracture → trismus"],
["Orbital floor (blow-out)", "Restricted upgaze, diplopia, enophthalmos, infraorbital numbness, surgical emphysema (Merck; Bhutan STG)"],
["Nasal bones", "Deformity, swelling, crepitus, epistaxis, periorbital bruising; septal haematoma (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Facial trauma dangers (Merck)", [F.e("High-energy blow to the face"), F.a, F.b([["Airway", F.e("Bleeding, swelling, posteriorly displaced maxilla/tongue")], ["Associated", F.e("Brain injury, C-spine fracture, globe injury")], ["Local", F.e("Malocclusion, nerve numbness, diplopia, CSF leak")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Bhutan STG", "This guide"], [
["Antibiotics", "For tooth-socket (open) fractures — oral flora cover", "Amoxicillin for blow-out with sinusitis, diabetes, immunocompromise", "Both indications; not routine otherwise " + LB.exp()],
["Imaging", "Fine-cut CT preferred; panoramic X-ray for isolated mandible", "Facial X-rays, CT", "CT if available; OPG/X-ray at district level"],
["Nasal X-ray", "Not helpful", "—", "Do not order"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Primary survey (ATLS): airway with C-spine control — sit the patient forward if the spine is cleared and blood is pouring into the mouth ${LB.exp()}.</li>
<li>Look: asymmetry, flattening, swelling, lacerations, bruising (periorbital, sublingual haematoma = mandible fracture ${LB.exp()}).</li>
<li>Feel: orbital rims, zygomatic arches, nasal bones, mandible; step-offs, crepitus, mobility of the maxilla (pull the upper incisors).</li>
<li>Bite: "does your bite feel normal?"; mouth opening (trismus), deviation.</li>
<li>Sensation: forehead (V1), cheek/upper lip (V2), lower lip/chin (V3).</li>
<li>Eyes: acuity, pupils, movements (diplopia on upgaze), globe position, pressure (Merck) ${r(1)}.</li>
<li>Nose: deformity, septal haematoma (purple bulge), clear fluid (CSF) (Merck) ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Mandibular dislocation", "Open locked jaw, no fracture on X-ray (see mandibular-dislocation)"],
["Dental trauma only", "Loose/avulsed teeth without bone mobility (see dental-trauma)"],
["Soft-tissue swelling only", "No step, normal bite and sensation"],
["Globe rupture", "Reduced vision, irregular pupil — do not press on the eye (see eye-injury)"],
["Retrobulbar haemorrhage", "Painful proptosis, tense orbit, falling vision — emergency " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Fine-cut CT face (axial + coronal)", "Preferred for facial fractures (Merck)"],
["Panoramic X-ray (OPG)", "Screening for isolated mandible fracture (Merck)"],
["Facial X-rays (OM views)", "Where CT is unavailable (Bhutan STG) " + LB.loc()],
["CT head and C-spine", "Significant facial trauma (Merck)"],
["Beta-2-transferrin on nasal fluid", "Suspected CSF leak; glucose strips unreliable (Merck)"],
["Nasal X-ray", "Not useful (Merck)"]])}
` },

{ id: "staging", title: "Facial trauma tool", html: `
<p>Tick the findings: the tool lists the likely fractures, what to do first and whom to refer to (Merck; Bhutan STG).</p>
<div class="calc" data-calc="facefx"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>First (Merck)</h4>
<ul>
<li>Airway: suction, jaw thrust, tongue forward; oral intubation if bleeding/swelling threatens the airway; surgical airway if impossible ${r(1)}.</li>
<li>Haemorrhage: nasal packing for midface bleeding; manual reduction of a displaced maxilla may slow bleeding ${LB.exp()}.</li>
<li>Assume C-spine injury until cleared; assess for brain injury (see headinjury-adult, spinal-injury-adult).</li>
</ul>
<h4>Mandible</h4>
<ul>
<li>Analgesia, control bleeding, suture soft tissue (Bhutan STG); fracture through a tooth socket = open fracture → ${dr("amoxicillin")}/${dr("ampicillin")} or clindamycin (Merck).</li>
<li>Definitive: soft diet for minor stable fractures; maxillomandibular fixation (arch bars/wires) or ORIF by OMF surgeons (Merck).</li>
<li>With MMF: liquid/pureed diet, wire cutters at hand (vomiting), chlorhexidine mouthwash (Merck).</li>
</ul>
<h4>Midface and zygoma</h4>
<ul><li>CT; refer to maxillofacial surgery; elective repair after swelling settles unless eye or airway is threatened ${LB.exp("timing")}.</li></ul>
<h4>Orbital blow-out (Bhutan STG; Merck)</h4>
<ul>
<li>Full eye examination; CT orbits; no nose blowing; nasal decongestant 3 days; amoxicillin if sinusitis, diabetes or immunocompromise; refer ${r(3)}.</li>
<li>Urgent surgery for muscle entrapment (especially 'white-eyed' blow-out in children with vomiting or bradycardia) ${LB.exp()}; otherwise repair at 1–2 weeks if diplopia or enophthalmos persists ${LB.exp()}.</li>
</ul>
<h4>Nose (Merck)</h4>
<ul>
<li>Ice and analgesia; manage epistaxis (see epistaxis-adult).</li>
<li><b>Septal haematoma: incise and drain immediately</b>, then pack.</li>
<li>Deformity or blocked airway: closed reduction at 3–5 days (before 2 weeks); internal packing 4–7 days, external splint 7–14 days.</li>
<li>CSF leak: neurosurgery; no nose blowing.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("amoxicillin"), "Blow-out with risk factors; socket fractures", "250–500 mg three times daily (Bhutan STG)"],
[dr("ampicillin"), "IV for open socket fractures", "Merck (with sulbactam)"],
["Chlorhexidine 0.2% mouthwash", "Oral hygiene with MMF/intra-oral wounds", "Merck"],
["Nasal decongestant drops", "Blow-out, 3 days", "Bhutan STG"],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain", "Morphine if severe"],
[dr("tetanus_ig"), "Contaminated open wounds", "Per tetanus-adult"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Greenstick and condylar fractures (growth); 'white-eyed' blow-out with entrapment — urgent " + LB.exp()],
["Older adults", "Edentulous atrophic mandible fractures heal poorly " + LB.exp()],
["Intoxicated assault victims", "Repeat examination when sober; airway watch"],
["Domestic violence", "Facial injuries are common — ask safely, document"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Punched, bite 'feels off', step between lower teeth, numb lip", "Mandible fracture — OPG/CT, antibiotics if socket involved, OMF referral"],
["Hit by a ball, double vision looking up, numb cheek", "Orbital floor fracture — eye exam, CT, no nose blowing, refer"],
["Bent nose after a fall, purple septal swelling", "Drain septal haematoma now; reduce nose at 3–5 days"],
["Mobile upper jaw and bleeding into the throat after a crash", "Le Fort — airway first; CT; urgent maxillofacial referral"],
["Clear fluid from the nose after facial injury", "CSF leak — CT, neurosurgery, avoid nose blowing"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Airway obstruction", "Merck"],
["Malocclusion, TMJ dysfunction, non-union", "Merck"],
["Persistent diplopia, enophthalmos", "Merck"],
["Saddle nose (untreated septal haematoma), nasal obstruction", "Merck"],
["CSF leak → meningitis", "Merck"],
["Infection of open (socket) fractures", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Nasal fractures: review at 3–5 days for reduction (Merck).</li>
<li>Orbital fractures: ophthalmology/maxillofacial review within 1–2 weeks ${LB.exp()}.</li>
<li>Mandible after fixation: weekly OMF review; oral hygiene and nutrition.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Facial injury", [F.s("Airway, C-spine, head injury, eyes"), F.a, F.d("Findings"), F.a, F.b([["Malocclusion / numb lip", F.e("Mandible: OPG/CT → OMF")], ["Diplopia / numb cheek", F.e("Orbit/zygoma: CT → eye + maxfax")], ["Nose deformity", F.e("Septal haematoma? drain; reduce day 3–5")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing a septal haematoma", "Saddle nose, abscess", "Look inside every injured nose"],
["Ordering nasal X-rays", "Unhelpful", "Clinical diagnosis"],
["Ignoring the C-spine", "Missed spinal injury", "Collar until cleared"],
["Not examining vision", "Missed globe injury/retrobulbar haemorrhage", "Acuity in every orbital injury"],
["Letting patients blow their nose after orbital fracture", "Orbital emphysema", "Advise no nose blowing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign of a unilateral condylar fracture on mouth opening?", "The jaw deviates to the fractured side (Merck).")}
${qa("Student", "Why drain a septal haematoma urgently?", "To prevent cartilage necrosis and saddle-nose deformity (Merck).")}
${qa("Intern/MO", "Which nerve's numbness suggests an orbital floor fracture?", "Infraorbital nerve — cheek and upper lip (Merck; Bhutan STG).")}
${qa("Intern/MO", "When is a nasal fracture reduced?", "After swelling settles, at 3–5 days and within 2 weeks (Merck).")}
${qa("Specialist", "Describe Le Fort I, II and III.", "I: low horizontal maxilla; II: pyramidal through infraorbital rims; III: craniofacial dissociation (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Fractures of the mandible and midface. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/facial-trauma/fractures-of-the-mandible-and-midface" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Nasal fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/facial-trauma/nasal-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 17.9.1 Jaw fracture; 15.9.6 Orbital blow-out fracture.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 17.9.1, 15.9.6", "<span class='pass'>Read</span>", "Jaw and blow-out management"],
["Merck mandible/midface, Merck nasal fractures", "<span class='pass'>Read directly</span>", "Signs, imaging, treatment"],
["Entrapment urgency, retrobulbar haemorrhage, repair timing, Bhutan access", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "facefx"]], "qc")}` }
]
});
