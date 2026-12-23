/* Toxic and nutritional optic neuropathy (including ethambutol) — NEW (batch N-177, 22 Dec 2026). Related: tb-adult, tb-child, colour-vision-deficiency, optic-neuritis, toxic-alcohol-poisoning, anaemia-adult, alcohol-adult, ckd-adult, low-vision, malnutrition-older. Sources (search summaries): Ethambutol optic neuropathy reviews (PMC10764841; PubMed 28759559; Frontiers Neurol 2025; PMC11916502; PMC9925387): incidence ~0.5–2.25% at WHO doses (1–2% visual impairment); Korean nationwide cohort 2024 (PMC11518835) — 2.8% overall, 2.0% optic neuritis-type, 0.7% atrophy; dose-dependent (50% at 60–100 mg/kg/day vs 1% at &lt; 15 mg/kg/day); renal dysfunction and daily dose (not duration) predict; smoking risk; onset after months; regular ophthalmic screening incl. fields recommended; SESLHD guideline: bilateral symmetric loss, papillomacular bundle, central/centrocaecal scotoma, reduced colour vision; OCT non-specific. WHO 15–25 mg/kg dosing, Ishihara monthly, renal dose adjustment (3×/week), reversibility after stopping, isoniazid optic neuropathy, nutritional causes, methanol, linezolid recalled, marked. Calculator: embcheck. */
registerPage({
id: "toxic-nutritional-optic-neuropathy",
title: "Toxic and nutritional optic neuropathy (including ethambutol)",
subtitle: "Toxic and nutritional optic neuropathy damages the papillomacular bundle of both eyes. It causes painless, gradual, symmetrical central vision loss, a central or centrocaecal scotoma and poor colour vision. The most important cause in TB-endemic countries is ethambutol: the risk depends on dose and is higher with renal impairment. Other causes are methanol, B12, folate, thiamine or copper deficiency, tobacco–alcohol use, linezolid and amiodarone. Use weight-based ethambutol dosing with baseline and monthly vision checks, stop the drug promptly if vision changes, and replace deficient vitamins.",
age: "Adults (TB treatment, malnutrition, alcohol)", specs: ["eye","neuro","id"],
keywords: ["ethambutol optic neuropathy","ethambutol toxicity eye","toxic optic neuropathy","nutritional optic neuropathy","tobacco alcohol amblyopia","centrocaecal scotoma","methanol blindness","linezolid optic neuropathy","B12 optic neuropathy","colour vision loss TB treatment"],
related: ["tb-adult","tb-child","colour-vision-deficiency","optic-neuritis","toxic-alcohol-poisoning","anaemia-adult","alcohol-adult","ckd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ethambutol optic neuropathy in ~1–2% at standard doses;${r(1,2)} dose and renal impairment drive risk;${r(1,3)} central/centrocaecal scotoma and colour loss.${r(4)}</p>
<div class="glance">
<div><h4>Vision</h4><p>Bilateral central blur.</p></div>
<div><h4>Colour</h4><p>Early loss.</p></div>
<div><h4>Field</h4><p>Centrocaecal.</p></div>
<div><h4>Cause</h4><p>Ethambutol.</p></div>
<div><h4>Risk</h4><p>Dose, kidneys.</p></div>
<div><h4>Act</h4><p>Stop, refer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Every TB patient on ethambutol: baseline visual acuity and Ishihara, weight-based dose, and monthly vision questions at the DOTS centre; stop ethambutol and refer to the eye clinic if vision or colour changes ${LB.loc()}. Adjust dose in CKD ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mitochondrial dysfunction in retinal ganglion cells of the papillomacular bundle is the common pathway ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Drugs", "Ethambutol, isoniazid (rare), linezolid, amiodarone, chloramphenicol"],["Toxins", "Methanol, tobacco, ethylene glycol"],["Nutritional", "B12, folate, thiamine, copper deficiency; alcohol misuse; bariatric surgery"],["Mimic", "Leber hereditary optic neuropathy (genetic)"]])}
<p>${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening frequency and tests (OCT vs fields) vary.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless, gradual, bilateral symmetric blur; reduced colour vision (red-green or blue-yellow); central or centrocaecal scotomas; discs normal early, temporal pallor later.${r(4)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Optic neuritis, compressive lesions (chiasmal), LHON, macular disease, uncorrected refractive error, glaucoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, Ishihara, confrontation/formal visual fields.</li><li>B12, folate, copper, FBC, renal function; methanol level if acute.</li><li>OCT (non-specific), MRI to exclude compression if atypical.${r(3)}</li></ul>
` },

{ id: "staging", title: "Ethambutol dose and risk tool", html: `
<p>Enter details: the tool checks dose and actions.</p>
<div class="calc" data-calc="embcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop ethambutol at first sign (with TB physician — substitute drug).${r(1)}</li><li>Replace B12 (IM), folate, thiamine, copper; stop alcohol and tobacco.</li><li>Methanol: fomepizole/ethanol, dialysis (emergency).</li><li>Prevention: 15–25 mg/kg/day (adults), renal adjustment (three times weekly), baseline + monthly checks ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ethambutol")}; ${dr("vitamin_b12")}; ${dr("folic_acid")}; ${dr("thiamine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: ethambutol safe at 15–25 mg/kg (WHO) with monitoring ${LB.exp()}.</li><li>CKD: higher risk — dose interval extension.</li><li>Older adults: harder to report changes — test regularly.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TB patient month 3, colours look faded", "Stop ethambutol, eye referral"],["CKD patient on daily ethambutol 1200 mg", "Reduce to 3× weekly; check vision"],["Heavy drinker, smoker with bilateral central scotomas", "Nutritional — B12/folate/thiamine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent visual loss (partial recovery common after stopping ethambutol, may take months).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly vision checks during ethambutol; repeat fields after stopping.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bilateral painless central vision loss", [F.s("Drug/toxin/nutrition history"), F.a, F.d("On ethambutol?"), F.b([["Yes", F.e("Stop, refer eye clinic, replace in TB regimen")], ["No", F.e("B12/folate/copper, methanol; MRI if atypical")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No baseline vision test", "Can't detect change", "Baseline + Ishihara"],["Fixed doses ignoring weight/renal", "Toxicity", "mg/kg, renal adjust"],["Continuing after symptoms", "Permanent loss", "Stop promptly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical scotoma?", "Central or centrocaecal.")}
${qa("Intern/MO", "Main risk factors for ethambutol toxicity?", "Higher daily dose and renal impairment.")}
${qa("Specialist", "Early sign?", "Reduced colour vision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ethambutol optic neuropathy review (PMC10764841) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10764841" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Nationwide ethambutol usage and optic neuropathy incidence (PMC11518835) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11518835/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Ethambutol optic neuropathy. Frontiers Neurol 2025 (via search summary). <a href="https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2025.1626909/pdf" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-4">SESLHD guideline: assessment of ethambutol optic neuropathy (via search summary). <a href="https://www.seslhd.health.nsw.gov.au/sites/default/files/documents/SESLHDGL%20107%20-%20Assessment%20of%20Ethambutol%20Optic%20Neuropathy.pdf" target="_blank" rel="noopener">SESLHD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, dose-risk, renal, features, screening", "<span class='warn'>Search summary</span>", "PMC/SESLHD"],["Nutritional/toxic causes, dosing rules", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "embcheck"]], "qc")}
` }
]
});
