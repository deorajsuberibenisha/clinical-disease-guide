/* Cholesteatoma — keratinising squamous epithelium in the middle ear/mastoid; chronic foul discharge not settling, attic retraction,
   conductive loss; complications; EAONO/JOS classification and staging; surgery and follow-up.
   NEW page (batch N-74, 7 Dec 2026, session f75a768b).
   Sources read directly 6–7 Dec 2026:
   - Merck Manual Professional — Cholesteatoma (Jan TA; Full Review Jun 2026): keratin debris in middle ear, mastoid or epitympanum;
     lytic enzymes (collagenases) erode bone and TM; congenital (behind intact TM, fetal epidermoid rest) vs acquired (commoner;
     retraction pockets from eustachian dysfunction, chronic inflammation; hydrops ex vacuo/migration theories; TNF-α, IL-1β, IL-6);
     nidus of infection → CSOM, purulent labyrinthitis, intracranial abscess; symptoms — hearing loss (conductive; SNHL if advanced),
     chronic malodorous otorrhoea not fully responding, otalgia; white debris, polypoid mass through perforation, canal clogged with
     granulation; advanced — severe pain, vertigo, facial weakness, altered mental state; diagnosis — history, micro/endoscopic
     otoscopy (retraction pockets, keratin, granulation), audiometry, temporal bone CT preoperatively; non-EPI diffusion-weighted MRI
     for residual disease; biopsy not usually; treatment — surgery (tympanoplasty ± mastoidectomy, reconstruction), second look at
     6–12 months or MRI; supportive — topical/oral antibiotics for infection, NSAIDs, keep ear dry, no cotton buds; treat
     complications; recurrence ~10–40%; annual clinical + audiological follow-up ≥ 5 years; MRI surveillance from 12–18 months.
   - Ardıç FN, Mengi E, Tümkaya F, Kara CO, Bir F. Correlation between surgical outcome and stage of acquired middle ear cholesteatoma:
     revalidation of the EAONO/JOS staging system. J Int Adv Otol 2020;16(1):34–39 (PMC7224431, Europe PMC): EAONO/JOS classification —
     retraction pocket (pars flaccida/attic, pars tensa, combined) vs non-retraction pocket (secondary to perforation, after
     trauma/surgery); STAM sites — tympanic cavity (T), attic (A), mastoid (M), difficult-access S1 supratubal recess and S2 sinus
     tympani; stages — I primary site only; II two or more sites; III extracranial complications (facial palsy, labyrinthine fistula
     at risk, labyrinthitis, postauricular abscess/fistula, zygomatic abscess, neck abscess, canal wall destruction > half bony canal,
     tegmen defect needing repair, total adhesive otitis) ; IV intracranial (meningitis, epidural/subdural/brain abscess, sinus
     thrombosis, brain herniation); 290 primary cases: stage I 28%, II 39%, III 31%, IV 2%; residual disease up to 25% depending on
     technique; residual + recurrent 3.7% stage I, 6.0% II, 11.0% III; facial canal dehiscence 6% / 23% / 44% / 60%; air–bone gap
     ≤ 20 dB at 1 year 58% / 40% / 27% / 0%; canal wall-down use rose with stage; men 60%; mean age 35. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cholesteatoma",
title: "Cholesteatoma",
subtitle: "A scanty, foul-smelling ear discharge that never fully settles, with an attic pocket or white keratin behind the drum — refer for microscopy and CT; only surgery cures it, and untreated it erodes into the facial nerve, labyrinth and brain",
age: "Children and adults", specs: ["ent", "surg", "paeds"],
keywords: ["cholesteatoma", "attic cholesteatoma", "retraction pocket", "attic perforation", "pars flaccida", "keratin ear", "chronic suppurative otitis media unsafe", "unsafe ear", "atticoantral disease", "mastoidectomy", "canal wall down", "canal wall up", "tympanoplasty", "EAONO JOS staging", "congenital cholesteatoma", "diffusion weighted MRI cholesteatoma", "foul smelling ear discharge"],
related: ["otitis-adult", "otitis-child", "hearing-loss", "vertigo-adult", "bells-palsy-adult", "tinnitus"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Chronic foul scanty discharge not cured by drops, conductive deafness, attic retraction/white debris, aural polyp ${r(1)}.</p></div>
<div><h4>Danger signs</h4><p>Vertigo, facial weakness, severe pain, headache, fever, drowsiness, swelling behind the ear ${r(1)} ${r(2)}.</p></div>
<div><h4>Investigate</h4><p>Microscopy/endoscopy, audiogram, temporal bone CT; DW-MRI for residual disease ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Surgery (tympanoplasty ± mastoidectomy); dry ear care; follow ≥ 5 years — recurrence 10–40% ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chronic ear discharge is common in Bhutan; an ear that keeps discharging despite cleaning and drops, especially with an attic (upper) perforation or smelly discharge, should be referred to ENT at a regional or national referral hospital ${LB.loc()} ${P("otitis-adult", "Ear infections")}. Mastoid surgery is done at JDWNRH; CT temporal bone is available there ${LB.loc()}. A patient with discharging ear plus fever, headache, vomiting, neck stiffness or facial palsy needs emergency admission — intracranial spread ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type (EAONO/JOS)", "Detail"], [
["Congenital", "Behind an intact drum — embryonic epidermoid rest " + r(1)],
["Retraction pocket (acquired)", "Pars flaccida (attic), pars tensa, or combined " + r(2)],
["Non-retraction pocket", "Secondary to perforation, or after trauma/ear surgery " + r(2)],
["Sites (STAM)", "Tympanic cavity, Attic, Mastoid; difficult-access S1 supratubal recess, S2 sinus tympani " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Eustachian tube dysfunction causes negative middle-ear pressure; the drum retracts into a pocket that cannot self-clean, so keratin accumulates. Chronic inflammation drives epithelial proliferation; collagenases and osteoclast activity erode the ossicles, facial canal, lateral semicircular canal, tegmen and sigmoid plate. The keratin sac becomes infected, producing chronic foul discharge ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Second-look surgery", "Traditional at 6–12 months; non-EPI DW-MRI may replace it " + r(1)],
["Canal wall-up vs down", "Wall-down used more as stage rises " + r(2)],
["Medical treatment", "Only supportive — antibiotics for infection, not cure " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Hearing loss (conductive; sensorineural if labyrinth invaded) ${r(1)}.</li>
<li>Chronic malodorous otorrhoea not fully responding to treatment; otalgia ${r(1)}.</li>
<li>Otoscopy: attic retraction or perforation, white keratin, polyp, granulation ${r(1)}.</li>
<li>Advanced: vertigo (fistula), facial palsy, postauricular abscess, meningitis or brain abscess ${r(1)} ${r(2)}.</li>
<li>Congenital: white mass behind intact drum in a child ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Central perforation, mucoid discharge", "Mucosal (safe) CSOM " + P("otitis-adult", "CSOM")],
["Canal swelling, painful, diabetes", "Otitis externa / malignant otitis externa " + P("otitis-adult", "Otitis externa")],
["Red/blue mass, pulsatile tinnitus", "Glomus tumour " + P("tinnitus", "Tinnitus")],
["Bleeding mass, older adult", "Ear canal carcinoma " + LB.exp("EAC CA")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Ear microscopy or endoscopy after cleaning ${r(1)}.</li>
<li>Pure-tone audiometry ${r(1)}.</li>
<li>High-resolution CT temporal bone — extent, ossicles, facial canal, labyrinth, tegmen ${r(1)}.</li>
<li>Non-echoplanar diffusion-weighted MRI — residual/recurrent disease ${r(1)}.</li>
<li>CT/MRI brain if intracranial complication suspected ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "EAONO/JOS stage", html: `<div class="calc" data-calc="cholstage"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Surgery is the only cure:</b> tympanoplasty ± mastoidectomy (canal wall-up or wall-down), with ossicular reconstruction ${r(1)} ${r(2)}.</li>
<li>Second look at 6–12 months or MRI surveillance ${r(1)}.</li>
<li><b>Before surgery:</b> aural toilet, topical antibiotic drops for infection, NSAIDs; keep ear dry; no cotton buds ${r(1)}.</li>
<li><b>Complications:</b> urgent admission — IV antibiotics, imaging, neurosurgery/ENT ${r(1)}.</li>
<li>Hearing aid if hearing not restored ${LB.exp("AID")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Topical quinolone drops (ciprofloxacin)", "Infected discharge " + r(1) + " " + LB.exp("DROPS")],
[dr("ibuprofen"), "Pain " + r(1)],
[dr("ceftriaxone"), "Intracranial/serious complications, with surgery " + LB.exp("IV")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> congenital form; acquired disease more aggressive and recurs more ${LB.exp("PAED RECUR")}.</li>
<li><b>After canal wall-down surgery:</b> regular cleaning of the cavity lifelong ${LB.exp("CAVITY")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Smelly scanty discharge 2 years, attic perforation", "ENT referral, CT " + r(1)],
["CSOM patient with sudden facial palsy", "Stage III — urgent surgery " + r(2)],
["Discharging ear + fever, headache, drowsy", "Stage IV — brain imaging, IV antibiotics, neurosurgery " + r(2)],
["Child with white mass behind intact drum", "Congenital cholesteatoma — CT, surgery " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Ossicular erosion, sensorineural loss, labyrinthine fistula, facial palsy, mastoid/neck abscess ${r(1)} ${r(2)}.</li>
<li>Meningitis, epidural/subdural/brain abscess, sinus thrombosis ${r(2)}.</li>
<li>Residual + recurrent disease rose with stage: 3.7% (I), 6% (II), 11% (III) in one series ${r(2)}; overall recurrence 10–40% ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Annual clinical and audiological review for at least 5 years ${r(1)}.</li><li>MRI surveillance from 12–18 months if no second look ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Chronic ear discharge", [F.s("Clean and examine (microscope)"), F.a, F.d("Attic pocket, keratin or polyp?"), F.a, F.b([["Yes", F.s("Cholesteatoma — CT, audiogram")], ["No", F.s("Treat as mucosal CSOM")]]), F.a, F.d("Complication signs?"), F.a, F.b([["Yes", F.s("Emergency admission")], ["No", F.s("Planned surgery")]]), F.a, F.e("Follow-up ≥ 5 years")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated drops for attic disease", "Bone erosion continues", "Refer for surgery " + r(1)],
["Ignoring vertigo/facial twitch", "Fistula, facial palsy", "Urgent ENT " + r(2)],
["Missing headache in ear patient", "Brain abscess", "Image early " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic discharge of cholesteatoma?", "Scanty, foul-smelling, persistent despite treatment.")}
${qa("Intern/MO", "Only definitive treatment?", "Surgery.")}
${qa("Registrar", "EAONO/JOS stage III?", "Extracranial complications, e.g. facial palsy, labyrinthine fistula, postauricular abscess.")}
${qa("Specialist", "Imaging for residual disease?", "Non-echoplanar diffusion-weighted MRI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cholesteatoma. Jan TA. Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/cholesteatoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ardıç FN, Mengi E, Tümkaya F, Kara CO, Bir F. Correlation between surgical outcome and stage of acquired middle ear cholesteatoma: revalidation of the EAONO/JOS staging system. J Int Adv Otol 2020;16(1):34–39. <a href="https://europepmc.org/article/PMC/PMC7224431" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck cholesteatoma", "<span class='pass'>Read</span>", "Jun 2026"],
["EAONO/JOS staging (Ardıç 2020)", "<span class='pass'>Read</span>", "Tables 1–4"],
["Drops choice, paediatric recurrence", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
