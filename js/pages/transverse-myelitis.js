/* Acute transverse myelitis — acute/subacute cord inflammation with weakness, sensory level and bladder/bowel failure; exclude
   compression first (urgent MRI whole spine); complete vs partial vs LETM; MS / NMOSD / MOGAD / infection / SLE / idiopathic;
   high-dose IV methylprednisolone early, plasma exchange if refractory; one-third rule for outcome.
   NEW page (batch N-77, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Acute Transverse Myelitis (Rubin M; Full Review Mar 2025): inflammation of grey and white matter in
     adjacent segments, usually thoracic; causes MS (commonest), NMOSD, MOGAD, vasculitis, SLE, antiphospholipid, mycoplasma, Lyme,
     syphilis, TB, COVID-19, viral, amphetamines, IV heroin, antiparasitic/antifungal drugs; post-viral/vaccine; neck/back pain,
     band-like tightness, weakness, tingling, voiding difficulty over hours–days; paraplegia below C7, quadriplegia at/above C5;
     GBS differs (no segmental level); MRI cord swelling (usually 1–2 segments), CSF monocytes, mild protein rise, IgG index > 0.85;
     test AQP4 and MOG; CXR, TB test, mycoplasma, Lyme, COVID, HIV, ESR/CRP, ANA, VDRL; DDx B12, folate, zinc, copper deficiency,
     vascular, tumours; brain MRI; IV corticosteroids ± plasma exchange in idiopathic (efficacy uncertain); faster progression and
     pain = worse prognosis; ~1/3 recover, 1/3 residual weakness/urgency, 1/3 bedbound/incontinent; MS later in up to ~30% of
     initially unexplained cases.
   - Beh SC, Greenberg BM, Frohman T, Frohman EM. Transverse myelitis. Neurol Clin 2013;31(1):79–138 (PMC7132741): ACTM / APTM /
     LETM (≥ 3 vertebral segments, > 2/3 cord cross-section); incidence 1.3–8 per million (to 24.6 including MS) — exact lower figure
     truncated in text, so not quoted; bimodal 2nd and 4th decades; > 50 y more likely cord infarction; nadir < 4 h = vascular;
     anterior spinal artery infarct = dissociated sensory loss; spinal shock mimics GBS (mean 4–6 weeks) and predicts poor outcome;
     MRI whole spine mandatory to exclude surgical lesion; brain MRI with gadolinium; partial TM with MS-like brain lesions → ~80%
     MS at 3–5 years; LETM low MS risk; CSF cells, protein, glucose, OCB, IgG index; B12, thyroid, syphilis, HIV always; copper,
     vitamin E if at risk; TMCWG criteria — nadir 4 h–21 days, bilateral, sensory level, inflammation (CSF or gadolinium), exclude
     compression/radiation/vascular; cause unknown in 15–30%; IV methylprednisolone 1 g daily 3–7 days as early as possible; plasma
     exchange within 15 days of onset best predictor of response, offer if steroid-refractory; SLE TM 1–2% of SLE, methylprednisolone
     + cyclophosphamide; outcome one-third each. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "transverse-myelitis",
title: "Acute transverse myelitis",
subtitle: "Legs weak, a sensory level on the trunk and a full bladder over hours to days — MRI the whole spine today to exclude compression, then treat the inflammation early",
age: "All ages; peaks in teens–20s and 30s–40s", specs: ["neuro", "emerg", "medicine"],
keywords: ["transverse myelitis", "acute myelitis", "ATM", "LETM", "longitudinally extensive transverse myelitis", "acute partial transverse myelitis", "sensory level", "paraplegia acute", "urinary retention weakness", "spinal shock", "myelopathy acute", "cord infarction", "anterior spinal artery", "post-infectious myelitis", "IV methylprednisolone myelitis", "plasma exchange myelitis"],
related: ["cord-compression-adult", "nmosd", "ms-adult", "gbs-adult", "sle-adult", "tb-adult", "spinal-injury-adult", "hiv-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Weakness, sensory level, bladder/bowel failure over hours–days; band around chest ${r(1)}.</p></div>
<div><h4>First</h4><p>Urgent MRI whole spine — exclude compression ${r(2)} ${P("cord-compression-adult", "Cord compression")}.</p></div>
<div><h4>Treat</h4><p>IV methylprednisolone 1 g daily 3–7 days early; plasma exchange if not improving ${r(2)}.</p></div>
<div><h4>Outcome</h4><p>~1/3 recover, 1/3 moderate, 1/3 severe disability ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI is at JDWNRH only — refer early, catheterise the bladder before transfer ${LB.loc()}. TB, HIV and syphilis must be excluded before steroids where possible ${r(1)} ${r(2)}; spinal TB compressing the cord is a key local mimic ${P("tb-adult", "TB")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Definition", "Suggests"], [
["Acute complete (ACTM)", "Bilateral weakness, sensory level, autonomic loss", "Post-infectious, NMOSD; lower MS risk " + r(2)],
["Acute partial (APTM)", "Asymmetric or tract-specific", "MS (esp. with brain lesions) " + r(2)],
["LETM", "Lesion ≥ 3 vertebral segments", "NMOSD, MOGAD, SLE, infection, sarcoid " + r(2)]
])}
<p>No cause found in 15–30% (idiopathic) ${r(2)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>Immune-mediated inflammation across grey and white matter of one or more segments, usually thoracic, often after infection or vaccination ${r(1)}. Early "spinal shock" gives flaccid areflexic limbs for days–weeks before upper motor neuron signs appear ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Steroids in idiopathic TM", "Merck: efficacy uncertain; Beh 2013: give early to all " + r(1) + " " + r(2)],
["Plasma exchange", "If steroid-refractory, ideally within 15 days " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Back/neck pain, band-like tightness, tingling legs, then weakness and retention over hours–days ${r(1)}.</li>
<li>Level: below C7 → paraplegia; at/above C5 → quadriplegia (watch breathing) ${r(1)}.</li>
<li>Spinal shock: flaccid, areflexic early — can look like GBS ${r(2)} ${P("gbs-adult", "GBS")}.</li>
<li>Prodrome of fever, nausea common in post-infectious cases ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Clue", "Think of"], [
["Nadir < 4 h, age > 50, aortic surgery; loss of pain/temp with preserved vibration", "Cord infarction (anterior spinal artery) " + r(2)],
["Back pain, fever, cancer, TB", "Compression — abscess, tumour, Pott " + P("cord-compression-adult", "Compression")],
["Slow over weeks–months", "B12/copper deficiency, tumour, dural fistula " + r(1)],
["No sensory level, ascending", "GBS " + r(1)],
["Optic neuritis, hiccups, LETM", "NMOSD " + P("nmosd", "NMOSD")],
["Short lesion + brain plaques", "MS " + P("ms-adult", "MS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI whole spine with gadolinium (emergency) and brain MRI ${r(2)}.</li>
<li>CSF: cells, protein, glucose, oligoclonal bands, IgG index (> 0.85 raised) ${r(1)} ${r(2)}.</li>
<li>AQP4-IgG, MOG-IgG ${r(1)}.</li>
<li>B12, thyroid, HIV, syphilis (always); ESR/CRP, ANA; CXR, TB test, mycoplasma, COVID ${r(1)} ${r(2)}.</li>
<li>Copper, vitamin E if malabsorption/zinc excess ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Acute myelopathy sorter", html: `<div class="calc" data-calc="tmsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Neurosurgery now if compression ${P("cord-compression-adult", "Compression")}.</li>
<li>IV ${dr("methylprednisolone")} 1 g daily for 3–7 days, as early as possible ${r(2)}.</li>
<li>Plasma exchange for steroid-refractory, best within 15 days ${r(2)}.</li>
<li>Treat cause: SLE — add ${dr("cyclophosphamide")}; infection-specific therapy ${r(2)}.</li>
<li>Bladder catheter, bowel care, VTE prophylaxis, pressure care, early rehab ${LB.exp("SUPPORT")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("methylprednisolone"), "1 g IV daily 3–7 days " + r(2)],
[dr("cyclophosphamide"), "SLE myelitis " + r(2)],
[dr("baclofen"), "Spasticity later " + LB.exp("SPAS")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> high-dose IV methylprednisolone improved outcome in small trial ${r(2)}.</li>
<li><b>Older adults:</b> cord infarction more likely ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Flaccid areflexic legs + sensory level T8", "Spinal shock — myelopathy, not GBS; MRI spine " + r(2)],
["Sudden paraplegia during heavy lifting", "Cord infarction " + r(2)],
["Partial TM, brain MRI with MS-type lesions", "~80% become MS in 3–5 y — neurology follow-up " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Retention, UTI, pressure sores, spasticity, respiratory failure (high cervical) ${r(1)} ${LB.exp("COMP")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recheck for MS or NMOSD; MS develops in up to ~30% of initially unexplained cases ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Acute paraparesis + sensory level", [F.s("Emergency MRI whole spine"), F.a, F.d("Compression?"), F.a, F.b([["Yes", F.s("Neurosurgery")], ["No", F.s("CSF, AQP4/MOG, infection screen")]]), F.a, F.s("IV methylprednisolone"), F.a, F.e("Plasma exchange if no response")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling flaccid legs GBS", "Missed cord lesion", "Look for sensory level " + r(2)],
["Imaging only the thoracic cord", "Missed level/lesion", "Whole spine " + r(2)],
["Delaying plasma exchange", "Benefit falls after 15 days", "Plan early " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First test?", "Emergency MRI whole spine.")}
${qa("Intern/MO", "Nadir < 4 h suggests?", "Vascular event (cord infarction).")}
${qa("Registrar", "LETM definition?", "≥ 3 vertebral segments.")}
${qa("Specialist", "TMCWG time to nadir?", "4 h to 21 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Acute transverse myelitis. Rubin M. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/acute-transverse-myelitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Beh SC, Greenberg BM, Frohman T, Frohman EM. Transverse myelitis. Neurol Clin 2013;31(1):79–138. <a href="https://europepmc.org/article/PMC/PMC7132741" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck acute TM", "<span class='pass'>Read</span>", "Mar 2025"],
["Beh 2013 review", "<span class='pass'>Read</span>", "Criteria, steroid dose, PLEX timing"],
["Supportive care, spasticity", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
