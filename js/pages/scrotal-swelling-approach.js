/* Scrotal swelling and lumps: approach — NEW (batch N-240, 22 Dec 2026). Related: testicular-torsion, epididymo-orchitis, hydrocele-varicocele, testicular-cancer, hernia-adult, undescended-testis-child, filariasis-lymphoedema, necfasc-fournier, male-infertility, mumps. Sources: no search run this batch for this topic — clinical approach recalled from standard urology teaching (EAU paediatric urology/torsion guidance, BAUS, NICE suspected cancer NG12 2-week pathway for non-painful enlargement or change in testis shape/texture), marked. Calculator: scrotcalc. */
registerPage({
id: "scrotal-swelling-approach",
title: "Scrotal swelling and lumps: approach",
subtitle: "First: is it acute and painful? Acute painful scrotum (especially age under 25): testicular TORSION until proven otherwise. Sudden pain, high-riding horizontal testis, absent cremasteric reflex, vomiting. Arrange emergency surgical exploration within 6 hours. Do not delay for ultrasound if suspicion is high. Other acute causes: epididymo-orchitis (gradual onset, fever, dysuria; Prehn sign relief; STI under 35 or UTI organisms in older men), torsion of a testicular appendage (blue dot), mumps orchitis, trauma or haematoma, strangulated hernia, Fournier gangrene. Painless lump: can you get above it? No (cannot get above): inguinoscrotal hernia (cough impulse, reducible); Yes, separate from the testis: epididymal cyst or spermatocele (transilluminates, above and behind the testis); varicocele (\"bag of worms\", left-sided, reduces lying down; a sudden-onset right or non-reducing varicocele needs imaging for a renal or retroperitoneal mass); Surrounds the testis, which cannot be felt separately: hydrocele (transilluminates). In young men ultrasound is needed to exclude an underlying tumour; Within the testis: a firm, hard, painless lump is testicular CANCER until proven otherwise. Peak age 15–40. Ultrasound urgently; tumour markers AFP, β-hCG, LDH; urgent urology (2-week pathway); orchidectomy. Highly curable; Ultrasound (with Doppler) is the key test for any uncertain lump, hydrocele in a young man, or intratesticular mass. Filarial hydrocele and lymphoedema occur in endemic areas.",
age: "Adult and adolescent males", specs: ["uro","surg","emerg"],
keywords: ["scrotal swelling","scrotal lump","acute scrotum","testicular torsion 6 hours","epididymo-orchitis","hydrocele transillumination","epididymal cyst","varicocele bag of worms","testicular cancer lump","can you get above it","inguinoscrotal hernia","scrotal ultrasound"],
related: ["testicular-torsion","testicular-cancer","hernia-adult","undescended-testis-child","filariasis-lymphoedema","necfasc-fournier","male-infertility","mumps"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute painful scrotum in a young male = torsion until proven otherwise — surgery within 6 hours, don't wait for ultrasound; painless lump: can you get above it (hernia if not), does it transilluminate (cyst/hydrocele), is it separate from the testis — any intratesticular lump is cancer until proven otherwise → urgent ultrasound and markers.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Acute pain</h4><p>Torsion.</p></div>
<div><h4>&lt; 6 h</h4><p>Save testis.</p></div>
<div><h4>Get above?</h4><p>No = hernia.</p></div>
<div><h4>Transilluminates</h4><p>Cyst/hydrocele.</p></div>
<div><h4>In testis</h4><p>Cancer?</p></div>
<div><h4>Key test</h4><p>Ultrasound.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Scrotal ultrasound is available at district and regional hospitals; suspected torsion should go straight to the nearest hospital with surgical cover — do not delay for transfer of imaging; testicular cancer is referred to JDWNRH and often abroad for chemotherapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Simple bedside questions localise most lumps ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fluid (hydrocele, cyst), vascular (varicocele, torsion), infection, neoplasia, hernia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ultrasound before exploration in equivocal torsion.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Onset, pain, position, transillumination, separation from testis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Torsion, epididymo-orchitis, hernia, cyst, hydrocele, varicocele, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Doppler ultrasound.</li><li>AFP, β-hCG, LDH; urinalysis, STI NAAT.</li></ul>
` },

{ id: "staging", title: "Scrotal tool", html: `
<p>Tick features: the tool suggests diagnosis and urgency.</p>
<div class="calc" data-calc="scrotcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Torsion: emergency exploration.${r(1)}</li><li>Cancer: urgent urology.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")} (+ ceftriaxone) for STI epididymitis; analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: torsion, appendage torsion.</li><li>Older men: epididymo-orchitis from UTI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 15, sudden pain 3 h", "Theatre now"],["Age 28, hard painless lump", "Urgent US, markers, urology"],["Right varicocele, new", "Imaging for renal mass"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Testicular loss, metastatic cancer, infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scrotal swelling", [F.s("Acute painful?"), F.a, F.d("Torsion possible?"), F.b([["Yes", F.e("Emergency exploration")], ["No", F.e("Examine; US if any doubt")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for US in torsion", "Testis loss", "Explore"],["Labelling hydrocele without US in young man", "Missed tumour", "Ultrasound"],["Treating torsion as epididymitis", "Testis loss", "High suspicion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Torsion window?", "About 6 hours.")}
${qa("Intern/MO", "Intratesticular lump?", "Cancer until proven otherwise.")}
${qa("Specialist", "Markers?", "AFP, β-hCG, LDH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU Guidelines on paediatric urology: acute scrotum (recalled, not searched this batch). <a href="https://uroweb.org/guidelines/paediatric-urology" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">EAU Guidelines on testicular cancer (recalled). <a href="https://uroweb.org/guidelines/testicular-cancer" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">NICE NG12. Suspected cancer: recognition and referral (recalled). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Approach, torsion window, tumour work-up", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "scrotcalc"]], "qc")}
` }
]
});
