/* Ocular motor nerve palsies — III (oculomotor), IV (trochlear), VI (abducens); acquired double vision; pupil-involving III =
   aneurysm/herniation emergency; microvascular (diabetes, hypertension) in older adults; imaging rules; most recover in 6 months.
   NEW page (batch N-76, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional (Rubin M; Aug 2025) — Third Cranial Nerve (Oculomotor) Disorders: pupil-involving palsy — aneurysm
     (esp. posterior communicating), transtentorial herniation, less often meningitis (e.g., TB); pupil-sparing (esp. partial) —
     ischaemia (diabetes, hypertension) or midbrain; PComm aneurysm occasionally spares pupil; diplopia, ptosis, eye down and out,
     impaired adduction/up/down gaze; dilated poorly reactive pupil, mydriasis may be early; severe headache, deteriorating
     consciousness; ddx midbrain (Claude, Benedict), leptomeningeal disease, cavernous sinus (aneurysm, fistula, thrombosis), orbital
     (mucormycosis), thyroid/mitochondrial myopathy, myasthenia, botulism; CT/MRI required; immediate imaging with dilated pupil +
     sudden headache or falling consciousness; CTA/MRA/LP/angiography if CT negative; cavernous sinus and orbital mucormycosis need
     immediate MRI; treat cause.
   - Merck — Fourth Cranial Nerve (Trochlear) Palsy (Aug 2025): often idiopathic; closed head injury common (uni- or bilateral);
     small-vessel infarction (diabetes); rarely aneurysm, tumour, MS; congenital; vertical diplopia, worse going down stairs; head
     tilt to opposite side compensates; CT/MRI for cause; oculomotor exercises, prisms, surgery if persistent.
   - Merck — Sixth Cranial Nerve (Abducens) Palsy (Aug 2025, updated Nov 2026): small-vessel disease (diabetes, hypertension);
     compression (cavernous sinus — nasopharyngeal tumour; orbit — cellulitis; skull base); raised ICP, IIH, head trauma, meningitis,
     meningeal carcinomatosis, Wernicke, aneurysm, vasculitis, MS, pontine stroke, low CSF pressure; children with URTI may get
     recurrent palsy; often no cause; horizontal diplopia worse looking to affected side; eye slightly adducted; cavernous sinus —
     severe pain, chemosis, V1/V2 numbness, III/IV/VI palsies; retinal venous pulsation makes raised ICP unlikely; MRI test of choice;
     LP if imaging normal and meningitis/IIH suspected; CRP, ESR, ANA, RF if vasculitis; idiopathic and ischaemic usually abate within
     2 months.
   - Choi KD, Choi SY, Kim JS, et al. Acquired ocular motor nerve palsy in neurology clinics: a prospective multicenter study.
     J Clin Neurol 2019;15(2):221–227 (PMC6444141): 298 patients; VI 40%, III 27%, IV 23%, multiple 10%; causes microvascular 47%,
     inflammation 21%, undetermined 13%, stroke 5%, trauma 5%, neoplasm 3%, CCF 2%, aneurysm 1%; isolated palsy ≥ 50 y — microvascular
     83%, other 17%; headache raised risk of non-ischaemic cause (OR 2.9); 83% fully resolved within 6 months (85% ischaemic, 69% other).
   - Nair AG, Ambika S, Noronha VO, Gandhi RA. The diagnostic yield of neuroimaging in sixth nerve palsy — Sankara Nethralaya Abducens
     Palsy Study (SNAPS): Report 1. Indian J Ophthalmol 2014;62(10):1008–1012 (PMC4278111): 110 patients (India); trauma 10.9%;
     of 95 non-traumatic isolated cases 54.7% vasculopathic (diabetes/hypertension); in the rest, imaging found a cause in 48.6%
     (aneurysm, tumour, inflammatory incl. Tolosa–Hunt); a diabetic hypertensive man had a cavernous sinus tumour. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ocular-motor-palsies",
title: "Third, fourth and sixth nerve palsies (double vision)",
subtitle: "New double vision from a weak eye muscle nerve — a third nerve palsy with a big pupil is an aneurysm until proved otherwise; in older diabetics most palsies are microvascular and recover within months",
age: "Adults (also children)", specs: ["neuro", "eye", "emerg", "nsurg"],
keywords: ["third nerve palsy", "oculomotor palsy", "pupil-involving third nerve", "posterior communicating aneurysm", "fourth nerve palsy", "trochlear palsy", "head tilt diplopia", "sixth nerve palsy", "abducens palsy", "double vision", "diplopia", "microvascular cranial nerve palsy", "diabetic third nerve", "cavernous sinus syndrome", "Tolosa-Hunt", "false localising sign"],
related: ["sah-adult", "dm-adult", "idiopathic-intracranial-hypertension", "headinjury-adult", "myasthenia-adult", "squint-amblyopia", "ms-adult", "nasopharyngeal-cancer"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>III</h4><p>Ptosis, eye down and out; <b>dilated pupil → aneurysm/herniation — image now</b> ${r(1)}.</p></div>
<div><h4>IV</h4><p>Vertical diplopia, worse on stairs; head tilts away; often trauma ${r(2)}.</p></div>
<div><h4>VI</h4><p>Horizontal diplopia; cannot abduct; microvascular, raised ICP, tumour ${r(3)}.</p></div>
<div><h4>Outlook</h4><p>83% resolve in 6 months; microvascular usually within 2 months ${r(3)} ${r(4)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diabetes and hypertension are common causes, but in India a quarter-plus of "non-vascular" sixth palsies had a lesion on imaging ${r(5)}. Nasopharyngeal cancer can present with a sixth nerve palsy ${P("nasopharyngeal-cancer", "NPC")} ${r(3)}. CT at district level; MRI/CTA at JDWNRH ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Frequency (Korea 298)", "VI 40%, III 27%, IV 23%, multiple 10% " + r(4)],
["Causes", "Microvascular 47%, inflammation 21%, unknown 13%, stroke 5%, trauma 5%, tumour 3%, aneurysm 1% " + r(4)],
["Age ≥ 50 isolated", "Microvascular 83% " + r(4)],
["VI incidence", "11.3/100,000 (population study, cited) " + r(5)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Pupillary fibres run on the outside of the third nerve, so compression (aneurysm, uncal herniation) dilates the pupil early, while ischaemia of the nerve core usually spares it ${r(1)} ${LB.exp("PUPIL")}. The sixth nerve has a long intracranial course, so raised ICP causes a false localising palsy ${r(3)} ${r(5)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Imaging in older vasculopaths", "Some observe; Indian and Korean data show non-vascular causes in 17%+ — image if any atypical feature " + r(4) + " " + r(5)],
["Pupil-sparing III", "Usually ischaemic, but PComm aneurysm occasionally spares pupil " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Nerve", "Signs"], [
["III", "Ptosis, eye down/out, no adduction/elevation/depression; pupil dilated ± " + r(1)],
["IV", "Vertical/oblique diplopia, worse looking down and in; compensatory head tilt " + r(2)],
["VI", "Horizontal diplopia worse to affected side; eye adducted; abduction weak " + r(3)],
["Cavernous sinus", "Pain, chemosis, V1/V2 numbness, multiple palsies " + r(3)]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Fatigable ptosis, variable", "Myasthenia " + P("myasthenia-adult", "Myasthenia")],
["Lid retraction, proptosis", "Thyroid eye disease " + r(1)],
["Diabetic, black nasal eschar, orbit swollen", "Mucormycosis " + r(1)],
["Young, internuclear signs", "MS " + P("ms-adult", "MS")],
["Childhood squint", "Congenital strabismus " + P("squint-amblyopia", "Squint")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Pupil, ptosis, eye movements, fundi (papilloedema), other cranial nerves ${r(1)} ${r(3)}.</li>
<li>CT/CTA immediately if pupil-involving III, sudden headache, falling GCS ${r(1)}.</li>
<li>MRI (orbit, cavernous sinus, posterior fossa) — test of choice ${r(3)}.</li>
<li>Glucose/HbA1c, BP; ESR, CRP, ANA, RF if vasculitis ${r(3)}.</li>
<li>LP if imaging normal and meningitis/IIH suspected ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Diplopia red-flag and imaging guide", html: `<div class="calc" data-calc="omnpguide"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat cause (aneurysm coiling/clipping, ICP, infection, tumour) ${r(1)} ${r(3)}.</li>
<li>Microvascular: control glucose and BP; recovery expected ${r(3)} ${r(4)}.</li>
<li>Diplopia: patch one eye, prisms, exercises; strabismus surgery if persistent ${r(2)} ${LB.exp("PATCH")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Treat underlying disease; no specific drug for the palsy. Thiamine if Wernicke suspected ${r(3)} ${LB.exp("THIAMINE")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> VI palsy may follow URTI once raised ICP excluded ${r(3)}.</li>
<li><b>Under 50:</b> non-vascular causes more likely — image ${r(4)}.</li>
<li><b>Diabetics:</b> microvascular common but not universal ${r(5)} ${P("dm-adult", "Diabetes")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Ptosis, dilated pupil, worst headache", "CT/CTA now — PComm aneurysm " + P("sah-adult", "SAH")],
["65-y diabetic, pupil-sparing III, no headache", "Glucose/BP; review; image if atypical " + r(1) + " " + r(4)],
["Bilateral VI, headache, papilloedema", "Raised ICP — urgent imaging " + P("idiopathic-intracranial-hypertension", "IIH")]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Missed aneurysm rupture or herniation ${r(1)}.</li><li>Persistent diplopia ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 1, 3 and 6 months — not resolving by 3–6 months needs imaging ${r(4)} ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Acute double vision", [F.d("III with pupil / headache / GCS ↓?"), F.a, F.b([["Yes", F.s("CT/CTA now")], ["No", F.s("Full neuro + fundi")]]), F.a, F.d("Isolated, ≥ 50, vascular risk?"), F.a, F.b([["Yes", F.s("Control risk; review")], ["No", F.s("MRI ± LP, ESR")]]), F.a, F.e("No recovery → image")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling pupil-involving III 'diabetic'", "Aneurysm rupture", "CTA " + r(1)],
["Skipping fundoscopy", "Missed raised ICP", "Check fundi " + r(3)],
["Assuming diabetics are always vascular", "Missed tumour", "Image if atypical " + r(5)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Third nerve palsy + dilated pupil — first test?", "Urgent CT/CT angiography (PComm aneurysm).")}
${qa("Intern/MO", "Which palsy causes difficulty going downstairs?", "Fourth (trochlear).")}
${qa("Registrar", "Commonest acquired ocular motor palsy?", "Sixth nerve.")}
${qa("Specialist", "Isolated palsy ≥ 50 y: proportion microvascular?", "~83% (Choi 2019).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Third cranial nerve (oculomotor) disorders. Rubin M. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/third-cranial-nerve-oculomotor-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Fourth cranial nerve (trochlear) palsy. Rubin M. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/fourth-cranial-nerve-trochlear-palsy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Sixth cranial nerve (abducens) palsy. Rubin M. Aug 2025 (updated Nov 2026). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/sixth-cranial-nerve-abducens-palsy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Choi KD, Choi SY, Kim JS, Choi JH, Yang TH, Oh SY, et al. Acquired ocular motor nerve palsy in neurology clinics: a prospective multicenter study. J Clin Neurol 2019;15(2):221–227. <a href="https://europepmc.org/article/PMC/PMC6444141" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-5">Nair AG, Ambika S, Noronha VO, Gandhi RA. The diagnostic yield of neuroimaging in sixth nerve palsy — Sankara Nethralaya Abducens Palsy Study (SNAPS): Report 1. Indian J Ophthalmol 2014;62(10):1008–1012. <a href="https://europepmc.org/article/PMC/PMC4278111" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck III, IV, VI chapters", "<span class='pass'>Read</span>", "Aug–Nov 2025/26"],
["Choi 2019, Nair 2014", "<span class='pass'>Read</span>", "Korea, India"],
["Pupil anatomy, follow-up timing, thiamine", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
