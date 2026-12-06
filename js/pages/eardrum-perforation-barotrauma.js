/* Traumatic tympanic membrane perforation and otic barotrauma — slap, cotton bud, blast, head injury, flying/diving;
   dry-ear care, avoid ototoxic drops, urgent ENT if SNHL/vertigo; repair if persisting > 2 months.
   NEW page (batch N-74, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Traumatic Perforation of the Tympanic Membrane (Jan TA; Jun 2026): causes — objects (cotton swabs),
     explosion or open-handed slap, head trauma/temporal bone fracture, sudden negative pressure, barotrauma, iatrogenic (grommets,
     irrigation, wax/foreign body removal); complications — ossicular dislocation, stapes footplate fracture, bleeding, perilymph
     fistula, facial nerve injury; sudden severe pain ± bleeding, conductive loss, tinnitus; vertigo rare and suggests inner-ear
     injury; purulent otorrhoea may begin in 24–48 h, particularly if water enters; diagnosis by otoscopy, suction blood at low
     pressure, avoid irrigation and pneumatic otoscopy; audiometry before and after treatment; marked hearing loss or severe vertigo
     → ENT as soon as possible; large flaps may need repositioning; dry ear precautions (petroleum-jelly cotton ball when bathing, no
     swimming); routine antibiotic drops unnecessary — prophylactic drops if contaminated; if infected amoxicillin 500 mg every 8 h
     for 7 days, though fluoroquinolone drops (ciprofloxacin/ofloxacin) alone usually suffice; avoid aminoglycoside (neomycin,
     tobramycin) or polymyxin drops with perforation; surgery for perforation persisting > 2 months or persistent conductive loss
     (ossicular disruption).
   - Merck Manual Professional — Otic Barotrauma (Jan TA; Jun 2026): eustachian tube dysfunction during pressure change → retraction
     or bulging, transudate, haemorrhage, rupture, perilymph fistula; causes — blast, diving ascent/descent, air travel; SNHL or
     vertigo during descent suggests perilymph fistula; symptoms — fullness, severe pain, conductive loss; high risk — ETD with
     hyperbaric oxygen, intubated; diagnosis clinical; Teed (modified) grades 0–5 on otoscopy; persistent vertigo, SNHL or severe
     tinnitus → urgent audiometry and ENT; CT/MRI for suspected fistula; treatment — yawn, swallow, chew, Valsalva, decongestant
     sprays; myringotomy if severe pain and conductive loss; prevention — avoid flying/diving with URI/allergy congestion, topical
     vasoconstrictor (phenylephrine, oxymetazoline) 30–60 min before descent/ascent; prophylactic tubes for ETD before hyperbaric O2.
   - Afolabi OA, Aremu SK, Alabi BS, Segun-Busari S. Traumatic tympanic membrane perforation: an aetiological profile. BMC Res Notes
     2009;2:232 (PMC2785833): 64 patients, Ilorin, Nigeria, 10 years; male:female 2.5:1; slaps 35.9%, road traffic injury 23.5%,
     foreign body 12.5%, instrumentation 10.9%, self ear cleaning 10.9%, explosions 4.7%; left ear more often (slap by right-handed
     assailant); hearing loss 95.3%, bleeding 68.8%, pain 59.4%, tinnitus 52%, CSF leak 15.6%, dizziness 9.4%; infection/CSOM 37.5%
     (many defaulted follow-up); surgical closure if not closed by 3–6 months without infection.
   - Gao T, Li X, Hu J, Ma W, Li J, Shao N, Wang Z. Management of traumatic tympanic membrane perforation: a comparative study.
     Ther Clin Risk Manag 2017;13:927–931 (PMC5533469): 370 patients; most heal spontaneously within 4 weeks; control (no treatment)
     full healing at 1 month — small 71.4%, middle 13.6%, large 0%; overall 54.1% at 2 months untreated; cites Sayin spontaneous
     healing 85.6%; patch repair 80–95% healing. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "eardrum-perforation-barotrauma",
title: "Traumatic eardrum perforation and ear barotrauma",
subtitle: "A slap, cotton bud, blast or flight/dive that hurt the ear — most holes heal on their own if kept dry; vertigo or nerve deafness needs same-day ENT",
age: "All ages", specs: ["ent", "emerg", "paeds"],
keywords: ["tympanic membrane perforation", "traumatic perforation", "ruptured eardrum", "slap injury ear", "cotton bud injury", "otic barotrauma", "barotitis media", "aerotitis", "blast ear injury", "diving ear", "flying ear pain", "perilymph fistula", "haemotympanum", "Teed classification", "dry ear precautions", "myringoplasty"],
related: ["otitis-adult", "hearing-loss", "headinjury-adult", "tinnitus", "vertigo-adult", "cholesteatoma"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Causes</h4><p>Slap, cotton bud/self-cleaning, foreign body, road injury, blast, flying/diving ${r(1)} ${r(2)} ${r(3)}.</p></div>
<div><h4>Look</h4><p>Otoscopy; suction blood gently — no syringing, no pneumatic otoscopy ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>Vertigo, sensorineural loss, facial weakness, CSF leak → same-day ENT ${r(1)} ${r(2)} ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Keep ear dry; no routine drops; no aminoglycoside drops; repair if open > 2 months ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Slap and ear-cleaning injuries are seen in district hospitals; document the injury carefully as it may be medico-legal (assault) ${LB.loc()}. Ciprofloxacin ear drops are in the Bhutan essential list for ear infections ${LB.exp("BNF")}; avoid neomycin/gentamicin drops when the drum is open ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Commonest causes (Nigeria series)", "Slaps 36%, road injury 24%, foreign body 13%, instrumentation 11%, self-cleaning 11% " + r(3)],
["Sex", "Male predominance 2.5:1 " + r(3)],
["Healing", "Most heal spontaneously within ~4 weeks; small holes heal best " + r(4)],
["Barotrauma", "Pressure change with poor eustachian tube function " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Direct injury or a sudden pressure wave tears the drum. In barotrauma, a blocked eustachian tube during pressure change causes retraction or bulging, middle-ear transudate, haemorrhage, rupture and, rarely, perilymph fistula through the oval/round window ${r(2)}. Penetrating injury can dislocate ossicles, fracture the stapes footplate or injure the facial nerve ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["When to repair", "Merck: persisting > 2 months; Afolabi: not closed by 3–6 months " + r(1) + " " + r(3)],
["Antibiotic drops", "Not routine; only if contaminated or infected " + r(1)],
["Paper patch / healing agents", "May speed healing of medium–large holes " + r(4)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sudden severe pain, bleeding, hearing loss, tinnitus ${r(1)}; in one series hearing loss 95%, bleeding 69%, pain 59%, tinnitus 52% ${r(3)}.</li>
<li>Vertigo is rare and suggests inner-ear injury ${r(1)}.</li>
<li>Purulent discharge from 24–48 h if water entered ${r(1)}.</li>
<li>Barotrauma: fullness, pain after flight/dive; haemotympanum ${r(2)}.</li>
<li>CSF otorrhoea with temporal bone fracture ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Discharge, no trauma", "Otitis media with perforation " + P("otitis-adult", "Otitis")],
["Head injury, clear fluid", "Temporal bone fracture, CSF leak " + P("headinjury-adult", "Head injury")],
["Hearing loss, intact drum", "Inner ear/fistula " + P("hearing-loss", "Hearing loss")],
["Long-standing hole, keratin", "Cholesteatoma " + P("cholesteatoma", "Cholesteatoma")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Otoscopy/otomicroscopy ${r(1)}.</li>
<li>Tuning forks; audiometry before and after treatment ${r(1)}.</li>
<li>CT/MRI if fistula or temporal bone fracture suspected ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Ear injury triage", html: `<div class="calc" data-calc="tmtriage"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Dry ear: petroleum-jelly cotton ball when bathing, no swimming ${r(1)}.</li>
<li>No routine drops; prophylactic quinolone drops if contaminated ${r(1)}.</li>
<li>Infection: quinolone drops; or ${dr("amoxicillin")} 500 mg 8-hourly 7 days ${r(1)}.</li>
<li>Pain: ${dr("paracetamol")} or ${dr("ibuprofen")}.</li>
<li>Barotrauma: swallow, yawn, chew, Valsalva, decongestant; myringotomy if severe ${r(2)}.</li>
<li>Persistent hole > 2 months or conductive loss → myringoplasty/ossicular repair ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Ciprofloxacin/ofloxacin drops", "Contaminated or infected " + r(1)],
[dr("amoxicillin"), "500 mg 8-hourly 7 days if infected " + r(1)],
["Oxymetazoline/phenylephrine nasal", "30–60 min before descent/ascent " + r(2)],
["Avoid", "Neomycin, gentamicin/tobramycin, polymyxin drops " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> cotton buds, foreign bodies; consider non-accidental injury with slap injuries ${LB.exp("NAI")}.</li>
<li><b>Divers, aircrew, hyperbaric oxygen:</b> prevention with decongestants or tubes ${r(2)}.</li>
<li><b>Intubated:</b> high barotrauma risk ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Slap, small central hole, no vertigo", "Dry ear, review 4–8 weeks " + r(1) + " " + r(4)],
["Diver with vertigo and SNHL", "Urgent ENT — perilymph fistula " + r(2)],
["Head injury, clear ear fluid", "CT, neurosurgery " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Infection — 37.5% in one series ${r(3)}.</li><li>Persistent perforation; ossicular disruption; perilymph fistula; facial palsy ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 4–8 weeks for closure ${r(4)}.</li><li>Audiogram when healed ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Ear injury", [F.s("Otoscopy, tuning forks"), F.a, F.d("Vertigo, SNHL, facial palsy, CSF?"), F.a, F.b([["Yes", F.s("Same-day ENT")], ["No", F.s("Dry ear, no drops")]]), F.a, F.d("Closed by 2 months?"), F.a, F.e("If not: myringoplasty")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Syringing a bloody ear", "Infection, inner-ear injury", "Suction gently " + r(1)],
["Aminoglycoside drops", "Ototoxicity", "Use quinolone " + r(1)],
["No follow-up", "CSOM develops", "Book review " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause in the Nigerian series?", "Slap injury.")}
${qa("Intern/MO", "Which ear drops to avoid?", "Aminoglycoside or polymyxin drops.")}
${qa("Registrar", "Vertigo and SNHL after a dive?", "Perilymph fistula — urgent ENT.")}
${qa("Specialist", "When to repair?", "Persisting > 2 months or ossicular disruption.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Traumatic perforation of the tympanic membrane. Jan TA. Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/traumatic-perforation-of-the-tympanic-membrane" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Otic barotrauma. Jan TA. Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otic-barotrauma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Afolabi OA, Aremu SK, Alabi BS, Segun-Busari S. Traumatic tympanic membrane perforation: an aetiological profile. BMC Res Notes 2009;2:232. <a href="https://europepmc.org/article/PMC/PMC2785833" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-4">Gao T, Li X, Hu J, Ma W, Li J, Shao N, Wang Z. Management of traumatic tympanic membrane perforation: a comparative study. Ther Clin Risk Manag 2017;13:927–931. <a href="https://europepmc.org/article/PMC/PMC5533469" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck perforation + barotrauma", "<span class='pass'>Read</span>", "Jun 2026"],
["Afolabi 2009, Gao 2017", "<span class='pass'>Read</span>", "Aetiology, healing"],
["Bhutan drop availability, NAI", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
