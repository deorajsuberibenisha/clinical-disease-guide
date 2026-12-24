/* Ramsay Hunt syndrome (herpes zoster oticus) — NEW (batch N-362, 22 Dec 2026). Related: bells-palsy-adult, chickenpox-child, viral-skin, herpes-zoster-ophthalmicus, hearing-loss, sudden-sensorineural-hearing-loss, vestibular-neuritis, vertigo-adult, ear-pain-approach, acute-mastoiditis. Sources (search summaries): PMC7072041 (120 patients: antivirals within 72 h → > 80% full or slight sequelae; aciclovir/valaciclovir, half with steroids); Eur Arch ORL 2020 (s00405-020-05817-y); pooled steroid + aciclovir recovery rates (methylprednisolone 81.3%, prednisone 69.2%, prednisolone 61.4%, hydrocortisone 76.3% — not directly comparable); Cochrane CD006851 (one trial, 15 patients); JNNP 2001 71:149 (14% vesicles after palsy onset; more severe than Bell's, less complete recovery); PMC1737523, PMC5063726 (cochleovestibular ~70%). Eye care, analgesia, vaccine recalled, marked. Calculator: rhscalc. */
registerPage({
id: "ramsay-hunt-syndrome",
title: "Ramsay Hunt syndrome (herpes zoster oticus)",
subtitle: "Facial palsy from VZV reactivation in the geniculate ganglion, with ear pain and vesicles. Vesicles may come after the palsy (14%). Cochleovestibular symptoms in about 70%: hearing loss, tinnitus, vertigo. Paralysis is often more severe than in Bell's palsy, with less complete recovery (via search summary). Treatment: antiviral (aciclovir or valaciclovir) plus corticosteroid, ideally within 72 h; over 80% recovered fully or nearly fully when started early. Trial evidence is limited (Cochrane: one small trial). Recalled: Eye protection; Analgesia for zoster pain; Audiology; Zoster vaccine prevents it; Check for HZO and other cranial nerves;",
age: "Adults (older, immunosuppressed); occasionally children", specs: ["ent","neuro","id"],
keywords: ["Ramsay Hunt","herpes zoster oticus","facial palsy vesicles","ear pain facial weakness","geniculate ganglion","VZV","valaciclovir facial palsy","prednisolone facial palsy","hearing loss vertigo zoster","eye protection facial palsy","zoster vaccine","Bell's palsy differential"],
related: ["bells-palsy-adult","chickenpox-child","viral-skin","herpes-zoster-ophthalmicus","hearing-loss","sudden-sensorineural-hearing-loss","vestibular-neuritis","vertigo-adult","ear-pain-approach","acute-mastoiditis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Facial weakness with ear pain and blisters in the ear canal, on the pinna or on the palate is Ramsay Hunt syndrome — shingles of the facial nerve: start an antiviral (valaciclovir or aciclovir) with prednisolone within 72 hours, protect the eye if it will not close, treat pain, check hearing and balance (often affected), and remember the rash can appear days after the palsy, so re-examine the ear in any "Bell's palsy" with severe pain.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Palsy, ear pain, vesicles.</p></div>
<div><h4>Treat</h4><p>Antiviral + steroid.</p></div>
<div><h4>When</h4><p>≤ 72 h.</p></div>
<div><h4>Ear</h4><p>Hearing, vertigo ~70%.</p></div>
<div><h4>Eye</h4><p>Protect cornea.</p></div>
<div><h4>Prognosis</h4><p>Worse than Bell's.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, aciclovir and prednisolone are on the essential medicines list; give eye ointment and tape for night-time closure and refer for audiology if hearing is affected ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Second commonest atraumatic facial palsy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>VZV reactivation, neural oedema in the facial canal; spread to CN VIII.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antiviral benefit; steroid choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>LMN facial palsy, otalgia, vesicles, taste loss, hyperacusis, hearing loss, vertigo.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bell's palsy, otitis media/mastoiditis, cholesteatoma, stroke (forehead spared), Lyme, parotid tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; audiometry; VZV PCR of vesicle if doubt; imaging if atypical.</li></ul>
` },

{ id: "staging", title: "Ramsay Hunt tool", html: `
<p>Enter details: the tool gives the plan.</p>
<div class="calc" data-calc="rhscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiviral + steroid, eye care, analgesia.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")} (or valaciclovir 1 g three times daily for 7 days); ${dr("prednisolone")} 1 mg/kg (max 60 mg) for 5–7 days then taper; ${dr("gabapentin")} for neuropathic pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunosuppressed: IV aciclovir.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bell's palsy with severe ear pain", "Re-examine ear and palate daily"],["Diabetic, poor control", "Steroids with glucose monitoring"],["Cannot close eye", "Lubricant, night taping, ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent weakness, synkinesis, hearing loss, postherpetic neuralgia, keratitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 1–2 weeks; ENT/facial nerve clinic if no recovery by 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Facial palsy + ear pain", [F.s("Look in ear and mouth for vesicles"), F.a, F.d("Vesicles or strong suspicion?"), F.b([["Yes", F.e("Antiviral + steroid, eye care, audiology")], ["No", F.e("Bell's protocol; re-examine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not looking in ear", "Missed RHS", "Otoscopy"],["Forgetting eye", "Corneal ulcer", "Lubricate, tape"],["No hearing test", "Missed SNHL", "Audiometry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Virus?", "Varicella zoster.")}
${qa("Intern/MO", "Treatment?", "Antiviral + steroid within 72 h.")}
${qa("Specialist", "Prognosis vs Bell's?", "Worse.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ramsay Hunt treatment cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7072041/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cochrane antivirals for RHS (via search summary). <a href="https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD006851.pub2/references/hr" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-3">JNNP Ramsay Hunt review (via search summary). <a href="https://jnnp.bmj.com/content/71/2/149.abstract" target="_blank" rel="noopener">JNNP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, prognosis", "<span class='warn'>Search summary</span>", "Cohorts/Cochrane"],["Dosing, eye care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rhscalc"]], "qc")}
` }
]
});
