/* Hemifacial spasm — unilateral painless synchronous facial twitching from vascular compression of the facial nerve root;
   MRI; botulinum toxin first line; microvascular decompression; differential blepharospasm, tics, focal seizures, post-Bell synkinesis.
   NEW page (batch N-76, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Hemifacial Spasm (Rubin M; Full Review Aug 2025): unilateral painless synchronous facial contractions
     from repetitive involuntary impulses of CN VII/nucleus; usually pulsating vessel compression → ephaptic impulses (like trigeminal
     neuralgia); starts in eyelid, spreads to cheek and mouth; intermittent then almost continuous; vessel often seen on MRI but
     diagnosis clinical; consider focal seizures, blepharospasm, tics; most effective — botulinum toxin A or B; trigeminal neuralgia
     treatments (antiseizure drugs, baclofen, amitriptyline, microvascular decompression) also used.
   - Tambasco N, Filidei M, Nigro P, Parnetti L, Simoni S. Botulinum toxin for the treatment of hemifacial spasm: an update on clinical
     studies. Toxins (Basel) 2021;13(12):881 (PMC8706367): affects social life in ~90%; primary 79%, secondary 21%; prevalence ~10 per
     100,000 (14.5 F, 7.4 M); bilateral 2.6%; BoNT efficacy 73–98.4%, 76–100% get ≥ 75% improvement, effect ~12 weeks (3–4 months),
     onset 3–6 days, re-inject ~3-monthly; doses per session onabotulinumtoxinA 10–34 U, abobotulinumtoxinA 53–160 U,
     rimabotulinumtoxinB 1250–9000 U; adverse effects mild facial paresis 23%, diplopia 17%, ptosis 15%, flu-like ~14%; MVD
     (Gardner 1962, Jannetta) spasm freedom 90.5% in a meta-analysis.
   - Montava M, Rossi V, CurtoFais CL, Mancini J, Lavieille JP. Long-term surgical results in microvascular decompression for
     hemifacial spasm: efficacy, morbidity and quality of life. Acta Otorhinolaryngol Ital 2016;36(3):220–227 (PMC4977010): 446
     patients, 64% female, onset age 49 ± 12; neurovascular conflict on MRI in 99%; PICA 77%, vertebral 38%, AICA 38%, multiple
     vessels 40–55%; complications — facial palsy transient 5.5%, permanent 0.2%; SNHL 2.7% (3.9% after revision); CSF leak 2%;
     revision in ~14%; cited series 94% efficacy at 6 years, 86% of recurrences within 2 years. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hemifacial-spasm",
title: "Hemifacial spasm",
subtitle: "Painless twitching of one side of the face that starts around the eye and spreads to the cheek and mouth — usually a blood vessel pressing on the facial nerve; botulinum toxin works in most",
age: "Adults (onset around 40–60), more women", specs: ["neuro", "nsurg", "ent", "eye"],
keywords: ["hemifacial spasm", "facial twitching one side", "eyelid twitch spreading", "facial nerve vascular compression", "microvascular decompression", "botulinum toxin face", "Botox hemifacial", "neurovascular conflict", "PICA facial nerve", "blepharospasm", "facial myokymia", "synkinesis after Bell palsy"],
related: ["bells-palsy-adult", "trigeminal-neuralgia", "tic-disorders", "glossopharyngeal-neuralgia", "vestibular-schwannoma", "brain-tumour-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>One-sided, painless, synchronous facial twitching — eyelid first, then cheek/mouth; persists in sleep ${LB.exp("SLEEP")}; becomes near-continuous ${r(1)}.</p></div>
<div><h4>Cause</h4><p>Pulsating artery compressing facial nerve root (PICA, vertebral, AICA) ${r(1)} ${r(3)}.</p></div>
<div><h4>Confirm</h4><p>Clinical; MRI to show conflict and exclude tumour ${r(1)} ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Botulinum toxin every ~3 months (73–98% respond); MVD ~90% cure ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Botulinum toxin injection may be available only at the national referral hospital or abroad ${LB.loc()}. Carbamazepine or baclofen are temporary alternatives ${r(1)}. MRI at JDWNRH excludes a tumour in the cerebellopontine angle ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Prevalence", "~10 per 100,000 (women 14.5, men 7.4) " + r(2)],
["Types", "Primary 79% (vascular), secondary 21% (nerve damage) " + r(2)],
["Bilateral", "2.6%, starts one side " + r(2)],
["Burden", "Social life affected in ~90% " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>An artery pulsating against the facial nerve root exit zone damages myelin, producing ectopic and ephaptic impulses — the same mechanism as trigeminal neuralgia ${r(1)}. Offending vessels: PICA 77%, vertebral 38%, AICA 38%; multiple vessels in 40–55% ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First line", "Botulinum toxin (most effective) vs MVD for cure " + r(1) + " " + r(2)],
["Oral drugs", "Carbamazepine, baclofen, amitriptyline — less effective " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Twitching around one eye spreading to lower face; intermittent then continuous ${r(1)}.</li>
<li>Painless; worse with stress/fatigue ${LB.exp("STRESS")}.</li>
<li>Look for facial weakness, hearing loss (suggests tumour) ${LB.exp("TUMOUR")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Both eyes, forced closure", "Blepharospasm " + r(1)],
["Suppressible, varied movements", "Tics " + P("tic-disorders", "Tics")],
["Clonic, with impaired awareness", "Focal seizure " + r(1)],
["After Bell palsy", "Synkinesis " + P("bells-palsy-adult", "Bell palsy")],
["Hearing loss, CPA mass", "Tumour " + P("vestibular-schwannoma", "VS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI with high-resolution posterior fossa sequences ${r(1)} ${r(3)}.</li>
<li>Audiogram before surgery ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Hemifacial spasm — treatment planner", html: `<div class="calc" data-calc="hfsplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Botulinum toxin</b> — onset 3–6 days, lasts ~12 weeks; repeat 3-monthly ${r(2)}.</li>
<li><b>Microvascular decompression</b> — spasm freedom ~90%; consider in fit patients wanting cure ${r(2)} ${r(3)}.</li>
<li><b>Oral:</b> ${dr("carbamazepine")}, ${dr("baclofen")}, ${dr("amitriptyline")} — modest benefit ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose per session (source)"], [
["OnabotulinumtoxinA", "10–34 U total " + r(2)],
["AbobotulinumtoxinA", "53–160 U total " + r(2)],
["RimabotulinumtoxinB", "1250–9000 U total " + r(2)],
[dr("carbamazepine"), "Per epilepsy/TN dosing " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young patient:</b> MRI essential — secondary causes ${LB.exp("YOUNG")}.</li>
<li><b>Elderly/unfit:</b> botulinum rather than surgery ${LB.exp("ELDER")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["55-year-old woman, eyelid then mouth twitch", "MRI; botulinum " + r(1) + " " + r(2)],
["Wants permanent cure", "MVD; counsel 0.2% permanent palsy, 2.7% hearing loss " + r(3)],
["Diplopia after injection", "Temporary; adjust sites " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Botulinum: facial weakness 23%, diplopia 17%, ptosis 15% (usually transient) ${r(2)}.</li><li>MVD: transient facial palsy 5.5%, SNHL 2.7%, CSF leak 2% ${r(3)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Re-inject about every 3 months ${r(2)}.</li><li>After MVD, most recurrences in first 2 years ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unilateral facial twitching", [F.s("Clinical diagnosis"), F.a, F.s("MRI posterior fossa"), F.a, F.d("Tumour?"), F.a, F.b([["Yes", F.s("Neurosurgery")], ["No", F.s("Botulinum toxin")]]), F.a, F.d("Wants cure / toxin fails?"), F.a, F.e("MVD")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelled anxiety/tic", "Delay", "Unilateral synchronous = HFS " + r(1)],
["No MRI", "Missed tumour", "Image " + r(1)],
["Expecting drugs to cure", "Disappointment", "Toxin/MVD " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Where does hemifacial spasm usually start?", "Around the eyelid (orbicularis oculi).")}
${qa("Intern/MO", "Commonest cause?", "Vascular compression of the facial nerve root.")}
${qa("Registrar", "How long does botulinum toxin last?", "About 12 weeks.")}
${qa("Specialist", "Commonest offending vessel at MVD?", "PICA (77% in Montava series).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hemifacial spasm. Rubin M. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/hemifacial-spasm" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Tambasco N, Filidei M, Nigro P, Parnetti L, Simoni S. Botulinum toxin for the treatment of hemifacial spasm: an update on clinical studies. Toxins (Basel) 2021;13(12):881. <a href="https://europepmc.org/article/PMC/PMC8706367" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Montava M, Rossi V, CurtoFais CL, Mancini J, Lavieille JP. Long-term surgical results in microvascular decompression for hemifacial spasm: efficacy, morbidity and quality of life. Acta Otorhinolaryngol Ital 2016;36(3):220–227. <a href="https://europepmc.org/article/PMC/PMC4977010" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck hemifacial spasm", "<span class='pass'>Read</span>", "Aug 2025"],
["Tambasco 2021, Montava 2016", "<span class='pass'>Read</span>", "Toxin, MVD"],
["Sleep persistence, triggers, age-based advice", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
