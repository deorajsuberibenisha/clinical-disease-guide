/* Ear pain (otalgia) in adults: approach — NEW (batch N-241, 22 Dec 2026). Related: otitis-adult, otitis-child, earwax-impaction, tmj-disorders, tonsillopharyngitis, eardrum-perforation-barotrauma, oropharyngeal-cancer, laryngeal-cancer, dental-caries, bells-palsy-adult. Sources: rectal bleeding search did not return otalgia guidance — content recalled from standard ENT references (referred otalgia via CN V, VII, IX, X and C2–3; malignant otitis externa; NICE NG12 head and neck cancer referral; AAO-HNS otitis externa guideline 2014), marked. Calculator: otalgcalc. */
registerPage({
id: "ear-pain-approach",
title: "Ear pain (otalgia) in adults: approach",
subtitle: "Ear pain is either primary (from the ear) or referred, which is up to 50% of adult cases. Primary causes: Acute otitis media: drum bulging and red; follows a URTI; Otitis externa: tragal tenderness, canal oedema and discharge; swimmers, hearing aids; Malignant (necrotising) otitis externa: diabetic or immunocompromised, severe night pain, granulation tissue, cranial nerve palsy. Emergency IV antipseudomonal antibiotics and CT; Furuncle, wax impaction, foreign body, barotrauma, perichondritis (pinna spared lobe); Herpes zoster oticus (Ramsay Hunt: vesicles plus facial palsy; aciclovir and steroids); Mastoiditis (post-auricular swelling, protruding ear: admit); Referred pain (normal ear examination) via cranial nerves V, VII, IX, X and C2–3: Dental (molar caries, abscess), TMJ disorder (clicking, jaw pain on chewing; commonest), tonsillitis or quinsy, pharyngitis; Cervical spine; Glossopharyngeal neuralgia; Giant cell arteritis; Rarely cardiac; Importantly: head and neck CANCER (oropharynx, larynx, hypopharynx, tongue base); Red flags for cancer: age over 45–50, smoker, heavy alcohol (and betel or areca nut, common in South Asia), persistent unilateral otalgia over 3 weeks with a normal ear, hoarseness, dysphagia, odynophagia, haemoptysis, neck lump, weight loss. Refer urgently to ENT for flexible nasendoscopy. Treatment by cause: analgesia; AOM antibiotics if severe or not settling (amoxicillin); topical antibiotic/steroid drops and aural toilet for otitis externa (wick if canal swollen); dental review; TMJ (soft diet, NSAIDs, splint).",
age: "Adults", specs: ["ent","medicine"],
keywords: ["ear pain","otalgia","referred otalgia","otitis externa","acute otitis media adult","malignant otitis externa diabetic","Ramsay Hunt syndrome","mastoiditis","TMJ disorder ear pain","dental cause ear pain","head and neck cancer referred otalgia","betel nut cancer risk"],
related: ["otitis-adult","otitis-child","earwax-impaction","tmj-disorders","tonsillopharyngitis","eardrum-perforation-barotrauma","oropharyngeal-cancer","laryngeal-cancer","dental-caries","bells-palsy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Examine the ear: abnormal → otitis externa/media, wax, zoster, mastoiditis (diabetic with severe pain and granulation = malignant otitis externa — emergency); normal ear → referred pain: TMJ, teeth, throat, neck — and in older smokers/drinkers with persistent unilateral pain, head and neck cancer until scoped.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ear abnormal</h4><p>Primary.</p></div>
<div><h4>Ear normal</h4><p>Referred.</p></div>
<div><h4>Diabetic</h4><p>Malignant OE.</p></div>
<div><h4>Vesicles</h4><p>Ramsay Hunt.</p></div>
<div><h4>Commonest referred</h4><p>TMJ, teeth.</p></div>
<div><h4>Smoker &gt; 45</h4><p>Scope.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doma (betel/areca nut) chewing and smoking raise head and neck cancer risk in Bhutan; refer persistent unilateral otalgia with a normal ear to ENT at JDWNRH for nasendoscopy; dental causes are common — involve the district dental unit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A normal-looking ear does not mean a trivial cause ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shared sensory innervation causes referred pain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age threshold for cancer concern.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discharge, hearing loss, jaw symptoms, dental pain, throat symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Otitis media/externa, wax, zoster, TMJ, dental, pharyngeal, cancer, neuralgia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy, oral/dental and neck exam.</li><li>Nasendoscopy if red flags; CT for malignant OE.</li></ul>
` },

{ id: "staging", title: "Ear pain tool", html: `
<p>Tick features: the tool suggests cause and urgency.</p>
<div class="calc" data-calc="otalgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause.${r(1,2)}</li><li>Urgent ENT for red flags.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amoxicillin")}; ${dr("ciprofloxacin")} (malignant OE, specialist); ${dr("aciclovir")} (zoster); ${dr("ibuprofen")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes/immunosuppressed: malignant OE.</li><li>Older smokers: cancer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, severe night ear pain, granulation", "Malignant OE — IV antibiotics, CT"],["Age 60, doma chewer, normal ear, 6 weeks", "Urgent ENT nasendoscopy"],["Jaw click, pain on chewing, normal ear", "TMJ — conservative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skull base osteomyelitis, mastoiditis, missed cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if not settling in 2 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ear pain", [F.s("Otoscopy"), F.a, F.d("Ear abnormal?"), F.b([["Yes", F.e("Treat ear cause")], ["No", F.e("TMJ, teeth, throat; red flags → ENT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated drops for normal ear", "Missed cancer", "Look elsewhere"],["Missing malignant OE", "Skull base osteomyelitis", "Diabetic + severe pain"],["Missing vesicles", "Facial palsy", "Examine pinna/canal"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest referred cause?", "TMJ/dental.")}
${qa("Intern/MO", "Malignant OE risk group?", "Diabetes, immunosuppression.")}
${qa("Specialist", "Cancer red flag?", "Persistent unilateral otalgia, normal ear, smoker.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO-HNS clinical practice guideline: acute otitis externa (recalled, not searched this batch). <a href="https://journals.sagepub.com/doi/10.1177/0194599813517083" target="_blank" rel="noopener">AAO-HNS</a></li>
<li id="ref-2">NICE CKS. Otitis externa (recalled). <a href="https://cks.nice.org.uk/topics/otitis-externa/" target="_blank" rel="noopener">NICE CKS</a></li>
<li id="ref-3">NICE NG12. Head and neck cancer referral (recalled). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Primary/referred causes, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "otalgcalc"]], "qc")}
` }
]
});
