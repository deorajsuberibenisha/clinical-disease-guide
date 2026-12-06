/* Otosclerosis — otic capsule osteodystrophy fixing the stapes; progressive conductive (± sensorineural) hearing loss in young adults
   with a normal drum; HRCT; hearing aid vs stapedotomy; sodium fluoride/bisphosphonates adjunct.
   NEW page (batch N-74, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Otosclerosis (Jan TA; Full Review Jun 2026): abnormal new bone in otic capsule, usually oval window;
     other bony causes of conductive/mixed loss — tympanosclerosis, Paget, branchio-oto-renal, osteogenesis imperfecta, Goldenhar;
     clinical prevalence < 1%; higher in Hispanic and White than Black patients; rarely early childhood, usually late adolescence/early
     adulthood, slowly progressive; starts in one ear, > half become bilateral; stapes fixed → conductive loss; SNHL when foci near scala
     media; familial — half inherited, multifactorial; genes TGFB1, BMP2, BMP4, MEPE, OTSC7; measles hypothesis; diagnosis — history,
     otoscopy (usually normal drum), audiometry; HRCT — lucency at fissula ante fenestram (absence does not exclude); treatment —
     hearing aid, or stapedotomy/stapedectomy with prosthesis (risk of hearing loss, vestibular dysfunction); sodium fluoride and
     bisphosphonates — limited, mixed evidence.
   - Mangia LRL, Coelho LOM, Carvalho B, de Oliveira AKP, Hamerschmidt R. Imaging studies in otosclerosis: an up-to-date comprehensive
     review. Int Arch Otorhinolaryngol 2021;25(2):e318–e327 (PMC8096512): primary focal osteodystrophy; active otospongiosis → sclerosis;
     conductive, sensorineural or mixed loss; fenestral (lateral wall, commoner) vs retrofenestral (pericochlear "double ring");
     fissula ante fenestram commonest site; HRCT method of choice, foci ~1 mm visible; HRCT positive in 73–74% of confirmed cases in
     series; typical history often operated without imaging; extensive disease worse bone conduction; CT + MRI mandatory before
     cochlear implant in far-advanced otosclerosis.
   - Gogoulos PP, Sideris G, Nikolopoulos T, et al. Conservative otosclerosis treatment with sodium fluoride and other modern
     formulations: a systematic review. Cureus 2023;15(2):e34850 (PMC10008770): 12 studies (9 NaF, 3 bisphosphonates); NaF improved
     2–4 kHz thresholds, most effective when SNHL < 50 dB; doses in studies 20–75 mg/day (e.g., 25 mg + calcium for 2 years; 40–60 mg
     up to 10 years; 20 mg lifelong maintenance suggested); tinnitus improved in 52%, disappeared in 16%; bisphosphonates — alendronate
     10 mg daily or 70 mg weekly, risedronate 5 mg daily or 35 mg weekly, IV zoledronate 4 mg yearly; Schwartze (1873) described the
     reddish hue of the drum. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "otosclerosis",
title: "Otosclerosis",
subtitle: "Slowly worsening hearing in a young adult with a normal-looking ear drum, often with a family history — tuning forks show conductive loss; hearing aid or stapes surgery both work well",
age: "Adolescents and adults (20s–40s)", specs: ["ent", "surg"],
keywords: ["otosclerosis", "otospongiosis", "stapes fixation", "conductive hearing loss normal drum", "stapedotomy", "stapedectomy", "stapes prosthesis", "Schwartze sign", "Carhart notch", "fenestral otosclerosis", "cochlear otosclerosis", "sodium fluoride otosclerosis", "Rinne negative", "familial hearing loss"],
related: ["hearing-loss", "tinnitus", "otitis-adult", "osteogenesis-imperfecta", "vertigo-adult", "cholesteatoma"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Gradual hearing loss from late teens/early adulthood, one ear then both; normal drum; family history in half ${r(1)}.</p></div>
<div><h4>Bedside</h4><p>Rinne negative (bone > air) in affected ear; Weber to the worse ear — conductive loss ${LB.exp("FORKS")}.</p></div>
<div><h4>Confirm</h4><p>Audiogram (air–bone gap), tympanometry, HRCT — lucency at fissula ante fenestram ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Hearing aid, or stapedotomy/stapedectomy; fluoride/bisphosphonate as adjunct ${r(1)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Audiometry and hearing aids are available at JDWNRH (audiology unit) ${LB.loc()}. Stapes surgery may require referral abroad; a well-fitted hearing aid is a safe first choice ${r(1)} ${LB.loc()}. A young adult with progressive hearing loss and a normal drum should not be repeatedly treated for "ear infection" ${P("hearing-loss", "Hearing loss")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Definition", "Focal osteodystrophy of otic capsule; new bone fixes the stapes footplate " + r(1) + " " + r(2)],
["Prevalence", "Clinical < 1%; commoner in White/Hispanic populations " + r(1)],
["Onset", "Late adolescence/early adulthood; unilateral first, > half bilateral " + r(1)],
["Genetics", "Half inherited; multifactorial (TGFB1, BMP2, BMP4 …) " + r(1)],
["Types", "Fenestral (commoner) vs retrofenestral/cochlear " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>In the active phase (otospongiosis) normal endochondral bone is replaced by vascular spongy bone, later becoming dense sclerotic bone. Foci at the fissula ante fenestram fix the stapes → conductive loss; foci around the cochlea cause sensorineural loss (mixed loss) ${r(1)} ${r(2)}. A reddish promontory seen through the drum in active disease is the Schwartze sign ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Imaging before surgery", "Not always done with typical history; HRCT confirms and excludes other causes " + r(1) + " " + r(2)],
["Drug therapy", "Merck: limited, mixed evidence; Gogoulos: NaF benefit, most when SNHL < 50 dB " + r(1) + " " + r(3)],
["Hearing aid vs surgery", "Both valid — surgery risks SNHL and vestibular upset " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Progressive hearing loss, often noticed in noisy settings less ${LB.exp("PARACUSIS")}.</li>
<li>Tinnitus; occasional vertigo ${r(3)}.</li>
<li>Normal tympanic membrane; sometimes reddish hue (Schwartze) ${r(1)} ${r(3)}.</li>
<li>Family history ${r(1)}.</li>
<li>Pregnancy may accelerate hearing loss ${LB.exp("PREGNANCY")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Effusion, flat tympanogram", "Glue ear " + P("otitis-adult", "Otitis")],
["White plaques on drum", "Tympanosclerosis " + r(1)],
["Blue sclerae, fractures", "Osteogenesis imperfecta " + P("osteogenesis-imperfecta", "OI")],
["Conductive loss + vertigo with loud sounds", "Superior canal dehiscence " + P("tinnitus", "Third window")],
["Discharge, attic pocket", "Cholesteatoma " + P("cholesteatoma", "Cholesteatoma")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Tuning forks (512 Hz) ${LB.exp("FORKS")}.</li>
<li>Pure-tone audiometry — conductive or mixed loss ${r(1)}.</li>
<li>Tympanometry; absent stapedial reflex ${LB.exp("REFLEX")}.</li>
<li>HRCT temporal bone: fenestral lucency, pericochlear "double ring" in cochlear type ${r(2)}.</li>
<li>CT + MRI before cochlear implant in far-advanced disease ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Tuning fork and audiogram interpreter", html: `<div class="calc" data-calc="otoforks"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Hearing aid</b> — effective, no surgical risk ${r(1)}.</li>
<li><b>Stapedotomy/stapedectomy</b> with prosthesis — risks: sensorineural loss, vertigo ${r(1)}.</li>
<li><b>Medical adjunct:</b> sodium fluoride (20–75 mg/day in studies) or bisphosphonates to slow cochlear progression ${r(3)}.</li>
<li><b>Far-advanced:</b> cochlear implant ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose in studies"], [
["Sodium fluoride", "20–75 mg/day; 20 mg maintenance suggested " + r(3)],
["Alendronate", "10 mg daily or 70 mg weekly " + r(3)],
["Risedronate", "5 mg daily or 35 mg weekly " + r(3)],
["Zoledronate IV", "4 mg yearly " + r(3)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> rare; consider other causes ${r(1)}.</li>
<li><b>Pregnancy:</b> counsel about possible progression ${LB.exp("PREGNANCY")}.</li>
<li><b>Only-hearing ear:</b> avoid surgery on it ${LB.exp("ONLY EAR")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["28-year-old, mother deaf, normal drum, 35 dB air–bone gap", "Audiogram, HRCT; aid or stapedotomy " + r(1)],
["Mixed loss with SNHL < 50 dB", "Consider sodium fluoride " + r(3)],
["Profound bilateral loss", "Cochlear implant work-up " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Progressive mixed loss ${r(1)}.</li><li>Surgery: dead ear, vertigo, taste change, prosthesis displacement ${r(1)} ${LB.exp("SURG")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Audiogram periodically for progression ${LB.exp("AUDIO")}.</li><li>Recheck the other ear — often becomes bilateral ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Progressive hearing loss, normal drum", [F.s("Tuning forks + audiogram"), F.a, F.d("Conductive / mixed?"), F.a, F.b([["Yes", F.s("Tympanometry, HRCT")], ["No", F.s("SNHL work-up")]]), F.a, F.d("Patient prefers surgery?"), F.a, F.b([["Yes", F.s("Stapedotomy")], ["No", F.s("Hearing aid")]]), F.a, F.e("Monitor other ear")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics for 'deafness'", "No benefit", "Audiogram " + r(1)],
["Assuming normal CT excludes it", "Missed diagnosis", "CT can be normal " + r(1)],
["Operating on only-hearing ear", "Risk of total deafness", "Aid instead " + LB.exp("ONLY EAR")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical otoscopy in otosclerosis?", "Normal tympanic membrane.")}
${qa("Intern/MO", "Which ossicle is fixed?", "Stapes (footplate at oval window).")}
${qa("Registrar", "Hallmark HRCT finding?", "Lucency at the fissula ante fenestram.")}
${qa("Specialist", "When is sodium fluoride most effective?", "Early cochlear involvement with SNHL < 50 dB.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Otosclerosis. Jan TA. Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otosclerosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Mangia LRL, Coelho LOM, Carvalho B, de Oliveira AKP, Hamerschmidt R. Imaging studies in otosclerosis: an up-to-date comprehensive review. Int Arch Otorhinolaryngol 2021;25(2):e318–e327. <a href="https://europepmc.org/article/PMC/PMC8096512" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Gogoulos PP, Sideris G, Nikolopoulos T, et al. Conservative otosclerosis treatment with sodium fluoride and other modern formulations: a systematic review. Cureus 2023;15(2):e34850. <a href="https://europepmc.org/article/PMC/PMC10008770" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck otosclerosis", "<span class='pass'>Read</span>", "Jun 2026"],
["Mangia 2021, Gogoulos 2023", "<span class='pass'>Read</span>", "Imaging, drugs"],
["Tuning-fork pattern, pregnancy, Carhart notch", "<span class='warn'>Open</span>", "Marked (standard teaching, not in sources read)"]
])}` }
]
});
})();
